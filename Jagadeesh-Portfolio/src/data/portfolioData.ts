export type SectionKey =
  | 'about'
  | 'journey'
  | 'projects'
  | 'skills'
  | 'achievements'
  | 'resume'
  | 'contact';

export type PerspectiveId = 'jagadeesh' | 'recruiter' | 'developer';

export interface ViewerPerspective {
  id: PerspectiveId;
  label: string;
  tagline: string;
  accentHex: string;
  badgeText: string;
  sectionOrder: SectionKey[];
}

export interface PortraitConfig {
  /** Replace with '/assets/your-portrait.webp' once you add your photo to public/assets/. */
  imageUrl: string;
  alt: string;
  /** Set to false once your real portrait is uploaded. */
  isPlaceholder: boolean;
}

export interface ContactLink {
  id: 'email' | 'github' | 'linkedin';
  label: string;
  displayValue: string;
  href: string;
  isPlaceholder: boolean;
}

export interface ProjectEntry {
  id: string;
  code: string;
  title: string;
  subtitle?: string;
  category: string;
  status: string;
  summary: string;
  problemStatement: string;
  architectureHighlights: string[];
  technologies: string[];
  artworkTheme: 'rescuenet' | 'fullstack' | 'ai-lab';
  accentColor: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  isPlaceholderEntry?: boolean;
}

export interface JourneyEpisode {
  code: string;
  phase: 'Education' | 'Development' | 'Campus Leadership';
  title: string;
  organization: string;
  timeframe: string;
  description: string;
  tags: string[];
  isPlaceholder?: boolean;
}

export interface SkillItem {
  name: string;
  code: string;
  context: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  caption: string;
  items: SkillItem[];
}

export interface AchievementItem {
  id: string;
  badge: string;
  title: string;
  organization: string;
  timeframe: string;
  description: string;
  isPlaceholder?: boolean;
}

export interface AboutPillar {
  iconKey: 'education' | 'fullstack' | 'ai' | 'location';
  label: string;
  value: string;
  detail: string;
}

export const profile = {
  fullName: 'Jagadeesh Kuramsetty V S M N Sai',
  displayName: 'Jagadeesh Kuramsetty',
  firstName: 'JAGADEESH',
  lastName: 'KURAMSETTY',
  nameSuffix: 'V S M N SAI',
  seriesTitle: 'PORTFOLIO',
  studioLabel: 'JAGADEESH PORTFOLIO',
  monogram: 'J',
  headline: 'Software Developer | BSc Student',
  shortBio:
    'Aspiring Software Developer and BSc student with hands-on experience in web development and building practical software projects. Familiar with Python, JavaScript, React.js, and Node.js. Interested in software engineering, problem-solving, backend development, and building scalable applications. Brings teamwork, leadership, and event coordination skills.',
  aboutQuote:
    'Aspiring Software Developer and BSc student at BITS Hyderabad, building practical web applications and multi-agent AI systems with Python, JavaScript, React.js, and Node.js.',
  aboutDetail:
    'Focused on software engineering, problem-solving, backend API development, and building scalable applications—alongside leading student initiatives and organizing large-scale college events.',
  degree: 'Bachelor of Science (BSc)',
  institution: 'BITS Hyderabad',
  expectedGraduation: 'Expected Graduation: 2027',
  location: 'Hyderabad, India',
  phone: '9030660269',
  email: 'kjagadeeshkavali1@gmail.com',
  portrait: {
    imageUrl: '/assets/jagadeesh-profile.webp',
    alt: 'Portrait of Jagadeesh Kuramsetty V S M N Sai',
    isPlaceholder: false,
  } satisfies PortraitConfig,
  resumePdfUrl: '/assets/Jagadeesh_Kuramsetty_Resume.pdf',
  resumeDownloadFilename: 'Jagadeesh_Kuramsetty_Resume.pdf',
  hasUploadedResumePdf: true,
  heroBadges: [
    'BITS Hyderabad · BSc (2027)',
    'Hyderabad, India',
    'Featured: RescueNet AI',
  ],
  interests: [
    'Software Engineering',
    'Backend Development',
    'Scalable Applications',
    'Multi-Agent AI Systems',
    'Problem Solving',
  ],
  softSkills: [
    'Leadership',
    'Teamwork',
    'Communication',
    'Problem Solving',
    'Time Management',
    'Adaptability',
  ],
};

