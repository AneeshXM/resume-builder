import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Download, Save, Check, Loader2, Eye, EyeOff, 
  Sun, Moon, Sparkles, ChevronLeft, ChevronRight, Layout
} from 'lucide-react';
import { useResume } from '../context/ResumeContext';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { SectionList } from '../components/SectionList';
import { ResumePreview } from '../templates/ResumePreview';
import { ToastContainer } from '../components/Toast';
import { exportToPDF } from '../utils/pdfExport';
import { api } from '../services/api';
import {
  PersonalInfoEditor,
  ExperienceEditor,
  EducationEditor,
  SkillsEditor,
  ProjectsEditor,
  CertificationsEditor,
  AwardsEditor,
  LanguagesEditor
} from '../components/editors';
import styles from './Editor.module.css';

const EDITORS = {
  personal: PersonalInfoEditor,
  summary: null, // Rendered as part of personal
  experience: ExperienceEditor,
  education: EducationEditor,
  skills: SkillsEditor,
  projects: ProjectsEditor,
  certifications: CertificationsEditor,
  awards: AwardsEditor,
  languages: LanguagesEditor
};

const SECTION_LABELS = {
  personal: 'Personal Info',
  summary: 'Summary',
  experience: 'Experience',
  education: 'Education',
  skills: 'Skills',
  projects: 'Projects',
  certifications: 'Certifications',
  awards: 'Awards',
  languages: 'Languages'
};

