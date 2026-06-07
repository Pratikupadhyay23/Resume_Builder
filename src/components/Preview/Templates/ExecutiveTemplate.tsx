import React from 'react';
import { ResumeData, ThemeConfig } from '../../../types/resume';
import { getThemeSpacingStyles, formatDate } from './TemplateStyles';

interface TemplateProps {
  data: ResumeData;
  theme: ThemeConfig;
}

export const ExecutiveTemplate: React.FC<TemplateProps> = ({ data, theme }) => {
  const { padding, sectionGap, fontSizes } = getThemeSpacingStyles(theme);
  const info = data.personalInfo;
  
  // Enforce serif font family for academic/executive look
  const titleFont = 'Playfair Display, Georgia, serif';
  const bodyFont = 'Playfair Display, Georgia, serif'; // Serif body for full executive style

  // Format header contact line
  const contactParts = [
    info.email,
    info.phone,
    info.address,
    info.website,
    info.github,
    info.linkedin
  ].filter(Boolean);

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
        lineHeight: 1.5,
      }}
    >
      {/* Centered Header */}
      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '0.4rem', borderBottom: `3px double ${theme.primaryColor}`, paddingBottom: '0.85rem' }}>
        <h1 style={{ 
          fontFamily: titleFont,
          fontSize: fontSizes.h1, 
          fontWeight: 700, 
          color: theme.primaryColor, 
          margin: 0,
          letterSpacing: '0.02em',
          textTransform: 'capitalize'
        }}>
          {info.name || 'Your Name'}
        </h1>
        <p style={{ 
          fontSize: fontSizes.h3, 
          fontStyle: 'italic', 
          fontWeight: 500,
          color: 'var(--text-muted)', 
          margin: 0,
          letterSpacing: '0.05em'
        }}>
          {info.title || 'Professional Title'}
        </p>
        
        {contactParts.length > 0 && (
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center',
            flexWrap: 'wrap', 
            gap: '0.25rem 0.65rem', 
            fontSize: fontSizes.meta, 
            color: 'var(--text-muted)',
            marginTop: '0.2rem'
          }}>
            {contactParts.map((part, index) => (
              <span key={index}>
                {part}
                {index < contactParts.length - 1 && <span style={{ marginLeft: '0.65rem', color: theme.primaryColor }}>•</span>}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Summary */}
      {data.summary && (
        <div className="print-avoid-break" style={{ textAlign: 'justify' }}>
          <p style={{ margin: 0, textIndent: '0.5in' }}>{data.summary}</p>
        </div>
      )}

      {/* Experience */}
      {data.workExperience.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <h2 style={{ 
            fontFamily: titleFont,
            fontSize: fontSizes.h2, 
            fontWeight: 700, 
            color: theme.primaryColor, 
            borderBottom: `1px solid ${theme.textColor}55`,
            paddingBottom: '0.1rem',
            margin: '0 0 0.2rem 0',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            textAlign: 'center'
          }}>
            Professional Experience
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {data.workExperience.map((exp) => (
              <div key={exp.id} className="print-avoid-break" style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontStyle: 'italic' }}>
                  <span>{exp.position}</span>
                  <span style={{ fontSize: fontSizes.meta, color: theme.textColor, fontWeight: 500 }}>
                    {formatDate(exp.startDate)} – {formatDate(exp.endDate, exp.current)}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: fontSizes.meta, fontWeight: 600, color: theme.primaryColor }}>
                  <span>{exp.company}</span>
                  {exp.location && <span style={{ fontStyle: 'italic', color: 'var(--text-muted)' }}>{exp.location}</span>}
                </div>
                {exp.description && (
                  <p style={{ 
                    margin: '0.25rem 0 0 0', 
                    whiteSpace: 'pre-line',
                    fontSize: '0.95em',
                    textAlign: 'justify'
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
            fontFamily: titleFont,
            fontSize: fontSizes.h2, 
            fontWeight: 700, 
            color: theme.primaryColor, 
            borderBottom: `1px solid ${theme.textColor}55`,
            paddingBottom: '0.1rem',
            margin: '0 0 0.2rem 0',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            textAlign: 'center'
          }}>
            Education
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {data.education.map((edu) => (
              <div key={edu.id} className="print-avoid-break" style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontStyle: 'italic' }}>
                  <span>{edu.degree}</span>
                  <span style={{ fontSize: fontSizes.meta, color: theme.textColor, fontWeight: 500 }}>
                    {formatDate(edu.startDate)} – {formatDate(edu.endDate, edu.current)}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: fontSizes.meta, fontWeight: 600, color: theme.primaryColor }}>
                  <span>{edu.school}</span>
                  {edu.location && <span style={{ fontStyle: 'italic', color: 'var(--text-muted)' }}>{edu.location}</span>}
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
            fontFamily: titleFont,
            fontSize: fontSizes.h2, 
            fontWeight: 700, 
            color: theme.primaryColor, 
            borderBottom: `1px solid ${theme.textColor}55`,
            paddingBottom: '0.1rem',
            margin: '0 0 0.2rem 0',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            textAlign: 'center'
          }}>
            Projects
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {data.projects.map((proj) => (
              <div key={proj.id} className="print-avoid-break" style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontStyle: 'italic' }}>
                  <span>{proj.name}</span>
                  {proj.link && <span style={{ fontSize: fontSizes.meta, color: theme.accentColor }}>{proj.link}</span>}
                </div>
                {proj.technologies && (
                  <div style={{ fontSize: fontSizes.meta, color: theme.primaryColor, fontWeight: 600, fontStyle: 'italic' }}>
                    Technologies: {proj.technologies}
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

      {/* Skills & Languages */}
      <div style={{ display: 'grid', gridTemplateColumns: data.skills.length > 0 && data.languages.length > 0 ? '1fr 1fr' : '1fr', gap: '1.5rem' }}>
        {data.skills.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }} className="print-avoid-break">
            <h2 style={{ 
              fontFamily: titleFont,
              fontSize: fontSizes.h2, 
              fontWeight: 700, 
              color: theme.primaryColor, 
              borderBottom: `1px solid ${theme.textColor}55`,
              paddingBottom: '0.1rem',
              margin: '0 0 0.2rem 0',
              textTransform: 'uppercase',
              letterSpacing: '0.08em'
            }}>
              Core Skills
            </h2>
            <p style={{ margin: 0 }}>
              {data.skills.map((skill, idx) => (
                <span key={skill.id}>
                  {skill.name}
                  {idx < data.skills.length - 1 && <span style={{ color: theme.primaryColor }}> • </span>}
                </span>
              ))}
            </p>
          </div>
        )}

        {data.languages.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }} className="print-avoid-break">
            <h2 style={{ 
              fontFamily: titleFont,
              fontSize: fontSizes.h2, 
              fontWeight: 700, 
              color: theme.primaryColor, 
              borderBottom: `1px solid ${theme.textColor}55`,
              paddingBottom: '0.1rem',
              margin: '0 0 0.2rem 0',
              textTransform: 'uppercase',
              letterSpacing: '0.08em'
            }}>
              Languages
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              {data.languages.map((lang) => (
                <div key={lang.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: fontSizes.meta }}>
                  <span style={{ fontWeight: 700 }}>{lang.name}</span>
                  <span style={{ fontStyle: 'italic', color: 'var(--text-muted)' }}>{lang.proficiency}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Custom Sections */}
      {data.customSections.map((section) => (
        section.items.length > 0 && (
          <div key={section.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <h2 style={{ 
              fontFamily: titleFont,
              fontSize: fontSizes.h2, 
              fontWeight: 700, 
              color: theme.primaryColor, 
              borderBottom: `1px solid ${theme.textColor}55`,
              paddingBottom: '0.1rem',
              margin: '0 0 0.2rem 0',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              textAlign: 'center'
            }}>
              {section.name}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {section.items.map((item) => (
                <div key={item.id} className="print-avoid-break" style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontStyle: 'italic' }}>
                    <span>{item.title} {item.subtitle ? `– ${item.subtitle}` : ''}</span>
                    {item.date && (
                      <span style={{ fontSize: fontSizes.meta, color: theme.textColor, fontWeight: 500 }}>{item.date}</span>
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
