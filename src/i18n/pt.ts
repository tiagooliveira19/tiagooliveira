import type { Dictionary } from '../types/content';

export const pt: Dictionary = {
  meta: {
    title: 'Tiago Oliveira — Backend Engineer & Tech Lead',
    description:
      'Currículo de Tiago Oliveira: Backend Engineering, Tech Lead, Product Owner e Full Stack com 10 anos de experiência em fintech, healthtech e edtech.',
  },
  nav: {
    about: 'Sobre',
    areas: 'Áreas',
    experience: 'Experiência',
    education: 'Formação',
    skills: 'Stack',
    downloads: 'Currículos',
    contact: 'Contato',
    openMenu: 'Abrir menu de navegação',
    closeMenu: 'Fechar menu de navegação',
    primaryLabel: 'Navegação principal',
  },
  theme: {
    toDark: 'Ativar modo escuro',
    toLight: 'Ativar modo claro',
  },
  lang: {
    pt: 'PT',
    en: 'EN',
    switcherLabel: 'Selecionar idioma',
  },
  hero: {
    kicker: 'Backend · Tech Lead · Product Owner',
    name: 'Tiago Oliveira',
    lead: '10 anos construindo sistemas escaláveis em fintech, healthtech e edtech — com foco em backend, arquitetura e liderança técnica.',
    ctaCv: 'Baixar currículos',
    ctaContact: 'Falar comigo',
    photoAlt: 'Retrato profissional de Tiago Oliveira sorrindo',
    metrics: [
      { value: '10+', label: 'anos em engenharia de software' },
      { value: '3', label: 'setores críticos: fintech, health & edtech' },
      { value: '~20%', label: 'redução no tempo de entrega com agilidade' },
    ],
  },
  about: {
    title: 'Sobre mim',
    paragraphs: [
      'Sou um profissional de tecnologia com 10 anos de experiência em desenvolvimento de software, arquitetura de sistemas e liderança técnica, atuando principalmente em ambientes de fintech, healthtech e edtech.',
      'Minha principal especialidade é Backend Engineering, com experiência em Node.js, Python, PHP, APIs REST, microsserviços, sistemas distribuídos, bancos de dados e ambientes cloud, incluindo AWS, Azure e GCP.',
      'Também tenho experiência como Tech Lead, liderando times, apoiando decisões arquiteturais, promovendo boas práticas e contribuindo para a evolução técnica dos produtos.',
      'Minha experiência como Product Owner me permite atuar na interseção entre tecnologia e negócio, trabalhando com stakeholders para entender necessidades, priorizar demandas e transformar requisitos de negócio em soluções técnicas confiáveis e escaláveis.',
      'Como Full Stack Engineer, possuo experiência no desenvolvimento end-to-end, incluindo tecnologias frontend como JavaScript, TypeScript e React, mantendo meu foco principal em backend e arquitetura.',
    ],
  },
  areas: {
    title: 'Áreas de atuação',
    intro: 'Quatro frentes que se complementam — liderança, engenharia, produto e entrega end-to-end.',
    items: [
      {
        id: 'tech-lead',
        title: 'Tech Lead',
        description: 'Liderança técnica, arquitetura, mentoria e decisões de engenharia.',
        filterCta: 'Ver experiências',
      },
      {
        id: 'backend',
        title: 'Backend Engineer',
        description: 'APIs, microsserviços, sistemas distribuídos, integrações e performance.',
        filterCta: 'Ver experiências',
      },
      {
        id: 'product-owner',
        title: 'Product Owner',
        description: 'Visão de produto, requisitos, priorização e alinhamento entre negócio e tecnologia.',
        filterCta: 'Ver experiências',
      },
      {
        id: 'fullstack',
        title: 'Full Stack Engineer',
        description: 'Desenvolvimento end-to-end com foco em backend.',
        filterCta: 'Ver experiências',
      },
    ],
  },
  experience: {
    title: 'Experiência profissional',
    intro: 'Trajetória em produtos digitais de alta criticidade, unindo entrega backend, liderança técnica e visão de produto.',
    filterLabel: 'Filtrar experiência por perfil',
    showingCount: (visibleCount: number, totalCount: number) =>
      `Exibindo ${visibleCount} de ${totalCount} experiências`,
    filters: {
      all: 'Todas',
      backend: 'Backend',
      'tech-lead': 'Tech Lead',
      'product-owner': 'Product Owner',
      fullstack: 'Full Stack',
    },
    items: [
      {
        id: 'fcamara',
        company: 'FCamara',
        role: 'Analista de Sistemas · Backend Engineer',
        period: 'Jun. 2024 – Fev. 2026',
        sector: 'Consultoria & Enterprise',
        roles: ['backend', 'tech-lead', 'product-owner', 'fullstack'],
        highlights: [
          'Referência técnica para soluções backend e APIs REST em projetos sob demanda de alta criticidade.',
          'Apoio e definição de decisões arquiteturais com foco em escalabilidade, segurança e manutenibilidade.',
          'Revisão de código, orientação técnica ao time e alinhamento contínuo com stakeholders de negócio.',
        ],
        technologies: ['Node.js', 'TypeScript', 'APIs REST', 'Arquitetura', 'Cloud'],
      },
      {
        id: 'grupo-2mi',
        company: 'Grupo 2MI',
        role: 'Tech Lead · Product Owner',
        period: 'Mai. 2023 – Mai. 2024',
        sector: 'Fintech',
        roles: ['backend', 'tech-lead', 'product-owner'],
        highlights: [
          'Liderança técnica de time multidisciplinar no desenvolvimento de sistemas backend e APIs críticas para o setor financeiro.',
          'Gestão de backlog, definição de roadmap e priorização técnica e funcional junto aos stakeholders.',
          'Adoção de práticas ágeis que reduziram o tempo de entrega em aproximadamente 20%.',
        ],
        technologies: ['Node.js', 'PHP', 'APIs REST', 'Scrum', 'Roadmap & Backlog'],
      },
      {
        id: 'sonartrade',
        company: 'SonarTrade',
        role: 'Tech Lead · Backend Engineer',
        period: 'Jun. 2021 – Mai. 2023',
        sector: 'Fintech · Mercado de Ações',
        roles: ['backend', 'tech-lead', 'product-owner', 'fullstack'],
        highlights: [
          'Liderança e desenvolvimento de plataformas financeiras voltadas ao mercado de ações.',
          'Evolução de arquiteturas baseadas em APIs escaláveis suportando alto volume de requisições.',
          'Identificação e resolução de gargalos de performance em produção e mentoria técnica do time.',
        ],
        technologies: ['Node.js', 'Microsserviços', 'Performance', 'SQL', 'Cloud'],
      },
      {
        id: 'techtools',
        company: 'Techtools Ventures',
        role: 'Tech Lead · Backend Engineer',
        period: 'Fev. 2021 – Jun. 2021',
        sector: 'Healthtech',
        roles: ['backend', 'tech-lead', 'product-owner'],
        highlights: [
          'Liderança técnica e desenvolvimento de soluções backend e integrações para plataformas da área da saúde.',
          'Manutenção evolutiva com foco em estabilidade, confiabilidade e comunicação eficiente entre time técnico e negócio.',
        ],
        technologies: ['Backend', 'Integrações', 'APIs REST', 'Agile'],
      },
      {
        id: 'caed',
        company: 'Fundação CAEd',
        role: 'Tech Lead · Backend Engineer',
        period: 'Fev. 2020 – Fev. 2021',
        sector: 'Edtech',
        roles: ['backend', 'tech-lead', 'fullstack'],
        highlights: [
          'Desenvolvimento e evolução de plataformas educacionais de larga escala.',
          'Implementação de melhorias técnicas contínuas orientadas por métricas de uso e feedback dos usuários.',
        ],
        technologies: ['PHP', 'Node.js', 'Bancos de Dados', 'Métricas & Produto'],
      },
    ],
  },
  education: {
    title: 'Formação e certificações',
    intro: 'Base acadêmica e certificações que sustentam a atuação em engenharia, liderança e gestão de produto.',
    academicTitle: 'Formação acadêmica',
    certificationsTitle: 'Certificações',
    academic: [
      {
        meta: '2020',
        title: 'MBA em Gerenciamento de Projetos',
        institution: 'PUC Minas',
      },
      {
        meta: '2018',
        title: 'Bacharelado em Sistemas de Informação',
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
    title: 'Stack e competências',
    intro: 'Ferramentas que utilizo e capacidades que aplico no dia a dia.',
    stackTitle: 'Stack técnica',
    competenciesTitle: 'Competências',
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
        title: 'Banco de dados',
        items: ['PostgreSQL', 'MySQL', 'SQL Server', 'MongoDB', 'Redis'],
      },
      {
        title: 'Cloud & DevOps',
        items: ['AWS', 'Azure', 'GCP', 'Docker', 'Git', 'CI/CD'],
      },
      {
        title: 'Testes',
        items: ['Testes unitários', 'Integração', 'End-to-end'],
      },
      {
        title: 'Projeto & Agile',
        items: ['Scrum', 'Kanban', 'Jira', 'Confluence', 'Azure DevOps', 'Miro', 'Trello'],
      },
    ],
    competencies: [
      {
        title: 'Engenharia',
        items: [
          'APIs REST',
          'Arquitetura backend',
          'Microsserviços e sistemas distribuídos',
          'Escalabilidade e performance',
          'Segurança de aplicações',
          'Integrações',
          'Testes unitários, integração e e2e',
        ],
      },
      {
        title: 'Liderança',
        items: [
          'Liderança técnica',
          'Mentoria e revisão de código',
          'Decisões de arquitetura',
          'Boas práticas de engenharia',
          'Evolução técnica do produto',
        ],
      },
      {
        title: 'Produto',
        items: [
          'Gestão e refinamento de backlog',
          'Priorização de demandas',
          'Roadmap e entrega de valor contínua',
          'Levantamento de requisitos e user stories',
          'Alinhamento com stakeholders',
        ],
      },
    ],
  },
  downloads: {
    title: 'Currículos para download',
    intro: 'Versões direcionadas por cargo. Você pode visualizar no navegador ou baixar o PDF diretamente.',
    downloadAction: 'Baixar PDF',
    previewAction: 'Visualizar',
    items: [
      {
        id: 'backend-pt',
        role: 'Backend Engineer',
        summary: 'Foco em APIs, microsserviços, arquitetura, performance e cloud.',
        file: 'cv-backend-engineer-pt.pdf',
        href: 'cvs/cv-backend-engineer-pt.pdf',
      },
      {
        id: 'tech-lead-pt',
        role: 'Tech Lead',
        summary: 'Foco em liderança técnica, arquitetura, mentoria e entregas.',
        file: 'cv-tech-lead-pt.pdf',
        href: 'cvs/cv-tech-lead-pt.pdf',
      },
      {
        id: 'po-pt',
        role: 'Product Owner',
        summary: 'Foco em roadmap, backlog, priorização e ponte negócio-tecnologia.',
        file: 'cv-product-owner-pt.pdf',
        href: 'cvs/cv-product-owner-pt.pdf',
      },
      {
        id: 'fullstack-pt',
        role: 'Full Stack Engineer',
        summary: 'Foco em entrega end-to-end com base sólida em backend.',
        file: 'cv-fullstack-engineer-pt.pdf',
        href: 'cvs/cv-fullstack-engineer-pt.pdf',
      },
    ],
  },
  contact: {
    title: 'Contato',
    intro: 'Vamos conversar sobre desafios de backend, arquitetura, produto ou liderança técnica.',
    copyEmail: 'Copiar e-mail',
    emailCopied: 'E-mail copiado para a área de transferência.',
    emailCopyError: 'Não foi possível copiar o e-mail automaticamente.',
  },
  footer: {
    rights: 'Tiago Oliveira — currículo e portfólio.',
    backToTop: 'Voltar ao topo',
  },
};
