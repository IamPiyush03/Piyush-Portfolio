export interface Project {
  id: string
  title: string
  subtitle: string
  description: string
  longDescription: string
  highlights: string[]
  tech: string[]
  category: "Full-Stack" | "AI / ML"
  featured?: boolean
  badge?: string
  github?: string
  liveDemo?: string
  deployment: string
}

export interface Experience {
  title: string
  company: string
  location: string
  duration: string
  description: string
  highlights: string[]
  tech: string[]
  current?: boolean
}

export interface Skill {
  name: string
  level: number
  years: number
}

export interface SkillCategory {
  id: string
  title: string
  skills: Skill[]
}

export const PROFILE = {
  name: "Piyush Dhondge",
  shortName: "PD.DEV",
  role: "Full-Stack Engineer",
  specialty: "MERN • Next.js • TypeScript • AI/ML",
  location: "Pune, Maharashtra, India",
  email: "piyushdhondge3@gmail.com",
  phone: "+91-8830164826",
  github: "https://github.com/IamPiyush03",
  linkedin: "https://www.linkedin.com/in/piyush-dhondge",
  resumeUrl:
    "https://drive.google.com/file/d/1GZo8D8X6jUnSoqyOCdsIs0L6XGmbI1LF/view?usp=drive_link",
  availability: "OPEN TO WORK",
  cgpa: "8.6",
  heroSkills: [
    "React.js",
    "Next.js",
    "TypeScript",
    "Node.js",
    "MongoDB",
    "PostgreSQL",
    "Django REST",
  ],
}

export const PROJECTS: Project[] = [
  {
    id: "stride-ai",
    title: "Stride — AI Goal Platform",
    subtitle: "Context-Aware AI Tutor & Analytics",
    description:
      "Full-stack MERN application featuring a context-aware AI tutor powered by Google Gemini API with automated weekly milestones.",
    longDescription:
      "Developed a full-stack MERN application called Stride, featuring a context-aware AI tutor powered by the Google Gemini API. The AI automatically generates weekly learning milestones and provides personalized study modules and practice problems, backed by a secure Node.js RESTful API and analytics dashboard.",
    highlights: [
      "Context-aware AI tutor powered by Google Gemini API",
      "Automated weekly milestone & practice problem generation",
      "Velocity analytics dashboard & check-in calendar",
    ],
    tech: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Google Gemini API",
      "Tailwind CSS",
      "Vite",
    ],
    category: "AI / ML",
    featured: true,
    badge: "Gemini AI Powered",
    liveDemo: "https://goal-platform-client-t6ix.vercel.app/",
    github: "https://github.com/IamPiyush03/goal-platform-client",
    deployment: "Cloud deployment with CI/CD automation",
  },
  {
    id: "water-quality",
    title: "Water Quality Monitoring",
    subtitle: "B.E. Final Year Project",
    description:
      "Full-stack monitoring platform with Next.js, real-time dashboards, and ML-powered potability predictions.",
    longDescription:
      "Built a comprehensive water quality monitoring platform with a Next.js (TypeScript) frontend, offering real-time dashboards, interactive data visualizations, and ML-powered potability predictions. Implemented JWT-based authentication, PDF/CSV report generation, and historical trend analysis.",
    highlights: [
      "ML-powered water potability predictions",
      "Real-time sensor & historical trend dashboards",
      "Automated PDF & CSV report exports",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Machine Learning",
      "JWT",
      "PDF Generation",
      "Data Visualization",
    ],
    category: "AI / ML",
    featured: true,
    badge: "B.E. Final Year Project",
    liveDemo: "https://water-quality-frontend-seven.vercel.app/",
    github: "https://github.com/IamPiyush03/water-quality-frontend",
    deployment: "Cloud deployment with CI/CD automation",
  },
  {
    id: "fake-news-detector",
    title: "AI Fake News Detector",
    subtitle: "Intelligent News Analysis System",
    description:
      "AI-powered news analysis system using Hugging Face NLP models with 80%+ accuracy in fake news detection.",
    longDescription:
      "Developed an AI-powered news analysis system that detects fake news with high accuracy. Built a responsive frontend with Material-UI and an interactive analytics dashboard using Chart.js. Implemented a secure RESTful API with JWT authentication, rate limiting, and comprehensive error handling.",
    highlights: [
      "80%+ detection accuracy with Hugging Face NLP",
      "Interactive Chart.js analytics dashboard",
      "Rate-limited REST API with JWT authentication",
    ],
    tech: [
      "React.js",
      "Material-UI",
      "Chart.js",
      "Node.js",
      "MongoDB",
      "Hugging Face",
      "JWT",
    ],
    category: "AI / ML",
    featured: true,
    badge: "80%+ Detection Accuracy",
    github: "https://github.com/Iampiyush03/ai-fake-news-detector",
    liveDemo: "https://ai-fake-news-detector.vercel.app/",
    deployment: "Vercel (frontend) & Render (backend) with MongoDB Atlas",
  },
  {
    id: "product-line-management",
    title: "Product Line Management",
    subtitle: "MERN Production & Inventory System",
    description:
      "Production Line Management System using MERN stack with role-based auth, real-time analytics, and inventory alerts.",
    longDescription:
      "Built a comprehensive Production Line Management System with role-based authentication, real-time analytics dashboard, and automated order tracking. Designed material inventory management with low-stock alerts and usage tracking functionality.",
    highlights: [
      "Role-based access control (RBAC) & JWT auth",
      "Real-time production analytics & order tracking",
      "Automated low-stock material alerts",
    ],
    tech: [
      "React.js",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
    ],
    category: "Full-Stack",
    github: "https://github.com/IamPiyush03/Product-Line-Management",
    liveDemo: "https://product-line-management.vercel.app/",
    deployment: "Full-stack MERN application",
  },
  {
    id: "crypto-portfolio",
    title: "Crypto Portfolio Tracker",
    subtitle: "Real-Time Market & Asset Dashboard",
    description:
      "Web-based cryptocurrency portfolio tracking and market monitoring application with dynamic charts and insights.",
    longDescription:
      "Developed a comprehensive crypto asset management dashboard that assists investors in tracking portfolio performance and monitoring real-time market trends. Focused on delivering a seamless user experience with dynamic updates and actionable insights.",
    highlights: [
      "Live cryptocurrency market data integration",
      "Portfolio allocation & PnL visualizations",
      "Responsive chart-driven dashboard",
    ],
    tech: ["React.js", "JavaScript", "CSS3", "API Integration", "Chart.js"],
    category: "Full-Stack",
    liveDemo: "https://crypto-portfolio-eta.vercel.app/",
    github: "https://github.com/IamPiyush03/Crypto-Portfolio",
    deployment: "Vercel web application",
  },
]