export const aboutPillars: AboutPillar[] = [
  {
    iconKey: 'education',
    label: 'Education',
    value: `${profile.degree} · ${profile.institution}`,
    detail: profile.expectedGraduation,
  },
  {
    iconKey: 'fullstack',
    label: 'Backend & Full-Stack',
    value: 'React.js, Node.js, Express.js & REST APIs',
    detail: 'Database persistence with MongoDB, PostgreSQL & SQLite',
  },
  {
    iconKey: 'ai',
    label: 'Languages & Core',
    value: 'Python, JavaScript & DSA',
    detail: 'Problem solving, database management & multi-agent AI workflows',
  },
  {
    iconKey: 'location',
    label: 'Based In',
    value: profile.location,
    detail: 'Social Media Head – College Influencer Club & multi-year Event Organizer',
  },
];

export const contactLinks: ContactLink[] = [
  {
    id: 'email',
    label: 'Email',
    displayValue: 'kjagadeeshkavali1@gmail.com',
    href: 'mailto:kjagadeeshkavali1@gmail.com',
    isPlaceholder: false,
  },
  {
    id: 'github',
    label: 'GitHub',
    displayValue: 'github.com/jagadeesh-niat',
    href: 'https://github.com/jagadeesh-niat',
    isPlaceholder: false,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    displayValue: 'linkedin.com/in/jagadeesh-kuramsetty',
    href: 'https://www.linkedin.com/in/jagadeesh-kuramsetty/',
    isPlaceholder: false,
  },
];

export const viewerPerspectives: ViewerPerspective[] = [
  {
    id: 'jagadeesh',
    label: 'Jagadeesh',
    tagline: 'Complete portfolio in narrative order',
    accentHex: '#dc143c',
    badgeText: 'MAIN',
    sectionOrder: ['about', 'journey', 'projects', 'skills', 'achievements', 'resume', 'contact'],
  },
  {
    id: 'recruiter',
    label: 'Recruiter',
    tagline: 'Resume, RescueNet AI, skills & leadership first',
    accentHex: '#ff2e4c',
    badgeText: 'HIRING',
    sectionOrder: ['projects', 'skills', 'resume', 'achievements', 'about', 'journey', 'contact'],
  },
  {
    id: 'developer',
    label: 'Developer',
    tagline: 'Architecture, stack & engineering journey first',
    accentHex: '#e11d48',
    badgeText: 'DEV',
    sectionOrder: ['projects', 'skills', 'journey', 'about', 'achievements', 'resume', 'contact'],
  },
];

export const sectionNavigation: Record<
  SectionKey,
  { navLabel: string; kicker: string; title: string; subtitle: string }
> = {
  about: {
    navLabel: 'About',
    kicker: 'Episode 01 · The Pilot',
    title: 'About Me',
    subtitle: 'BSc student at BITS Hyderabad focused on software engineering, backend systems, and practical AI.',
  },
  journey: {
    navLabel: 'Journey',
    kicker: 'Episode 02 · Timeline',
    title: 'My Journey',
    subtitle: 'Academic path, RescueNet AI development, and campus leadership & volunteer milestones.',
  },
  projects: {
    navLabel: 'Originals',
    kicker: 'Episode 03 · Featured Productions',
    title: 'Project Originals',
    subtitle: 'Practical software engineering — starring RescueNet AI.',
  },
  skills: {
    navLabel: 'Skills',
    kicker: 'Episode 04 · Technical Arsenal',
    title: 'Technical & Soft Skills',
    subtitle: 'Languages, frontend, backend, databases, tools, CS core, and interpersonal strengths.',
  },
  achievements: {
    navLabel: 'Leadership',
    kicker: 'Episode 05 · Campus & Volunteerism',
    title: 'Leadership & Events',
    subtitle: 'College Influencer Club leadership and multi-year campus event organization.',
  },
  resume: {
    navLabel: 'Resume',
    kicker: 'Episode 06 · Digital Dossier',
    title: 'Resume Dossier',
    subtitle: 'Explore the interactive digital resume dossier or download a PDF copy.',
  },
  contact: {
    navLabel: 'Contact',
    kicker: 'Finale · Connect',
    title: 'To Be Continued',
    subtitle: 'Based in Hyderabad, India — open to software development opportunities and collaborations.',
  },
};

