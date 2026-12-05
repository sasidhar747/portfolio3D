// ============================================================================
// SASIDHAR 3D PORTFOLIO — VERIFIED PROFILE, SKILLS, PROJECTS & CONTACT DATA
// ============================================================================

export const contactConfig = {
  email: 'sasidharsaivarma@gmail.com',
  mailto: 'mailto:sasidharsaivarma@gmail.com',
  // Optional: set a form backend URL (e.g., Formspree) if server-side relay is desired
  formEndpoint: '',
};

export const profileData = {
  brandName: 'SASIDHAR',
  shortName: 'Sasidhar',
  fullName: 'Gamini Sasidhar Sai Varma',
  title: 'Aspiring Full Stack Developer | Software Engineer',
  statusBadge: 'Open to Opportunities',
  heroHeadline: 'DESIGNING THE DIGITAL FUTURE.',
  heroIntro:
    "Hi, I'm Sasidhar — an aspiring Full Stack Developer and Software Engineer passionate about creating innovative digital experiences and intelligent applications.",
  heroRoles: [
    'Aspiring Full Stack Developer',
    'Software Engineer',
    'AI Enthusiast',
    'Creative Problem Solver',
  ],
  aboutIntro:
    "I'm Gamini Sasidhar Sai Varma, an Information Technology undergraduate at Vel Tech University. I'm passionate about full-stack development, software engineering, and emerging technologies such as AI, machine learning, and Generative AI. I enjoy exploring new ideas and transforming them into practical digital experiences.",
  aboutApproach:
    'I focus on strengthening my engineering foundations across frontend interfaces, backend APIs, relational and NoSQL databases, and collaborative academic systems—learning continuously by shipping real projects.',
  socials: {
    github: 'https://github.com/sasidhar747',
    linkedin: 'https://www.linkedin.com/in/sasidhar-sai-varma-gamini/',
    email: 'mailto:sasidharsaivarma@gmail.com',
  },
};

export const aboutLayers = [
  {
    id: 'identity',
    tag: '01 / PROFILE',
    title: 'B.Tech Information Technology',
    detail:
      '4th Year Undergraduate at Vel Tech Rangarajan Dr. Sagunthala R&D Institute of Science and Technology.',
    accent: 'from-[#9747FF] to-[#456BFF]',
  },
  {
    id: 'engineering',
    tag: '02 / ENGINEERING',
    title: 'Full-Stack & Software Systems',
    detail:
      'Building web applications across React, Node.js, Express, Java, Spring Boot, MySQL, and MongoDB.',
    accent: 'from-[#456BFF] to-[#00E5FF]',
  },
  {
    id: 'exploration',
    tag: '03 / EXPLORATION',
    title: 'AI, ML & Generative AI',
    detail:
      'Exploring intelligent applications, prompt engineering, Agentic AI fundamentals, and MCP.',
    accent: 'from-[#00E5FF] to-[#FF4FD8]',
  },
  {
    id: 'mindset',
    tag: '04 / APPROACH',
    title: 'Learn, Build, Iterate',
    detail:
      'Turning curiosity into practical solutions through collaborative team projects and clean code.',
    accent: 'from-[#FF4FD8] to-[#FF9B42]',
  },
];

