import React from 'react';
import { ResumeData, ThemeConfig } from '../../../types/resume';
import { getThemeSpacingStyles, formatDate } from './TemplateStyles';

interface TemplateProps {
  data: ResumeData;
  theme: ThemeConfig;
}

export const MinimalistTemplate: React.FC<TemplateProps> = ({ data, theme }) => {
  const { padding, sectionGap, fontSizes, fontFamily } = getThemeSpacingStyles(theme);
  const info = data.personalInfo;

  return (
    <div 
      style={{
        padding,
        fontFamily: `"${fontFamily}", sans-serif`,
        fontSize: fontSizes.body,
        color: theme.textColor,
        backgroundColor: theme.backgroundColor,
        width: '100%',
        minHeight: '100%',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        gap: sectionGap,
        lineHeight: 1.5,
      }}
    >
      {/* Header */}
      <div style={{ borderBottom: `2px solid ${theme.primaryColor}`, paddingBottom: '0.75rem' }}>
        <h1 style={{ 
          fontSize: fontSizes.h1, 
          fontWeight: 700, 
          color: theme.primaryColor, 
          margin: 0,
          textTransform: 'uppercase',
          letterSpacing: '-0.02em'
        }}>
          {info.name || 'Your Name'}
        </h1>
        <p style={{ 
          fontSize: fontSizes.h2, 
          fontWeight: 500, 
          color: 'var(--text-muted)', 
          margin: '0.15rem 0 0.5rem 0' 
        }}>
          {info.title || 'Professional Title'}
        </p>
        
        {/* Contact list */}
        <div style={{ 
          display: 'flex', 
          flexWrap: 'wrap', 
          gap: '0.5rem 1rem', 
          fontSize: fontSizes.meta, 
          color: 'var(--text-muted)',
          marginTop: '0.5rem'
        }}>
          {info.email && <span>{info.email}</span>}
          {info.phone && <span>{info.phone}</span>}
          {info.address && <span>{info.address}</span>}
          {info.website && <span>{info.website}</span>}
          {info.github && <span>{info.github}</span>}
          {info.linkedin && <span>{info.linkedin}</span>}
        </div>
      </div>

      {/* Summary */}
      {data.summary && (
        <div className="print-avoid-break">
          <p style={{ margin: 0, fontStyle: 'italic' }}>{data.summary}</p>
        </div>
      )}

      {/* Experience */}
      {data.workExperience.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <h2 style={{ 
            fontSize: fontSizes.h2, 
            fontWeight: 700, 
            color: theme.primaryColor, 
            borderBottom: `1px solid ${theme.primaryColor}33`,
            paddingBottom: '0.2rem',
            margin: '0 0 0.25rem 0',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            Experience
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {data.workExperience.map((exp) => (
              <div key={exp.id} className="print-avoid-break" style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>
                  <span>{exp.position} at <span style={{ color: theme.primaryColor }}>{exp.company}</span></span>
                  <span style={{ fontSize: fontSizes.meta, color: 'var(--text-muted)' }}>
                    {formatDate(exp.startDate)} – {formatDate(exp.endDate, exp.current)}
                  </span>
                </div>
                {exp.location && (
                  <div style={{ fontSize: fontSizes.meta, color: 'var(--text-muted)', fontStyle: 'italic' }}>
                    {exp.location}
                  </div>
                )}
                {exp.description && (
                  <p style={{ 
                    margin: '0.25rem 0 0 0', 
                    whiteSpace: 'pre-line',
                    fontSize: '0.95em',
                    opacity: 0.9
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
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <h2 style={{ 
            fontSize: fontSizes.h2, 
            fontWeight: 700, 
            color: theme.primaryColor, 
            borderBottom: `1px solid ${theme.primaryColor}33`,
            paddingBottom: '0.2rem',
            margin: '0 0 0.25rem 0',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            Education
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {data.education.map((edu) => (
              <div key={edu.id} className="print-avoid-break" style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>
                  <span>{edu.degree}</span>
                  <span style={{ fontSize: fontSizes.meta, color: 'var(--text-muted)' }}>
                    {formatDate(edu.startDate)} – {formatDate(edu.endDate, edu.current)}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: fontSizes.meta, color: 'var(--text-muted)' }}>
                  <span>{edu.school}{edu.location ? `, ${edu.location}` : ''}</span>
                </div>
                {edu.description && (
                  <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.95em', opacity: 0.9 }}>{edu.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <h2 style={{ 
            fontSize: fontSizes.h2, 
            fontWeight: 700, 
            color: theme.primaryColor, 
            borderBottom: `1px solid ${theme.primaryColor}33`,
            paddingBottom: '0.2rem',
            margin: '0 0 0.25rem 0',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            Projects
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {data.projects.map((proj) => (
              <div key={proj.id} className="print-avoid-break" style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>
                  <span>
                    {proj.name} 
                    {proj.link && (
                      <span style={{ fontSize: fontSizes.meta, fontWeight: 400, marginLeft: '0.5rem', color: theme.accentColor }}>
                        ({proj.link})
                      </span>
                    )}
                  </span>
                </div>
                {proj.technologies && (
                  <div style={{ fontSize: fontSizes.meta, color: theme.primaryColor, fontWeight: 500 }}>
                    {proj.technologies}
                  </div>
                )}
                {proj.description && (
                  <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.95em', opacity: 0.9 }}>{proj.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills & Languages split row */}
      {(data.skills.length > 0 || data.languages.length > 0) && (
        <div style={{ display: 'grid', gridTemplateColumns: data.skills.length > 0 && data.languages.length > 0 ? '2fr 1fr' : '1fr', gap: '1.5rem' }}>
          {/* Skills */}
          {data.skills.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }} className="print-avoid-break">
              <h2 style={{ 
                fontSize: fontSizes.h2, 
                fontWeight: 700, 
                color: theme.primaryColor, 
                borderBottom: `1px solid ${theme.primaryColor}33`,
                paddingBottom: '0.2rem',
                margin: '0 0 0.25rem 0',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                Skills
              </h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {data.skills.map((skill) => (
                  <span 
                    key={skill.id} 
                    style={{ 
                      padding: '0.25rem 0.5rem', 
                      backgroundColor: `${theme.primaryColor}0d`, 
                      border: `1px solid ${theme.primaryColor}26`,
                      borderRadius: '4px',
                      fontSize: fontSizes.meta,
                      fontWeight: 500,
                      color: theme.textColor
                    }}
                  >
                    {skill.name} {skill.category ? `(${skill.category})` : ''}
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
                fontWeight: 700, 
                color: theme.primaryColor, 
                borderBottom: `1px solid ${theme.primaryColor}33`,
                paddingBottom: '0.2rem',
                margin: '0 0 0.25rem 0',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                Languages
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                {data.languages.map((lang) => (
                  <div key={lang.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: fontSizes.meta }}>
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
      {data.customSections.map((section) => (
        section.items.length > 0 && (
          <div key={section.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <h2 style={{ 
              fontSize: fontSizes.h2, 
              fontWeight: 700, 
              color: theme.primaryColor, 
              borderBottom: `1px solid ${theme.primaryColor}33`,
              paddingBottom: '0.2rem',
              margin: '0 0 0.25rem 0',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              {section.name}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {section.items.map((item) => (
                <div key={item.id} className="print-avoid-break" style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>
                    <span>{item.title} {item.subtitle ? `– ${item.subtitle}` : ''}</span>
                    {item.date && (
                      <span style={{ fontSize: fontSizes.meta, color: 'var(--text-muted)' }}>{item.date}</span>
                    )}
                  </div>
                  {item.description && (
                    <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.95em', opacity: 0.9 }}>{item.description}</p>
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