export const journeyEpisodes: JourneyEpisode[] = [
  {
    code: 'S01 · E01',
    phase: 'Education',
    title: 'Bachelor of Science (BSc)',
    organization: 'BITS Hyderabad',
    timeframe: 'Expected Graduation: 2027',
    description:
      'Pursuing a Bachelor of Science degree while building practical web applications, strengthening Data Structures & Algorithms, and practicing Database Management.',
    tags: ['BSc Student', 'BITS Hyderabad', 'Expected 2027'],
  },
  {
    code: 'S01 · E02',
    phase: 'Development',
    title: 'RescueNet AI – Autonomous Emergency Response System',
    organization: 'Full-Stack & Multi-Agent AI Project',
    timeframe: 'Deployed on Vercel',
    description:
      'Developed an AI-powered emergency response platform to coordinate disaster-relief operations and supply distribution with a multi-agent architecture, Node.js/Express.js APIs, React.js frontend, and PostgreSQL storage.',
    tags: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'AI Agents'],
  },
  {
    code: 'S01 · E03',
    phase: 'Campus Leadership',
    title: 'Social Media Head – College Influencer Club',
    organization: 'College Influencer Club',
    timeframe: 'Leadership Role',
    description:
      'Coordinated content creation and social media initiatives, and contributed to promotional campaigns, workshops, and student-engagement activities.',
    tags: ['Leadership', 'Content Creation', 'Workshops', 'Campaigns'],
  },
  {
    code: 'S01 · E04',
    phase: 'Campus Leadership',
    title: 'Campus Event Organizing & Media Volunteering',
    organization: 'Clutch · College Freshers · NAITRA Navaratri',
    timeframe: 'Multi-Year Campus Experience',
    description:
      'Supported planning, coordination, media coverage, and execution across College Freshers (2 Years), NAITRA Navaratri (3 Years), and Clutch College Sports Event.',
    tags: ['College Freshers (2 Yrs)', 'NAITRA Navaratri (3 Yrs)', 'Clutch Sports'],
  },
];