export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    shortLabel: 'Languages',
    orbitColor: '#00E5FF',
    gradient: 'from-[#00E5FF] to-[#456BFF]',
    description: 'Core languages used across coursework, algorithms, and backend services.',
    skills: [
      { name: 'Python', tag: 'Working Knowledge' },
      { name: 'Java', tag: 'Working Knowledge' },
      { name: 'C', tag: 'Foundational' },
      { name: 'JavaScript', tag: 'Foundational' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    shortLabel: 'Frontend',
    orbitColor: '#9747FF',
    gradient: 'from-[#9747FF] to-[#FF4FD8]',
    description: 'Responsive web interfaces, modern CSS frameworks, and component-driven UIs.',
    skills: [
      { name: 'HTML5', tag: 'Foundational' },
      { name: 'CSS3', tag: 'Foundational' },
      { name: 'JavaScript', tag: 'Foundational' },
      { name: 'React.js', tag: 'Working Knowledge' },
      { name: 'React Native', tag: 'Explored' },
      { name: 'Bootstrap', tag: 'Familiar' },
      { name: 'Tailwind CSS', tag: 'Working Knowledge' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    shortLabel: 'Backend',
    orbitColor: '#456BFF',
    gradient: 'from-[#456BFF] to-[#00E5FF]',
    description: 'RESTful APIs, server-side routing, and full-stack service architecture.',
    skills: [
      { name: 'Node.js', tag: 'Working Knowledge' },
      { name: 'Express.js', tag: 'Working Knowledge' },
      { name: 'REST APIs', tag: 'Working Knowledge' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    shortLabel: 'Databases',
    orbitColor: '#FF4FD8',
    gradient: 'from-[#FF4FD8] to-[#FF6B6B]',
    description: 'Relational schemas, SQL querying, and document-oriented NoSQL modeling.',
    skills: [
      { name: 'MySQL', tag: 'Working Knowledge' },
      { name: 'PostgreSQL', tag: 'Familiar' },
      { name: 'MongoDB', tag: 'Working Knowledge' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools and Platforms',
    shortLabel: 'Tools & Cloud',
    orbitColor: '#FF9B42',
    gradient: 'from-[#FF9B42] to-[#FF6B6B]',
    description: 'Version control, containerization, cloud fundamentals, and IDEs.',
    skills: [
      { name: 'Git', tag: 'Working Knowledge' },
      { name: 'GitHub', tag: 'Working Knowledge' },
      { name: 'Docker', tag: 'Familiar' },
      { name: 'AWS', tag: 'Learning' },
      { name: 'VS Code', tag: 'Working Knowledge' },
      { name: 'Eclipse', tag: 'Working Knowledge' },
    ],
  },
  {
    id: 'emerging',
    title: 'Design and Emerging Technologies',
    shortLabel: 'Design & AI',
    orbitColor: '#FF6B6B',
    gradient: 'from-[#9747FF] to-[#00E5FF]',
    description: 'Human-centered interface design paired with modern Generative & Agentic AI.',
    skills: [
      { name: 'Figma', tag: 'Familiar' },
      { name: 'UI/UX Design', tag: 'Familiar' },
      { name: 'Generative AI', tag: 'Learning' },
      { name: 'Prompt Engineering', tag: 'Learning' },
      { name: 'Agentic AI Fundamentals', tag: 'Learning' },
      { name: 'MCP', tag: 'Learning' },
    ],
  },
];

export const projectFilters = ['All', 'Academic 3D IoT', 'Full Stack Web', 'Java & Backend'];

export const projects = [
  {
    id: 'smart-lpg-regulator',
    number: '01',
    title: 'Smart Regulator for Domestic LPG Cylinders',
    category: 'IoT | Embedded Systems | Smart Safety',
    filterGroup: 'Academic 3D IoT',
    visualMode: 'lpg',
    visualCaption: 'Interactive 3D Concept Visualization — ESP32, MQ-2 Sensor, Load Cell & 12V Solenoid Valve',
    isCollaborativeAcademic: true,
    projectType: 'Academic Team Project · Minor Project II (May 2026)',
    shortDescription:
      'An academic team project focused on improving domestic LPG cylinder safety through intelligent gas leakage detection, automatic shutoff, and cylinder weight monitoring.',
    fullDescription:
      'An academic team project focused on improving domestic LPG cylinder safety through intelligent gas leakage detection, automatic shutoff, and cylinder weight monitoring. Built collaboratively using an ESP32 controller, MQ-2 gas sensor, load cell with HX711 amplifier, relay-controlled 12V solenoid valve, and Blynk IoT integration.',
    features: [
      'Gas leakage detection using MQ-2 gas sensor',
      'Automatic gas supply shutoff via relay and 12V solenoid valve',
      'Cylinder weight monitoring with load cell and HX711',
      'Mobile notifications for safety alerts',
      'Remote monitoring through Blynk IoT Platform',
    ],
    technologies: [
      'ESP32',
      'MQ-2 Gas Sensor',
      'Load Cell',
      'HX711',
      'Relay',
      '12V Solenoid Valve',
      'Blynk IoT Platform',
    ],
    teamMembers: [
      'Raju Praveen Kumar Reddy',
      'G. Sasidhar Sai Varma',
      'G. Dhanush',
    ],
    supervisor: 'Dr. Lijetha C. Jaffrin',
    githubUrl: null,
  },
  {
    id: 'cold-chain-blockchain',
    number: '02',
    title: 'Cold Chain Monitoring System Using Blockchain for Food Safety',
    category: 'IoT | Blockchain | Supply Chain',
    filterGroup: 'Academic 3D IoT',
    visualMode: 'coldchain',
    visualCaption: 'Interactive 3D Concept Visualization — Refrigerated Transport, IoT Sensors & Blockchain Ledger',
    isCollaborativeAcademic: true,
    projectType: 'Academic Team Project · Minor Project I (November 2025)',
    shortDescription:
      'An academic team project exploring the use of IoT monitoring and blockchain technology to improve transparency, traceability, and food safety throughout cold-chain transportation.',
    fullDescription:
      'An academic team project exploring how IoT-based temperature and humidity monitoring combined with blockchain concepts can improve transparency, traceability, and reliability across food storage and cold-chain transportation.',
    features: [
      'Real-time temperature monitoring',
      'Humidity monitoring across cold storage',
      'Environmental deviation detection',
      'Tamper-resistant monitoring records',
      'Supply-chain transparency',
      'Blockchain-based traceability concepts',
    ],
    technologies: [
      'Internet of Things',
      'Wireless Sensor Networks',
      'Blockchain',
      'Temperature and Humidity Monitoring',
    ],
    teamMembers: ['CH. Pavan Neela Shankar', 'G. Sasidhar Sai Varma'],
    supervisor: 'Dr. Anitha Rajakumari P.',
    githubUrl: null,
  },
  {
    id: 'skillverse-marketplace',
    number: '03',
    title: 'SkillVerse Academy Marketplace',
    category: 'Full Stack Web | EdTech | REST API',
    filterGroup: 'Full Stack Web',
    visualMode: 'skillverse',
    visualCaption: 'Verified GitHub Repository — Node.js, Express.js & Multi-Role Learning Architecture',
    isCollaborativeAcademic: false,
    projectType: 'Verified GitHub Repository · FSAD-Milestone-Project-1',
    shortDescription:
      'A full-stack skill learning marketplace built with Node.js, Express.js, HTML5, CSS3, and Vanilla JavaScript featuring role-based dashboards for Students, Instructors, and Admins.',
    fullDescription:
      'SkillVerse Academy Marketplace is a full-stack e-learning platform verified from my public GitHub repository. It supports role-based authentication and dedicated dashboards for Students, Instructors, and Admins, real-time course progress tracking, and automated certification upon 100% completion.',
    features: [
      'Role-based authentication for Students, Instructors, and Admins',
      'My Learning Journey with real-time course progress tracking',
      'Automated personalized certificates generated on 100% completion',
      'Instructor Command Center to manage courses and view enrollments',
      'Admin Dashboard for course creation, deletion, and monitoring',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express.js', 'REST APIs'],
    teamMembers: null,
    supervisor: null,
    githubUrl: 'https://github.com/sasidhar747/FSAD-Milestone-Project-1',
  },
  {
    id: 'smart-clinic-management',
    number: '04',
    title: 'Smart Clinic Management System (SCMS)',
    category: 'Full Stack | Microservices | Healthcare',
    filterGroup: 'Full Stack Web',
    visualMode: 'clinic',
    visualCaption: 'Verified GitHub Repository — Spring Boot, MySQL, MongoDB & Docker Compose',
    isCollaborativeAcademic: false,
    projectType: 'Verified GitHub Repository · clinical',
    shortDescription:
      'A containerized clinic management system built with Spring Boot 3.2, MySQL, MongoDB, and Docker Compose featuring patient records, appointment conflict detection, billing, and JWT auth.',
    fullDescription:
      'Developed as a capstone project for the IBM Full Stack Software Developer Professional Certificate, SCMS integrates a Spring Boot 3.2 REST backend, relational MySQL schemas with stored procedures, MongoDB audit logs, a responsive SPA frontend, Docker Compose, and a GitHub Actions CI pipeline.',
    features: [
      'Patient registration, search, and doctor profile management',
      'Appointment booking with conflict detection and status tracking',
      'Digital prescriptions and invoice generation',
      'MySQL stored procedures paired with MongoDB audit logs',
      'JWT authentication, RBAC, Docker Compose, and GitHub Actions CI',
    ],
    technologies: [
      'Java 17',
      'Spring Boot 3.2',
      'MySQL',
      'MongoDB',
      'JWT',
      'Docker',
      'HTML5 / CSS3 / JS',
    ],
    teamMembers: null,
    supervisor: null,
    githubUrl: 'https://github.com/sasidhar747/clinical',
  },
  {
    id: 'smart-campus-events',
    number: '05',
    title: 'Smart Campus Event Management System',
    category: 'Java Full Stack | Spring Boot | MVC',
    filterGroup: 'Java & Backend',
    visualMode: 'campus',
    visualCaption: 'Verified GitHub Repository — Spring Boot 3.2, Spring Security & Thymeleaf',
    isCollaborativeAcademic: false,
    projectType: 'Verified GitHub Repository · smart-campus',
    shortDescription:
      'A Spring Boot web application for managing college events, workshops, and student registrations with department/date filters, feedback ratings, and REST APIs.',
    fullDescription:
      'Verified from my smart-campus GitHub repository, this Spring Boot 3.2 application delivers Thymeleaf MVC pages for students to browse and register for upcoming events, HTTP Basic secured admin CRUD dashboards, aggregate statistics endpoints, and JUnit test verification.',
    features: [
      'Filter upcoming events by department, type, and date',
      'Student login, validated registration, and feedback submission',
      'Admin CRUD dashboard secured with Spring Security HTTP Basic auth',
      'REST endpoints (/api/events and /api/events/stats) with H2 seeded DB',
    ],
    technologies: [
      'Java 17',
      'Spring Boot 3.2',
      'Spring MVC',
      'Spring Data JPA',
      'Spring Security',
      'Thymeleaf',
    ],
    teamMembers: null,
    supervisor: null,
    githubUrl: 'https://github.com/sasidhar747/smart-campus',
  },
  {
    id: 'hotel-reservation-system',
    number: '06',
    title: 'Hotel Reservation System',
    category: 'Java OOP | Persistence',
    filterGroup: 'Java & Backend',
    visualMode: 'hotel',
    visualCaption: 'Verified GitHub Repository — Object-Oriented Java & File I/O',
    isCollaborativeAcademic: false,
    projectType: 'Verified GitHub Repository · CodeAlpha-Hotel-booking-reservation',
    shortDescription:
      'An object-oriented Java application supporting room category search, validated booking workflows, payment simulation, cancellations, and Java File I/O persistence.',
    fullDescription:
      'Verified from my CodeAlpha-Hotel-booking-reservation GitHub repository, this Java OOP project models Standard, Deluxe, and Suite room inventory, guest input validation, unique booking/transaction IDs, multi-method payment simulation, and File I/O persistence.',
    features: [
      'Room inventory across Standard, Deluxe, and Suite categories',
      'Validated booking workflow with unique Booking IDs',
      'Payment simulation for Card, UPI, and Cash',
      'Reservation cancellation and Java File I/O persistence',
    ],
    technologies: ['Java', 'Object-Oriented Programming', 'Java File I/O'],
    teamMembers: null,
    supervisor: null,
    githubUrl: 'https://github.com/sasidhar747/CodeAlpha-Hotel-booking-reservation',
  },
];

export const experienceData = {
  type: 'Internship Experience',
  role: 'AI-Integrated Full Stack Developer Intern',
  organization: 'Arete IT Solutions',
  description:
    'Internship experience involving AI API integration, Node.js and Express REST services, React development, MySQL, and end-to-end application development.',
  highlights: [
    'Developed full-stack web applications integrated with AI APIs.',
    'Built RESTful backend services using Node.js and Express.',
    'Worked with React.js and MySQL.',
    'Contributed to end-to-end application development.',
  ],
  technologies: ['AI APIs', 'React.js', 'Node.js', 'Express.js', 'MySQL', 'REST APIs'],
};

export const certifications = [
  {
    id: 'ibm-java',
    title: 'IBM Java Developer Professional Certificate',
    issuer: 'IBM',
    domain: 'Java & Full-Stack Engineering',
    accent: 'from-[#456BFF] to-[#00E5FF]',
  },
  {
    id: 'mendix-rapid',
    title: 'Mendix Rapid Development',
    issuer: 'Mendix',
    domain: 'Rapid Application Modeling',
    accent: 'from-[#9747FF] to-[#456BFF]',
  },
  {
    id: 'mongodb-core',
    title: 'MongoDB Core Concepts and Architecture',
    issuer: 'MongoDB',
    domain: 'NoSQL Database Architecture',
    accent: 'from-[#00E5FF] to-[#FF4FD8]',
  },
];

export const educationData = {
  institution: 'Vel Tech Rangarajan Dr. Sagunthala R&D Institute of Science and Technology',
  degree: 'Bachelor of Technology (B.Tech)',
  branch: 'Information Technology',
  status: '4th Year',
  milestones: [
    {
      step: '01',
      title: 'Computing Foundations',
      detail: 'Core programming in C, Java, Python, data structures, and object-oriented design.',
    },
    {
      step: '02',
      title: 'Full-Stack & Database Systems',
      detail: 'Web architecture with HTML5, CSS3, JavaScript, React, Node.js, Spring Boot, SQL, and MongoDB.',
    },
    {
      step: '03',
      title: 'Collaborative Academic Research & Minor Projects',
      detail: 'Team-based engineering across Blockchain Cold Chain Monitoring (Nov 2025) and Smart LPG Safety (May 2026).',
    },
    {
      step: '04',
      title: '4th Year — Emerging AI & Software Readiness',
      detail: 'Exploring Artificial Intelligence, Machine Learning, Generative AI, Prompt Engineering, and MCP.',
    },
  ],
};

export const interests = [
  {
    title: 'Full Stack Development',
    note: 'End-to-end web architecture from intuitive UI to reliable APIs.',
    gradient: 'from-[#9747FF] to-[#456BFF]',
  },
  {
    title: 'Software Engineering',
    note: 'Clean modular code, system design fundamentals, and maintainable patterns.',
    gradient: 'from-[#456BFF] to-[#00E5FF]',
  },
  {
    title: 'Artificial Intelligence',
    note: 'Exploring intelligent software capabilities that solve practical problems.',
    gradient: 'from-[#00E5FF] to-[#9747FF]',
  },
  {
    title: 'Machine Learning',
    note: 'Studying data-driven prediction and foundational ML concepts.',
    gradient: 'from-[#FF4FD8] to-[#9747FF]',
  },
  {
    title: 'Generative AI',
    note: 'Experimenting with LLM applications, prompt engineering, and agentic workflows.',
    gradient: 'from-[#FF6B6B] to-[#FF9B42]',
  },
  {
    title: 'Modern Application Development',
    note: 'Building responsive, cloud-ready web applications with modern toolchains.',
    gradient: 'from-[#00E5FF] to-[#FF4FD8]',
  },
  {
    title: 'Creative Digital Experiences',
    note: 'Blending interactive 3D visuals, motion, and accessible UI/UX craft.',
    gradient: 'from-[#FF9B42] to-[#FF4FD8]',
  },
];
