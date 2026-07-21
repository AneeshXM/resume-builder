import { v4 as uuidv4 } from 'uuid';
import db from '../db/index.js';

const DEFAULT_SECTIONS = {
  personal: {
    name: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    github: '',
    website: '',
    summary: ''
  },
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  awards: [],
  languages: []
};

const DEFAULT_SECTION_ORDER = ['personal', 'summary', 'experience', 'education', 'skills', 'projects', 'certifications'];

export function getResumes(req, res) {
  try {
    const resumes = db.prepare(`
      SELECT id, title, template, created_at, updated_at 
      FROM resumes 
      WHERE user_id = ? 
      ORDER BY updated_at DESC
    `).all(req.user.id);

    res.json({ resumes });
  } catch (error) {
    console.error('Get resumes error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export function getResume(req, res) {
  try {
    const resume = db.prepare(`
      SELECT * FROM resumes WHERE id = ? AND user_id = ?
    `).get(req.params.id, req.user.id);

    if (!resume) {
      return res.status(404).json({ error: 'Resume not found' });
    }

    res.json({
      resume: {
        ...resume,
        data: JSON.parse(resume.data),
        sectionOrder: JSON.parse(resume.section_order)
      }
    });
  } catch (error) {
    console.error('Get resume error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export function createResume(req, res) {
  try {
    const { title = 'Untitled Resume', template = 'classic' } = req.body;
    const resumeId = uuidv4();

    db.prepare(`
      INSERT INTO resumes (id, user_id, title, template, data, section_order)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      resumeId,
      req.user.id,
      title,
      template,
      JSON.stringify(DEFAULT_SECTIONS),
      JSON.stringify(DEFAULT_SECTION_ORDER)
    );

    const resume = db.prepare('SELECT * FROM resumes WHERE id = ?').get(resumeId);

    res.status(201).json({
      resume: {
        ...resume,
        data: JSON.parse(resume.data),
        sectionOrder: JSON.parse(resume.section_order)
      }
    });
  } catch (error) {
    console.error('Create resume error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export function updateResume(req, res) {
  try {
    const resume = db.prepare('SELECT * FROM resumes WHERE id = ? AND user_id = ?')
      .get(req.params.id, req.user.id);

    if (!resume) {
      return res.status(404).json({ error: 'Resume not found' });
    }

    const { title, template, data, sectionOrder } = req.body;

    const updates = [];
    const values = [];

    if (title !== undefined) {
      updates.push('title = ?');
      values.push(title);
    }

    if (template !== undefined) {
      updates.push('template = ?');
      values.push(template);
    }

    if (data !== undefined) {
      updates.push('data = ?');
      values.push(JSON.stringify(data));
    }

    if (sectionOrder !== undefined) {
      updates.push('section_order = ?');
      values.push(JSON.stringify(sectionOrder));
    }

    updates.push("updated_at = datetime('now')");
    values.push(req.params.id);

    db.prepare(`UPDATE resumes SET ${updates.join(', ')} WHERE id = ?`).run(...values);

    const updated = db.prepare('SELECT * FROM resumes WHERE id = ?').get(req.params.id);

    res.json({
      resume: {
        ...updated,
        data: JSON.parse(updated.data),
        sectionOrder: JSON.parse(updated.section_order)
      }
    });
  } catch (error) {
    console.error('Update resume error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export function deleteResume(req, res) {
  try {
    const resume = db.prepare('SELECT * FROM resumes WHERE id = ? AND user_id = ?')
      .get(req.params.id, req.user.id);

    if (!resume) {
      return res.status(404).json({ error: 'Resume not found' });
    }

    db.prepare('DELETE FROM resumes WHERE id = ?').run(req.params.id);

    res.json({ message: 'Resume deleted successfully' });
  } catch (error) {
    console.error('Delete resume error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export function duplicateResume(req, res) {
  try {
    const resume = db.prepare('SELECT * FROM resumes WHERE id = ? AND user_id = ?')
      .get(req.params.id, req.user.id);

    if (!resume) {
      return res.status(404).json({ error: 'Resume not found' });
    }

    const newId = uuidv4();
    const newTitle = `${resume.title} (Copy)`;

    db.prepare(`
      INSERT INTO resumes (id, user_id, title, template, data, section_order)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      newId,
      req.user.id,
      newTitle,
      resume.template,
      resume.data,
      resume.section_order
    );

    const newResume = db.prepare('SELECT * FROM resumes WHERE id = ?').get(newId);

    res.status(201).json({
      resume: {
        ...newResume,
        data: JSON.parse(newResume.data),
        sectionOrder: JSON.parse(newResume.section_order)
      }
    });
  } catch (error) {
    console.error('Duplicate resume error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
