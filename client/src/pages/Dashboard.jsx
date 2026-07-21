import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, FileText, Copy, Trash2, MoreVertical, Download } from 'lucide-react';
import { useResume } from '../context/ResumeContext';
import { useAuth } from '../context/AuthContext';
import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { Input } from '../components/Input';
import { ToastContainer } from '../components/Toast';
import { timeAgo } from '../utils/formatters';
import styles from './Dashboard.module.css';

const TEMPLATES = [
  { id: 'classic', name: 'Classic', description: 'Traditional professional layout' },
  { id: 'modern', name: 'Modern', description: 'Clean with accent sidebar' },
  { id: 'minimal', name: 'Minimal', description: 'Maximum whitespace design' },
  { id: 'executive', name: 'Executive', description: 'Premium two-column layout' },
  { id: 'tech', name: 'Tech', description: 'Skills-focused for developers' }
];

export function Dashboard() {
  const { resumes, loading, fetchResumes, createResume, deleteResume, duplicateResume } = useResume();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showNewModal, setShowNewModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('classic');
  const [toasts, setToasts] = useState([]);
  const [menuOpen, setMenuOpen] = useState(null);

  useEffect(() => {
    fetchResumes();
  }, [fetchResumes]);

  const handleCreate = async () => {
    try {
      const resume = await createResume(
        newTitle || 'Untitled Resume',
        selectedTemplate
      );
      setShowNewModal(false);
      setNewTitle('');
      navigate(`/editor/${resume.id}`);
    } catch (err) {
      addToast('Failed to create resume', 'error');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteResume(id);
      addToast('Resume deleted', 'success');
    } catch (err) {
      addToast('Failed to delete resume', 'error');
    }
  };

  const handleDuplicate = async (id) => {
    try {
      const resume = await duplicateResume(id);
      addToast('Resume duplicated', 'success');
      setMenuOpen(null);
      navigate(`/editor/${resume.id}`);
    } catch (err) {
      addToast('Failed to duplicate resume', 'error');
    }
  };

  const addToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <div className={styles.page}>
      <Header />
      
      <main className={styles.main}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>Your Resumes</h1>
            <p className={styles.subtitle}>Create and manage your professional resumes</p>
          </div>
          <Button onClick={() => setShowNewModal(true)}>
            <Plus size={18} />
            New Resume
          </Button>
        </div>

        {loading && resumes.length === 0 ? (
          <div className={styles.loading}>
            <div className={styles.spinner} />
            <p>Loading your resumes...</p>
          </div>
        ) : resumes.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>
              <FileText size={48} />
            </div>
            <h2>No resumes yet</h2>
            <p>Create your first resume to get started</p>
            <Button onClick={() => setShowNewModal(true)}>
              <Plus size={18} />
              Create Resume
            </Button>
          </div>
        ) : (
          <div className={styles.grid}>
            {resumes.map(resume => (
              <div key={resume.id} className={styles.card}>
                <Link to={`/editor/${resume.id}`} className={styles.cardLink}>
                  <div className={styles.cardPreview}>
                    <div className={styles.previewPlaceholder}>
                      <FileText size={32} />
                    </div>
                  </div>
                  <div className={styles.cardContent}>
                    <h3 className={styles.cardTitle}>{resume.title}</h3>
                    <p className={styles.cardMeta}>
                      {TEMPLATES.find(t => t.id === resume.template)?.name || 'Classic'} • Updated {timeAgo(resume.updated_at)}
                    </p>
                  </div>
                </Link>
                <div className={styles.cardActions}>
                  <button 
                    className={styles.menuButton}
                    onClick={(e) => {
                      e.preventDefault();
                      setMenuOpen(menuOpen === resume.id ? null : resume.id);
                    }}
                  >
                    <MoreVertical size={18} />
                  </button>
                  {menuOpen === resume.id && (
                    <div className={styles.menu}>
                      <button onClick={() => handleDuplicate(resume.id)}>
                        <Copy size={14} />
                        Duplicate
                      </button>
                      <button onClick={() => handleDelete(resume.id)} className={styles.danger}>
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Modal
        isOpen={showNewModal}
        onClose={() => setShowNewModal(false)}
        title="Create New Resume"
        size="medium"
      >
        <div className={styles.newResumeForm}>
          <Input
            label="Resume Title"
            value={newTitle}
            onChange={e => setNewTitle(e.target.value)}
            placeholder="e.g., Software Engineer Resume"
          />
          
          <div className={styles.templateSelect}>
            <label>Choose a Template</label>
            <div className={styles.templateGrid}>
              {TEMPLATES.map(template => (
                <button
                  key={template.id}
                  className={`${styles.templateOption} ${selectedTemplate === template.id ? styles.selected : ''}`}
                  onClick={() => setSelectedTemplate(template.id)}
                >
                  <div className={styles.templatePreview}>
                    <div className={styles.templateIcon}>
                      <FileText size={20} />
                    </div>
                  </div>
                  <span className={styles.templateName}>{template.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className={styles.modalActions}>
            <Button variant="secondary" onClick={() => setShowNewModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreate}>
              Create Resume
            </Button>
          </div>
        </div>
      </Modal>

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
