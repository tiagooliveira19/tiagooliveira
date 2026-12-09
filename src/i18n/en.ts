import type { Dictionary } from '../types/content';

export const en: Dictionary = {
  meta: {
    title: 'Tiago Oliveira — Backend Engineer & Tech Lead',
    description:
      "Tiago Oliveira's resume: Backend Engineering, Tech Lead, Product Owner and Full Stack with 10 years of experience across fintech, healthtech and edtech.",
  },
  nav: {
    about: 'About',
    areas: 'Expertise',
    experience: 'Experience',
    education: 'Education',
    skills: 'Stack',
    downloads: 'Resumes',
    contact: 'Contact',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    primaryLabel: 'Primary navigation',
  },
  theme: {
    toDark: 'Switch to dark mode',
    toLight: 'Switch to light mode',
  },
  lang: {
    pt: 'PT',
    en: 'EN',
    switcherLabel: 'Select language',
  },
  hero: {
    kicker: 'Backend · Tech Lead · Product Owner',
    name: 'Tiago Oliveira',
    lead: '10 years building scalable systems across fintech, healthtech and edtech — focused on backend, architecture and technical leadership.',
    ctaCv: 'Download resume',
    ctaContact: 'Get in touch',
    photoAlt: 'Professional headshot of Tiago Oliveira smiling',
    metrics: [
      { value: '10+', label: 'years in software engineering' },
      { value: '3', label: 'mission-critical domains: fintech, health & edtech' },
      { value: '~20%', label: 'delivery lead-time reduction via Agile practices' },
    ],
  },
  about: {
    title: 'About Me',
    paragraphs: [
      'I’m a technology professional with 10 years of experience in software development, system architecture and technical leadership, working primarily across fintech, healthtech and edtech environments.',
      'My main expertise is Backend Engineering, with strong experience in Node.js, Python, PHP, REST APIs, microservices, distributed systems, databases and cloud environments, including AWS, Azure and GCP.',
      'I also have experience as a Tech Lead, leading engineering teams, supporting architectural decisions, promoting engineering best practices and contributing to the technical evolution of products.',
      'My experience as a Product Owner allows me to bridge technology and business, working with stakeholders to understand needs, prioritize initiatives and translate business requirements into reliable and scalable technical solutions.',
      'As a Full Stack Engineer, I have experience delivering end-to-end solutions, including frontend technologies such as JavaScript, TypeScript and React, while maintaining my primary focus on backend engineering and architecture.',
    ],
  },
  areas: {
    title: 'Areas of Expertise',
    intro: 'Four complementary tracks — leadership, engineering, product and end-to-end delivery.',
    items: [
      {
        id: 'tech-lead',
        title: 'Tech Lead',
        description: 'Technical leadership, architecture, mentoring and engineering decisions.',
        filterCta: 'View experience',
      },
      {
        id: 'backend',
        title: 'Backend Engineer',
        description: 'APIs, microservices, distributed systems, integrations and performance.',
        filterCta: 'View experience',
      },
      {
        id: 'product-owner',
        title: 'Product Owner',
        description: 'Product vision, requirements, prioritization and business-technology alignment.',
        filterCta: 'View experience',
      },
      {
        id: 'fullstack',
        title: 'Full Stack Engineer',
        description: 'End-to-end development with a backend-focused approach.',
        filterCta: 'View experience',
      },
    ],
  },
  experience: {
    title: 'Professional Experience',
    intro: 'Track record across high-impact digital products, combining backend engineering, technical leadership and product vision.',
    filterLabel: 'Filter experience by role',
    showingCount: (visibleCount: number, totalCount: number) =>
      `Showing ${visibleCount} of ${totalCount} experiences`,
    filters: {
      all: 'All',
      backend: 'Backend',
      'tech-lead': 'Tech Lead',
      'product-owner': 'Product Owner',
      fullstack: 'Full Stack',
    },
    items: [
      {
        id: 'fcamara',
        company: 'FCamara',
        role: 'Systems Analyst · Backend Engineer',
        period: 'Jun 2024 – Feb 2026',
        sector: 'Consulting & Enterprise',
        roles: ['backend', 'tech-lead', 'product-owner', 'fullstack'],
        highlights: [
          'Design, development and maintenance of backend services and REST APIs for enterprise applications.',
          'Contribute to architectural decisions with focus on scalability, security and long-term maintainability.',
          'Code review, developer guidance and continuous alignment with cross-functional teams and stakeholders.',
        ],
        technologies: ['Node.js', 'TypeScript', 'REST APIs', 'Architecture', 'Cloud'],
      },
      {
        id: 'grupo-2mi',
        company: 'Grupo 2MI',
        role: 'Tech Lead · Product Owner',
        period: 'May 2023 – May 2024',
        sector: 'Fintech',
        roles: ['backend', 'tech-lead', 'product-owner'],
        highlights: [
          'Led backend development of financial systems and mission-critical APIs across a cross-functional team.',
          'Managed product backlog, sprint planning, roadmap and prioritization directly with business stakeholders.',
          'Implemented Agile engineering practices that reduced delivery time by approximately 20%.',
        ],
        technologies: ['Node.js', 'PHP', 'REST APIs', 'Scrum', 'Roadmap & Backlog'],
      },
      {
        id: 'sonartrade',
        company: 'SonarTrade',
        role: 'Tech Lead · Backend Engineer',
        period: 'Jun 2021 – May 2023',
        sector: 'Fintech · Stock Market',
        roles: ['backend', 'tech-lead', 'product-owner', 'fullstack'],
        highlights: [
          'Led the development of financial platforms and applications for the stock market.',
          'Designed and evolved scalable REST APIs supporting high transaction volumes.',
          'Identified and resolved production performance bottlenecks while mentoring engineers.',
        ],
        technologies: ['Node.js', 'Microservices', 'Performance', 'SQL', 'Cloud'],
      },
      {
        id: 'techtools',
        company: 'Techtools Ventures',
        role: 'Tech Lead · Backend Engineer',
        period: 'Feb 2021 – Jun 2021',
        sector: 'Healthtech',
        roles: ['backend', 'tech-lead', 'product-owner'],
        highlights: [
          'Technical leadership and backend engineering for healthcare platforms and system integrations.',
          'Maintained and evolved production systems ensuring stability, reliability and business alignment.',
        ],
        technologies: ['Backend', 'Integrations', 'REST APIs', 'Agile'],
      },
      {
        id: 'caed',
        company: 'Fundação CAEd',
        role: 'Tech Lead · Backend Engineer',
        period: 'Feb 2020 – Feb 2021',
        sector: 'Edtech',
        roles: ['backend', 'tech-lead', 'fullstack'],
        highlights: [
          'Developed and maintained large-scale educational platforms focused on reliability.',
          'Delivered continuous technical improvements guided by usage metrics and user feedback.',
        ],
        technologies: ['PHP', 'Node.js', 'Databases', 'Product Metrics'],
      },
    ],
  },
  education: {
    title: 'Education & Certifications',
    intro: 'Academic background and certifications supporting engineering, leadership and product management.',
    academicTitle: 'Academic Education',
    certificationsTitle: 'Certifications',
    academic: [
      {
        meta: '2020',
        title: 'MBA in Project Management',
        institution: 'PUC Minas',
      },
      {
        meta: '2018',
        title: 'B.Sc. in Information Systems',
        institution: 'Centro de Ensino Superior de Juiz de Fora',
      },
    ],
    certifications: [
      {
        meta: 'CertiProf',
        title: 'Scrum Foundations Professional Certificate (SFPC)',
        institution: '',
      },
    ],
  },
  skills: {
    title: 'Stack & Skills',
    intro: 'Tools I use and capabilities I apply day to day.',
    stackTitle: 'Tech Stack',
    competenciesTitle: 'Core Competencies',
    stack: [
      {
        title: 'Backend',
        items: ['Node.js', 'NestJS', 'PHP', 'Laravel', 'Python', 'C#'],
      },
      {
        title: 'Frontend',
        items: ['JavaScript', 'TypeScript', 'React', 'Angular', 'Material UI'],
      },
      {
        title: 'Databases',
        items: ['PostgreSQL', 'MySQL', 'SQL Server', 'MongoDB', 'Redis'],
      },
      {
        title: 'Cloud & DevOps',
        items: ['AWS', 'Azure', 'GCP', 'Docker', 'Git', 'CI/CD'],
      },
      {
        title: 'Testing',
        items: ['Unit tests', 'Integration', 'End-to-end'],
      },
      {
        title: 'Project & Agile',
        items: ['Scrum', 'Kanban', 'Jira', 'Confluence', 'Azure DevOps', 'Miro', 'Trello'],
      },
    ],
    competencies: [
      {
        title: 'Engineering',
        items: [
          'REST APIs',
          'Backend architecture',
          'Microservices & distributed systems',
          'Scalability and performance',
          'Application security',
          'System integrations',
          'Unit, integration and e2e testing',
        ],
      },
      {
        title: 'Leadership',
        items: [
          'Technical leadership',
          'Mentoring and code review',
          'Architecture decisions',
          'Engineering best practices',
          'Product technical evolution',
        ],
      },
      {
        title: 'Product',
        items: [
          'Backlog management and refinement',
          'Demand prioritization',
          'Roadmap and continuous value delivery',
          'Requirements gathering & user stories',
          'Stakeholder alignment',
        ],
      },
    ],
  },
  downloads: {
    title: 'Resume Download',
    intro: 'English resume available to preview in the browser or download as PDF.',
    downloadAction: 'Download PDF',
    previewAction: 'Preview',
    items: [
      {
        id: 'resume-en',
        role: 'Senior Backend Engineer & Tech Lead',
        summary: 'Complete English resume covering backend engineering, leadership and product experience.',
        file: 'cv-en.pdf',
        href: 'cvs/cv-en.pdf',
      },
    ],
  },
  contact: {
    title: 'Contact',
    intro: 'Let’s talk about backend challenges, architecture, product or technical leadership.',
    copyEmail: 'Copy email',
    emailCopied: 'Email copied to clipboard.',
    emailCopyError: 'Could not copy email automatically.',
  },
  footer: {
    rights: 'Tiago Oliveira — resume and portfolio.',
    backToTop: 'Back to top',
  },
};
