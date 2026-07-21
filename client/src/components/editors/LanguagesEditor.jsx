import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Input } from '../Input';
import { Button } from '../Button';
import { generateId } from '../../utils/formatters';
import styles from './SectionEditor.module.css';

const PROFICIENCY_LEVELS = ['Native', 'Fluent', 'Advanced', 'Intermediate', 'Basic'];

export function LanguagesEditor({ data = [], onChange }) {
  const handleAdd = () => {
    onChange([...data, {
      id: generateId(),
      language: '',
      proficiency: 'Fluent'
    }]);
  };

  const handleUpdate = (id, field, value) => {
    onChange(data.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const handleDelete = (id) => {
    onChange(data.filter(item => item.id !== id));
  };

  return (
    <div className={styles.listContainer}>
      {data.map((item) => (
        <div key={item.id} className={styles.listItem}>
          <div className={styles.itemContent}>
            <div className={styles.grid}>
              <Input
                label="Language"
                value={item.language}
                onChange={e => handleUpdate(item.id, 'language', e.target.value)}
                placeholder="English"
              />
              <div>
                <label style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '6px', display: 'block' }}>
                  Proficiency
                </label>
                <select
                  value={item.proficiency}
                  onChange={e => handleUpdate(item.id, 'proficiency', e.target.value)}
                  style={{
                    width: '100%',
                    height: '40px',
                    padding: '0 12px',
                    fontSize: '14px',
                    color: 'var(--text-primary)',
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-sm)',
                    cursor: 'pointer'
                  }}
                >
                  {PROFICIENCY_LEVELS.map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>
              <button
                onClick={() => handleDelete(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  alignSelf: 'flex-end',
                  padding: '8px 12px',
                  fontSize: '12px',
                  color: 'var(--error)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                <Trash2 size={14} />
                Remove
              </button>
            </div>
          </div>
        </div>
      ))}

      <Button variant="secondary" onClick={handleAdd}>
        <Plus size={16} />
        Add Language
      </Button>
    </div>
  );
}
