import { createContext, useContext, useState, useCallback, useRef } from 'react';
import { api } from '../services/api';

const ResumeContext = createContext(null);

export function ResumeProvider({ children }) {
  const [currentResume, setCurrentResume] = useState(null);
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saveStatus, setSaveStatus] = useState('saved');
  const saveTimeoutRef = useRef(null);

  const fetchResumes = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.get('/resumes');
      setResumes(response.data.resumes);
    } catch (err) {
      console.error('Failed to fetch resumes:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchResume = useCallback(async (id) => {
    try {
      setLoading(true);
      const response = await api.get(`/resumes/${id}`);
      setCurrentResume(response.data.resume);
      return response.data.resume;
    } catch (err) {
      console.error('Failed to fetch resume:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const createResume = useCallback(async (title, template) => {
    try {
      setLoading(true);
      const response = await api.post('/resumes', { title, template });
      const newResume = response.data.resume;
      setResumes(prev => [newResume, ...prev]);
      setCurrentResume(newResume);
      return newResume;
    } catch (err) {
      console.error('Failed to create resume:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateResume = useCallback(async (id, updates) => {
    try {
      const response = await api.put(`/resumes/${id}`, updates);
      const updatedResume = response.data.resume;
      setCurrentResume(updatedResume);
      setResumes(prev => prev.map(r => r.id === id ? { ...r, ...updatedResume } : r));
      return updatedResume;
    } catch (err) {
      console.error('Failed to update resume:', err);
      throw err;
    }
  }, []);

  const autosave = useCallback((id, updates) => {
    setSaveStatus('saving');
    
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    saveTimeoutRef.current = setTimeout(async () => {
      try {
        await updateResume(id, updates);
        setSaveStatus('saved');
      } catch (err) {
        setSaveStatus('error');
        console.error('Autosave failed:', err);
      }
    }, 2000);
  }, [updateResume]);

  const deleteResume = useCallback(async (id) => {
    try {
      await api.delete(`/resumes/${id}`);
      setResumes(prev => prev.filter(r => r.id !== id));
      if (currentResume?.id === id) {
        setCurrentResume(null);
      }
    } catch (err) {
      console.error('Failed to delete resume:', err);
      throw err;
    }
  }, [currentResume]);

  const duplicateResume = useCallback(async (id) => {
    try {
      setLoading(true);
      const response = await api.post(`/resumes/${id}/duplicate`);
      const newResume = response.data.resume;
      setResumes(prev => [newResume, ...prev]);
      return newResume;
    } catch (err) {
      console.error('Failed to duplicate resume:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <ResumeContext.Provider value={{
      currentResume,
      resumes,
      loading,
      saveStatus,
      fetchResumes,
      fetchResume,
      createResume,
      updateResume,
      autosave,
      deleteResume,
      duplicateResume,
      setCurrentResume
    }}>
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
}
