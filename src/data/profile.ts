export const email = 'prabhakanakanti@gmail.com'
export const resume = '/portfolio-assets/resume.pdf'
export const resumeName = 'Prabhakar-Reddy-Resume.pdf'

export const profiles = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/prabhakar-kanakanti/' },
  { name: 'GitHub', url: 'https://github.com/prabhakarReddykanakanti' },
  { name: 'LeetCode', url: 'https://leetcode.com/u/PRABHAKAR_REDDY_KANAKANTI/' },
]

export const skills = [
  {
    id: 'languages',
    name: 'Programming Languages',
    items: ['Java', 'C++', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'C'],
  },
  {
    id: 'frontend',
    name: 'Frontend Development',
    items: ['React.js', 'Redux', 'HTML5', 'CSS3', 'Tailwind CSS', 'React Router', 'Context API', 'Axios', 'Vite'],
  },
  {
    id: 'backend',
    name: 'Backend Development',
    items: ['Spring Boot', 'Spring JDBC', 'REST APIs', 'FastAPI', 'Firebase Authentication'],
  },
  {
    id: 'mobile',
    name: 'Mobile Development',
    items: ['React Native', 'Expo', 'Expo Router'],
  },
  {
    id: 'ai',
    name: 'AI Integration',
    items: ['Generative AI', 'LLM APIs', 'Retrieval-Augmented Generation (RAG)', 'Semantic Search', 'Vector Embeddings', 'FastEmbed', 'OpenRouter'],
  },
  {
    id: 'databases',
    name: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'SQLite', 'MongoDB', 'Oracle Database', 'ChromaDB'],
  },
  {
    id: 'tools',
    name: 'Developer Tools',
    items: ['Git', 'GitHub', 'Docker', 'Maven', 'Flyway'],
  },
  {
    id: 'fundamentals',
    name: 'Computer Science Fundamentals',
    items: ['Data Structures', 'Algorithms', 'Object-Oriented Programming', 'Database Management Systems', 'Computer Networks', 'Operating Systems'],
  },
  {
    id: 'cloud',
    name: 'Cloud Fundamentals',
    items: ['AWS Cloud Fundamentals'],
  },
] as const

export type SkillGroup = typeof skills[number]
export const coreSkills = new Set(['Java', 'Spring Boot', 'React.js', 'React Native', 'TypeScript', 'PostgreSQL', 'AI Integration'])

export const certifications = [
  {
    name: 'AWS Academy Graduate — Cloud Foundations',
    issuer: 'AWS Academy',
    details: 'Training Badge · 20 hours · Issued September 2026',
    url: 'https://www.credly.com/go/B122DNzM',
  },
  {
    name: 'AWS Academy Graduate — Machine Learning Foundations',
    issuer: 'AWS Academy',
    details: 'Training Badge · 20 hours · Issued October 2026',
    url: 'https://www.credly.com/go/dSG494tv',
  },
  { name: 'Database Programming with SQL', issuer: 'Oracle' },
  { name: 'React JS', issuer: 'GeeksforGeeks', url: 'https://media.geeksforgeeks.org/courses/certificates/9266d7c5b106b1a4244672849420fec3.pdf' },
  { name: 'MongoDB Overview — Core Concepts and Architecture', issuer: 'MongoDB', url: 'https://www.credly.com/badges/b7b55a66-3097-4d02-b6f3-16afb3cb8dd9/linked_in_profile' },
  { name: 'Responsive Web Design', issuer: 'freeCodeCamp', url: 'https://www.freecodecamp.org/certification/KanakantiPrabhakarReddy/responsive-web-design' },
]
