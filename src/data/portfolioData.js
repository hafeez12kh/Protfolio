export const profile = {
  name: 'Hafeez KH',
  role: 'Python Full-Stack Developer',
  tagline: 'Python Full-Stack Developer | Django & REST APIs',
  heroSupport:
    'Building REST APIs and database-driven web applications with Python, Django and PostgreSQL.',
  status: 'Available for software development opportunities',
  about:
    "I'm a Python developer with an MCA, currently working as a Python Full-Stack Development Intern at Accetraa Technologies. At Iqraamark I built 13 REST API endpoints, backed by 68 automated tests, for an e-commerce backend: authentication, products, users and addresses. I enjoy the details that make a system predictable, such as clean data models, sensible permissions and well-tested endpoints. On the front end I'm growing my JavaScript and React skills, and I built this site with them.",
  email: 'hafeez12kh@gmail.com',
  phone: '+91 9400182500',
  location: 'Kerala, India',
  linkedin: 'https://linkedin.com/in/hafeez-kh',
  github: 'https://github.com/hafeez12kh',
  resumeUrl: '/Hafeez_KH_Resume.pdf',
  photo: '/hafeez-portrait.jpg',
}

export const skillGroups = [
  {
    id: 'languages',
    label: 'Languages',
    skills: ['Python', 'SQL', 'JavaScript', 'C'],
  },
  {
    id: 'backend',
    label: 'Backend',
    skills: ['Django', 'Django REST Framework', 'Flask', 'RESTful APIs', 'API Integration'],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    skills: ['HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS', 'React.js (working knowledge)'],
  },
  {
    id: 'databases',
    label: 'Databases and ORM',
    skills: ['PostgreSQL', 'MySQL', 'SQLite', 'Redis', 'Django ORM', 'SQLAlchemy'],
  },
  {
    id: 'security',
    label: 'Authentication and Security',
    skills: ['JWT (SimpleJWT)', 'Role-Based Access Control', 'API Permissions', 'Password Hashing'],
  },
  {
    id: 'testing-tools',
    label: 'Testing and Tools',
    skills: ['pytest', 'Unit Testing', 'Postman', 'Docker', 'Git', 'GitHub'],
  },
]

