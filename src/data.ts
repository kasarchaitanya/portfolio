export const profile = {
  name: 'Chaitanya Kasar',
  shortName: 'Chaitanya Kasar',
  initials: 'CK',
  role: 'Full Stack .NET Developer',
  location: 'Pune, Maharashtra',
  email: 'kasarchaitanya52@gmail.com',
  phone: '+91 9112890773',
  linkedin: 'https://www.linkedin.com/in/chaitanya-kasar-10a838259',
  resume: '/Chaitanya_Resume.pdf',
  summary:
    'Full Stack .NET Developer with 3+ years of experience building and delivering enterprise web applications using C#, ASP.NET Core, React.js, and SQL Server. Skilled in designing RESTful APIs, writing optimized SQL queries and stored procedures across SQL Server and MySQL, and developing responsive React interfaces.',
  about: [
    'I deliver end-to-end features for ERP, sustainability, and energy-sector platforms, covering database design, API development, and UI integration.',
    'I work with AI tools such as GitHub Copilot, OpenAI GPT, and Claude to speed up development and maintain code quality.',
  ],
}

export const roles = [
  'Full Stack .NET Developer',
  'ASP.NET Core API Engineer',
  'React.js Developer',
  'SQL Server Specialist',
]

export const skillGroups = [
  {
    title: 'Frontend',
    icon: 'frontend',
    skills: ['React.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Bootstrap', 'Reusable UI Libraries'],
  },
  {
    title: 'Backend',
    icon: 'backend',
    skills: [
      'C#',
      'ASP.NET Core',
      'RESTful API Development',
      'Entity Framework Core',
      'Dapper',
      'LINQ',
      'Clean Architecture',
      'SOLID Principles',
      'Authentication & Authorization',
    ],
  },
  {
    title: 'Database',
    icon: 'database',
    skills: [
      'Microsoft SQL Server',
      'MySQL',
      'PostgreSQL',
      'SQL Queries',
      'Stored Procedures',
      'Views',
      'Joins',
      'Database Design & Normalization',
    ],
  },
  {
    title: 'AI Tools',
    icon: 'ai',
    skills: ['OpenAI GPT', 'GitHub Copilot', 'Claude AI'],
  },
  {
    title: 'Tools',
    icon: 'tools',
    skills: [
      'Git',
      'GitHub',
      'Visual Studio',
      'Visual Studio Code',
      'Postman',
      'Swagger',
      'SQL Server Management Studio',
      'IIS',
    ],
  },
] as const

export const experience = [
  {
    role: 'Full Stack .NET Developer',
    company: 'LogicalHunt Technology',
    period: 'Aug 2023 – Present',
    location: 'Pune, Maharashtra',
    highlights: [
      'Built and maintained responsive enterprise web applications using ASP.NET Core, C#, React.js, and SQL Server.',
      'Designed and developed 60+ RESTful APIs and backend services, supporting core business workflows for enterprise clients.',
      'Wrote and optimized SQL queries, stored procedures, functions, and views, improving database query efficiency for high-usage modules.',
      'Integrated React frontends with backend APIs, delivering full CRUD workflows across multiple modules.',
      'Diagnosed and resolved 100+ application defects across frontend and backend layers, improving performance and user experience.',
      'Performed unit testing after each module completion to ensure functional accuracy and code quality.',
      'Tested and validated REST APIs using Postman.',
      'Managed source control using Git, including creating and merging pull requests as part of team code review.',
      'Assisted in deploying applications to IIS and verified successful production releases.',
    ],
    tech: ['C#', 'ASP.NET Core', 'React.js', 'SQL Server', 'MySQL', 'Git', 'Postman', 'IIS'],
  },
]

export type Project = {
  title: string
  subtitle: string
  client?: string
  period: string
  description: string
  tech: string[]
  highlights: string[]
}

