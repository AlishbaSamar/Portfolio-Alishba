export type CTAItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type HeroData = {
  name: string;
  titles: string[];
  bio: string;
  cta: CTAItem[];
};

export type AboutData = {
  description: string;
  stats: { label: string; value: string }[];
};

export type SkillCategory = {
  title: string;
  items: { name: string; icon: string }[];
};

export type Project = {
  name: string;
  description: string;
  stack: string[];
  github: string;
  liveDemo: string;
};

export type TimelineItem = {
  role: string;
  company: string;
  location: string;
  dates: string;
  bullets: string[];
};

export type EducationData = {
  degree: string;
  institution: string;
  dates: string;
  cgpa: string;
  highlight: string;
  courses: string[];
};

export type ContactData = {
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  note: string;
};

export const heroData = {
  name: 'Alishba Samar',
  titles: [
    'Full Stack Developer',
    'MERN Stack Engineer',
    'React Native Developer',
    'CS Student @ GCU Faisalabad',
  ],
  bio: 'Final-year CS student with 3.89 GPA, 2 internships, and 7 shipped full-stack apps.',
  cta: [
    { label: 'View My Work', href: '#projects' },
    { label: 'Download CV', href: '/cv.pdf', external: true },
  ],
};

export const aboutData = {
  description:
    'I am a top-performing CS student and teaching assistant at GCU Faisalabad, passionate about building customer-focused products. As a full-stack developer, I enjoy shipping clean web and mobile experiences using React, Node, and Python. I thrive on mentoring others and solving real problems with thoughtful engineering.',
  stats: [
    { label: 'GPA', value: '3.89' },
    { label: 'Projects Shipped', value: '7+' },
    { label: 'Internships', value: '2' },
    { label: 'Students Mentored', value: '10+' },
  ],
};

export const skillsData: SkillCategory[] = [
  {
    title: 'Frontend',
    items: [
      { name: 'React.js', icon: 'FaReact' },
      { name: 'Next.js', icon: 'SiNextdotjs' },
      { name: 'Tailwind CSS', icon: 'SiTailwindcss' },
      { name: 'HTML5', icon: 'FaCode' },
      { name: 'CSS3', icon: 'FaCode' },
    ],
  },
  {
    title: 'Backend',
    items: [
      { name: 'Node.js', icon: 'FaNodeJs' },
      { name: 'Express.js', icon: 'SiExpress' },
      { name: 'FastAPI', icon: 'SiFastapi' },
      { name: 'REST APIs', icon: 'FaServer' },
      { name: 'JWT Auth', icon: 'FaLock' },
    ],
  },
  {
    title: 'Databases',
    items: [
      { name: 'MongoDB', icon: 'SiMongodb' },
      { name: 'MongoDB Atlas', icon: 'SiMongodb' },
      { name: 'SQLite', icon: 'SiSqlite' },
      { name: 'SQL', icon: 'FaDatabase' },
    ],
  },
  {
    title: 'DevOps & Tools',
    items: [
      { name: 'Git', icon: 'FaGitAlt' },
      { name: 'Docker', icon: 'SiDocker' },
      { name: 'Vercel', icon: 'SiVercel' },
      { name: 'Postman', icon: 'FaTools' },
      { name: 'CI/CD', icon: 'FaTools' },
    ],
  },
  {
    title: 'Languages',
    items: [
      { name: 'TypeScript', icon: 'FaCode' },
      { name: 'JavaScript', icon: 'FaCode' },
      { name: 'Python', icon: 'FaPython' },
      { name: 'C++', icon: 'FaCode' },
      { name: 'SQL', icon: 'FaDatabase' },
    ],
  },
];

export const projectsData: Project[] = [
  {
    name: 'Social Media Platform',
    description: 'Full auth social feed with likes, comments, and follow system.',
    stack: ['React.js', 'Node.js', 'MongoDB', 'JWT'],
    github: 'https://github.com/AlishbaSamar/CodeAlpha_SocialMediaApp',
    liveDemo: '#',
  },
  {
    name: 'E-Commerce Store',
    description: 'Full purchase flow with cart, checkout, and order history.',
    stack: ['React.js', 'Node.js', 'MongoDB', 'JWT'],
    github: 'https://github.com/AlishbaSamar/CodeAlpha_Ecommerce',
    liveDemo: '#',
  },
  {
    name: 'Project Management Tool',
    description: 'Kanban board with drag-and-drop and role-based auth.',
    stack: ['React.js', 'Node.js', 'MongoDB'],
    github: 'https://github.com/AlishbaSamar/codealpha_project-Management-Tool',
    liveDemo: '#',
  },
  {
    name: 'Healthcare Dashboard',
    description: 'Real-time patient monitoring with alerts and anomaly detection.',
    stack: ['React.js', 'FastAPI', 'MongoDB', 'WebSocket', 'Python'],
    github: 'https://github.com/AlishbaSamar/FYP-Health-Dashboard',
    liveDemo: 'https://fyp-project-livid.vercel.app/',
  },
  {
    name: 'Smart Task Manager (Mobile)',
    description: 'Offline-first cross-platform productivity app with notifications.',
    stack: ['React Native', 'SQLite', 'Expo'],
    github: '#',
    liveDemo: '#',
  },
];

export const experienceData: TimelineItem[] = [
  {
    role: 'Full Stack Developer Intern',
    company: 'CodeAlpha (Remote)',
    location: 'Remote',
    dates: 'March 2024 – April 2024',
    bullets: [
      'Built full-stack social and e-commerce features using React, Node.js, and MongoDB.',
      'Implemented authentication, dashboard workflows, and API integrations for shipping-ready apps.',
    ],
  },
  {
    role: 'Full Stack Developer Intern',
    company: 'Decode Labs (Remote)',
    location: 'Remote',
    dates: 'April 2026 – May 2026',
    bullets: [
      'Developed production-grade web applications with React and backend APIs.',
      'Optimized performance and collaborated on agile sprints to deliver fast UI updates.',
    ],
  },
  {
    role: 'Teaching Assistant',
    company: 'CS Dept, GCU Faisalabad',
    location: 'Faisalabad, Pakistan',
    dates: 'Sep 2024 – Present',
    bullets: [
      'Mentored students in data structures, software engineering, and programming labs.',
      'Designed lab exercises and supported peer learning for a stronger CS cohort.',
    ],
  },
];

export const educationData = {
  degree: 'BS Computer Science',
  institution: 'Government College University Faisalabad',
  dates: 'Sep 2022 – Jun 2026',
  cgpa: '3.89 / 4.00',
  highlight: 'Top 5% of batch',
  courses: ['Data Structures & Algorithms', 'Database Systems', 'Software Engineering', 'OOP', 'Computer Networks', 'AI Fundamentals'],
};

export const contactData = {
  email: 'samaralishbasamar@gmail.com',
  phone: '+923707140875',
  linkedin: 'https://www.linkedin.com/in/alishba-samar-samar-227b0b288/',
  github: 'https://github.com/AlishbaSamar',
  note: 'Open to remote opportunities and relocation.',
};
