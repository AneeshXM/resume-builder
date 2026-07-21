import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Eye, EyeOff, Lightbulb } from 'lucide-react';
import styles from './SortableSectionItem.module.css';

export function SortableSectionItem({
  id,
  icon,
  title,
  visible,
  hasContent,
  onToggle,
  onAISuggestions,
  aiEnabled
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 1000 : 1
  };

  return (
    <div 
      ref={setNodeRef}
      style={style}
      className={`${styles.item} ${isDragging ? styles.dragging : ''}`}
    >
      <button 
        className={styles.dragHandle}
        {...attributes}
        {...listeners}
      >
        <GripVertical size={16} />
      </button>
      
      <div className={styles.icon}>{icon}</div>
      
      <span className={`${styles.title} ${hasContent ? styles.hasContent : ''}`}>
        {title}
      </span>

      <div className={styles.actions}>
        {aiEnabled && (
          <button 
            className={styles.actionButton}
            onClick={onAISuggestions}
            title="AI Suggestions"
          >
            <Lightbulb size={16} />
          </button>
        )}
        
        <button 
          className={`${styles.actionButton} ${!visible ? styles.inactive : ''}`}
          onClick={onToggle}
          title={visible ? 'Hide section' : 'Show section'}
        >
          {visible ? <Eye size={16} /> : <EyeOff size={16} />}
        </button>
      </div>
    </div>
  );
}
