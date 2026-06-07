import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { Skill } from '../../types/resume';
import { Plus, Trash2, Cpu } from 'lucide-react';

export const SkillsForm: React.FC = () => {
  const { resumeData, addSkill, updateSkill, deleteSkill } = useResume();

  const handleTextChange = (id: string, name: keyof Skill, value: any) => {
    updateSkill(id, { [name]: value });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
      {resumeData.skills.map((skill) => (
        <div key={skill.id} className="list-item-card" style={{ padding: '0.85rem' }}>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', color: 'var(--text-muted)' }}>
              <Cpu size={16} />
            </div>
            <div style={{ flex: '1 1 180px', display: 'flex', gap: '0.5rem' }}>
              <input 
                type="text" 
                value={skill.name} 
                onChange={(e) => handleTextChange(skill.id, 'name', e.target.value)} 
                placeholder="Skill Name (e.g. React)" 
                className="form-input" 
                style={{ flex: 1, padding: '0.45rem 0.65rem', fontSize: '0.85rem' }}
              />
              <input 
                type="text" 
                value={skill.category} 
                onChange={(e) => handleTextChange(skill.id, 'category', e.target.value)} 
                placeholder="Category (e.g. Frontend)" 
                className="form-input" 
                style={{ width: '110px', padding: '0.45rem 0.65rem', fontSize: '0.85rem' }}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '130px' }}>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={skill.level} 
                onChange={(e) => handleTextChange(skill.id, 'level', parseInt(e.target.value))} 
                className="slider-input" 
              />
              <span style={{ fontSize: '0.75rem', minWidth: '28px', textAlign: 'right', fontWeight: 'bold' }}>
                {skill.level}%
              </span>
            </div>
            <button 
              className="btn btn-danger btn-icon" 
              style={{ width: '28px', height: '28px' }}
              onClick={() => deleteSkill(skill.id)}
            >
              <Trash2 size={12} />
            </button>
          </div>
        </div>
      ))}

      <button className="btn btn-secondary" onClick={addSkill} style={{ width: '100%', marginTop: '0.25rem' }}>
        <Plus size={16} /> Add Skill
      </button>
    </div>
  );
};
