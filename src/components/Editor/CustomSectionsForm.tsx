import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import { CustomSectionItem } from '../../types/resume';
import { Plus, Trash2, Calendar, ChevronDown, ChevronUp, Layers } from 'lucide-react';

export const CustomSectionsForm: React.FC = () => {
  const { 
    resumeData, 
    addCustomSection, 
    updateCustomSectionName, 
    deleteCustomSection, 
    addCustomItem, 
    updateCustomItem, 
    deleteCustomItem 
  } = useResume();

  const [newSectionName, setNewSectionName] = useState('');
  const [expandedItemId, setExpandedItemId] = useState<string | null>(null);

  const handleCreateSection = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSectionName.trim()) {
      addCustomSection(newSectionName.trim());
      setNewSectionName('');
    }
  };

  const toggleExpand = (itemId: string) => {
    setExpandedItemId(prev => (prev === itemId ? null : itemId));
  };

  const handleItemChange = (sectionId: string, itemId: string, field: keyof CustomSectionItem, value: string) => {
    updateCustomItem(sectionId, itemId, { [field]: value });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginTop: '0.5rem' }}>
      {resumeData.customSections.map((section) => (
        <div key={section.id} style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1rem', backgroundColor: 'rgba(var(--border-color), 0.05)' }}>
          {/* Section Header */}
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '1rem' }}>
            <input 
              type="text" 
              value={section.name} 
              onChange={(e) => updateCustomSectionName(section.id, e.target.value)} 
              placeholder="Section Name" 
              className="form-input" 
              style={{ fontWeight: 600, fontSize: '0.95rem', flex: 1 }}
            />
            <button 
              className="btn btn-danger btn-icon" 
              style={{ width: '36px', height: '36px' }}
              onClick={() => deleteCustomSection(section.id)}
              title="Delete Section"
            >
              <Trash2 size={16} />
            </button>
          </div>

          {/* List of items inside section */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '0.75rem' }}>
            {section.items.map((item) => {
              const isExpanded = expandedItemId === item.id;
              return (
                <div key={item.id} className="list-item-card" style={{ marginBottom: 0 }}>
                  <div className="list-item-header" onClick={() => toggleExpand(item.id)}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Layers size={14} style={{ color: 'var(--text-muted)' }} />
                      <div>
                        <div className="list-item-title">
                          {item.title || 'Item Title'}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {item.subtitle || 'Subtitle'} {item.date ? `(${item.date})` : ''}
                        </div>
                      </div>
                    </div>
                    <div className="list-item-actions" onClick={(e) => e.stopPropagation()}>
                      <button 
                        className="btn btn-secondary btn-icon" 
                        style={{ width: '28px', height: '28px', border: 'none' }}
                        onClick={() => toggleExpand(item.id)}
                      >
                        {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      </button>
                      <button 
                        className="btn btn-danger btn-icon" 
                        style={{ width: '28px', height: '28px' }}
                        onClick={() => deleteCustomItem(section.id, item.id)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem', marginTop: '0.5rem' }}>
                      <div className="form-group">
                        <label className="form-label">Title</label>
                        <input 
                          type="text" 
                          value={item.title} 
                          onChange={(e) => handleItemChange(section.id, item.id, 'title', e.target.value)} 
                          placeholder="e.g. Award / Certificate / Affiliation" 
                          className="form-input" 
                        />
                      </div>
                      
                      <div className="row">
                        <div className="form-group">
                          <label className="form-label">Subtitle / Issuer</label>
                          <input 
                            type="text" 
                            value={item.subtitle} 
                            onChange={(e) => handleItemChange(section.id, item.id, 'subtitle', e.target.value)} 
                            placeholder="e.g. Google / Academy" 
                            className="form-input" 
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                            <Calendar size={12} /> Date
                          </label>
                          <input 
                            type="text" 
                            value={item.date} 
                            onChange={(e) => handleItemChange(section.id, item.id, 'date', e.target.value)} 
                            placeholder="e.g. 2024-05 or Present" 
                            className="form-input" 
                          />
                        </div>
                      </div>

                      <div className="form-group">
                        <label className="form-label">Description / Summary</label>
                        <textarea 
                          value={item.description} 
                          onChange={(e) => handleItemChange(section.id, item.id, 'description', e.target.value)} 
                          placeholder="Additional details..." 
                          className="form-input form-textarea" 
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <button 
            className="btn btn-secondary" 
            style={{ width: '100%', fontSize: '0.8rem', padding: '0.45rem' }} 
            onClick={() => addCustomItem(section.id)}
          >
            <Plus size={14} /> Add Item to {section.name || 'Section'}
          </button>
        </div>
      ))}

      {/* Form to create a new custom section */}
      <form onSubmit={handleCreateSection} style={{ display: 'flex', gap: '0.5rem', border: '1px dashed var(--border-color)', borderRadius: 'var(--radius-md)', padding: '0.75rem' }}>
        <input 
          type="text" 
          value={newSectionName} 
          onChange={(e) => setNewSectionName(e.target.value)} 
          placeholder="New Section Name (e.g. Awards)" 
          className="form-input" 
          style={{ flex: 1, padding: '0.45rem 0.65rem', fontSize: '0.85rem' }}
        />
        <button type="submit" className="btn btn-primary" style={{ padding: '0.45rem 0.85rem', fontSize: '0.85rem' }}>
          <Plus size={14} /> Add Section
        </button>
      </form>
    </div>
  );
};
