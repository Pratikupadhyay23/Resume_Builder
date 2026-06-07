export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  website: string;
  address: string;
  github: string;
  linkedin: string;
  photo: string; // Base64 or object URL
}

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string; // Multiline text
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string; // Comma separated or string array
  link: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string; // e.g. Languages, Tools
  level: number; // 0 to 100
}

export interface Language {
  id: string;
  name: string;
  proficiency: string; // e.g. Native, Professional, Intermediate
}

export interface CustomSectionItem {
  id: string;
  title: string;
  subtitle?: string;
  date?: string;
  description: string;
}

export interface CustomSection {
  id: string;
  name: string;
  items: CustomSectionItem[];
}

export interface ThemeConfig {
  primaryColor: string;
  accentColor: string;
  textColor: string;
  backgroundColor: string; // Paper background
  fontFamily: string; // 'Inter', 'Roboto', 'Playfair Display', 'Outfit', 'Fira Code'
  fontSize: 'small' | 'medium' | 'large';
  margins: 'compact' | 'normal' | 'relaxed';
  sectionSpacing: 'compact' | 'normal' | 'relaxed';
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  workExperience: WorkExperience[];
  education: Education[];
  projects: Project[];
  skills: Skill[];
  languages: Language[];
  customSections: CustomSection[];
}

export type TemplateType = 'minimalist' | 'creative' | 'executive' | 'tech';
