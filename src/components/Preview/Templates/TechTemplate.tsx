import React from 'react';
import { ResumeData, ThemeConfig } from '../../../types/resume';
import { getThemeSpacingStyles, formatDate } from './TemplateStyles';

interface TemplateProps {
  data: ResumeData;
  theme: ThemeConfig;
}

export const TechTemplate: React.FC<TemplateProps> = ({ data, theme }) => {
  const { padding, sectionGap, fontSizes } = getThemeSpacingStyles(theme);
  const info = data.personalInfo;
  
  const bodyFont = 'Outfit, sans-serif';
  const codeFont = 'Fira Code, monospace';

  return (
    <div 
      style={{
        padding,
        fontFamily: bodyFont,
        fontSize: fontSizes.body,
        color: theme.textColor,
        backgroundColor: theme.backgroundColor,
        width: '100%',
        minHeight: '100%',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        gap: sectionGap,
        lineHeight: 1.45,
      }}
    >
      {/* Header Container */}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1.5rem', borderBottom: `3px solid ${theme.primaryColor}`, paddingBottom: '0.85rem' }}>
        <div>
          <h1 style={{ 
            fontSize: fontSizes.h1, 
            fontWeight: 800, 
            color: theme.textColor, 
            margin: 0,
            letterSpacing: '-0.03em',
            textTransform: 'uppercase'
          }}>
            {info.name || 'Your Name'}
          </h1>
          <p style={{ 
            fontSize: fontSizes.h3, 
            fontWeight: 600, 
            color: theme.primaryColor, 
            margin: '0.15rem 0 0 0',
            fontFamily: codeFont,
            textTransform: 'lowercase'
          }}>
            &lt;{info.title || 'developer'}&gt;
          </p>
        </div>
        
        {/* Monospace contact list */}
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: '0.2rem', 
          fontSize: fontSizes.meta, 
          fontFamily: codeFont,
          color: 'var(--text-muted)',
          textAlign: 'right'
        }}>
          {info.email && <span>{info.email}</span>}
          {info.phone && <span>{info.phone}</span>}
          {info.address && <span>{info.address}</span>}
          {info.website && <span style={{ color: theme.primaryColor }}>{info.website}</span>}
          {info.github && <span style={{ color: theme.accentColor }}>{info.github}</span>}
          {info.linkedin && <span>{info.linkedin}</span>}
        </div>
      </div>

      {/* Summary */}
      {data.summary && (
        <div className="print-avoid-break">
          <p style={{ margin: 0, borderLeft: `3px solid ${theme.accentColor}`, paddingLeft: '0.75rem', lineHeight: 1.5 }}>
            {data.summary}
          </p>
        </div>
      )}

      {/* Experience */}
      {data.workExperience.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <h2 style={{ 
            fontSize: fontSizes.h2, 
            fontWeight: 800, 
            color: theme.textColor, 
            margin: 0,
            textTransform: 'uppercase',
            letterSpacing: '-0.02em',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <span style={{ color: theme.primaryColor, fontFamily: codeFont }}>01.</span> Experience
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {data.workExperience.map((exp) => (
              <div key={exp.id} className="print-avoid-break" style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                  <h3 style={{ fontSize: fontSizes.body, fontWeight: 700, margin: 0 }}>
                    {exp.position} <span style={{ color: theme.primaryColor }}>@ {exp.company}</span>
                  </h3>
                  <span style={{ fontSize: fontSizes.meta, fontFamily: codeFont, color: theme.accentColor, fontWeight: 500 }}>
                    [{formatDate(exp.startDate)} ~ {formatDate(exp.endDate, exp.current)}]
                  </span>
                </div>
                {exp.location && (
                  <div style={{ fontSize: fontSizes.meta, color: 'var(--text-muted)', fontFamily: codeFont }}>
                    // {exp.location}
                  </div>
                )}
                {exp.description && (
                  <p style={{ 
                    margin: '0.25rem 0 0 0', 
                    whiteSpace: 'pre-line',
                    fontSize: '0.95em',
                    opacity: 0.95
                  }}>
                    {exp.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <h2 style={{ 
            fontSize: fontSizes.h2, 
            fontWeight: 800, 
            color: theme.textColor, 
            margin: 0,
            textTransform: 'uppercase',
            letterSpacing: '-0.02em',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <span style={{ color: theme.primaryColor, fontFamily: codeFont }}>02.</span> Education
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {data.education.map((edu) => (
              <div key={edu.id} className="print-avoid-break" style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                  <h3 style={{ fontSize: fontSizes.body, fontWeight: 700, margin: 0 }}>
                    {edu.degree}
                  </h3>
                  <span style={{ fontSize: fontSizes.meta, fontFamily: codeFont, color: theme.accentColor }}>
                    [{formatDate(edu.startDate)} ~ {formatDate(edu.endDate, edu.current)}]
                  </span>
                </div>
                <div style={{ fontSize: fontSizes.meta, color: theme.primaryColor, fontWeight: 600 }}>
                  {edu.school}{edu.location ? ` / ${edu.location}` : ''}
                </div>
                {edu.description && (
                  <p style={{ margin: '0.15rem 0 0 0', fontSize: '0.95em' }}>{edu.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <h2 style={{ 
            fontSize: fontSizes.h2, 
            fontWeight: 800, 
            color: theme.textColor, 
            margin: 0,
            textTransform: 'uppercase',
            letterSpacing: '-0.02em',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <span style={{ color: theme.primaryColor, fontFamily: codeFont }}>03.</span> Projects
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {data.projects.map((proj) => (
              <div key={proj.id} className="print-avoid-break" style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                  <h3 style={{ fontSize: fontSizes.body, fontWeight: 700, margin: 0 }}>
                    {proj.name}
                  </h3>
                  {proj.link && (
                    <span style={{ fontSize: fontSizes.meta, fontFamily: codeFont, color: theme.accentColor }}>
                      href=&quot;<span style={{ textDecoration: 'underline' }}>{proj.link}</span>&quot;
                    </span>
                  )}
                </div>
                {proj.technologies && (
                  <div style={{ fontSize: fontSizes.meta, fontFamily: codeFont, color: theme.primaryColor, fontWeight: 600 }}>
                    stack: [ {proj.technologies.split(',').map(t => `"${t.trim()}"`).join(', ')} ]
                  </div>
                )}
                {proj.description && (
                  <p style={{ margin: '0.15rem 0 0 0', fontSize: '0.95em' }}>{proj.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills & Languages split row */}
      {(data.skills.length > 0 || data.languages.length > 0) && (
        <div style={{ display: 'grid', gridTemplateColumns: data.skills.length > 0 && data.languages.length > 0 ? '2fr 1fr' : '1fr', gap: '1.5rem' }}>
          {/* Skills as monospaced tag clouds */}
          {data.skills.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }} className="print-avoid-break">
              <h2 style={{ 
                fontSize: fontSizes.h2, 
                fontWeight: 800, 
                color: theme.textColor, 
                margin: 0,
                textTransform: 'uppercase',
                letterSpacing: '-0.02em'
              }}>
                <span style={{ color: theme.primaryColor, fontFamily: codeFont }}>04.</span> Skills
              </h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                {data.skills.map((skill) => (
                  <span 
                    key={skill.id} 
                    style={{ 
                      padding: '0.2rem 0.45rem', 
                      backgroundColor: `${theme.primaryColor}0a`, 
                      border: `1px solid ${theme.primaryColor}22`,
                      borderRadius: '3px',
                      fontSize: fontSizes.meta,
                      fontFamily: codeFont,
                      fontWeight: 500,
                      color: theme.textColor
                    }}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Languages */}
          {data.languages.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }} className="print-avoid-break">
              <h2 style={{ 
                fontSize: fontSizes.h2, 
                fontWeight: 800, 
                color: theme.textColor, 
                margin: 0,
                textTransform: 'uppercase',
                letterSpacing: '-0.02em'
              }}>
                <span style={{ color: theme.primaryColor, fontFamily: codeFont }}>05.</span> Langs
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                {data.languages.map((lang) => (
                  <div key={lang.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: fontSizes.meta, fontFamily: codeFont }}>
                    <span style={{ fontWeight: 600 }}>{lang.name}</span>
                    <span style={{ color: 'var(--text-muted)' }}>{lang.proficiency}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Custom Sections */}
      {data.customSections.map((section, idx) => (
        section.items.length > 0 && (
          <div key={section.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <h2 style={{ 
              fontSize: fontSizes.h2, 
              fontWeight: 800, 
              color: theme.textColor, 
              margin: 0,
              textTransform: 'uppercase',
              letterSpacing: '-0.02em',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <span style={{ color: theme.primaryColor, fontFamily: codeFont }}>0{6 + idx}.</span> {section.name}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {section.items.map((item) => (
                <div key={item.id} className="print-avoid-break" style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                    <h3 style={{ fontSize: fontSizes.body, fontWeight: 700, margin: 0 }}>
                      {item.title} {item.subtitle ? `– ${item.subtitle}` : ''}
                    </h3>
                    {item.date && (
                      <span style={{ fontSize: fontSizes.meta, fontFamily: codeFont, color: theme.accentColor }}>[{item.date}]</span>
                    )}
                  </div>
                  {item.description && (
                    <p style={{ margin: '0.15rem 0 0 0', fontSize: '0.95em' }}>{item.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )
      ))}
    </div>
  );
};
