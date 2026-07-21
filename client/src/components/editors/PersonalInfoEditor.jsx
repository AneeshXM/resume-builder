import { Input, Textarea } from '../Input';
import styles from './SectionEditor.module.css';

export function PersonalInfoEditor({ data, onChange }) {
  const handleChange = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className={styles.grid}>
      <Input
        label="Full Name"
        value={data.name || ''}
        onChange={e => handleChange('name', e.target.value)}
        placeholder="John Doe"
      />
      <Input
        label="Professional Title"
        value={data.title || ''}
        onChange={e => handleChange('title', e.target.value)}
        placeholder="Software Engineer"
      />
      <Input
        label="Email"
        type="email"
        value={data.email || ''}
        onChange={e => handleChange('email', e.target.value)}
        placeholder="john@example.com"
      />
      <Input
        label="Phone"
        value={data.phone || ''}
        onChange={e => handleChange('phone', e.target.value)}
        placeholder="+1 (555) 123-4567"
      />
      <Input
        label="Location"
        value={data.location || ''}
        onChange={e => handleChange('location', e.target.value)}
        placeholder="San Francisco, CA"
      />
      <Input
        label="LinkedIn"
        value={data.linkedin || ''}
        onChange={e => handleChange('linkedin', e.target.value)}
        placeholder="linkedin.com/in/johndoe"
      />
      <Input
        label="GitHub"
        value={data.github || ''}
        onChange={e => handleChange('github', e.target.value)}
        placeholder="github.com/johndoe"
      />
      <Input
        label="Website"
        value={data.website || ''}
        onChange={e => handleChange('website', e.target.value)}
        placeholder="johndoe.com"
      />
      <div className={styles.fullWidth}>
        <Textarea
          label="Professional Summary"
          value={data.summary || ''}
          onChange={e => handleChange('summary', e.target.value)}
          placeholder="A brief summary of your professional background, key skills, and career objectives..."
          maxLength={500}
        />
      </div>
    </div>
  );
}
