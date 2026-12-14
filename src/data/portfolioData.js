export const PORTFOLIO_DATA = {
  personal: {
    initials: 'JK',
    name: 'Jagadeesh Kuramsetty V S M N Sai',
    shortName: 'Jagadeesh Kuramsetty',
    title: 'Software Developer and BSc Student',
    location: 'Hyderabad, India',
    email: 'kjagadeeshkavali1@gmail.com',
    github: 'https://github.com/jagadeesh-niat',
    heroOneLiner:
      'Software Developer and BSc Student in Hyderabad, building scalable web applications and intelligent systems.',
  },

  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'rescuenet', label: 'Project' },
    { id: 'leadership', label: 'Leadership' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],

  about:
    'Aspiring software developer with hands-on web development and project experience, interested in backend development, problem-solving and scalable applications.',

  education: {
    degree: 'BSc',
    institution: 'BITS Hyderabad',
    expected: 'expected 2027',
  },

  skillGroups: [
    {
      id: 'languages',
      label: 'Languages',
      items: ['C', 'C++', 'Python', 'JavaScript'],
    },
    {
      id: 'frontend',
      label: 'Frontend',
      items: ['HTML', 'CSS', 'React.js'],
    },
    {
      id: 'backend',
      label: 'Backend',
      items: ['Node.js', 'Express.js', 'REST APIs'],
    },
    {
      id: 'databases',
      label: 'Databases',
      items: ['MongoDB', 'PostgreSQL', 'SQLite'],
    },
    {
      id: 'tools',
      label: 'Tools',
      items: ['Git', 'GitHub', 'VS Code', 'Postman'],
    },
    {
      id: 'core',
      label: 'Core',
      items: ['Data Structures and Algorithms', 'Problem Solving', 'Database Management'],
    },
    {
      id: 'soft',
      label: 'Soft Skills',
      items: ['Leadership', 'Teamwork', 'Communication', 'Time Management', 'Adaptability'],
    },
  ],

  rescuenet: {
    title: 'RescueNet AI',
    subtitle: 'Autonomous Emergency Response System',
    overview:
      'AI-powered emergency response platform coordinating disaster relief and supply distribution through a multi-agent architecture for weather, supply, vehicle and route assessment.',
    myWork: [
      'Designed and implemented the multi-agent coordination flow covering weather, supply, vehicle and route assessment.',
      'Built backend REST APIs using Node.js and Express.js paired with a React.js frontend.',
      'Integrated PostgreSQL for persistent storage and deployed the production application on Vercel.',
    ],
    architectureNodes: [
      {
        id: 'frontend',
        title: 'React.js Client',
        detail: 'Emergency dashboard & dispatch view',
      },
      {
        id: 'api',
        title: 'Node.js & Express.js',
        detail: 'REST API orchestration layer',
      },
      {
        id: 'agents',
        title: 'Multi-Agent Engine',
        detail: 'Weather • Supply • Vehicle • Route',
      },
      {
        id: 'db',
        title: 'PostgreSQL',
        detail: 'Persistent state & relief records',
      },
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Multi-Agent AI', 'Vercel'],
    liveUrl: 'https://rescue-net-ai-obus.vercel.app/',
    githubUrl: 'https://github.com/jagadeesh-niat/RescueNet-Ai',
  },

  involvement: [
    {
      id: 'influencer-club',
      category: 'Leadership',
      role: 'Social Media Head',
      organization: 'College Influencer Club',
      detail: 'Coordinated content, social media, campaigns, workshops and student engagement.',
    },
    {
      id: 'clutch',
      category: 'Volunteering',
      role: 'Media Volunteer',
      organization: 'Clutch sports event',
      detail: 'Assisted with media coverage and event promotional content.',
    },
    {
      id: 'freshers',
      category: 'Volunteering • 2 years',
      role: 'Event Organizer',
      organization: 'College Freshers (2 years)',
      detail: 'Supported planning, coordination and execution over two years.',
    },
    {
      id: 'naitra',
      category: 'Volunteering • 3 years',
      role: 'Event Organizer',
      organization: 'NAITRA Navaratri (3 years)',
      detail: 'Helped organize cultural celebrations and coordinate activities over three years.',
    },
  ],
};
