import {
  Code2,
  Database,
  Server,
  Rocket,
  Layout,
  GraduationCap,
  School,
} from 'lucide-react'
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaJava,
  FaGitAlt,
  FaGithub,
  FaLinkedin,
  FaTwitter,
} from 'react-icons/fa'
import {
  SiTailwindcss,
  SiSpringboot,
  SiHibernate,
  SiMysql,
  SiMongodb,
} from 'react-icons/si'

export const PROFILE = {
  brand: 'Harshani',
  name: 'Harshani Patil',
  role: 'Java Full Stack Developer',
  rolesList: [
    'Java Full Stack Developer',
    'Spring Boot & REST API Engineer',
    'React & Tailwind UI Developer',
  ],
  badge: 'Available for Internship & Full-Time Roles',
  email: 'patilharshani2483@gmail.com',
  phone: '+91 6353477985',
  location: 'Surat, India',
  resumeUrl: '/assets/Harshani cv.pdf',
  resumeFilename: 'Harshani_Patil_CV.pdf',
  avatar: '/Images/hp3.png',
}

export const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Education', id: 'education' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
]

export const HERO_STATS = [
  { number: '10+', label: 'Projects Built' },
  { number: '12+', label: 'Tech Skills' },
  { number: '100%', label: 'Responsive Design' },
]

export const ABOUT_FEATURES = [
  {
    icon: Code2,
    title: 'Clean Code',
    desc: 'Writing scalable, maintainable, and optimized code using modern development standards.',
    accent: 'cyan',
  },
  {
    icon: Layout,
    title: 'Modern UI Design',
    desc: 'Designing smooth, interactive, and visually engaging interfaces with premium UX.',
    accent: 'cyan',
  },
  {
    icon: Rocket,
    title: 'Fast Performance',
    desc: 'Building high-performance applications optimized for speed and responsiveness.',
    accent: 'cyan',
  },
]

export const SKILL_CATEGORIES = [
  {
    title: 'Frontend',
    icon: Code2,
    accent: 'cyan',
    skills: [
      { name: 'HTML', icon: FaHtml5 },
      { name: 'CSS', icon: FaCss3Alt },
      { name: 'JavaScript', icon: FaJs },
      { name: 'React', icon: FaReact },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
    ],
  },
  {
    title: 'Backend',
    icon: Server,
    accent: 'cyan',
    skills: [
      { name: 'Java', icon: FaJava },
      { name: 'Spring MVC', icon: SiSpringboot },
      { name: 'Spring Boot', icon: SiSpringboot },
      { name: 'Hibernate ORM', icon: SiHibernate },
      { name: 'REST API', icon: Rocket },
    ],
  },
  {
    title: 'Database & Tools',
    icon: Database,
    accent: 'cyan',
    skills: [
      { name: 'SQL', icon: Database },
      { name: 'MySQL', icon: SiMysql },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'Git', icon: FaGitAlt },
      { name: 'GitHub', icon: FaGithub },
      { name: 'C++', icon: Code2 },
    ],
  },
]

export const TECHNICAL_PROFICIENCY = [
  { name: 'C++', level: 80 },
  { name: 'Java', level: 90 },
  { name: 'HTML', level: 95 },
  { name: 'CSS', level: 90 },
  { name: 'JavaScript', level: 85 },
  { name: 'React', level: 82 },
  { name: 'SQL', level: 85 },
  { name: 'MongoDB', level: 80 },
  { name: 'Spring MVC', level: 85 },
  { name: 'Spring Boot', level: 82 },
  { name: 'Hibernate ORM', level: 80 },
  { name: 'REST API', level: 78 },
]

export const EDUCATION_TIMELINE = [
  {
    icon: GraduationCap,
    degree: 'Bachelor of Engineering',
    field: 'Computer Engineering',
    period: '2022 - 2026',
    badge: 'Engineering Graduate',
    accent: 'cyan',
    description:
      'Focused on computer engineering fundamentals, object-oriented programming, databases, and full-stack software development through academic and personal projects.',
  },
  {
    icon: GraduationCap,
    degree: 'Diploma in Computer Engineering',
    field: 'Diploma',
    period: '2019 - 2022',
    badge: 'Diploma Education',
    accent: 'cyan',
    description:
      'Completed Diploma in Engineering with a focus on technical fundamentals, practical learning, programming concepts, and problem-solving skills.',
  },
  {
    icon: School,
    degree: 'Secondary School Education (SSC)',
    field: '10th Standard',
    period: '2018 - 2019',
    badge: 'Secondary Education',
    accent: 'cyan',
    description:
      'Developed strong academic fundamentals, discipline, and problem-solving abilities that became the base for higher education and technical learning.',
  },
]

