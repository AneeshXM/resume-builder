import { 
  DndContext, 
  closestCenter, 
  KeyboardSensor, 
  PointerSensor, 
  useSensor, 
  useSensors 
} from '@dnd-kit/core';
import { 
  SortableContext, 
  sortableKeyboardCoordinates, 
  verticalListSortingStrategy 
} from '@dnd-kit/sortable';
import { 
  User, Briefcase, GraduationCap, Wrench, FolderGit2, Award, Globe,
  LayoutList, ChevronDown, Eye, EyeOff, Lightbulb, GripVertical
} from 'lucide-react';
import { SortableSectionItem } from './SortableSectionItem';
import styles from './SectionList.module.css';

const SECTION_CONFIG = {
  personal: { label: 'Personal Info', icon: User },
  summary: { label: 'Summary', icon: LayoutList },
  experience: { label: 'Experience', icon: Briefcase },
  education: { label: 'Education', icon: GraduationCap },
  skills: { label: 'Skills', icon: Wrench },
  projects: { label: 'Projects', icon: FolderGit2 },
  certifications: { label: 'Certifications', icon: Award },
  awards: { label: 'Awards', icon: Award },
  languages: { label: 'Languages', icon: Globe }
};

export function SectionList({ 
  sections, 
  sectionOrder, 
  onReorder, 
  onToggleSection,
  onOpenAISuggestions,
  aiEnabled 
}) {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 }
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    
    if (over && active.id !== over.id) {
      const oldIndex = sectionOrder.indexOf(active.id);
      const newIndex = sectionOrder.indexOf(over.id);
      
      const newOrder = [...sectionOrder];
      newOrder.splice(oldIndex, 1);
      newOrder.splice(newIndex, 0, active.id);
      
      onReorder(newOrder);
    }
  };

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Sections</h3>
      <p className={styles.hint}>Drag to reorder sections in your resume</p>
      
      <DndContext 
        sensors={sensors} 
        collisionDetection={closestCenter} 
        onDragEnd={handleDragEnd}
      >
        <SortableContext 
          items={sectionOrder} 
          strategy={verticalListSortingStrategy}
        >
          <div className={styles.list}>
            {sectionOrder.map((sectionId) => {
              const config = SECTION_CONFIG[sectionId] || { label: sectionId, icon: LayoutList };
              const Icon = config.icon;
              const section = sections[sectionId];
              const isVisible = section?.visible !== false;
              const hasContent = sectionId === 'personal' 
                ? section?.name 
                : Array.isArray(section) && section.length > 0;

              return (
                <SortableSectionItem
                  key={sectionId}
                  id={sectionId}
                  icon={<Icon size={18} />}
                  title={config.label}
                  visible={isVisible}
                  hasContent={hasContent}
                  onToggle={() => onToggleSection(sectionId, !isVisible)}
                  onAISuggestions={() => onOpenAISuggestions(sectionId)}
                  aiEnabled={aiEnabled}
                />
              );
            })}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
