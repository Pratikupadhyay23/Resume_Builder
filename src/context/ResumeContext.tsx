import React, { createContext, useContext, useState, useEffect } from 'react';
import { ResumeData, ThemeConfig, TemplateType, PersonalInfo, WorkExperience, Education, Project, Skill, Language, CustomSection } from '../types/resume';

interface ResumeContextType {
  resumeData: ResumeData;
  themeConfig: ThemeConfig;
  activeTemplate: TemplateType;
  zoom: number;
  isDarkMode: boolean;
  setResumeData: React.Dispatch<React.SetStateAction<ResumeData>>;
  setThemeConfig: React.Dispatch<React.SetStateAction<ThemeConfig>>;
  setActiveTemplate: React.Dispatch<React.SetStateAction<TemplateType>>;
  setZoom: React.Dispatch<React.SetStateAction<number>>;
  setIsDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
  updatePersonalInfo: (info: Partial<PersonalInfo>) => void;
  updateSummary: (summary: string) => void;
  addWorkExperience: () => void;
  updateWorkExperience: (id: string, exp: Partial<WorkExperience>) => void;
  deleteWorkExperience: (id: string) => void;
  addEducation: () => void;
  updateEducation: (id: string, edu: Partial<Education>) => void;
  deleteEducation: (id: string) => void;
  addProject: () => void;
  updateProject: (id: string, proj: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  addSkill: () => void;
  updateSkill: (id: string, skill: Partial<Skill>) => void;
  deleteSkill: (id: string) => void;
  addLanguage: () => void;
  updateLanguage: (id: string, lang: Partial<Language>) => void;
  deleteLanguage: (id: string) => void;
  addCustomSection: (name: string) => void;
  updateCustomSectionName: (sectionId: string, name: string) => void;
  deleteCustomSection: (sectionId: string) => void;
  addCustomItem: (sectionId: string) => void;
  updateCustomItem: (sectionId: string, itemId: string, item: any) => void;
  deleteCustomItem: (sectionId: string, itemId: string) => void;
  loadSampleData: () => void;
  clearAllData: () => void;
  exportToJSON: () => void;
  importFromJSON: (file: File) => Promise<boolean>;
}

const initialPersonalInfo: PersonalInfo = {
  name: '',
  title: '',
  email: '',
  phone: '',
  website: '',
  address: '',
  github: '',
  linkedin: '',
  photo: '',
};

const initialResumeData: ResumeData = {
  personalInfo: initialPersonalInfo,
  summary: '',
  workExperience: [],
  education: [],
  projects: [],
  skills: [],
  languages: [],
  customSections: [],
};

const defaultThemeConfig: ThemeConfig = {
  primaryColor: '#2563eb', // Indigo / Royal Blue
  accentColor: '#f59e0b', // Amber
  textColor: '#1f2937', // Slate 800
  backgroundColor: '#ffffff',
  fontFamily: 'Inter',
  fontSize: 'medium',
  margins: 'normal',
  sectionSpacing: 'normal',
};

const sampleResumeData: ResumeData = {
  personalInfo: {
    name: 'Alex Morgan',
    title: 'Senior Full Stack Engineer',
    email: 'alex.morgan@dev.com',
    phone: '+1 (555) 019-2834',
    website: 'alexmorgan.dev',
    address: 'San Francisco, CA',
    github: 'github.com/alexmorgan',
    linkedin: 'linkedin.com/in/alexmorgan',
    photo: '',
  },
  summary: 'Innovative and results-driven Senior Full Stack Engineer with 7+ years of experience designing, building, and deploying robust web applications. Expert in React, Node.js, and cloud architecture, with a proven track record of leading development teams, improving system performance, and delivering user-centric digital products.',
  workExperience: [
    {
      id: 'work-1',
      company: 'TechFlow Solutions',
      position: 'Technical Lead',
      location: 'San Francisco, CA',
      startDate: '2022-03',
      endDate: '',
      current: true,
      description: '• Led a team of 6 engineers to redesign and migrate legacy platform to React/Next.js and GraphQL, achieving a 45% increase in page speed and 20% growth in user retention.\n• Designed and architected scale-ready microservices running on Docker and AWS ECS, handling 1.5M+ daily requests.\n• Formulated robust CI/CD deployment pipelines using GitHub Actions, decreasing cycle deployment time by 30%.\n• Mentored junior engineers and implemented high-coverage unit and integration test suites.',
    },
    {
      id: 'work-2',
      company: 'AppForge Studios',
      position: 'Senior Software Engineer',
      location: 'Austin, TX',
      startDate: '2019-06',
      endDate: '2022-02',
      current: false,
      description: '• Developed and launched 4 major full-stack web applications utilizing TypeScript, React, and PostgreSQL.\n• Optimized database queries and index schemas, reducing API response latency by 200ms on core endpoints.\n• Integrated third-party APIs and secure payment systems (Stripe, PayPal) supporting multi-currency transactions.\n• Collaborated closely with UI/UX designers to translate complex Figma mockups into accessible, responsive interface components.',
    }
  ],
  education: [
    {
      id: 'edu-1',
      school: 'Stanford University',
      degree: 'B.S. in Computer Science & Engineering',
      location: 'Stanford, CA',
      startDate: '2015-09',
      endDate: '2019-06',
      current: false,
      description: 'Specialization in Software Engineering and Human-Computer Interaction. Graduated with Honors. Coursework: Advanced Algorithms, Database Systems, Web Security, Distributed Systems.',
    }
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'CloudSync Hub',
      description: 'A real-time file synchronization and backup utility leveraging AWS S3 and WebSockets for seamless collaborative storage. Features instant folder mirroring, end-to-end encryption, and file history versioning.',
      technologies: 'React, Node.js, WebSockets, AWS S3, Redis',
      link: 'github.com/alexmorgan/cloudsync',
    },
    {
      id: 'proj-2',
      name: 'TaskPulse Dashboard',
      description: 'A dynamic, kanban-style project management dashboard engineered with drag-and-drop mechanics. Incorporates visual workload analytics, automatic task assignment rules, and instant slack notification integrations.',
      technologies: 'TypeScript, React, CSS Modules, PostgreSQL, Express',
      link: 'taskpulse-app.io',
    }
  ],
  skills: [
    { id: 'skill-1', name: 'React / Next.js', category: 'Frontend', level: 95 },
    { id: 'skill-2', name: 'TypeScript', category: 'Languages', level: 90 },
    { id: 'skill-3', name: 'Node.js / Express', category: 'Backend', level: 85 },
    { id: 'skill-4', name: 'GraphQL / REST APIs', category: 'Backend', level: 90 },
    { id: 'skill-5', name: 'PostgreSQL / Prisma', category: 'Database', level: 80 },
    { id: 'skill-6', name: 'AWS (S3, EC2, Lambda)', category: 'DevOps', level: 75 },
    { id: 'skill-7', name: 'Docker', category: 'DevOps', level: 80 }
  ],
  languages: [
    { id: 'lang-1', name: 'English', proficiency: 'Native' },
    { id: 'lang-2', name: 'Spanish', proficiency: 'Conversational' }
  ],
  customSections: [
    {
      id: 'custom-1',
      name: 'Certifications',
      items: [
        {
          id: 'citem-1',
          title: 'AWS Certified Solutions Architect – Associate',
          subtitle: 'Amazon Web Services',
          date: '2023-08',
          description: 'Validation of expertise in designing and deploying scalable, highly available, and fault-tolerant systems on AWS.',
        }
      ]
    }
  ],
};

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export const ResumeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData);
  const [themeConfig, setThemeConfig] = useState<ThemeConfig>(defaultThemeConfig);
  const [activeTemplate, setActiveTemplate] = useState<TemplateType>('minimalist');
  const [zoom, setZoom] = useState<number>(1);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  // Load from LocalStorage
  useEffect(() => {
    const savedData = localStorage.getItem('resume_builder_data');
    const savedTheme = localStorage.getItem('resume_builder_theme');
    const savedTemplate = localStorage.getItem('resume_builder_template');
    const savedMode = localStorage.getItem('resume_builder_dark_mode');

    if (savedData) {
      try { setResumeData(JSON.parse(savedData)); } catch (e) { console.error(e); }
    } else {
      // Load sample data on fresh load so the user sees a complete design
      setResumeData(sampleResumeData);
    }

    if (savedTheme) {
      try { setThemeConfig(JSON.parse(savedTheme)); } catch (e) { console.error(e); }
    }
    if (savedTemplate) {
      setActiveTemplate(savedTemplate as TemplateType);
    }
    if (savedMode) {
      setIsDarkMode(savedMode === 'true');
    }
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    if (resumeData !== initialResumeData) {
      localStorage.setItem('resume_builder_data', JSON.stringify(resumeData));
    }
  }, [resumeData]);

  useEffect(() => {
    localStorage.setItem('resume_builder_theme', JSON.stringify(themeConfig));
  }, [themeConfig]);

  useEffect(() => {
    localStorage.setItem('resume_builder_template', activeTemplate);
  }, [activeTemplate]);

  useEffect(() => {
    localStorage.setItem('resume_builder_dark_mode', isDarkMode.toString());
  }, [isDarkMode]);

  // Actions
  const updatePersonalInfo = (info: Partial<PersonalInfo>) => {
    setResumeData(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, ...info },
    }));
  };

  const updateSummary = (summary: string) => {
    setResumeData(prev => ({ ...prev, summary }));
  };

  const addWorkExperience = () => {
    const newWork: WorkExperience = {
      id: `work-${Date.now()}`,
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
    };
    setResumeData(prev => ({
      ...prev,
      workExperience: [...prev.workExperience, newWork],
    }));
  };

  const updateWorkExperience = (id: string, exp: Partial<WorkExperience>) => {
    setResumeData(prev => ({
      ...prev,
      workExperience: prev.workExperience.map(item => item.id === id ? { ...item, ...exp } : item),
    }));
  };

  const deleteWorkExperience = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      workExperience: prev.workExperience.filter(item => item.id !== id),
    }));
  };

  const addEducation = () => {
    const newEdu: Education = {
      id: `edu-${Date.now()}`,
      school: '',
      degree: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
    };
    setResumeData(prev => ({
      ...prev,
      education: [...prev.education, newEdu],
    }));
  };

  const updateEducation = (id: string, edu: Partial<Education>) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.map(item => item.id === id ? { ...item, ...edu } : item),
    }));
  };

  const deleteEducation = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter(item => item.id !== id),
    }));
  };

  const addProject = () => {
    const newProj: Project = {
      id: `proj-${Date.now()}`,
      name: '',
      description: '',
      technologies: '',
      link: '',
    };
    setResumeData(prev => ({
      ...prev,
      projects: [...prev.projects, newProj],
    }));
  };

  const updateProject = (id: string, proj: Partial<Project>) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.map(item => item.id === id ? { ...item, ...proj } : item),
    }));
  };

  const deleteProject = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.filter(item => item.id !== id),
    }));
  };

  const addSkill = () => {
    const newSkill: Skill = {
      id: `skill-${Date.now()}`,
      name: '',
      category: 'Skills',
      level: 80,
    };
    setResumeData(prev => ({
      ...prev,
      skills: [...prev.skills, newSkill],
    }));
  };

  const updateSkill = (id: string, skill: Partial<Skill>) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.map(item => item.id === id ? { ...item, ...skill } : item),
    }));
  };

  const deleteSkill = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.filter(item => item.id !== id),
    }));
  };

  const addLanguage = () => {
    const newLang: Language = {
      id: `lang-${Date.now()}`,
      name: '',
      proficiency: 'Professional',
    };
    setResumeData(prev => ({
      ...prev,
      languages: [...prev.languages, newLang],
    }));
  };

  const updateLanguage = (id: string, lang: Partial<Language>) => {
    setResumeData(prev => ({
      ...prev,
      languages: prev.languages.map(item => item.id === id ? { ...item, ...lang } : item),
    }));
  };

  const deleteLanguage = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      languages: prev.languages.filter(item => item.id !== id),
    }));
  };

  const addCustomSection = (name: string) => {
    const newSection: CustomSection = {
      id: `custom-${Date.now()}`,
      name,
      items: [],
    };
    setResumeData(prev => ({
      ...prev,
      customSections: [...prev.customSections, newSection],
    }));
  };

  const updateCustomSectionName = (sectionId: string, name: string) => {
    setResumeData(prev => ({
      ...prev,
      customSections: prev.customSections.map(sec => sec.id === sectionId ? { ...sec, name } : sec),
    }));
  };

  const deleteCustomSection = (sectionId: string) => {
    setResumeData(prev => ({
      ...prev,
      customSections: prev.customSections.filter(sec => sec.id !== sectionId),
    }));
  };

  const addCustomItem = (sectionId: string) => {
    const newItem = {
      id: `citem-${Date.now()}`,
      title: '',
      subtitle: '',
      date: '',
      description: '',
    };
    setResumeData(prev => ({
      ...prev,
      customSections: prev.customSections.map(sec => {
        if (sec.id === sectionId) {
          return { ...sec, items: [...sec.items, newItem] };
        }
        return sec;
      }),
    }));
  };

  const updateCustomItem = (sectionId: string, itemId: string, item: any) => {
    setResumeData(prev => ({
      ...prev,
      customSections: prev.customSections.map(sec => {
        if (sec.id === sectionId) {
          return {
            ...sec,
            items: sec.items.map(it => it.id === itemId ? { ...it, ...item } : it),
          };
        }
        return sec;
      }),
    }));
  };

  const deleteCustomItem = (sectionId: string, itemId: string) => {
    setResumeData(prev => ({
      ...prev,
      customSections: prev.customSections.map(sec => {
        if (sec.id === sectionId) {
          return {
            ...sec,
            items: sec.items.filter(it => it.id !== itemId),
          };
        }
        return sec;
      }),
    }));
  };

  const loadSampleData = () => {
    setResumeData(sampleResumeData);
  };

  const clearAllData = () => {
    setResumeData(initialResumeData);
  };

  const exportToJSON = () => {
    const dataStr = JSON.stringify({ resumeData, themeConfig, activeTemplate }, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = `${resumeData.personalInfo.name.replace(/\s+/g, '_') || 'resume'}_data.json`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const importFromJSON = (file: File): Promise<boolean> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const parsed = JSON.parse(e.target?.result as string);
          if (parsed.resumeData) setResumeData(parsed.resumeData);
          if (parsed.themeConfig) setThemeConfig(parsed.themeConfig);
          if (parsed.activeTemplate) setActiveTemplate(parsed.activeTemplate);
          resolve(true);
        } catch (err) {
          console.error('Failed to import JSON', err);
          resolve(false);
        }
      };
      reader.readAsText(file);
    });
  };

  return (
    <ResumeContext.Provider value={{
      resumeData,
      themeConfig,
      activeTemplate,
      zoom,
      isDarkMode,
      setResumeData,
      setThemeConfig,
      setActiveTemplate,
      setZoom,
      setIsDarkMode,
      updatePersonalInfo,
      updateSummary,
      addWorkExperience,
      updateWorkExperience,
      deleteWorkExperience,
      addEducation,
      updateEducation,
      deleteEducation,
      addProject,
      updateProject,
      deleteProject,
      addSkill,
      updateSkill,
      deleteSkill,
      addLanguage,
      updateLanguage,
      deleteLanguage,
      addCustomSection,
      updateCustomSectionName,
      deleteCustomSection,
      addCustomItem,
      updateCustomItem,
      deleteCustomItem,
      loadSampleData,
      clearAllData,
      exportToJSON,
      importFromJSON,
    }}>
      {children}
    </ResumeContext.Provider>
  );
};

export const useResume = () => {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
};
