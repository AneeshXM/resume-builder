import { useState } from 'react';
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { Input } from '../Input';
import { Button } from '../Button';
import { generateId } from '../../utils/formatters';
import styles from './SectionEditor.module.css';

export function EducationEditor({ data = [], onChange }) {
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
      institution: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      gpa: '',
      honors: '',
      coursework: ''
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
                {item.degree || 'New Education'}
              </span>
              <span className={styles.itemSubtitle}>
                {item.institution || 'Click to edit'}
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
                    label="Institution"
                    value={item.institution}
                    onChange={e => handleUpdate(item.id, 'institution', e.target.value)}
                    placeholder="Stanford University"
                  />
                </div>
                <Input
                  label="Degree"
                  value={item.degree}
                  onChange={e => handleUpdate(item.id, 'degree', e.target.value)}
                  placeholder="Bachelor of Science"
                />
                <Input
                  label="Field of Study"
                  value={item.field}
                  onChange={e => handleUpdate(item.id, 'field', e.target.value)}
                  placeholder="Computer Science"
                />
                <Input
                  label="Start Date"
                  value={item.startDate}
                  onChange={e => handleUpdate(item.id, 'startDate', e.target.value)}
                  placeholder="Sep 2016"
                />
                <Input
                  label="End Date"
                  value={item.endDate}
                  onChange={e => handleUpdate(item.id, 'endDate', e.target.value)}
                  placeholder="Jun 2020"
                />
                <Input
                  label="GPA (Optional)"
                  value={item.gpa}
                  onChange={e => handleUpdate(item.id, 'gpa', e.target.value)}
                  placeholder="3.8/4.0"
                />
                <div className={styles.fullWidth}>
                  <Input
                    label="Honors (Optional)"
                    value={item.honors}
                    onChange={e => handleUpdate(item.id, 'honors', e.target.value)}
                    placeholder="Magna Cum Laude, Dean's List"
                  />
                </div>
                <div className={styles.fullWidth}>
                  <Input
                    label="Relevant Coursework"
                    value={item.coursework}
                    onChange={e => handleUpdate(item.id, 'coursework', e.target.value)}
                    placeholder="Data Structures, Algorithms, Machine Learning"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      ))}

      <Button variant="secondary" onClick={handleAdd}>
        <Plus size={16} />
        Add Education
      </Button>
    </div>
  );
}