export const EXPERIENCES: Experience[] = [
  {
    title: "Product Engineer",
    company: "TCS (Tata Consultancy Services)",
    location: "Pune, India",
    duration: "Mar 2026 - Present",
    description:
      "Working as a Product Engineer building and maintaining enterprise backend services and product features using Java, Spring Boot, and PostgreSQL.",
    highlights: [
      "Developing scalable backend services with Java and Spring Boot",
      "Designing and optimizing relational data models in PostgreSQL",
      "Collaborating on production product engineering and API delivery",
    ],
    tech: ["Java", "Spring Boot", "PostgreSQL"],
    current: true,
  },
  {
    title: "Tech Development Intern",
    company: "Symplichain Technologies Pvt. Ltd",
    location: "Remote",
    duration: "Oct 2025 - Mar 2026",
    description:
      "Developed full-stack SaaS features using React (TypeScript) and Django REST, implementing multi-tenant architecture, JWT authentication, RBAC, and optimized PostgreSQL data models.",
    highlights: [
      "Multi-tenant SaaS architecture with RBAC & PostgreSQL optimization",
      "Interactive dashboards & multi-step workflows with Recharts & Leaflet",
      "Async task pipelines & integrations with DRF, Celery, and Redis",
    ],
    tech: [
      "React",
      "TypeScript",
      "Django REST",
      "PostgreSQL",
      "Tailwind CSS",
      "Recharts",
      "Leaflet",
      "Celery",
      "Redis",
      "JWT",
      "RBAC",
    ],
  },
  {
    title: "Full Stack Engineer - Intern",
    company: "Ronin Labs Private Limited",
    location: "Pune",
    duration: "May 2025 - Jul 2025",
    description:
      "Built dynamic UI components and an interactive story editor using React.js, ReactFlow, and styled-components, integrating animations with Framer Motion and scalable state management with Zustand.",
    highlights: [
      "Interactive node-based story editor with ReactFlow",
      "Smooth UI transitions powered by Framer Motion",
      "Synchronized player progress & navigation state via Zustand",
    ],
    tech: [
      "React.js",
      "ReactFlow",
      "Styled-components",
      "Framer Motion",
      "Zustand",
    ],
  },
  {
    title: "MERN Stack Development Intern",
    company: "Webstack Academy - WSA",
    location: "Remote",
    duration: "Jul 2024 - Sep 2024",
    description:
      "Developed a full-stack food ordering web application with restaurant browsing, cart management, order placement, and secure JWT-based authentication.",
    highlights: [
      "Customer & admin modules using React.js, Material UI, and Vite",
      "RESTful APIs with Node.js, Express, and MongoDB",
      "Role-based access control & secure JWT sessions",
    ],
    tech: [
      "React.js",
      "Material UI",
      "Vite",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
    ],
  },
  {
    title: "SDE Intern",
    company: "Bluestock Fintech",
    location: "Remote",
    duration: "Jun 2024 - Aug 2024",
    description:
      "Developed financial software solutions with an emphasis on clean code, security, and performance optimizations for scalable fintech applications.",
    highlights: [
      "Performance-tuned frontend modules for financial data",
      "Secure client-side validation & modular JS architecture",
    ],
    tech: ["JavaScript", "Performance Optimization", "Financial Software"],
  },
]

