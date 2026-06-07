import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import { Education } from '../../types/resume';
import { Plus, Trash2, Calendar, MapPin, GraduationCap, ChevronDown, ChevronUp } from 'lucide-react';

export const EducationForm: React.FC = () => {
  const { resumeData, addEducation, updateEducation, deleteEducation } = useResume();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  const handleTextChange = (id: string, name: keyof Education, value: any) => {
    updateEducation(id, { [name]: value });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
      {resumeData.education.map((edu) => {
        const isExpanded = expandedId === edu.id;
        return (
          <div key={edu.id} className="list-item-card">
            <div className="list-item-header" onClick={() => toggleExpand(edu.id)}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <GraduationCap size={16} style={{ color: 'var(--text-muted)' }} />
                <div>
                  <div className="list-item-title">
                    {edu.degree || 'Degree / Diploma'}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {edu.school || 'School'} {edu.startDate ? `(${edu.startDate})` : ''}
                  </div>
                </div>
              </div>
              <div className="list-item-actions" onClick={(e) => e.stopPropagation()}>
                <button 
                  className="btn btn-secondary btn-icon" 
                  style={{ width: '28px', height: '28px', border: 'none' }}
                  onClick={() => toggleExpand(edu.id)}
                >
                  {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
                <button 
                  className="btn btn-danger btn-icon" 
                  style={{ width: '28px', height: '28px' }}
                  onClick={() => deleteEducation(edu.id)}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>

            {isExpanded && (
              <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem', marginTop: '0.5rem' }}>
                <div className="row">
                  <div className="form-group">
                    <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <GraduationCap size={12} /> Degree / Program
                    </label>
                    <input 
                      type="text" 
                      value={edu.degree} 
                      onChange={(e) => handleTextChange(edu.id, 'degree', e.target.value)} 
                      placeholder="e.g. B.S. in Computer Science" 
                      className="form-input" 
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">School / Institution</label>
                    <input 
                      type="text" 
                      value={edu.school} 
                      onChange={(e) => handleTextChange(edu.id, 'school', e.target.value)} 
                      placeholder="e.g. Stanford University" 
                      className="form-input" 
                    />
                  </div>
                </div>

                <div className="row">
                  <div className="form-group">
                    <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <MapPin size={12} /> Location
                    </label>
                    <input 
                      type="text" 
                      value={edu.location} 
                      onChange={(e) => handleTextChange(edu.id, 'location', e.target.value)} 
                      placeholder="e.g. Stanford, CA" 
                      className="form-input" 
                    />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-end', paddingBottom: '0.75rem' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.85rem' }}>
                      <input 
                        type="checkbox" 
                        checked={edu.current} 
                        onChange={(e) => handleTextChange(edu.id, 'current', e.target.checked)} 
                        style={{ width: '16px', height: '16px' }}
                      />
                      I currently study here
                    </label>
                  </div>
                </div>

                <div className="row">
                  <div className="form-group">
                    <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Calendar size={12} /> Start Date
                    </label>
                    <input 
                      type="month" 
                      value={edu.startDate} 
                      onChange={(e) => handleTextChange(edu.id, 'startDate', e.target.value)} 
                      className="form-input" 
                    />
                  </div>
                  {!edu.current && (
                    <div className="form-group">
                      <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Calendar size={12} /> End Date
                      </label>
                      <input 
                        type="month" 
                        value={edu.endDate} 
                        onChange={(e) => handleTextChange(edu.id, 'endDate', e.target.value)} 
                        className="form-input" 
                      />
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Description (GPA, honors, course emphasis)</label>
                  <textarea 
                    value={edu.description} 
                    onChange={(e) => handleTextChange(edu.id, 'description', e.target.value)} 
                    placeholder="e.g. Graduated with Honors. GPA 3.8/4.0. Emphasis in..." 
                    className="form-input form-textarea" 
                  />
                </div>
              </div>
            )}
          </div>
        );
      })}

      <button className="btn btn-secondary" onClick={addEducation} style={{ width: '100%', marginTop: '0.25rem' }}>
        <Plus size={16} /> Add Education
      </button>
    </div>
  );
};
