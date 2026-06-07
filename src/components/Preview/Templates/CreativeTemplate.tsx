import React from 'react';
import { ResumeData, ThemeConfig } from '../../../types/resume';
import { getThemeSpacingStyles, formatDate } from './TemplateStyles';

interface TemplateProps {
  data: ResumeData;
  theme: ThemeConfig;
}

export const CreativeTemplate: React.FC<TemplateProps> = ({ data, theme }) => {
  const { padding, sectionGap, fontSizes, fontFamily } = getThemeSpacingStyles(theme);
  const info = data.personalInfo;

  return (
    <div 
      style={{
        fontFamily: `"${fontFamily}", sans-serif`,
        fontSize: fontSizes.body,
        color: theme.textColor,
        backgroundColor: theme.backgroundColor,
        width: '100%',
        minHeight: '100%',
        boxSizing: 'border-box',
        display: 'grid',
        gridTemplateColumns: '1fr 2fr',
        lineHeight: 1.45,
      }}
    >
      {/* Sidebar Column */}
      <div 
        style={{
          backgroundColor: `${theme.primaryColor}08`,
          borderRight: `1px solid ${theme.primaryColor}1a`,
          padding,
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
        }}
      >
        {/* Photo & Identity */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '0.75rem' }}>
          {info.photo ? (
            <img 
              src={info.photo} 
              alt={info.name} 
              style={{
                width: '110px',
                height: '110px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: `3px solid ${theme.primaryColor}`,
                boxShadow: '0 4px 10px rgba(0,0,0,0.08)'
              }} 
            />
          ) : null}
          <div>
            <h1 style={{ 
              fontSize: fontSizes.h2, 
              fontWeight: 800, 
              color: theme.primaryColor, 
              margin: 0,
              lineHeight: 1.2
            }}>
              {info.name || 'Your Name'}
            </h1>
            <p style={{ 
              fontSize: fontSizes.meta, 
              fontWeight: 600, 
              color: 'var(--text-muted)', 
              marginTop: '0.2rem',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              {info.title || 'Professional Title'}
            </p>
          </div>
        </div>

        {/* Contact info list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', borderTop: `1px solid ${theme.primaryColor}22`, paddingTop: '1rem' }}>
          <h3 style={{ fontSize: fontSizes.meta, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: theme.primaryColor, margin: '0 0 0.25rem 0' }}>
            Contact
          </h3>
          {info.email && (
            <div style={{ wordBreak: 'break-all' }}>
              <div style={{ fontSize: '9px', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600 }}>Email</div>
              <div style={{ fontSize: fontSizes.meta }}>{info.email}</div>
            </div>
          )}
          {info.phone && (
            <div>
              <div style={{ fontSize: '9px', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600 }}>Phone</div>
              <div style={{ fontSize: fontSizes.meta }}>{info.phone}</div>
            </div>
          )}
          {info.address && (
            <div>
              <div style={{ fontSize: '9px', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600 }}>Location</div>
              <div style={{ fontSize: fontSizes.meta }}>{info.address}</div>
            </div>
          )}
          {info.website && (
            <div style={{ wordBreak: 'break-all' }}>
              <div style={{ fontSize: '9px', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600 }}>Website</div>
              <div style={{ fontSize: fontSizes.meta, color: theme.primaryColor }}>{info.website}</div>
            </div>
          )}
          {info.github && (
            <div style={{ wordBreak: 'break-all' }}>
              <div style={{ fontSize: '9px', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600 }}>GitHub</div>
              <div style={{ fontSize: fontSizes.meta }}>{info.github}</div>
            </div>
          )}
          {info.linkedin && (
            <div style={{ wordBreak: 'break-all' }}>
              <div style={{ fontSize: '9px', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600 }}>LinkedIn</div>
              <div style={{ fontSize: fontSizes.meta }}>{info.linkedin}</div>
            </div>
          )}
        </div>

        {/* Skills with bars */}
        {data.skills.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', borderTop: `1px solid ${theme.primaryColor}22`, paddingTop: '1rem' }} className="print-avoid-break">
            <h3 style={{ fontSize: fontSizes.meta, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: theme.primaryColor, margin: '0 0 0.25rem 0' }}>
              Skills
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {data.skills.map((skill) => (
                <div key={skill.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: fontSizes.meta, fontWeight: 500 }}>
                    <span>{skill.name}</span>
                    <span style={{ fontSize: '9px', color: 'var(--text-muted)' }}>{skill.level}%</span>
                  </div>
                  <div style={{ width: '100%', height: '5px', borderRadius: '2.5px', backgroundColor: `${theme.primaryColor}1a`, overflow: 'hidden' }}>
                    <div style={{ width: `${skill.level}%`, backgroundColor: theme.primaryColor, height: '100%', borderRadius: '2.5px' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Languages */}
        {data.languages.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', borderTop: `1px solid ${theme.primaryColor}22`, paddingTop: '1rem' }} className="print-avoid-break">
            <h3 style={{ fontSize: fontSizes.meta, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: theme.primaryColor, margin: '0 0 0.25rem 0' }}>
              Languages
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              {data.languages.map((lang) => (
                <div key={lang.id} style={{ fontSize: fontSizes.meta }}>
                  <div style={{ fontWeight: 600 }}>{lang.name}</div>
                  <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>{lang.proficiency}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Details Column */}
      <div 
        style={{
          padding,
          display: 'flex',
          flexDirection: 'column',
          gap: sectionGap,
        }}
      >
        {/* Profile Summary */}
        {data.summary && (
          <div className="print-avoid-break" style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <h2 style={{ 
              fontSize: fontSizes.h3, 
              fontWeight: 700, 
              color: theme.primaryColor, 
              textTransform: 'uppercase', 
              letterSpacing: '0.05em', 
              borderBottom: `2px solid ${theme.primaryColor}`, 
              paddingBottom: '0.2rem',
              margin: '0 0 0.25rem 0' 
            }}>
              Profile
            </h2>
            <p style={{ margin: 0 }}>{data.summary}</p>
          </div>
        )}

        {/* Work Experience */}
        {data.workExperience.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <h2 style={{ 
              fontSize: fontSizes.h3, 
              fontWeight: 700, 
              color: theme.primaryColor, 
              textTransform: 'uppercase', 
              letterSpacing: '0.05em', 
              borderBottom: `2px solid ${theme.primaryColor}`, 
              paddingBottom: '0.2rem',
              margin: '0 0 0.25rem 0' 
            }}>
              Experience
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {data.workExperience.map((exp) => (
                <div key={exp.id} className="print-avoid-break" style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                    <h3 style={{ fontSize: fontSizes.body, fontWeight: 700, margin: 0 }}>
                      {exp.position} <span style={{ color: theme.primaryColor, fontWeight: 500 }}>@ {exp.company}</span>
                    </h3>
                    <span style={{ fontSize: fontSizes.meta, color: 'var(--text-muted)', fontWeight: 500 }}>
                      {formatDate(exp.startDate)} – {formatDate(exp.endDate, exp.current)}
                    </span>
                  </div>
                  {exp.location && (
                    <div style={{ fontSize: fontSizes.meta, color: 'var(--text-muted)', fontStyle: 'italic', marginBottom: '0.2rem' }}>
                      {exp.location}
                    </div>
                  )}
                  {exp.description && (
                    <p style={{ margin: 0, whiteSpace: 'pre-line', fontSize: '0.95em', opacity: 0.9 }}>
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
              fontSize: fontSizes.h3, 
              fontWeight: 700, 
              color: theme.primaryColor, 
              textTransform: 'uppercase', 
              letterSpacing: '0.05em', 
              borderBottom: `2px solid ${theme.primaryColor}`, 
              paddingBottom: '0.2rem',
              margin: '0 0 0.25rem 0' 
            }}>
              Education
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {data.education.map((edu) => (
                <div key={edu.id} className="print-avoid-break" style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                    <h3 style={{ fontSize: fontSizes.body, fontWeight: 700, margin: 0 }}>
                      {edu.degree}
                    </h3>
                    <span style={{ fontSize: fontSizes.meta, color: 'var(--text-muted)', fontWeight: 500 }}>
                      {formatDate(edu.startDate)} – {formatDate(edu.endDate, edu.current)}
                    </span>
                  </div>
                  <div style={{ fontSize: fontSizes.meta, color: theme.primaryColor, fontWeight: 500 }}>
                    {edu.school}{edu.location ? ` | ${edu.location}` : ''}
                  </div>
                  {edu.description && (
                    <p style={{ margin: '0.15rem 0 0 0', fontSize: '0.95em', opacity: 0.9 }}>{edu.description}</p>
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
              fontSize: fontSizes.h3, 
              fontWeight: 700, 
              color: theme.primaryColor, 
              textTransform: 'uppercase', 
              letterSpacing: '0.05em', 
              borderBottom: `2px solid ${theme.primaryColor}`, 
              paddingBottom: '0.2rem',
              margin: '0 0 0.25rem 0' 
            }}>
              Projects
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {data.projects.map((proj) => (
                <div key={proj.id} className="print-avoid-break" style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                    <h3 style={{ fontSize: fontSizes.body, fontWeight: 700, margin: 0 }}>
                      {proj.name}
                    </h3>
                    {proj.link && (
                      <span style={{ fontSize: fontSizes.meta, color: theme.accentColor, fontWeight: 500 }}>
                        {proj.link}
                      </span>
                    )}
                  </div>
                  {proj.technologies && (
                    <div style={{ fontSize: '11px', color: theme.primaryColor, fontWeight: 600 }}>
                      {proj.technologies}
                    </div>
                  )}
                  {proj.description && (
                    <p style={{ margin: '0.15rem 0 0 0', fontSize: '0.95em', opacity: 0.9 }}>{proj.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Custom Sections */}
        {data.customSections.map((section) => (
          section.items.length > 0 && (
            <div key={section.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <h2 style={{ 
                fontSize: fontSizes.h3, 
                fontWeight: 700, 
                color: theme.primaryColor, 
                textTransform: 'uppercase', 
                letterSpacing: '0.05em', 
                borderBottom: `2px solid ${theme.primaryColor}`, 
                paddingBottom: '0.2rem',
                margin: '0 0 0.25rem 0' 
              }}>
                {section.name}
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {section.items.map((item) => (
                  <div key={item.id} className="print-avoid-break" style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                      <h3 style={{ fontSize: fontSizes.body, fontWeight: 700, margin: 0 }}>
                        {item.title} {item.subtitle ? `– ${item.subtitle}` : ''}
                      </h3>
                      {item.date && (
                        <span style={{ fontSize: fontSizes.meta, color: 'var(--text-muted)' }}>{item.date}</span>
                      )}
                    </div>
                    {item.description && (
                      <p style={{ margin: '0.15rem 0 0 0', fontSize: '0.95em', opacity: 0.9 }}>{item.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )
        ))}
      </div>
    </div>
  );
};
