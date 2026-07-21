import styles from './ResumePreview.module.css';

// Section Components
function PersonalSection({ data }) {
  return null; // Rendered separately in templates
}

function SummarySection({ summary }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>Professional Summary</h2>
      <p className={styles.summary}>{summary}</p>
    </section>
  );
}

function ExperienceSection({ items, minimal }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>Experience</h2>
      {items.map((item, index) => (
        <div key={index} className={styles.entry}>
          <div className={styles.entryHeader}>
            <div>
              <h3 className={styles.entryTitle}>{item.title}</h3>
              <p className={styles.entrySubtitle}>{item.company}{item.location && ` • ${item.location}`}</p>
            </div>
            <span className={styles.entryDate}>
              {item.startDate} - {item.current ? 'Present' : item.endDate}
            </span>
          </div>
          {item.description && (
            <div className={styles.entryContent}>
              {item.description.split('\n').filter(line => line.trim()).map((line, i) => (
                <p key={i}>{line.replace(/^-\s*/, '• ')}</p>
              ))}
            </div>
          )}
        </div>
      ))}
    </section>
  );
}

function EducationSection({ items, minimal }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>Education</h2>
      {items.map((item, index) => (
        <div key={index} className={styles.entry}>
          <div className={styles.entryHeader}>
            <div>
              <h3 className={styles.entryTitle}>{item.degree}{item.field && ` in ${item.field}`}</h3>
              <p className={styles.entrySubtitle}>{item.institution}</p>
            </div>
            <span className={styles.entryDate}>
              {item.startDate} - {item.endDate}
            </span>
          </div>
          {(item.gpa || item.honors) && (
            <p className={styles.entryMeta}>
              {item.gpa && `GPA: ${item.gpa}`}
              {item.gpa && item.honors && ' • '}
              {item.honors}
            </p>
          )}
        </div>
      ))}
    </section>
  );
}

function SkillsSection({ items, minimal }) {
  if (minimal) {
    return (
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Skills</h2>
        <p className={styles.skillsList}>
          {items.map(cat => cat.skills.map(s => s.name).join(', ')).join(' • ')}
        </p>
      </section>
    );
  }
  
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>Skills</h2>
      {items.map((cat, index) => (
        <div key={index} className={styles.skillCategory}>
          <h4>{cat.category}</h4>
          <p>{cat.skills.map(s => s.name).join(', ')}</p>
        </div>
      ))}
    </section>
  );
}

function ProjectsSection({ items, minimal }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>Projects</h2>
      {items.map((item, index) => (
        <div key={index} className={styles.entry}>
          <div className={styles.entryHeader}>
            <div>
              <h3 className={styles.entryTitle}>{item.name}</h3>
              {item.technologies && <p className={styles.entrySubtitle}>{item.technologies}</p>}
            </div>
            {item.link && <span className={styles.entryLink}>{item.link}</span>}
          </div>
          {item.description && <p className={styles.entryContent}>{item.description}</p>}
          {item.highlights && (
            <div className={styles.entryContent}>
              {item.highlights.split('\n').filter(line => line.trim()).map((line, i) => (
                <p key={i}>{line.replace(/^-\s*/, '• ')}</p>
              ))}
            </div>
          )}
        </div>
      ))}
    </section>
  );
}

function CertificationsSection({ items, minimal }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>Certifications</h2>
      {items.map((item, index) => (
        <div key={index} className={styles.entry}>
          <div className={styles.entryHeader}>
            <div>
              <h3 className={styles.entryTitle}>{item.name}</h3>
              <p className={styles.entrySubtitle}>{item.issuer}</p>
            </div>
            <span className={styles.entryDate}>{item.date}</span>
          </div>
        </div>
      ))}
    </section>
  );
}

function AwardsSection({ items, minimal }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>Awards & Achievements</h2>
      {items.map((item, index) => (
        <div key={index} className={styles.entry}>
          <div className={styles.entryHeader}>
            <div>
              <h3 className={styles.entryTitle}>{item.name}</h3>
              <p className={styles.entrySubtitle}>{item.issuer}</p>
            </div>
            <span className={styles.entryDate}>{item.date}</span>
          </div>
          {item.description && <p className={styles.entryContent}>{item.description}</p>}
        </div>
      ))}
    </section>
  );
}

