import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import { WorkExperience } from '../../types/resume';
import { Plus, Trash2, Calendar, MapPin, Building, Briefcase, ChevronDown, ChevronUp } from 'lucide-react';

export const ExperienceForm: React.FC = () => {
  const { resumeData, addWorkExperience, updateWorkExperience, deleteWorkExperience } = useResume();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  const handleTextChange = (id: string, name: keyof WorkExperience, value: any) => {
    updateWorkExperience(id, { [name]: value });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
      {resumeData.workExperience.map((exp) => {
        const isExpanded = expandedId === exp.id;
        return (
          <div key={exp.id} className="list-item-card">
            <div className="list-item-header" onClick={() => toggleExpand(exp.id)}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Briefcase size={16} style={{ color: 'var(--text-muted)' }} />
                <div>
                  <div className="list-item-title">
                    {exp.position || 'Position Title'}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {exp.company || 'Company'} {exp.startDate ? `(${exp.startDate})` : ''}
                  </div>
                </div>
              </div>
              <div className="list-item-actions" onClick={(e) => e.stopPropagation()}>
                <button 
                  className="btn btn-secondary btn-icon" 
                  style={{ width: '28px', height: '28px', border: 'none' }}
                  onClick={() => toggleExpand(exp.id)}
                >
                  {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
                <button 
                  className="btn btn-danger btn-icon" 
                  style={{ width: '28px', height: '28px' }}
                  onClick={() => deleteWorkExperience(exp.id)}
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
                      <Briefcase size={12} /> Job Title
                    </label>
                    <input 
                      type="text" 
                      value={exp.position} 
                      onChange={(e) => handleTextChange(exp.id, 'position', e.target.value)} 
                      placeholder="e.g. Software Engineer" 
                      className="form-input" 
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Building size={12} /> Company
                    </label>
                    <input 
                      type="text" 
                      value={exp.company} 
                      onChange={(e) => handleTextChange(exp.id, 'company', e.target.value)} 
                      placeholder="e.g. Google Inc." 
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
                      value={exp.location} 
                      onChange={(e) => handleTextChange(exp.id, 'location', e.target.value)} 
                      placeholder="e.g. Mountain View, CA" 
                      className="form-input" 
                    />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-end', paddingBottom: '0.75rem' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.85rem' }}>
                      <input 
                        type="checkbox" 
                        checked={exp.current} 
                        onChange={(e) => handleTextChange(exp.id, 'current', e.target.checked)} 
                        style={{ width: '16px', height: '16px' }}
                      />
                      I currently work here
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
                      value={exp.startDate} 
                      onChange={(e) => handleTextChange(exp.id, 'startDate', e.target.value)} 
                      className="form-input" 
                    />
                  </div>
                  {!exp.current && (
                    <div className="form-group">
                      <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Calendar size={12} /> End Date
                      </label>
                      <input 
                        type="month" 
                        value={exp.endDate} 
                        onChange={(e) => handleTextChange(exp.id, 'endDate', e.target.value)} 
                        className="form-input" 
                      />
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Description / Achievements</label>
                  <textarea 
                    value={exp.description} 
                    onChange={(e) => handleTextChange(exp.id, 'description', e.target.value)} 
                    placeholder="Enter achievements (one per line starting with • or bullet list for best layout)" 
                    className="form-input form-textarea" 
                  />
                </div>
              </div>
            )}
          </div>
        );
      })}

      <button className="btn btn-secondary" onClick={addWorkExperience} style={{ width: '100%', marginTop: '0.25rem' }}>
        <Plus size={16} /> Add Experience
      </button>
    </div>
  );
};
