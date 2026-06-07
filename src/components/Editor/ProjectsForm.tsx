import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import { Project } from '../../types/resume';
import { Plus, Trash2, FolderGit2, Link2, Settings2, ChevronDown, ChevronUp } from 'lucide-react';

export const ProjectsForm: React.FC = () => {
  const { resumeData, addProject, updateProject, deleteProject } = useResume();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  const handleTextChange = (id: string, name: keyof Project, value: string) => {
    updateProject(id, { [name]: value });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
      {resumeData.projects.map((proj) => {
        const isExpanded = expandedId === proj.id;
        return (
          <div key={proj.id} className="list-item-card">
            <div className="list-item-header" onClick={() => toggleExpand(proj.id)}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FolderGit2 size={16} style={{ color: 'var(--text-muted)' }} />
                <div>
                  <div className="list-item-title">
                    {proj.name || 'Project Name'}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {proj.technologies || 'No technologies listed'}
                  </div>
                </div>
              </div>
              <div className="list-item-actions" onClick={(e) => e.stopPropagation()}>
                <button 
                  className="btn btn-secondary btn-icon" 
                  style={{ width: '28px', height: '28px', border: 'none' }}
                  onClick={() => toggleExpand(proj.id)}
                >
                  {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
                <button 
                  className="btn btn-danger btn-icon" 
                  style={{ width: '28px', height: '28px' }}
                  onClick={() => deleteProject(proj.id)}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>

            {isExpanded && (
              <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem', marginTop: '0.5rem' }}>
                <div className="row">
                  <div className="form-group">
                    <label className="form-label">Project Name</label>
                    <input 
                      type="text" 
                      value={proj.name} 
                      onChange={(e) => handleTextChange(proj.id, 'name', e.target.value)} 
                      placeholder="e.g. Portfolio Website" 
                      className="form-input" 
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Link2 size={12} /> Project Link (URL)
                    </label>
                    <input 
                      type="text" 
                      value={proj.link} 
                      onChange={(e) => handleTextChange(proj.id, 'link', e.target.value)} 
                      placeholder="e.g. github.com/user/project" 
                      className="form-input" 
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Settings2 size={12} /> Technologies Used
                  </label>
                  <input 
                    type="text" 
                    value={proj.technologies} 
                    onChange={(e) => handleTextChange(proj.id, 'technologies', e.target.value)} 
                    placeholder="e.g. React, TypeScript, Node.js (comma-separated)" 
                    className="form-input" 
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Project Description</label>
                  <textarea 
                    value={proj.description} 
                    onChange={(e) => handleTextChange(proj.id, 'description', e.target.value)} 
                    placeholder="Describe what you built, achievements, performance optimizations, etc." 
                    className="form-input form-textarea" 
                  />
                </div>
              </div>
            )}
          </div>
        );
      })}

      <button className="btn btn-secondary" onClick={addProject} style={{ width: '100%', marginTop: '0.25rem' }}>
        <Plus size={16} /> Add Project
      </button>
    </div>
  );
};