export const PROJECTS = [
  {
    title: 'News Website',
    category: 'Frontend',
    desc: 'Modern responsive news website with dynamic layouts, category-based content, and smooth navigation.',
    highlights: [
      'Multi-category news layout with clean editorial typography',
      'Dynamic JavaScript filtering and responsive mobile-first design',
      'Deployed live on Netlify',
    ],
    image: '/Images/News_Website.png',
    tech: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://news-website-dashboard.netlify.app/',
  },
  {
    title: 'SarahBite – Food & Restaurant',
    category: 'Frontend',
    desc: 'Modern responsive food delivery and restaurant website featuring interactive menus, visual cards, and smooth navigation.',
    highlights: [
      'Appetizing restaurant showcase with responsive menu and category sections',
      'Smooth CSS transitions and mobile-friendly layout',
      'Deployed live on Vercel',
    ],
    image: '/Images/Sarah.png',
    tech: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://foodie-restaurant-website-livid.vercel.app/',
  },
  {
    title: 'Hilux – Real Estate Website',
    category: 'Frontend',
    desc: 'Modern responsive real estate showcase website featuring property listings, structured search sections, and smooth user navigation.',
    highlights: [
      'Clean property showcase cards with balanced responsive grid layouts',
      'Interactive JavaScript UI elements for browsing listings',
      'Deployed live on Vercel',
    ],
    image: '/Images/Hilux.png',
    tech: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://hilux-real-estate-website.vercel.app/',
  },
  {
    title: 'Secure Blog Application',
    category: 'Java Full Stack',
    desc: 'Developed a secure Blog Management System using Java and Spring Boot with JWT Authentication, Role-Based Authorization, CRUD operations, Pagination, and Sorting. Integrated MySQL using Hibernate and Spring Data JPA.',
    highlights: [
      'Stateless JWT authentication & role-based access control via Spring Security',
      'RESTful CRUD APIs with pagination, sorting, and DTO validation',
      'MySQL persistence layer built with Hibernate & Spring Data JPA, tested in Postman',
    ],
    image: '/Images/Blog.png',
    tech: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'JWT Authentication',
      'Hibernate',
      'Spring Data JPA',
      'MySQL',
      'REST API',
      'DTO',
      'Postman',
    ],
  },
  {
    title: 'Ai Resume Analyzer',
    category: 'Java Full Stack',
    desc: 'Developed an AI-powered Resume Analyzer using Spring Boot and Gemini AI to analyze resumes and generate intelligent feedback. Implemented PDF text extraction, skill and role analysis, role prediction, and a responsive Thymeleaf UI.',
    highlights: [
      'PDF text extraction with Apache PDFBox and structured resume parsing',
      'Gemini AI API integration for skill-gap analysis, role prediction, and feedback',
      'Spring Boot REST backend paired with a responsive Thymeleaf interface and MySQL',
    ],
    image: '/Images/Resume.png',
    tech: [
      'Java',
      'Spring Boot',
      'Gemini AI API',
      'Thymeleaf',
      'PDFBox',
      'MySQL',
      'REST API',
      'HTML',
      'CSS',
      'Spring Data JPA',
    ],
  },
]

export const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    icon: FaGithub,
    link: 'https://github.com/Harshani-374',
  },
  {
    name: 'LinkedIn',
    icon: FaLinkedin,
    link: 'https://www.linkedin.com/in/harshani-patil-899821327',
  },
  // {
  //   name: 'Instagram',
  //   icon: FaInstagram,
  //   link: 'https://www.instagram.com/__Harshanii.sk.007__?igsh=dXRncjhtZTA4ZTNl',
  // },
  {
    name: 'Twitter',
    icon: FaTwitter,
    link: 'https://x.com/Harshanii24557133',
  },
]
