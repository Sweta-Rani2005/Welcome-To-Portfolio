export interface SkillGroup {
  id: string;
  category: string;
  subtitle: string;
  skills: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  status: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  duration: string;
  type: 'Internship' | 'Training';
  grade?: string;
  summary: string;
  /** Supplied certificate file path or external URL when available */
  certificateUrl?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  technologies: string[];
  description: string;
  highlights: string[];
  visualType: 'finance' | 'ecommerce';
  /** Populate with actual repository or live deployment URLs when available */
  liveUrl?: string;
  repoUrl?: string;
  repoLabel?: string;
}

export type CertificationProvider =
  | 'NPTEL'
  | 'Cisco'
  | 'Spoken Tutorial'
  | 'NISM'
  | 'Internship & Training';

export type CertificationIconType =
  | 'database'
  | 'book'
  | 'code'
  | 'network'
  | 'security'
  | 'data'
  | 'ai'
  | 'terminal'
  | 'award'
  | 'briefcase';

export interface CertificationItem {
  id: string;
  title: string;
  provider: CertificationProvider;
  organization?: string;
  credentialDetail?: string;
  iconType: CertificationIconType;
  certificateUrl?: string;
  verificationNote?: string;
}

export const PROFILE = {
  brand: 'SWETA',
  fullName: 'Sweta Rani',
  headline: "Hi, I'm Sweta Rani",
  subtitle: 'B.Tech CSE Student | Software & Web Development Enthusiast',
  animatedRoles: [
    'B.Tech CSE Student',
    'Software & Web Development Enthusiast',
    'Python & Web Technologies Learner',
  ],
  intro:
    'Computer Science and Engineering undergraduate at Government Engineering College, Sheikhpura, focused on software development, web technologies, databases, and building practical applications.',
  aboutParagraphs: [
    'I am pursuing a Bachelor of Technology in Computer Science and Engineering (2023–2027) at Government Engineering College, Sheikhpura, where I maintain a CGPA of 7.43/10.',
    'My core interest lies in software development and web technologies—spanning programming in C, C++, Python, and Java alongside responsive frontend development with HTML, CSS, and JavaScript, and relational database design with MySQL and PostgreSQL.',
    'Through internships in web development, software development, and IoT, structured Python programming training, and hands-on projects such as an AI Finance Dashboard and a Clothing E-Commerce Website, I continuously translate computer science fundamentals into working software.',
  ],
  portraitUrl: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_4.44.39_PM_fcc33ff5.jpeg',
  /** Supplied official resume PDF (can also be replaced with a Google Drive URL) */
  resumeUrl: '/assets/aistudio/Sweta_Rani_Resume__3__8b1ba483.pdf',
  resumeFileName: 'Sweta-Rani-Resume.pdf',
  contact: {
    email: 'swetarani.703314@gmail.com',
    location: 'Nawada, Bihar, India',
    linkedinUrl: 'https://www.linkedin.com/in/sweta-rani-cse',
    githubUrl: 'https://github.com/Sweta-Rani2005/learning-git',
  },
  institution: 'Government Engineering College, Sheikhpura',
  degreeShort: 'B.Tech CSE (2023–2027)',
  cgpa: '7.43 / 10',
};

