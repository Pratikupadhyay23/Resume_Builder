import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { MinimalistTemplate } from './Templates/MinimalistTemplate';
import { CreativeTemplate } from './Templates/CreativeTemplate';
import { ExecutiveTemplate } from './Templates/ExecutiveTemplate';
import { TechTemplate } from './Templates/TechTemplate';
import { ZoomIn, ZoomOut, RotateCcw, Printer, Download, Upload, Database } from 'lucide-react';

export const ResumePreview: React.FC = () => {
  const {
    resumeData,
    themeConfig,
    activeTemplate,
    setActiveTemplate,
    zoom,
    setZoom,
    exportToJSON,
    importFromJSON,
    loadSampleData,
    clearAllData,
  } = useResume();

  const handlePrint = () => {
    window.print();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const success = await importFromJSON(file);
      if (success) {
        alert('Resume imported successfully!');
      } else {
        alert('Failed to import resume. Please check the JSON file format.');
      }
    }
  };

  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const renderTemplate = () => {
    switch (activeTemplate) {
      case 'creative':
        return <CreativeTemplate data={resumeData} theme={themeConfig} />;
      case 'executive':
        return <ExecutiveTemplate data={resumeData} theme={themeConfig} />;
      case 'tech':
        return <TechTemplate data={resumeData} theme={themeConfig} />;
      case 'minimalist':
      default:
        return <MinimalistTemplate data={resumeData} theme={themeConfig} />;
    }
  };

  return (
    <div 
      className="preview-workspace"
      style={{
        backgroundColor: 'var(--bg-app)',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Top Toolbar */}
      <div 
        className="preview-toolbar glass-panel"
        style={{
          padding: '0.75rem 1.25rem',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          flexWrap: 'wrap',
          zIndex: 10,
        }}
      >
        {/* Template Selectors */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginRight: '0.25rem' }}>Template:</span>
          {(['minimalist', 'creative', 'executive', 'tech'] as const).map((temp) => (
            <button
              key={temp}
              className="btn"
              style={{
                fontSize: '0.8rem',
                padding: '0.4rem 0.8rem',
                backgroundColor: activeTemplate === temp ? 'var(--border-focus)' : 'var(--bg-input)',
                color: activeTemplate === temp ? '#ffffff' : 'var(--text-primary)',
                border: activeTemplate === temp ? 'none' : '1px solid var(--border-color)',
                textTransform: 'capitalize',
                fontWeight: activeTemplate === temp ? 600 : 500,
              }}
              onClick={() => setActiveTemplate(temp)}
            >
              {temp}
            </button>
          ))}
        </div>

        {/* Toolbar Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {/* Zoom controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', marginRight: '0.5rem', borderRight: '1px solid var(--border-color)', paddingRight: '0.75rem' }}>
            <button 
              className="btn btn-secondary btn-icon" 
              style={{ width: '32px', height: '32px' }}
              onClick={() => setZoom(z => Math.max(0.5, z - 0.1))}
              title="Zoom Out"
            >
              <ZoomOut size={14} />
            </button>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, width: '36px', textAlign: 'center' }}>
              {Math.round(zoom * 100)}%
            </span>
            <button 
              className="btn btn-secondary btn-icon" 
              style={{ width: '32px', height: '32px' }}
              onClick={() => setZoom(z => Math.min(1.5, z + 0.1))}
              title="Zoom In"
            >
              <ZoomIn size={14} />
            </button>
            <button 
              className="btn btn-secondary btn-icon" 
              style={{ width: '32px', height: '32px' }}
              onClick={() => setZoom(1)}
              title="Reset Zoom"
            >
              <RotateCcw size={12} />
            </button>
          </div>

          {/* Import/Export & Prints */}
          <button className="btn btn-secondary" onClick={() => fileInputRef.current?.click()} title="Import JSON data">
            <Upload size={14} /> Import
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept=".json" 
            style={{ display: 'none' }} 
          />

          <button className="btn btn-secondary" onClick={exportToJSON} title="Export data to JSON">
            <Download size={14} /> Export
          </button>

          <button className="btn btn-primary" onClick={handlePrint} title="Save to PDF or Print">
            <Printer size={14} /> Save PDF
          </button>
        </div>
      </div>

      {/* Sheet Canvas Workspace */}
      <div 
        style={{
          flex: 1,
          overflow: 'auto',
          padding: '2rem 1rem',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
        }}
      >
        <div 
          className="resume-paper-wrapper"
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: 'top center',
            transition: 'transform 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
            boxShadow: 'var(--shadow-xl)',
            borderRadius: 'var(--radius-sm)',
            overflow: 'hidden',
          }}
        >
          <div 
            className="resume-paper"
            style={{
              width: '210mm', // standard A4 Width
              minHeight: '297mm', // standard A4 Height
              backgroundColor: themeConfig.backgroundColor,
              boxSizing: 'border-box',
              position: 'relative',
            }}
          >
            {renderTemplate()}
          </div>
        </div>
      </div>

      {/* Floating Demo Actions */}
      <div style={{ position: 'absolute', bottom: '1.5rem', right: '1.5rem', display: 'flex', gap: '0.5rem', zIndex: 10 }}>
        <button 
          className="btn btn-secondary" 
          onClick={loadSampleData} 
          style={{ boxShadow: 'var(--shadow-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-card)' }}
        >
          <Database size={14} style={{ color: 'var(--border-focus)' }} /> Load Demo
        </button>
        <button 
          className="btn btn-secondary" 
          onClick={clearAllData} 
          style={{ boxShadow: 'var(--shadow-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-card)' }}
        >
          Reset Data
        </button>
      </div>
    </div>
  );
};