// Set githubUrl or demoUrl to null to hide that button on the project card.
export const projects = [
  {
    id: 'iqraamart',
    name: 'IqraaMart',
    subtitle: 'E-commerce Backend API',
    description:
      'Team-built e-commerce backend. I built the users, authentication, shop and address modules: 13 REST API endpoints backed by 68 automated tests.',
    features: [
      'Implemented JWT authentication (SimpleJWT) with access and refresh tokens and a custom user model.',
      'Built product, category and address APIs with search, filtering, pagination and sorting.',
      'Wrote 68 automated tests with pytest and validated endpoints with Postman.',
      'Worked in a shared Git repository with feature branches and pull requests, using a Docker-based development setup.',
    ],
    tech: ['Python', 'Django', 'Django REST Framework', 'PostgreSQL', 'JWT', 'pytest', 'Docker'],
    githubUrl: 'https://github.com/hafeez12kh/iqraamart-ecommerce-backend',
    demoUrl: null,
  },
  {
    id: 'attendx',
    name: 'AttendX',
    subtitle: 'Smart Attendance System',
    description:
      'Role-based attendance system for department heads, teachers and students. Teachers create sessions and students mark attendance by scanning dynamically generated QR codes.',
    features: [
      'Prevented proxy attendance using Wi-Fi subnet restrictions, IP tracking and device checks.',
      'Built rule-based analytics that flag suspicious and low attendance.',
      'Designed MySQL models with SQLAlchemy and added CSV import for bulk student data.',
    ],
    tech: ['Python', 'Flask', 'MySQL', 'SQLAlchemy', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/hafeez12kh/AttendX',
    demoUrl: 'https://attendx-uqa9.onrender.com/',
  },
  {
    id: 'packagehub',
    name: 'PackageHub',
    subtitle: 'Travel Destination Finder',
    description:
      'Django web application where agencies manage travel packages and users search, book and review them.',
    features: [
      'Built role-based access, booking cost calculation and a rating system.',
      'Designed relational models with the Django ORM and managed records through the Django Admin.',
    ],
    tech: ['Python', 'Django', 'SQLite', 'HTML', 'CSS', 'Bootstrap'],
    githubUrl: null,
    demoUrl: null,
  },
  {
    id: 'portfolio',
    name: 'This Portfolio',
    subtitle: 'React Website',
    description:
      'The site you are looking at: a responsive single-page React application, deployed on Vercel.',
    features: [
      'Built from 13 React components, with all content kept in a single data file.',
      'Styled with Tailwind CSS using shared design tokens for colour, type and spacing.',
      'Supports keyboard navigation and reduced-motion settings.',
    ],
    tech: ['React', 'JavaScript', 'Tailwind CSS', 'Vite'],
    githubUrl: 'https://github.com/hafeez12kh/Protfolio',
    demoUrl: null,
  },
]

export const experience = [
  {
    id: 'accetraa',
    company: 'Accetraa Technologies Pvt Ltd',
    role: 'Python Full-Stack Development Intern (Remote)',
    period: 'Dec 2026 – Present',
    description:
      'Hired to build backend features in Python (Django) and front-end web pages for a live mobile and web platform, including creating, testing and maintaining APIs.',
    tech: ['Python', 'Django', 'PostgreSQL', 'MySQL'],
  },
  {
    id: 'iqraamark',
    company: 'Iqraamark Pvt. Ltd.',
    role: 'Backend Developer Intern (Live Industry Project)',
    period: 'May 2026 – Aug 2026',
    description:
      'Developed 13 REST API endpoints for an e-commerce application, covering JWT authentication, users, products and addresses, and wrote 68 automated tests with pytest.',
    tech: ['Python', 'Django', 'Django REST Framework', 'PostgreSQL', 'JWT', 'pytest', 'Docker', 'Git'],
    credential: {
      label: 'Certificate of Live Project Experience',
      issuer: 'Iqraamark Pvt. Ltd.',
      certificateId: 'IQM-DPE-2026-08',
      issueDate: '17-08-2026',
    },
  },
  {
    id: 'cognifyz',
    company: 'Cognifyz Technologies',
    role: 'Web Development Intern',
    period: 'Feb 2026 – Mar 2026',
    description: 'Developed and styled responsive web pages with HTML5 and CSS3.',
    tech: ['HTML5', 'CSS3'],
  },
  {
    id: 'softronics',
    company: 'Softronics, Calicut',
    role: 'Python Intern',
    period: 'Dec 2023 – Jan 2024',
    description:
      'Developed Django backend modules with MySQL; used Git branching, pull requests and code reviews, and assisted with debugging and unit testing.',
    tech: ['Python', 'Django', 'MySQL', 'Git'],
  },
]

export const education = [
  {
    id: 'mca',
    degree: 'MCA',
    institution: 'Dr. Harisingh Gour Central University, Madhya Pradesh',
    period: '2024 – 2026',
    detail: '83%',
  },
  {
    id: 'bsc',
    degree: 'B.Sc Computer Science',
    institution: 'Mary Matha Arts & Science College',
    period: '2021 – 2024',
    detail: '81%',
  },
  {
    id: 'dca',
    degree: 'Diploma in Computer Applications',
    institution: 'SCALE Kerala',
    period: '2021',
    detail: null,
  },
]

// Drives the small structural "API response" motif used in the hero.
export const heroSnapshot = {
  endpoint: 'GET /developer/hafeez-kh',
  status: 200,
  payload: {
    role: 'Python Full-Stack Developer',
    stack: ['Python', 'Django', 'DRF', 'PostgreSQL', 'React'],
    focus: ['REST APIs', 'Authentication', 'Database design'],
    status: 'available',
  },
}

export const certifications = [
  {
    id: 'iqraamark-cert',
    title: 'Certificate of Live Project Experience',
    issuer: 'Iqraamark Pvt. Ltd.',
    detail: 'ID: IQM-DPE-2026-08',
  },
]