export const HERO_METRICS = [
  { value: '7.43', suffix: '/10', label: 'Current B.Tech CGPA' },
  { value: '04', suffix: '', label: 'Internships & Trainings' },
  { value: '16', suffix: '', label: 'Technical Certifications' },
  { value: '02', suffix: '', label: 'Featured Projects' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    category: 'Programming',
    subtitle: 'Foundational systems & object-oriented languages',
    skills: ['C', 'C++', 'Python', 'Java'],
  },
  {
    id: 'web',
    category: 'Web Technologies',
    subtitle: 'Responsive layouts & client-side interactivity',
    skills: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'database',
    category: 'Database',
    subtitle: 'Relational modeling & structured query management',
    skills: ['MySQL', 'PostgreSQL', 'DBMS'],
  },
  {
    id: 'tools',
    category: 'Tools',
    subtitle: 'Version control & everyday development workflow',
    skills: ['Git', 'GitHub', 'VS Code'],
  },
  {
    id: 'core-cs',
    category: 'Core CS',
    subtitle: 'Computer science theory & architecture',
    skills: ['OOP', 'Data Structures', 'Operating Systems', 'Computer Networks'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech',
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'Government Engineering College, Sheikhpura',
    period: '2023 – 2027',
    scoreLabel: 'Current CGPA',
    scoreValue: '7.43 / 10',
    status: 'Pursuing',
  },
  {
    id: 'intermediate',
    degree: 'Intermediate (12th)',
    institution: 'Higher Secondary Education',
    period: '2022',
    scoreLabel: 'Percentage',
    scoreValue: '71.2%',
    status: 'Completed',
  },
  {
    id: 'matriculation',
    degree: 'Matriculation (10th)',
    institution: 'Secondary School Education',
    period: '2020',
    scoreLabel: 'Percentage',
    scoreValue: '72.2%',
    status: 'Completed',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'python-edulogy',
    role: 'Python Programming Trainee',
    organization: 'Edulogy Institute',
    duration: '16 March 2026 – 27 April 2026',
    type: 'Training',
    grade: 'Grade A++',
    summary:
      'Completed structured Python Programming training at Edulogy Institute and achieved Grade A++.',
    certificateUrl: '/assets/aistudio/SWETA_RANI_Certificate_a711ac59.png',
  },
  {
    id: 'iot-edulogy',
    role: 'IoT Intern',
    organization: 'Edulogy Institute',
    duration: '22 October 2026 – 18 November 2026',
    type: 'Internship',
    grade: 'Grade A++',
    summary:
      'Completed an Internet of Things (IoT) internship at Edulogy Institute, earning Grade A++ for overall performance.',
    certificateUrl: '/assets/aistudio/Certificate_23105157055_2K26-INTR-86670_59c02d68.pdf',
  },
  {
    id: 'software-codtech',
    role: 'Software Development Intern',
    organization: 'Codtech IT Solutions Pvt. Ltd.',
    duration: '03 April 2026 – 15 May 2026',
    type: 'Internship',
    summary:
      'Completed a Software Development internship at Codtech IT Solutions Pvt. Ltd., gaining structured industry software development exposure.',
    certificateUrl: '/assets/aistudio/IMG_20261211_113117_afae78e8.jpg',
  },
  {
    id: 'web-eziintern',
    role: 'Web Development Intern',
    organization: 'Eziintern',
    duration: '4 Weeks',
    type: 'Internship',
    summary:
      'Completed a 4-week Web Development internship at Eziintern focused on practical web development.',
    certificateUrl: '/assets/aistudio/eziintern_1a7474cb.pdf',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ai-finance-dashboard',
    title: 'Pennywise – AI Finance Dashboard',
    category: 'Web Application',
    technologies: ['Python', 'Flask', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
    description:
      'A responsive personal finance dashboard built using Python, Flask, SQLite, HTML, CSS and JavaScript. It helps users track income and expenses, monitor monthly savings, view financial analytics and receive basic rule-based financial guidance.',
    highlights: [
      'Tracks income and expenses with persistent SQLite storage via Python and Flask.',
      'Monitors monthly savings and displays clear financial analytics.',
      'Provides basic rule-based financial guidance in a responsive HTML, CSS, and JavaScript UI.',
    ],
    visualType: 'finance',
    liveUrl: 'https://pennywise-ai-finance-dashboard.onrender.com/',
    repoUrl: 'https://github.com/Sweta-Rani2005/Pennywise-AI-Finance-Dashboard-',
    repoLabel: 'GitHub',
  },
  {
    id: 'clothing-ecommerce',
    title: 'Clothing E-Commerce Website',
    category: 'Frontend Storefront',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    description:
      'A responsive clothing e-commerce website featuring product listings, category filtering, product browsing, and shopping cart functionality.',
    highlights: [
      'Responsive storefront layout engineered for mobile, tablet, and desktop screens.',
      'Organized clothing product listings with interactive category filtering and browsing.',
      'Client-side shopping cart functionality powered by HTML, CSS, and JavaScript.',
    ],
    visualType: 'ecommerce',
    liveUrl: 'https://clothingecommercewebsite.vercel.app/',
    repoUrl: 'https://github.com/Sweta-Rani2005/Clothing-E-Commerce-Website',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  // A. NPTEL Certifications
  {
    id: 'nptel-dbms',
    title: 'Database Management System',
    provider: 'NPTEL',
    credentialDetail: 'Score: 58%',
    iconType: 'database',
    certificateUrl: '/assets/aistudio/NOC26CS39S66540257103152856__2__6238dcb4.pdf',
  },
  {
    id: 'nptel-eng',
    title: 'Learning English in Hindi',
    provider: 'NPTEL',
    credentialDetail: 'Elite Certificate – 62%',
    iconType: 'book',
    certificateUrl: '/assets/aistudio/NOC26HS89S46540063003152856__1__compressed_a12fc164.pdf',
  },

  // B. Cisco Certifications
  {
    id: 'cisco-py-1',
    title: 'Python Essentials 1',
    provider: 'Cisco',
    iconType: 'code',
    certificateUrl:
      '/assets/aistudio/Python_Essentials_1_certificate_swetarani-703314-gmail-com_831662f5-cdf1-49b1-b96f-11f4029c073d_508cba41.pdf',
  },
  {
    id: 'cisco-py-2',
    title: 'Python Essentials 2',
    provider: 'Cisco',
    iconType: 'code',
    certificateUrl:
      '/assets/aistudio/Python_Essentials_2_certificate_swetarani-703314-gmail-com_511d23a4-65bf-4c8b-8f2a-408f74e63a3f_1e8bec5e.pdf',
  },
  {
    id: 'cisco-ccna-1',
    title: 'CCNA: Introduction to Networks',
    provider: 'Cisco',
    iconType: 'network',
    certificateUrl:
      '/assets/aistudio/CCNA-_Introduction_to_Networks_certificate_swetarani-703314-gmail-com_773b5221-bcf0-4e84-88c2-b539bc7f158f_86c7d439.pdf',
  },
  {
    id: 'cisco-ccna-2',
    title: 'CCNA: Switching, Routing, and Wireless Essentials',
    provider: 'Cisco',
    iconType: 'network',
    certificateUrl:
      '/assets/aistudio/CCNA-_Switching-_Routing-_and_Wireless_Essentials_certificate_swetarani-703314-gmail-com_f2b6d9e1-c192-4ecb-92a8-c0707a5565d7_0d72bbc4.pdf',
  },
  {
    id: 'cisco-cyber',
    title: 'Cybersecurity Essentials',
    provider: 'Cisco',
    iconType: 'security',
    certificateUrl:
      '/assets/aistudio/Cybersecurity_Essentials_certificate_swetarani-703314-gmail-com_00cf68d3-fa25-4b4d-98db-cae9c9601300_3390b09b.pdf',
  },
  {
    id: 'cisco-ds',
    title: 'Introduction to Data Science',
    provider: 'Cisco',
    iconType: 'data',
    certificateUrl:
      '/assets/aistudio/Introduction_to_Data_Science_certificate_swetarani-703314-gmail-com_b51198bb-1d5d-421b-bbf4-e2fe55658555_759f7e1b.pdf',
  },
  {
    id: 'cisco-ai',
    title: 'Introduction to Modern AI',
    provider: 'Cisco',
    iconType: 'ai',
    certificateUrl:
      '/assets/aistudio/Introduction_to_Modern_AI_certificate_swetarani-703314-gmail-com_7cadbd9e-c6f4-4003-9e5c-0b62b7e4ce9b_50d34a5b.pdf',
  },

  // C. Spoken Tutorial Certifications
  {
    id: 'st-pg-1',
    title: 'RDBMS PostgreSQL',
    provider: 'Spoken Tutorial',
    iconType: 'database',
    certificateUrl: '/assets/aistudio/SWETA-RANI-Participant-Certificate-2_44ff0fe8.pdf',
  },
  {
    id: 'st-py-automation',
    title: 'Python for Automation',
    provider: 'Spoken Tutorial',
    credentialDetail: 'Score: 96.00%',
    iconType: 'terminal',
    certificateUrl: '/assets/aistudio/SWETA-RANI-Participant-Certificate-3_f12801c6.pdf',
  },
  {
    id: 'st-py-ml',
    title: 'Python for ML',
    provider: 'Spoken Tutorial',
    iconType: 'ai',
    certificateUrl: '/assets/aistudio/SWETA-RANI-Participant-Certificate-4_19181f61.pdf',
  },
  {
    id: 'st-cpp',
    title: 'C++ Programming',
    provider: 'Spoken Tutorial',
    iconType: 'code',
    certificateUrl: '/assets/aistudio/SWETA-RANI-Participant-Certificate-6_87e824e6.pdf',
  },
  {
    id: 'st-php-mysql',
    title: 'PHP and MySQL',
    provider: 'Spoken Tutorial',
    iconType: 'database',
    certificateUrl: '/assets/aistudio/SWETA-RANI-Participant-Certificate-7_4729f2fe.pdf',
  },
  {
    id: 'st-pg-2',
    title: 'RDBMS PostgreSQL',
    provider: 'Spoken Tutorial',
    iconType: 'database',
    certificateUrl: '/assets/aistudio/SWETA-RANI-Participant-Certificate-8_50d263ec.pdf',
  },

  // D. NISM Certifications
  {
    id: 'nism-nflq-2025',
    title: 'NISM National Financial Literacy Quiz Certificate',
    provider: 'NISM',
    organization: 'National Institute of Securities Markets',
    iconType: 'award',
    certificateUrl: '/assets/aistudio/Certificate_9801408986_08032025102901_ecb26cb8.pdf',
  },
];

export const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];
