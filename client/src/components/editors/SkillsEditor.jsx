import { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { Input } from '../Input';
import { Button } from '../Button';
import { generateId } from '../../utils/formatters';
import styles from './SectionEditor.module.css';

const PROFICIENCY_LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

export function SkillsEditor({ data = [], onChange }) {
  const handleAdd = () => {
    onChange([...data, {
      id: generateId(),
      category: '',
      skills: []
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

  const handleSkillAdd = (id, skill) => {
    if (!skill.trim()) return;
    const category = data.find(c => c.id === id);
    if (category) {
      handleUpdate(id, 'skills', [...category.skills, { name: skill.trim(), level: 'Intermediate' }]);
    }
  };

  const handleSkillUpdate = (catId, skillIndex, field, value) => {
    const category = data.find(c => c.id === catId);
    if (category) {
      const newSkills = [...category.skills];
      newSkills[skillIndex] = { ...newSkills[skillIndex], [field]: value };
      handleUpdate(catId, 'skills', newSkills);
    }
  };

  const handleSkillDelete = (catId, skillIndex) => {
    const category = data.find(c => c.id === catId);
    if (category) {
      handleUpdate(catId, 'skills', category.skills.filter((_, i) => i !== skillIndex));
    }
  };

  const [newSkillInputs, setNewSkillInputs] = useState({});

  return (
    <div className={styles.listContainer}>
      {data.map((category) => (
        <div key={category.id} className={styles.listItem}>
          <div className={styles.itemContent}>
            <div className={styles.grid}>
              <div className={styles.fullWidth}>
                <Input
                  label="Category"
                  value={category.category}
                  onChange={e => handleUpdate(category.id, 'category', e.target.value)}
                  placeholder="e.g., Programming Languages, Frameworks, Tools"
                />
              </div>
            </div>
            
            <div style={{ marginTop: '16px' }}>
              <label style={{ fontSize: '14px', fontWeight: 500, marginBottom: '8px', display: 'block' }}>
                Skills
              </label>
              <div className={styles.proficiencyRow}>
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <select
                      value={skill.level}
                      onChange={e => handleSkillUpdate(category.id, skillIndex, 'level', e.target.value)}
                      style={{
                        padding: '4px 8px',
                        fontSize: '11px',
                        border: '1px solid var(--border)',
                        borderRadius: '4px',
                        backgroundColor: 'var(--bg-secondary)',
                        color: 'var(--text-secondary)',
                        cursor: 'pointer'
                      }}
                    >
                      {PROFICIENCY_LEVELS.map(level => (
                        <option key={level} value={level}>{level}</option>
                      ))}
                    </select>
                    <span style={{
                      padding: '4px 8px',
                      fontSize: '12px',
                      backgroundColor: 'var(--accent-light)',
                      color: 'var(--accent-primary)',
                      borderRadius: '4px'
                    }}>
                      {skill.name}
                    </span>
                    <button
                      onClick={() => handleSkillDelete(category.id, skillIndex)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '2px',
                        background: 'none',
                        border: 'none',
                        color: 'var(--text-muted)',
                        cursor: 'pointer'
                      }}
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
              
              <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                <Input
                  value={newSkillInputs[category.id] || ''}
                  onChange={e => setNewSkillInputs({ ...newSkillInputs, [category.id]: e.target.value })}
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleSkillAdd(category.id, newSkillInputs[category.id] || '');
                      setNewSkillInputs({ ...newSkillInputs, [category.id]: '' });
                    }
                  }}
                  placeholder="Type a skill and press Enter"
                  style={{ flex: 1 }}
                />
                <Button
                  variant="secondary"
                  size="small"
                  onClick={() => {
                    handleSkillAdd(category.id, newSkillInputs[category.id] || '');
                    setNewSkillInputs({ ...newSkillInputs, [category.id]: '' });
                  }}
                >
                  <Plus size={14} />
                </Button>
              </div>
            </div>
            
            <button
              onClick={() => handleDelete(category.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                marginTop: '16px',
                padding: '0',
                fontSize: '12px',
                color: 'var(--error)',
                background: 'none',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              <Trash2 size={14} />
              Remove Category
            </button>
          </div>
        </div>
      ))}

      <Button variant="secondary" onClick={handleAdd}>
        <Plus size={16} />
        Add Skill Category
      </Button>
    </div>
  );
}
