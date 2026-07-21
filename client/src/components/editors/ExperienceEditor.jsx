import { useState } from 'react';
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { Input, Textarea } from '../Input';
import { Button } from '../Button';
import { generateId } from '../../utils/formatters';
import styles from './SectionEditor.module.css';

export function ExperienceEditor({ data = [], onChange }) {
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
      company: '',
      title: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ''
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
                {item.title || 'New Experience'}
              </span>
              <span className={styles.itemSubtitle}>
                {item.company && item.location 
                  ? `${item.company} • ${item.location}` 
                  : item.company || item.location || 'Click to edit'}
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
                <Input
                  label="Job Title"
                  value={item.title}
                  onChange={e => handleUpdate(item.id, 'title', e.target.value)}
                  placeholder="Software Engineer"
                />
                <Input
                  label="Company"
                  value={item.company}
                  onChange={e => handleUpdate(item.id, 'company', e.target.value)}
                  placeholder="Acme Inc."
                />
                <Input
                  label="Location"
                  value={item.location}
                  onChange={e => handleUpdate(item.id, 'location', e.target.value)}
                  placeholder="San Francisco, CA"
                />
                <div className={styles.dateRow}>
                  <Input
                    label="Start Date"
                    value={item.startDate}
                    onChange={e => handleUpdate(item.id, 'startDate', e.target.value)}
                    placeholder="Jan 2020"
                  />
                  <Input
                    label="End Date"
                    value={item.endDate}
                    onChange={e => handleUpdate(item.id, 'endDate', e.target.value)}
                    placeholder="Present"
                    disabled={item.current}
                  />
                </div>
                <div className={styles.checkboxRow}>
                  <input
                    type="checkbox"
                    id={`current-${item.id}`}
                    checked={item.current}
                    onChange={e => handleUpdate(item.id, 'current', e.target.checked)}
                  />
                  <label htmlFor={`current-${item.id}`}>Currently working here</label>
                </div>
                <div className={styles.fullWidth}>
                  <Textarea
                    label="Description"
                    value={item.description}
                    onChange={e => handleUpdate(item.id, 'description', e.target.value)}
                    placeholder="- Led development of new features&#10;- Improved system performance by 40%&#10;- Mentored junior developers"
                    maxLength={1000}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      ))}

      <Button variant="secondary" onClick={handleAdd}>
        <Plus size={16} />
        Add Experience
      </Button>
    </div>
  );
}