export const projectOriginals: ProjectEntry[] = [
  {
    id: 'rescuenet-ai',
    code: 'ORIGINAL · 01',
    title: 'RescueNet AI',
    subtitle: 'Autonomous Emergency Response System',
    category: 'Multi-Agent AI • Full Stack • Disaster Relief',
    status: 'Featured Original',
    summary:
      'An AI-powered emergency response platform built to coordinate disaster-relief operations and supply distribution using a multi-agent architecture.',
    problemStatement:
      'Disaster-relief coordination requires evaluating weather conditions, supply inventory, available vehicles, and routing simultaneously. RescueNet AI brings these four assessments together in a unified full-stack platform.',
    architectureHighlights: [
      'Implemented a multi-agent architecture for weather, supply, vehicle, and route assessment',
      'Built backend APIs using Node.js and Express.js paired with a React.js frontend',
      'Integrated PostgreSQL for persistent data storage',
      'Deployed the production web application using Vercel',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'AI Agents', 'Vercel'],
    artworkTheme: 'rescuenet',
    accentColor: '#ff2e4c',
    githubUrl: 'https://github.com/jagadeesh-niat/RescueNet-Ai',
    liveDemoUrl: 'https://rescue-net-ai-obus.vercel.app/',
    isPlaceholderEntry: false,
  },
  {
    id: 'project-slot-02',
    code: 'ORIGINAL · 02',
    title: '[Placeholder: Upcoming Project]',
    subtitle: 'Full-Stack / Backend Slot',
    category: 'Placeholder • Web Engineering',
    status: 'Placeholder Slot',
    summary:
      '[Placeholder: Space reserved for your next software project—such as a Node.js & MongoDB/PostgreSQL web application.]',
    problemStatement:
      '[Placeholder: Add the problem statement, architecture decisions, and repository links in src/data/portfolioData.ts once ready.]',
    architectureHighlights: [
      '[Placeholder: Frontend UI built with React.js]',
      '[Placeholder: REST API layer built with Node.js & Express.js]',
      '[Placeholder: Database integration & deployment details]',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    artworkTheme: 'fullstack',
    accentColor: '#dc143c',
    isPlaceholderEntry: true,
  },
  {
    id: 'project-slot-03',
    code: 'ORIGINAL · 03',
    title: '[Placeholder: AI / Python Project]',
    subtitle: 'Python & Problem Solving Slot',
    category: 'Placeholder • Python & Systems',
    status: 'Placeholder Slot',
    summary:
      '[Placeholder: Space reserved for another Python, DSA, or AI-focused software project.]',
    problemStatement:
      '[Placeholder: Document the project goals and implementation details in src/data/portfolioData.ts when ready.]',
    architectureHighlights: [
      '[Placeholder: Core Python logic and algorithmic design]',
      '[Placeholder: Data storage with SQLite or PostgreSQL]',
      '[Placeholder: Testing and API verification via Postman]',
    ],
    technologies: ['Python', 'JavaScript', 'SQLite'],
    artworkTheme: 'ai-lab',
    accentColor: '#e11d48',
    isPlaceholderEntry: true,
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    label: 'Languages',
    caption: 'Core programming languages used across web and AI projects',
    items: [
      {
        name: 'Python',
        code: 'PY',
        context: 'Problem solving, scripting & AI/agent experimentation',
      },
      {
        name: 'JavaScript',
        code: 'JS',
        context: 'Full-stack web development across React.js and Node.js',
      },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    caption: 'User interface markup, styling & component architecture',
    items: [
      { name: 'HTML', code: 'HT', context: 'Semantic, accessible web document structure' },
      { name: 'CSS', code: 'CS', context: 'Responsive styling, layout systems & visual polish' },
      {
        name: 'React.js',
        code: 'RE',
        context: 'Interactive frontend interfaces including RescueNet AI',
      },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    caption: 'Server-side JavaScript & API engineering',
    items: [
      {
        name: 'Node.js',
        code: 'ND',
        context: 'Scalable server runtime for backend services',
      },
      {
        name: 'Express.js',
        code: 'EX',
        context: 'Structured backend APIs powering RescueNet AI',
      },
      {
        name: 'REST APIs',
        code: 'AP',
        context: 'Client-server endpoints, JSON payloads & route handlers',
      },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    caption: 'Relational & document data persistence',
    items: [
      {
        name: 'PostgreSQL',
        code: 'PG',
        context: 'Persistent relational data storage used in RescueNet AI',
      },
      {
        name: 'MongoDB',
        code: 'MG',
        context: 'NoSQL document database for flexible application schemas',
      },
      {
        name: 'SQLite',
        code: 'SL',
        context: 'Lightweight embedded relational database',
      },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    caption: 'Version control, editing & API testing',
    items: [
      { name: 'Git', code: 'GT', context: 'Source version tracking and branching workflows' },
      { name: 'GitHub', code: 'GH', context: 'Repository hosting and collaborative code management' },
      { name: 'VS Code', code: 'VS', context: 'Primary code editor and debugging workspace' },
      { name: 'Postman', code: 'PM', context: 'REST API request testing and endpoint validation' },
    ],
  },
  {
    id: 'core',
    label: 'Core CS',
    caption: 'Foundational software engineering competencies',
    items: [
      {
        name: 'Data Structures and Algorithms',
        code: 'DS',
        context: 'Algorithmic thinking and structured problem analysis',
      },
      {
        name: 'Problem Solving',
        code: 'PS',
        context: 'Breaking down engineering challenges into clean solutions',
      },
      {
        name: 'Database Management',
        code: 'DB',
        context: 'Schema organization, queries & persistent data modeling',
      },
    ],
  },
];

export const campusAchievements: AchievementItem[] = [
  {
    id: 'influencer-club-head',
    badge: 'Leadership',
    title: 'Social Media Head',
    organization: 'College Influencer Club',
    timeframe: 'Campus Leadership',
    description:
      'Coordinated content creation and social media initiatives, and contributed to promotional campaigns, workshops, and student-engagement activities.',
    isPlaceholder: false,
  },
  {
    id: 'naitra-navaratri',
    badge: 'Volunteer · 3 Years',
    title: 'Event Organizer',
    organization: 'NAITRA Navaratri',
    timeframe: '3 Years',
    description:
      'Contributed to organizing college cultural celebrations and coordinating event activities across three editions.',
    isPlaceholder: false,
  },
  {
    id: 'college-freshers',
    badge: 'Volunteer · 2 Years',
    title: 'Event Organizer',
    organization: 'College Freshers',
    timeframe: '2 Years',
    description:
      'Supported event planning, coordination, and execution with organizing teams for two annual College Freshers events.',
    isPlaceholder: false,
  },
  {
    id: 'clutch-sports',
    badge: 'Volunteer',
    title: 'Media Volunteer',
    organization: 'Clutch (College Sports Event)',
    timeframe: 'College Sports Event',
    description:
      'Assisted with media coverage and promotional content for the Clutch college sports event.',
    isPlaceholder: false,
  },
];

export const showreelChapters = [
  {
    episode: '01 · IDENTITY',
    headline: 'Jagadeesh Kuramsetty V S M N Sai',
    body: 'Software Developer | BSc Student at BITS Hyderabad (Expected Graduation: 2027) — based in Hyderabad, India.',
  },
  {
    episode: '02 · FEATURED ORIGINAL',
    headline: 'RescueNet AI',
    body: 'Autonomous Emergency Response System featuring a multi-agent architecture for weather, supply, vehicle, and route assessment.',
  },
  {
    episode: '03 · TECHNICAL STACK',
    headline: 'Python · JavaScript · React.js · Node.js',
    body: 'Backed by Express.js, REST APIs, PostgreSQL, MongoDB, SQLite, and strong foundations in DSA and Database Management.',
  },
  {
    episode: '04 · LEADERSHIP & CAMPUS',
    headline: 'Clubs & Event Organizing',
    body: 'Social Media Head (College Influencer Club), Event Organizer for NAITRA Navaratri (3 Years) & College Freshers (2 Years), and Media Volunteer for Clutch.',
  },
];
