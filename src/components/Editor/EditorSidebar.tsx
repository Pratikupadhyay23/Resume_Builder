import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import { FormAccordion } from './FormAccordion';
import { PersonalInfoForm } from './PersonalInfoForm';
import { ExperienceForm } from './ExperienceForm';
import { EducationForm } from './EducationForm';
import { ProjectsForm } from './ProjectsForm';
import { SkillsForm } from './SkillsForm';
import { LanguagesForm } from './LanguagesForm';
import { CustomSectionsForm } from './CustomSectionsForm';
import { User, FileText, Briefcase, GraduationCap, FolderGit2, Cpu, Languages, Layers } from 'lucide-react';

export const EditorSidebar: React.FC = () => {
  const { resumeData, updateSummary } = useResume();
  const [activeSection, setActiveSection] = useState<string | null>('personal');

  const toggleSection = (section: string) => {
    setActiveSection(prev => (prev === section ? null : section));
  };

  return (
    <div 
      className="editor-sidebar"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderRight: '1px solid var(--border-color)',
        height: '100%',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        transition: 'background-color var(--transition-normal), border-color var(--transition-normal)',
      }}
    >
      <div style={{ padding: '1.2rem', borderBottom: '1px solid var(--border-color)' }}>
        <h2 style={{ fontSize: '1.1rem', fontWeight: 700, letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--border-focus)' }}></span>
          Resume Information
        </h2>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Fill in details to build your resume in real-time.</p>
      </div>

      <div style={{ flex: 1 }}>
        {/* Personal Details */}
        <FormAccordion 
          title="Personal Info" 
          icon={<User size={18} />} 
          isOpen={activeSection === 'personal'} 
          onToggle={() => toggleSection('personal')}
        >
          <PersonalInfoForm />
        </FormAccordion>

        {/* Professional Summary */}
        <FormAccordion 
          title="Professional Summary" 
          icon={<FileText size={18} />} 
          isOpen={activeSection === 'summary'} 
          onToggle={() => toggleSection('summary')}
        >
          <div className="form-group" style={{ marginTop: '0.5rem' }}>
            <label className="form-label">Write a brief summary of your skills and career highlights</label>
            <textarea 
              value={resumeData.summary} 
              onChange={(e) => updateSummary(e.target.value)} 
              placeholder="e.g. Experienced software engineer specializing in web application development..." 
              className="form-input form-textarea" 
              style={{ minHeight: '150px' }}
            />
          </div>
        </FormAccordion>

        {/* Work Experience */}
        <FormAccordion 
          title="Work Experience" 
          icon={<Briefcase size={18} />} 
          isOpen={activeSection === 'experience'} 
          onToggle={() => toggleSection('experience')}
        >
          <ExperienceForm />
        </FormAccordion>

        {/* Education */}
        <FormAccordion 
          title="Education" 
          icon={<GraduationCap size={18} />} 
          isOpen={activeSection === 'education'} 
          onToggle={() => toggleSection('education')}
        >
          <EducationForm />
        </FormAccordion>

        {/* Projects */}
        <FormAccordion 
          title="Projects" 
          icon={<FolderGit2 size={18} />} 
          isOpen={activeSection === 'projects'} 
          onToggle={() => toggleSection('projects')}
        >
          <ProjectsForm />
        </FormAccordion>

        {/* Skills */}
        <FormAccordion 
          title="Skills" 
          icon={<Cpu size={18} />} 
          isOpen={activeSection === 'skills'} 
          onToggle={() => toggleSection('skills')}
        >
          <SkillsForm />
        </FormAccordion>

        {/* Languages */}
        <FormAccordion 
          title="Languages" 
          icon={<Languages size={18} />} 
          isOpen={activeSection === 'languages'} 
          onToggle={() => toggleSection('languages')}
        >
          <LanguagesForm />
        </FormAccordion>

        {/* Custom Sections */}
        <FormAccordion 
          title="Custom Sections" 
          icon={<Layers size={18} />} 
          isOpen={activeSection === 'custom'} 
          onToggle={() => toggleSection('custom')}
        >
          <CustomSectionsForm />
        </FormAccordion>
      </div>
    </div>
  );
};
