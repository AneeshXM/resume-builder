import { useState } from 'react';
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { Input, Textarea } from '../Input';
import { Button } from '../Button';
import { generateId } from '../../utils/formatters';
import styles from './SectionEditor.module.css';

export function ProjectsEditor({ data = [], onChange }) {
  const [expandedItems, setExpandedItems] = useState(new Set());

  const toggleExpanded = (id) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  const handleAdd = () => {
    const newItem = {
      id: generateId(),
      name: '',
      description: '',
      technologies: '',
      link: '',
      startDate: '',
      endDate: '',
      highlights: ''
    };
    onChange([...data, newItem]);
    setExpandedItems(new Set([...expandedItems, newItem.id]));
  };

  const handleUpdate = (id, field, value) => {
    onChange(data.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const handleDelete = (id) => {
    onChange(data.filter(item => item.id !== id));
    const newExpanded = new Set(expandedItems);
    newExpanded.delete(id);
    setExpandedItems(newExpanded);
  };

  return (
    <div className={styles.listContainer}>
      {data.map((item) => (
        <div key={item.id} className={styles.listItem}>
          <div 
            className={styles.itemHeader}
            onClick={() => toggleExpanded(item.id)}
          >
            <div className={styles.itemPreview}>
              <span className={styles.itemTitle}>
                {item.name || 'New Project'}
              </span>
              <span className={styles.itemSubtitle}>
                {item.technologies || 'Click to edit'}
              </span>
            </div>
            <div className={styles.itemActions}>
              <button 
                className={styles.expandButton}
                onClick={(e) => { e.stopPropagation(); toggleExpanded(item.id); }}
              >
                {expandedItems.has(item.id) ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
              <button 
                className={styles.deleteButton}
                onClick={(e) => { e.stopPropagation(); handleDelete(item.id); }}
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>

          {expandedItems.has(item.id) && (
            <div className={styles.itemContent}>
              <div className={styles.grid}>
                <div className={styles.fullWidth}>
                  <Input
                    label="Project Name"
                    value={item.name}
                    onChange={e => handleUpdate(item.id, 'name', e.target.value)}
                    placeholder="E-commerce Platform"
                  />
                </div>
                <div className={styles.fullWidth}>
                  <Textarea
                    label="Description"
                    value={item.description}
                    onChange={e => handleUpdate(item.id, 'description', e.target.value)}
                    placeholder="Built a full-stack e-commerce platform with React and Node.js..."
                    maxLength={500}
                  />
                </div>
                <div className={styles.fullWidth}>
                  <Input
                    label="Technologies Used"
                    value={item.technologies}
                    onChange={e => handleUpdate(item.id, 'technologies', e.target.value)}
                    placeholder="React, Node.js, PostgreSQL, AWS"
                  />
                </div>
                <Input
                  label="Project Link"
                  value={item.link}
                  onChange={e => handleUpdate(item.id, 'link', e.target.value)}
                  placeholder="https://github.com/username/project"
                />
                <Input
                  label="Live Demo"
                  value={item.demo}
                  onChange={e => handleUpdate(item.id, 'demo', e.target.value)}
                  placeholder="https://project-demo.com"
                />
                <Input
                  label="Start Date"
                  value={item.startDate}
                  onChange={e => handleUpdate(item.id, 'startDate', e.target.value)}
                  placeholder="Jan 2023"
                />
                <Input
                  label="End Date"
                  value={item.endDate}
                  onChange={e => handleUpdate(item.id, 'endDate', e.target.value)}
                  placeholder="Mar 2023"
                />
                <div className={styles.fullWidth}>
                  <Textarea
                    label="Key Highlights"
                    value={item.highlights}
                    onChange={e => handleUpdate(item.id, 'highlights', e.target.value)}
                    placeholder="- Increased page load speed by 50%&#10;- Implemented secure payment processing&#10;- Deployed on AWS with CI/CD pipeline"
                    maxLength={500}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      ))}

      <Button variant="secondary" onClick={handleAdd}>
        <Plus size={16} />
        Add Project
      </Button>
    </div>
  );
}
