import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { Palette, Type, Layout, Sliders, Moon, Sun, Check, RefreshCw } from 'lucide-react';

const fontOptions = [
  { name: 'Inter (Clean Sans)', value: 'Inter' },
  { name: 'Outfit (Modern Geometry)', value: 'Outfit' },
  { name: 'Roboto (Neutral Sans)', value: 'Roboto' },
  { name: 'Playfair (Elegant Serif)', value: 'Playfair Display' },
  { name: 'Fira Code (Monospace)', value: 'Fira Code' },
];

const presetColors = [
  '#2563eb', // Blue
  '#6366f1', // Indigo
  '#8b5cf6', // Purple
  '#ec4899', // Pink
  '#ef4444', // Red
  '#f59e0b', // Amber
  '#10b981', // Emerald
  '#14b8a6', // Teal
  '#0f172a', // Slate/Black
];

const paperColorPresets = [
  '#ffffff', // Clean White
  '#fcfbf7', // Warm Ivory
  '#f8fafc', // Soft Slate
  '#f1f5f9', // Cool Grey
];

export const ThemeCustomizer: React.FC = () => {
  const {
    themeConfig,
    setThemeConfig,
    isDarkMode,
    setIsDarkMode,
  } = useResume();

  const handleFontChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setThemeConfig(prev => ({ ...prev, fontFamily: e.target.value }));
  };

  const handleColorSelect = (color: string) => {
    setThemeConfig(prev => ({ ...prev, primaryColor: color }));
  };

  const handlePaperColorSelect = (color: string) => {
    setThemeConfig(prev => ({ ...prev, backgroundColor: color }));
  };

  const handleCustomColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setThemeConfig(prev => ({ ...prev, primaryColor: e.target.value }));
  };

  const handleFontSizeSelect = (size: 'small' | 'medium' | 'large') => {
    setThemeConfig(prev => ({ ...prev, fontSize: size }));
  };

  const handleMarginSelect = (margins: 'compact' | 'normal' | 'relaxed') => {
    setThemeConfig(prev => ({ ...prev, margins }));
  };

  const handleSpacingSelect = (spacing: 'compact' | 'normal' | 'relaxed') => {
    setThemeConfig(prev => ({ ...prev, sectionSpacing: spacing }));
  };

  const resetTheme = () => {
    setThemeConfig({
      primaryColor: '#2563eb',
      accentColor: '#f59e0b',
      textColor: '#1f2937',
      backgroundColor: '#ffffff',
      fontFamily: 'Inter',
      fontSize: 'medium',
      margins: 'normal',
      sectionSpacing: 'normal',
    });
  };

  return (
    <div 
      className="customizer-sidebar"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderLeft: '1px solid var(--border-color)',
        height: '100%',
        overflowY: 'auto',
        padding: '1.2rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
        transition: 'background-color var(--transition-normal), border-color var(--transition-normal)',
      }}
    >
      <div>
        <h2 style={{ fontSize: '1.1rem', fontWeight: 700, letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Palette size={20} style={{ color: 'var(--border-focus)' }} />
          Theme Customizer
        </h2>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Personalize your resume design layout.</p>
      </div>

      {/* Interface Mode */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
        <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Editor Theme:</span>
        <button 
          className="btn btn-secondary"
          style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
          onClick={() => setIsDarkMode(prev => !prev)}
        >
          {isDarkMode ? (
            <>
              <Sun size={14} style={{ color: '#fbbf24' }} /> Light Mode
            </>
          ) : (
            <>
              <Moon size={14} style={{ color: '#6366f1' }} /> Dark Mode
            </>
          )}
        </button>
      </div>

      {/* Font Family selection */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <h3 style={{ fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Type size={14} /> Typography Font
        </h3>
        <select 
          value={themeConfig.fontFamily} 
          onChange={handleFontChange} 
          className="form-input"
        >
          {fontOptions.map(font => (
            <option key={font.value} value={font.value}>{font.name}</option>
          ))}
        </select>
      </div>

      {/* Theme Accent Color */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Palette size={14} /> Accent Color
          </h3>
          <input 
            type="color" 
            value={themeConfig.primaryColor} 
            onChange={handleCustomColorChange} 
            style={{ width: '28px', height: '24px', padding: 0, border: 'none', cursor: 'pointer', backgroundColor: 'transparent' }} 
            title="Custom Accent Color"
          />
        </div>
        <div className="color-picker-grid">
          {presetColors.map((color) => (
            <div 
              key={color} 
              className={`color-option ${themeConfig.primaryColor === color ? 'active' : ''}`}
              style={{ backgroundColor: color }}
              onClick={() => handleColorSelect(color)}
            >
              {themeConfig.primaryColor === color && <Check size={12} color="#ffffff" />}
            </div>
          ))}
        </div>
      </div>

      {/* Paper Color */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <h3 style={{ fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          Paper Background
        </h3>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {paperColorPresets.map((color) => (
            <button
              key={color}
              className="btn"
              style={{
                flex: 1,
                fontSize: '0.75rem',
                padding: '0.4rem',
                backgroundColor: color,
                border: themeConfig.backgroundColor === color ? `2px solid var(--border-focus)` : '1px solid var(--border-color)',
                color: '#1f2937', // always dark text on color preset buttons
                fontWeight: 600,
              }}
              onClick={() => handlePaperColorSelect(color)}
            >
              {color === '#ffffff' ? 'White' : color === '#fcfbf7' ? 'Ivory' : color === '#f8fafc' ? 'Slate' : 'Grey'}
            </button>
          ))}
        </div>
      </div>

      {/* Font Size select */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <h3 style={{ fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Sliders size={14} /> Font Size
        </h3>
        <div style={{ display: 'flex', gap: '0.35rem' }}>
          {(['small', 'medium', 'large'] as const).map((size) => (
            <button
              key={size}
              className="btn"
              style={{
                flex: 1,
                fontSize: '0.75rem',
                padding: '0.45rem',
                backgroundColor: themeConfig.fontSize === size ? 'var(--border-focus)' : 'var(--bg-input)',
                color: themeConfig.fontSize === size ? '#ffffff' : 'var(--text-primary)',
                border: 'none',
                textTransform: 'capitalize',
                fontWeight: themeConfig.fontSize === size ? 600 : 500,
              }}
              onClick={() => handleFontSizeSelect(size)}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Page Margins select */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <h3 style={{ fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Layout size={14} /> Page Margins
        </h3>
        <div style={{ display: 'flex', gap: '0.35rem' }}>
          {(['compact', 'normal', 'relaxed'] as const).map((margin) => (
            <button
              key={margin}
              className="btn"
              style={{
                flex: 1,
                fontSize: '0.75rem',
                padding: '0.45rem',
                backgroundColor: themeConfig.margins === margin ? 'var(--border-focus)' : 'var(--bg-input)',
                color: themeConfig.margins === margin ? '#ffffff' : 'var(--text-primary)',
                border: 'none',
                textTransform: 'capitalize',
                fontWeight: themeConfig.margins === margin ? 600 : 500,
              }}
              onClick={() => handleMarginSelect(margin)}
            >
              {margin}
            </button>
          ))}
        </div>
      </div>

      {/* Section Spacing select */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <h3 style={{ fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          Section Spacing
        </h3>
        <div style={{ display: 'flex', gap: '0.35rem' }}>
          {(['compact', 'normal', 'relaxed'] as const).map((spacing) => (
            <button
              key={spacing}
              className="btn"
              style={{
                flex: 1,
                fontSize: '0.75rem',
                padding: '0.45rem',
                backgroundColor: themeConfig.sectionSpacing === spacing ? 'var(--border-focus)' : 'var(--bg-input)',
                color: themeConfig.sectionSpacing === spacing ? '#ffffff' : 'var(--text-primary)',
                border: 'none',
                textTransform: 'capitalize',
                fontWeight: themeConfig.sectionSpacing === spacing ? 600 : 500,
              }}
              onClick={() => handleSpacingSelect(spacing)}
            >
              {spacing}
            </button>
          ))}
        </div>
      </div>

      {/* Bottom control buttons */}
      <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border-color)', paddingTop: '1rem', display: 'flex', gap: '0.5rem' }}>
        <button 
          className="btn btn-secondary" 
          onClick={resetTheme} 
          style={{ flex: 1, fontSize: '0.8rem', padding: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}
        >
          <RefreshCw size={12} /> Reset Styling
        </button>
      </div>
    </div>
  );
};
