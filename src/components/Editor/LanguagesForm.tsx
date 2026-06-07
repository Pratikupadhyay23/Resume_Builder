import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { Language } from '../../types/resume';
import { Plus, Trash2, Languages } from 'lucide-react';

const proficiencies = [
  'Native / Bilingual',
  'Fluent',
  'Professional Working',
  'Conversational',
  'Intermediate',
  'Elementary',
  'Beginner',
];

export const LanguagesForm: React.FC = () => {
  const { resumeData, addLanguage, updateLanguage, deleteLanguage } = useResume();

  const handleTextChange = (id: string, name: keyof Language, value: string) => {
    updateLanguage(id, { [name]: value });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
      {resumeData.languages.map((lang) => (
        <div key={lang.id} className="list-item-card" style={{ padding: '0.85rem' }}>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', color: 'var(--text-muted)' }}>
              <Languages size={16} />
            </div>
            <input 
              type="text" 
              value={lang.name} 
              onChange={(e) => handleTextChange(lang.id, 'name', e.target.value)} 
              placeholder="e.g. English" 
              className="form-input" 
              style={{ flex: 1, padding: '0.45rem 0.65rem', fontSize: '0.85rem' }}
            />
            <select 
              value={lang.proficiency} 
              onChange={(e) => handleTextChange(lang.id, 'proficiency', e.target.value)} 
              className="form-input"
              style={{ width: '160px', padding: '0.45rem 0.65rem', fontSize: '0.85rem' }}
            >
              {proficiencies.map((prof) => (
                <option key={prof} value={prof}>{prof}</option>
              ))}
            </select>
            <button 
              className="btn btn-danger btn-icon" 
              style={{ width: '28px', height: '28px' }}
              onClick={() => deleteLanguage(lang.id)}
            >
              <Trash2 size={12} />
            </button>
          </div>
        </div>
      ))}

      <button className="btn btn-secondary" onClick={addLanguage} style={{ width: '100%', marginTop: '0.25rem' }}>
        <Plus size={16} /> Add Language
      </button>
    </div>
  );
};