function LanguagesSection({ items, minimal }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>Languages</h2>
      <div className={styles.languagesList}>
        {items.map((item, index) => (
          <div key={index} className={styles.language}>
            <span className={styles.languageName}>{item.language}</span>
            <span className={styles.languageLevel}>{item.proficiency}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

// Classic Template
function ClassicTemplate({ data }) {
  const { sections, sectionOrder } = data;
  
  const renderSection = (sectionId) => {
    const section = sections[sectionId];
    if (!section || section.visible === false) return null;
    
    switch (sectionId) {
      case 'personal':
        return null;
      case 'summary':
        return section.summary ? <SummarySection key={sectionId} summary={section.summary} /> : null;
      case 'experience':
        return section.length > 0 ? <ExperienceSection key={sectionId} items={section} /> : null;
      case 'education':
        return section.length > 0 ? <EducationSection key={sectionId} items={section} /> : null;
      case 'skills':
        return section.length > 0 ? <SkillsSection key={sectionId} items={section} /> : null;
      case 'projects':
        return section.length > 0 ? <ProjectsSection key={sectionId} items={section} /> : null;
      case 'certifications':
        return section.length > 0 ? <CertificationsSection key={sectionId} items={section} /> : null;
      case 'awards':
        return section.length > 0 ? <AwardsSection key={sectionId} items={section} /> : null;
      case 'languages':
        return section.length > 0 ? <LanguagesSection key={sectionId} items={section} /> : null;
      default:
        return null;
    }
  };

  return (
    <div className={styles.resume}>
      <div className={styles.header}>
        <h1 className={styles.name}>{sections.personal?.name || 'Your Name'}</h1>
        <p className={styles.title}>{sections.personal?.title || 'Professional Title'}</p>
        <div className={styles.contact}>
          {sections.personal?.email && <span>{sections.personal.email}</span>}
          {sections.personal?.phone && <span>{sections.personal.phone}</span>}
          {sections.personal?.location && <span>{sections.personal.location}</span>}
          {sections.personal?.linkedin && <span>{sections.personal.linkedin}</span>}
        </div>
      </div>
      
      <div className={styles.content}>
        {sectionOrder.map(renderSection)}
      </div>
    </div>
  );
}

// Modern Template
function ModernTemplate({ data }) {
  const { sections, sectionOrder } = data;
  const personal = sections.personal || {};
  
  return (
    <div className={`${styles.resume} ${styles.modern}`}>
      <div className={styles.modernHeader}>
        <div className={styles.modernLeft}>
          <h1 className={styles.name}>{personal.name || 'Your Name'}</h1>
          <p className={styles.title}>{personal.title || 'Professional Title'}</p>
        </div>
        <div className={styles.modernContact}>
          {personal.email && <div>{personal.email}</div>}
          {personal.phone && <div>{personal.phone}</div>}
          {personal.location && <div>{personal.location}</div>}
          {personal.linkedin && <div>{personal.linkedin}</div>}
        </div>
      </div>
      
      <div className={styles.modernContent}>
        <div className={styles.content}>
          {sectionOrder.filter(id => id !== 'personal').map(sectionId => {
            const section = sections[sectionId];
            if (!section || section.visible === false) return null;
            
            switch (sectionId) {
              case 'summary':
                return section.summary ? <SummarySection key={sectionId} summary={section.summary} /> : null;
              case 'experience':
                return section.length > 0 ? <ExperienceSection key={sectionId} items={section} /> : null;
              case 'education':
                return section.length > 0 ? <EducationSection key={sectionId} items={section} /> : null;
              case 'projects':
                return section.length > 0 ? <ProjectsSection key={sectionId} items={section} /> : null;
              case 'certifications':
                return section.length > 0 ? <CertificationsSection key={sectionId} items={section} /> : null;
              case 'awards':
                return section.length > 0 ? <AwardsSection key={sectionId} items={section} /> : null;
              default:
                return null;
            }
          })}
        </div>
        <div className={styles.modernSidebar}>
          {sections.skills?.length > 0 && <SkillsSection items={sections.skills} />}
          {sections.languages?.length > 0 && <LanguagesSection items={sections.languages} />}
        </div>
      </div>
    </div>
  );
}

// Minimal Template
function MinimalTemplate({ data }) {
  const { sections, sectionOrder } = data;
  
  return (
    <div className={`${styles.resume} ${styles.minimal}`}>
      <div className={styles.minimalHeader}>
        <h1 className={styles.name}>{sections.personal?.name || 'Your Name'}</h1>
        <p className={styles.title}>{sections.personal?.title || 'Professional Title'}</p>
        <div className={styles.minimalContact}>
          {sections.personal?.email && <span>{sections.personal.email}</span>}
          {sections.personal?.phone && <span>{sections.personal.phone}</span>}
          {sections.personal?.location && <span>{sections.personal.location}</span>}
        </div>
      </div>
      
      <div className={styles.content}>
        {sectionOrder.filter(id => id !== 'personal').map(sectionId => {
          const section = sections[sectionId];
          if (!section || section.visible === false) return null;
          
          switch (sectionId) {
            case 'summary':
              return section.summary ? <SummarySection key={sectionId} summary={section.summary} /> : null;
            case 'experience':
              return section.length > 0 ? <ExperienceSection key={sectionId} items={section} minimal /> : null;
            case 'education':
              return section.length > 0 ? <EducationSection key={sectionId} items={section} minimal /> : null;
            case 'skills':
              return section.length > 0 ? <SkillsSection key={sectionId} items={section} minimal /> : null;
            case 'projects':
              return section.length > 0 ? <ProjectsSection key={sectionId} items={section} minimal /> : null;
            case 'certifications':
              return section.length > 0 ? <CertificationsSection key={sectionId} items={section} minimal /> : null;
            default:
              return null;
          }
        })}
      </div>
    </div>
  );
}

// Executive Template
function ExecutiveTemplate({ data }) {
  const { sections, sectionOrder } = data;
  const personal = sections.personal || {};
  
  return (
    <div className={`${styles.resume} ${styles.executive}`}>
      <div className={styles.execHeader}>
        <h1 className={styles.name}>{personal.name || 'Your Name'}</h1>
        <p className={styles.title}>{personal.title || 'Professional Title'}</p>
        <div className={styles.execContact}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.location && <span>{personal.location}</span>}
          {personal.linkedin && <span>{personal.linkedin}</span>}
        </div>
      </div>
      
      <div className={styles.content}>
        {sectionOrder.filter(id => id !== 'personal').map(sectionId => {
          const section = sections[sectionId];
          if (!section || section.visible === false) return null;
          
          switch (sectionId) {
            case 'summary':
              return section.summary ? <SummarySection key={sectionId} summary={section.summary} /> : null;
            case 'experience':
              return section.length > 0 ? <ExperienceSection key={sectionId} items={section} /> : null;
            case 'education':
              return section.length > 0 ? <EducationSection key={sectionId} items={section} /> : null;
            case 'skills':
              return section.length > 0 ? <SkillsSection key={sectionId} items={section} /> : null;
            case 'projects':
              return section.length > 0 ? <ProjectsSection key={sectionId} items={section} /> : null;
            case 'certifications':
              return section.length > 0 ? <CertificationsSection key={sectionId} items={section} /> : null;
            default:
              return null;
          }
        })}
      </div>
    </div>
  );
}

// Tech Template
function TechTemplate({ data }) {
  const { sections, sectionOrder } = data;
  
  return (
    <div className={`${styles.resume} ${styles.tech}`}>
      <div className={styles.techHeader}>
        <div className={styles.techLeft}>
          <h1 className={styles.name}>{sections.personal?.name || 'Your Name'}</h1>
          <p className={styles.title}>{sections.personal?.title || 'Professional Title'}</p>
          <div className={styles.techContact}>
            {sections.personal?.email && <span>{sections.personal.email}</span>}
            {sections.personal?.phone && <span>{sections.personal.phone}</span>}
            {sections.personal?.github && <span>{sections.personal.github}</span>}
            {sections.personal?.linkedin && <span>{sections.personal.linkedin}</span>}
          </div>
        </div>
        {sections.skills?.length > 0 && (
          <div className={styles.techSkills}>
            <h3>Technical Skills</h3>
            {sections.skills.map((cat, i) => (
              <div key={i} className={styles.techSkillCategory}>
                <strong>{cat.category}:</strong> {cat.skills.map(s => s.name).join(', ')}
              </div>
            ))}
          </div>
        )}
      </div>
      
      <div className={styles.content}>
        {sectionOrder.filter(id => !['personal', 'skills'].includes(id)).map(sectionId => {
          const section = sections[sectionId];
          if (!section || section.visible === false) return null;
          
          switch (sectionId) {
            case 'summary':
              return section.summary ? <SummarySection key={sectionId} summary={section.summary} /> : null;
            case 'experience':
              return section.length > 0 ? <ExperienceSection key={sectionId} items={section} /> : null;
            case 'education':
              return section.length > 0 ? <EducationSection key={sectionId} items={section} /> : null;
            case 'projects':
              return section.length > 0 ? <ProjectsSection key={sectionId} items={section} /> : null;
            case 'certifications':
              return section.length > 0 ? <CertificationsSection key={sectionId} items={section} /> : null;
            default:
              return null;
          }
        })}
      </div>
    </div>
  );
}

// Main Export
export function ResumePreview({ resume, template = 'classic' }) {
  const templates = {
    classic: ClassicTemplate,
    modern: ModernTemplate,
    minimal: MinimalTemplate,
    executive: ExecutiveTemplate,
    tech: TechTemplate
  };
  const Template = templates[template] || templates.classic;
  // Prepare data structure that templates expect
  const templateData = {
    sections: resume.data,
    sectionOrder: resume.sectionOrder
  };
  return <Template data={templateData} />;
}
