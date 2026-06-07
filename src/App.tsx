import React, { useEffect, useState } from 'react';
import { ResumeProvider, useResume } from './context/ResumeContext';
import { EditorSidebar } from './components/Editor/EditorSidebar';
import { ResumePreview } from './components/Preview/ResumePreview';
import { ThemeCustomizer } from './components/Customizer/ThemeCustomizer';
import { FileText, Sliders, Eye, Sparkles } from 'lucide-react';
import './styles/global.css';
import './styles/print.css';

const AppContent: React.FC = () => {
  const { isDarkMode } = useResume();
  const [mobileTab, setMobileTab] = useState<'edit' | 'preview' | 'customize'>('edit');

  // Sync dark mode class with HTML/Body attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
    document.body.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      
      {/* App Header (Hidden during printing) */}
      <header 
        className="app-header glass-panel"
        style={{
          padding: '0.8rem 1.5rem',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: 'var(--bg-card)',
          zIndex: 20,
          transition: 'background-color var(--transition-normal), border-color var(--transition-normal)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <div 
            style={{ 
              width: '36px', 
              height: '36px', 
              borderRadius: 'var(--radius-md)', 
              background: 'linear-gradient(135deg, var(--border-focus) 0%, #1d4ed8 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              boxShadow: '0 4px 10px rgba(37, 99, 235, 0.2)'
            }}
          >
            <Sparkles size={18} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.05rem', fontWeight: 800, letterSpacing: '-0.02em', margin: 0 }}>
              CraftResume
            </h1>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', margin: 0 }}>Premium Live Resume Designer</p>
          </div>
        </div>

        {/* Info label / status indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          <span style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10b981' }}></span>
          <span>Draft auto-saved</span>
        </div>
      </header>

      {/* Main Workspace Workspace Layout */}
      <main style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        
        {/* Desktop Layout Grid (Responsive CSS handles views) */}
        <div className="app-container">
          
          {/* Desktop Left: Editor (Shown on desktop, responsive tab-controlled on mobile) */}
          <div className="editor-container-wrapper" style={{ 
            display: 'block', 
            height: '100%', 
            overflow: 'hidden' 
          }}>
            <EditorSidebar />
          </div>

          {/* Desktop Center: Live Preview */}
          <div className="preview-container-wrapper" style={{ 
            height: '100%', 
            overflow: 'hidden' 
          }}>
            <ResumePreview />
          </div>

          {/* Desktop Right: Theme Customizer */}
          <ThemeCustomizer />
        </div>

        {/* Mobile Tab-Based View Overlays */}
        <div 
          className="mobile-content-overlay"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'var(--bg-app)',
            zIndex: 5,
            display: 'none', // Managed in CSS for responsive display
          }}
        >
          {mobileTab === 'edit' && <EditorSidebar />}
          {mobileTab === 'preview' && <ResumePreview />}
          {mobileTab === 'customize' && <ThemeCustomizer />}
        </div>
      </main>

      {/* Mobile Sticky Tab bar (Hidden during printing and on desktop) */}
      <div 
        className="mobile-tabs glass-panel"
        style={{
          borderTop: '1px solid var(--border-color)',
          backgroundColor: 'var(--bg-card)',
          padding: '0.5rem 1rem',
          justifyContent: 'space-around',
          alignItems: 'center',
          zIndex: 25,
          position: 'sticky',
          bottom: 0,
          display: 'none', // Managed in CSS
        }}
      >
        <button 
          className="mobile-tab-btn"
          style={{
            background: 'none',
            border: 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.2rem',
            color: mobileTab === 'edit' ? 'var(--border-focus)' : 'var(--text-muted)',
            cursor: 'pointer',
            fontSize: '0.75rem',
            fontWeight: 600,
          }}
          onClick={() => setMobileTab('edit')}
        >
          <FileText size={18} />
          Edit Data
        </button>
        <button 
          className="mobile-tab-btn"
          style={{
            background: 'none',
            border: 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.2rem',
            color: mobileTab === 'preview' ? 'var(--border-focus)' : 'var(--text-muted)',
            cursor: 'pointer',
            fontSize: '0.75rem',
            fontWeight: 600,
          }}
          onClick={() => setMobileTab('preview')}
        >
          <Eye size={18} />
          Preview
        </button>
        <button 
          className="mobile-tab-btn"
          style={{
            background: 'none',
            border: 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.2rem',
            color: mobileTab === 'customize' ? 'var(--border-focus)' : 'var(--text-muted)',
            cursor: 'pointer',
            fontSize: '0.75rem',
            fontWeight: 600,
          }}
          onClick={() => setMobileTab('customize')}
        >
          <Sliders size={18} />
          Customize
        </button>
      </div>

      {/* Responsive styling overrides */}
      <style>{`
        @media (max-width: 768px) {
          .app-container {
            display: none !important;
          }
          .mobile-content-overlay {
            display: block !important;
          }
          .mobile-tabs {
            display: flex !important;
          }
        }
      `}</style>

    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ResumeProvider>
      <AppContent />
    </ResumeProvider>
  );
};
export default App;
