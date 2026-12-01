// EDIT HERE. Everything on the site comes from this file.
export const GH = 'https://github.com/ALFAID-SABAYO'
export const person = {
  name: 'Alfaid Sabayo', title: 'Junior Web Developer | Frontend & Full Stack',
  email: 'faid.sabayo@gmail.com', phone: '+92 334 9906380', location: 'Karachi, Pakistan',
  github: GH, linkedin: 'https://linkedin.com/in/alfaid-sabayo',
}
export const about = [
  'I am a final-year Computer Science student at SZABIST, Karachi, looking for a Junior Web Developer role.',
  'I build web applications with React.js, Next.js, Node.js and ASP.NET Core, backed by PostgreSQL and MySQL. I am currently working as a freelance frontend developer and interning in the MIS Department at Karachi Port Trust (KPT).',
]
export const doing = [
  { icon: 'code', title: 'Frontend', text: 'React, Next.js, TypeScript and Tailwind CSS. Client requirements turned into pages and reusable components.' },
  { icon: 'server', title: 'Backend and APIs', text: 'Node.js, Express, ASP.NET Core and FastAPI. REST APIs with role-based access control.' },
  { icon: 'db', title: 'Databases', text: 'PostgreSQL and MySQL. Normalized schemas and the SQL behind login and bidding.' },
  { icon: 'cpu', title: 'AI and ML', text: 'Anthropic API features in SkillForge, machine learning models for real estate prices, and my final year project Skillio, an AI job matching platform.' },
]
export const education = [
  { title: 'BS Computer Science, SZABIST Karachi', when: '2023 to 2027 (expected)', text: 'CGPA 3.27 / 4.00. Courses: Object-Oriented Programming, Data Structures and Algorithms, Database Systems.' },
  { title: 'Intermediate (Pre-Medical), Aga Khan Higher Secondary School, Karimabad', when: '2021', text: '' },
]
export const experience = [
  { title: 'Freelance Frontend Developer (Remote)', when: 'June 2026 to present',
    text: 'Developing a client website with Next.js, React.js and TypeScript. Building reusable UI components and implementing client requirements.' },
  { title: 'IT Intern, MIS Department, Karachi Port Trust (KPT)', when: 'Ongoing, until January 2027',
    text: 'Gaining exposure to MIS operations, IT systems and organizational workflows.' },
]
export const achievements = [{ title: 'DevDay26, Participant', when: '', text: '"Guilty by Data" module hosted by FAST University.' }]
export const skills = [
  ['Languages', ['JavaScript', 'TypeScript', 'C#', 'Python']],
  ['Frontend', ['React.js', 'Next.js', 'Tailwind CSS']],
  ['Backend', ['Node.js', 'Express.js', 'ASP.NET Core', 'FastAPI']],
  ['Databases', ['PostgreSQL', 'MySQL']],
  ['Tools and Concepts', ['Git', 'GitHub', 'Postman', 'REST APIs', 'OOP', 'DSA', 'RBAC']],
]
// image: put a screenshot in public/projects/ and set e.g. '/projects/skillforge.png'. Empty = colored placeholder.
export const filters = ['All', 'Full stack', 'AI and ML', 'Database', 'DSA']
export const projects = [
  { name: 'Skillio', cats: ['AI and ML', 'Full stack'], kind: 'AI-powered job matching platform', type: 'Final year project (in progress)', hue: 260, image: '', repo: '', live: '',
    points: ['Building a platform that extracts skills from CVs and matches candidates to relevant jobs.', 'Includes semantic matching, match scores, missing-skill identification and employer-side applicant ranking.'],
    stack: ['AI', 'Semantic Matching'] },
  { name: 'SkillForge', cats: ['Full stack', 'AI and ML'], kind: 'AI corporate training platform', type: 'Semester project', hue: 225, image: '', repo: 'https://github.com/ALFAID-SABAYO/Skill-forge', live: '',
    points: ['Four-role corporate training platform: Employee, Manager, Content Admin, HR Admin.', 'Integrated the Anthropic API for AI-powered learning paths, quizzes, skill-gap analysis and compliance alerts.'],
    stack: ['React', 'Node.js', 'TypeORM', 'PostgreSQL', 'Anthropic API'] },
  { name: 'Hospital Management System', cats: ['Full stack', 'Database'], kind: 'Role-based hospital management', type: 'Academic project', hue: 210, image: '', repo: 'https://github.com/ALFAID-SABAYO/hospital-management-system', live: '',
    points: [
      'Developed a role-based system for Admin, Doctor, Patient and Receptionist using ASP.NET Core MVC and C#.',
      'Built modules for appointments, doctor scheduling, patient records, prescriptions and billing.',
      'Used Entity Framework Core with PostgreSQL for database management.'],
    stack: ['C#', 'ASP.NET Core MVC', '.NET 8', 'Entity Framework Core', 'PostgreSQL', 'JWT'] },
  { name: 'Coursify', cats: ['Full stack'], kind: 'Online learning platform', type: 'Personal project', hue: 35, image: '', repo: 'https://github.com/ALFAID-SABAYO/coursify-online-learning-platform', live: '',
    points: ['Course publishing, student enrollment and role-based access (Admin, Teacher, Student).', 'Course management, payment workflows and automatic certificate generation.'],
    stack: ['C#', 'ASP.NET Core'] },
  { name: 'Real Estate AI', cats: ['AI and ML', 'Full stack'], kind: 'Predictive AI for real estate investment analysis', type: 'Semester project', hue: 160, image: '', repo: 'https://github.com/ALFAID-SABAYO/PROAI.PK', live: '',
    points: ['Built the React frontend with role-based dashboards and contributed to the FastAPI backend.', 'Trained and evaluated 3 ML models on 97,910 Karachi and Islamabad listings. Random Forest scored best with an R2 of 0.90.'],
    stack: ['React', 'Tailwind CSS', 'FastAPI', 'PostgreSQL', 'scikit-learn'] },
  { name: 'Freelance Marketplace', cats: ['Database'], kind: 'Job postings and bidding', type: 'Personal project', hue: 290, image: '', repo: 'https://github.com/ALFAID-SABAYO/freelance-marketplace-dbms', live: '',
    points: ['Designed a normalized database for job postings and bidding.', 'Wrote the SQL for login and bidding.'],
    stack: ['SQL', 'Database Design'] },
  { name: 'Java Music Player', cats: ['DSA'], kind: 'Console-based music player', type: 'Academic project', hue: 160, image: '', repo: '', live: '',
    points: [
      'Console-based music player in Java, built as a Data Structures and Algorithms project.',
      'Song management using arrays with insert, remove, search and display operations.'],
    stack: ['Java', 'Data Structures and Algorithms', 'Arrays'] },
]