export const projects: Project[] = [
  {
    title: 'DigiLeap',
    subtitle: 'Sustainability & Business Networking Platform',
    client: 'KPMG',
    period: 'Oct 2025 – Present',
    description:
      'A sustainability and business networking platform enabling collaboration, subscription management, payment processing, and opportunity discovery across ASEAN countries.',
    tech: ['C#', 'ASP.NET Core', 'REST API', 'Entity Framework Core', 'React.js', 'PostgreSQL'],
    highlights: [
      'Built responsive React.js interfaces with API integration, dynamic data binding, form validation, and reusable UI components.',
      'Designed and developed secure, scalable RESTful APIs using C# and ASP.NET Core.',
      'Implemented scheduled background jobs for automated notifications, subscription management, quota monitoring, and payment reminders.',
      'Built end-to-end manual payment workflows for Admin and User roles, streamlining offline transaction processing.',
    ],
  },
  {
    title: 'SLNG',
    subtitle: 'Singapore Liquefied Natural Gas',
    client: 'KPMG',
    period: 'Sep 2025 – Apr 2026',
    description:
      'A web-based enterprise application supporting operational, administrative, and business processes for Singapore LNG.',
    tech: ['React.js', 'TypeScript', 'C#', 'ASP.NET Core', 'REST API', 'SQL Server'],
    highlights: [
      'Built a complete User Management module with automated SMTP-based credential delivery, eliminating manual account setup.',
      'Built and enhanced responsive UIs using React, integrated with ASP.NET Core REST APIs.',
      'Developed RESTful APIs and business logic using ASP.NET Core and C#, supporting seamless backend integration and data processing.',
      'Built and optimized SQL Server tables, stored procedures, views, and queries for efficient data management.',
      'Performed issue analysis and bug fixes, improving system performance and user experience.',
    ],
  },
  {
    title: 'ALCBT',
    subtitle: 'Asia Low Carbon Buildings Transition',
    client: 'KPMG',
    period: 'Jan 2025 – Aug 2025',
    description:
      'A web-based sustainability platform supporting low-carbon building initiatives through energy management, performance assessment, and stakeholder collaboration across ASEAN countries.',
    tech: ['React.js', 'TypeScript', 'C#', 'ASP.NET Core', 'REST API', 'MySQL'],
    highlights: [
      'Built benchmark forms with full frontend and backend CRUD operations and database integration.',
      'Designed and developed RESTful APIs and backend services using ASP.NET Core and C#.',
      'Engineered complex calculation modules for energy savings, carbon emission reduction, ROI, payback period, and Net Present Value (NPV) across HVAC, lighting, hot water, and renewable energy systems.',
      'Built and optimized MySQL database tables, stored procedures, and SQL queries to support calculation-heavy workflows.',
    ],
  },
  {
    title: 'Schoolhub 360',
    subtitle: 'School ERP Software',
    period: 'Dec 2023 – Present',
    description:
      'A web-based School ERP solution built to streamline and automate day-to-day school management processes.',
    tech: ['Angular', 'TypeScript', 'C#', 'ASP.NET Core', 'REST API', 'SQL Server'],
    highlights: [
      'Designed, developed, and maintained RESTful APIs and business logic using ASP.NET Core and C# to support core school management workflows.',
      'Implemented CRUD operations across student, staff, and administrative modules, with validation and structured error handling.',
      'Built SQL Server tables, stored procedures, and queries for core ERP operations.',
      'Exposed secure, well-documented API endpoints consumed by the frontend team, enabling smooth data flow across modules.',
      'Identified and fixed defects and enhanced existing features, improving system stability and performance.',
    ],
  },
]

export const education = [
  {
    degree: 'Master of Computer Application (MCA)',
    school: 'Sandip University, Nashik',
    period: '2021 – 2023',
    score: 'CGPA: 8.66',
  },
  {
    degree: 'Bachelor of Computer Application (BCA)',
    school: 'Agasti College Akole, Pune University',
    period: '2018 – 2021',
    score: 'Marks: 68.37%',
  },
]

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]