export function Editor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentResume, fetchResume, loading: contextLoading, saveStatus, autosave, updateResume } = useResume();
  const { theme, toggleTheme } = useTheme();
  const { user, loading: authLoading } = useAuth();
  
  const [activeSection, setActiveSection] = useState('personal');
  const [showPreview, setShowPreview] = useState(true);
  const [aiEnabled, setAiEnabled] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [isExporting, setIsExporting] = useState(false);
  const [pageLoading, setPageLoading] = useState(false);

  useEffect(() => {
    // Wait for auth to load
    if (authLoading) {
      setPageLoading(true);
      return;
    }
    
    // Redirect if not logged in
    if (!user) {
      navigate('/login');
      return;
    }
    
    // Fetch resume if id is provided
    if (id) {
      setPageLoading(true);
      fetchResume(id)
        .then(() => setPageLoading(false))
        .catch(() => {
          setPageLoading(false);
          navigate('/');
        });
    } else {
      setPageLoading(false);
    }
  }, [id, user, authLoading, fetchResume, navigate]);

  const loading = pageLoading || contextLoading;

  const handleSectionChange = useCallback((sectionKey, value) => {
    if (!currentResume) return;
    
    const newData = {
      ...currentResume.data,
      [sectionKey]: value
    };
    
    autosave(currentResume.id, { data: newData });
  }, [currentResume, autosave]);

  const handleReorder = useCallback((newOrder) => {
    if (!currentResume) return;
    updateResume(currentResume.id, { sectionOrder: newOrder });
  }, [currentResume, updateResume]);

  const handleToggleSection = useCallback((sectionId, visible) => {
    if (!currentResume) return;
    
    const newData = {
      ...currentResume.data,
      [sectionId]: {
        ...currentResume.data[sectionId],
        visible
      }
    };
    
    updateResume(currentResume.id, { data: newData });
  }, [currentResume, updateResume]);

  const handleOpenAISuggestions = async (sectionId) => {
    if (!currentResume) return;
    
    const section = currentResume.data[sectionId];
    let content = '';
    
    if (sectionId === 'personal') {
      content = section.summary || '';
    } else if (Array.isArray(section)) {
      content = section.map(item => item.description || item.name).join(' ');
    } else if (typeof section === 'string') {
      content = section;
    }
    
    if (!content) {
      addToast('Add some content first to get AI suggestions', 'info');
      return;
    }
    
    try {
      const response = await api.post('/ai/suggest', {
        section: sectionId,
        content
      });
      setAiSuggestions({
        section: sectionId,
        suggestions: response.data.suggestions
      });
      addToast('AI suggestions loaded', 'success');
    } catch (err) {
      addToast('Failed to get AI suggestions', 'error');
    }
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      await exportToPDF('resume-preview', `${currentResume?.title || 'resume'}.pdf`);
      addToast('Resume exported successfully', 'success');
    } catch (err) {
      addToast('Failed to export PDF', 'error');
    } finally {
      setIsExporting(false);
    }
  };

  const addToast = (message, type = 'info') => {
    const toastId = Date.now();
    setToasts(prev => [...prev, { id: toastId, message, type }]);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  if (loading && !currentResume) {
    return (
      <div className={styles.page}>
        <Header />
        <div className={styles.loading}>
          <Loader2 className={styles.spinner} size={32} />
          <p>Loading resume...</p>
        </div>
      </div>
    );
  }

  if (!currentResume) {
    return (
      <div className={styles.page}>
        <Header />
        <div className={styles.error}>
          <p>Resume not found</p>
          <Button onClick={() => navigate('/')}>Go to Dashboard</Button>
        </div>
      </div>
    );
  }

  const { data: sections, sectionOrder, template } = currentResume;
  const SectionEditor = EDITORS[activeSection];

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <button className={styles.backButton} onClick={() => navigate('/')}>
            <ArrowLeft size={20} />
          </button>
          <div className={styles.titleArea}>
            <h1 className={styles.title}>{currentResume.title}</h1>
            <div className={styles.saveStatus}>
              {saveStatus === 'saving' && (
                <>
                  <Loader2 size={14} className={styles.saving} />
                  <span>Saving...</span>
                </>
              )}
              {saveStatus === 'saved' && (
                <>
                  <Check size={14} />
                  <span>Saved</span>
                </>
              )}
              {saveStatus === 'error' && <span className={styles.errorText}>Save failed</span>}
            </div>
          </div>
        </div>

        <div className={styles.headerRight}>
          <button 
            className={styles.iconButton}
            onClick={() => setAiEnabled(!aiEnabled)}
            title="Toggle AI Suggestions"
          >
            <Sparkles size={18} className={aiEnabled ? styles.active : ''} />
          </button>
          <button 
            className={styles.iconButton}
            onClick={toggleTheme}
            title="Toggle Theme"
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button 
            className={styles.iconButton}
            onClick={() => setShowPreview(!showPreview)}
            title="Toggle Preview"
          >
            {showPreview ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
          <Button 
            variant="secondary" 
            size="small"
            onClick={handleExport}
            disabled={isExporting}
          >
            {isExporting ? <Loader2 size={16} className={styles.saving} /> : <Download size={16} />}
            Export PDF
          </Button>
        </div>
      </header>

      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <SectionList
            sections={sections}
            sectionOrder={sectionOrder}
            onReorder={handleReorder}
            onToggleSection={handleToggleSection}
            onOpenAISuggestions={handleOpenAISuggestions}
            aiEnabled={aiEnabled}
          />
        </aside>

        <main className={styles.main}>
          <div className={styles.editorPane}>
            <div className={styles.sectionTabs}>
              {sectionOrder.map(sectionId => {
                const label = SECTION_LABELS[sectionId] || sectionId;
                const isActive = activeSection === sectionId;
                const section = sections[sectionId];
                const hasContent = sectionId === 'personal' 
                  ? section?.name 
                  : Array.isArray(section) && section.length > 0;

                return (
                  <button
                    key={sectionId}
                    className={`${styles.sectionTab} ${isActive ? styles.active : ''}`}
                    onClick={() => setActiveSection(sectionId)}
                  >
                    {label}
                    {hasContent && <span className={styles.indicator} />}
                  </button>
                );
              })}
            </div>

            <div className={styles.editorContent}>
              {SectionEditor ? (
                <SectionEditor
                  data={sections[activeSection]}
                  onChange={(value) => handleSectionChange(activeSection, value)}
                />
              ) : activeSection === 'summary' ? (
                <div className={styles.summaryNote}>
                  <p>Edit your professional summary in the Personal Info section.</p>
                </div>
              ) : (
                <div className={styles.summaryNote}>
                  <p>Select a section to edit.</p>
                </div>
              )}

              {aiSuggestions && aiSuggestions.section === activeSection && (
                <div className={styles.aiSuggestions}>
                  <div className={styles.aiHeader}>
                    <Sparkles size={16} />
                    <span>AI Suggestions</span>
                    <button onClick={() => setAiSuggestions(null)}>×</button>
                  </div>
                  <ul className={styles.suggestionList}>
                    {aiSuggestions.suggestions.map((suggestion, i) => (
                      <li key={i}>{suggestion}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {showPreview && (
            <div className={styles.previewPane}>
              <div className={styles.previewHeader}>
                <span>Preview</span>
              </div>
              <div className={styles.previewContent}>
                <div id="resume-preview" className={styles.previewResume}>
                  <ResumePreview 
                    resume={currentResume} 
                    template={template} 
                  />
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
