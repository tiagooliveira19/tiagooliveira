export type Locale = 'pt' | 'en';
export type ThemeMode = 'light' | 'dark';
export type RoleFilter = 'all' | 'backend' | 'tech-lead' | 'product-owner' | 'fullstack';

export interface AreaItem {
  id: Exclude<RoleFilter, 'all'>;
  title: string;
  description: string;
  filterCta: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  sector: string;
  roles: Exclude<RoleFilter, 'all'>[];
  highlights: string[];
  technologies: string[];
}

export interface EducationItem {
  meta: string;
  title: string;
  institution: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface DownloadItem {
  id: string;
  role: string;
  summary: string;
  file: string;
  href: string;
}

export interface HeroMetric {
  value: string;
  label: string;
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    about: string;
    areas: string;
    experience: string;
    education: string;
    skills: string;
    downloads: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    primaryLabel: string;
  };
  theme: {
    toDark: string;
    toLight: string;
  };
  lang: {
    pt: string;
    en: string;
    switcherLabel: string;
  };
  hero: {
    kicker: string;
    name: string;
    lead: string;
    ctaCv: string;
    ctaContact: string;
    photoAlt: string;
    metrics: HeroMetric[];
  };
  about: {
    title: string;
    paragraphs: string[];
  };
  areas: {
    title: string;
    intro: string;
    items: AreaItem[];
  };
  experience: {
    title: string;
    intro: string;
    filterLabel: string;
    showingCount: (visibleCount: number, totalCount: number) => string;
    filters: Record<RoleFilter, string>;
    items: ExperienceItem[];
  };
  education: {
    title: string;
    intro: string;
    academicTitle: string;
    certificationsTitle: string;
    academic: EducationItem[];
    certifications: EducationItem[];
  };
  skills: {
    title: string;
    intro: string;
    stackTitle: string;
    competenciesTitle: string;
    stack: SkillGroup[];
    competencies: SkillGroup[];
  };
  downloads: {
    title: string;
    intro: string;
    downloadAction: string;
    previewAction: string;
    items: DownloadItem[];
  };
  contact: {
    title: string;
    intro: string;
    copyEmail: string;
    emailCopied: string;
    emailCopyError: string;
  };
  footer: {
    rights: string;
    backToTop: string;
  };
}