export const EDUCATION = [
  {
    degree: "Bachelor of Engineering — Computer Engineering",
    institution: "Sinhgad College of Engineering, Pune, India",
    duration: "Dec 2021 - Jul 2025",
    grade: "CGPA: 8.6 / 10",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Namo Rims Jr. College, Pune, India",
    duration: "Jan 2019 - Jan 2021",
    grade: "Percentage: 88.67%",
  },
]

export const CERTIFICATIONS = [
  {
    title: "Frontend Developer (React) Certificate",
    issuer: "HackerRank",
    date: "Nov 2024",
    category: "Frontend",
  },
  {
    title: "Generative AI Arcade Game & Google Cloud Computing Pathway",
    issuer: "Google DSC",
    date: "Jan 2023",
    category: "Cloud & AI",
  },
  {
    title: "C/C++ Programming Course",
    issuer: "N Infinity Engineering Academy",
    date: "May 2023",
    category: "Programming",
  },
]

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    title: "FRONTEND",
    skills: [
      { name: "React.js", level: 92, years: 3 },
      { name: "Next.js", level: 85, years: 1.5 },
      { name: "TypeScript", level: 85, years: 1.5 },
      { name: "Tailwind CSS", level: 90, years: 2 },
      { name: "HTML5 / CSS3", level: 95, years: 3.5 },
      { name: "Redux / Zustand", level: 82, years: 1.5 },
    ],
  },
  {
    id: "backend",
    title: "BACKEND & DATABASES",
    skills: [
      { name: "Java", level: 85, years: 1.5 },
      { name: "Spring Boot", level: 82, years: 1 },
      { name: "Node.js", level: 88, years: 2.5 },
      { name: "Express.js", level: 88, years: 2.5 },
      { name: "Django REST (DRF)", level: 80, years: 1 },
      { name: "MongoDB", level: 85, years: 2.5 },
      { name: "PostgreSQL", level: 85, years: 1.5 },
      { name: "Redis & Celery", level: 75, years: 1 },
    ],
  },
  {
    id: "languages",
    title: "LANGUAGES",
    skills: [
      { name: "JavaScript (ES6+)", level: 92, years: 3.5 },
      { name: "Java", level: 85, years: 1.5 },
      { name: "Python", level: 80, years: 1.5 },
      { name: "C++", level: 75, years: 2 },
      { name: "C", level: 70, years: 2 },
    ],
  },
  {
    id: "tools",
    title: "TOOLS & CLOUD",
    skills: [
      { name: "Git & GitHub", level: 90, years: 3 },
      { name: "REST APIs & JWT/RBAC", level: 90, years: 2.5 },
      { name: "Vercel / Render CI/CD", level: 85, years: 2 },
      { name: "VS Code", level: 95, years: 3.5 },
    ],
  },
]

export const QUICK_STATS = [
  {
    number: `${EXPERIENCES.length}`,
    label: "Tech Roles",
    sublabel: "Product Eng @ TCS + 4 Interns",
    iconName: "briefcase" as const,
    accent: "bg-vibrant-orange text-white",
  },
  {
    number: `${PROJECTS.length}+`,
    label: "Live Projects",
    sublabel: "Full-Stack & AI/ML",
    iconName: "rocket" as const,
    accent: "bg-bright-blue text-white",
  },
  {
    number: "80%+",
    label: "AI Accuracy",
    sublabel: "NLP & ML Models",
    iconName: "cpu" as const,
    accent: "bg-lime-green text-[#1a330a]",
  },
  {
    number: PROFILE.cgpa,
    label: "B.E. CGPA",
    sublabel: "Computer Engineering",
    iconName: "graduationCap" as const,
    accent: "bg-gold text-[#1a330a]",
  },
]
