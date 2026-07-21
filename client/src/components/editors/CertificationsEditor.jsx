import { useState } from 'react';
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { Input } from '../Input';
import { Button } from '../Button';
import { generateId } from '../../utils/formatters';
import styles from './SectionEditor.module.css';

export function CertificationsEditor({ data = [], onChange }) {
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
      issuer: '',
      date: '',
      expiration: '',
      credentialId: '',
      url: ''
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
                {item.name || 'New Certification'}
              </span>
              <span className={styles.itemSubtitle}>
                {item.issuer || 'Click to edit'}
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
                    label="Certification Name"
                    value={item.name}
                    onChange={e => handleUpdate(item.id, 'name', e.target.value)}
                    placeholder="AWS Solutions Architect"
                  />
                </div>
                <Input
                  label="Issuing Organization"
                  value={item.issuer}
                  onChange={e => handleUpdate(item.id, 'issuer', e.target.value)}
                  placeholder="Amazon Web Services"
                />
                <Input
                  label="Date Issued"
                  value={item.date}
                  onChange={e => handleUpdate(item.id, 'date', e.target.value)}
                  placeholder="Jan 2023"
                />
                <Input
                  label="Expiration Date"
                  value={item.expiration}
                  onChange={e => handleUpdate(item.id, 'expiration', e.target.value)}
                  placeholder="Jan 2026 (or N/A)"
                />
                <Input
                  label="Credential ID"
                  value={item.credentialId}
                  onChange={e => handleUpdate(item.id, 'credentialId', e.target.value)}
                  placeholder="ABC123XYZ"
                />
                <div className={styles.fullWidth}>
                  <Input
                    label="Credential URL"
                    value={item.url}
                    onChange={e => handleUpdate(item.id, 'url', e.target.value)}
                    placeholder="https://credentials.example.com/abc123"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      ))}

      <Button variant="secondary" onClick={handleAdd}>
        <Plus size={16} />
        Add Certification
      </Button>
    </div>
  );
}
