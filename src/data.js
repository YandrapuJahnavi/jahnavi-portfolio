// Update project githubUrl values with the direct repository URLs before publishing.
export const profile = {
  name: 'Jahnavi Yandrapu',
  role: 'Python Full Stack Developer',
  email: 'yandrapujahnavi@gmail.com',
  phone: '+91 9490226329',
  github: 'https://github.com/YandrapuJahnavi',
  linkedin: 'https://www.linkedin.com/in/jahnavi-yandrapu',
  location: 'Hyderabad, India',
};

const githubRepos = 'https://github.com/YandrapuJahnavi?tab=repositories';

export const projects = [
  {
    number: '01',
    icon: '⌕',
    title: 'FindIt-Intelligent-Lost-and-Found',
    description: 'A full-stack web application that helps users report, manage and track lost and found items, making it easier to connect belongings with their owners.',
    points: [
      'Developed a full-stack web application enabling users to report, manage and track lost and found items.',
      'Implemented user registration, authentication and CRUD operations for item reports.',
      'Integrated an item-matching mechanism to identify potential matches based on item details.',
      'Connected the React.js frontend with Django backend APIs and MySQL for data management.',
    ],
    stack: ['Python', 'Django', 'React', 'MySQL'],
    githubUrl: 'https://github.com/YandrapuJahnavi/FindIt-Intelligent-Lost-and-Found',
    githubLabel: 'View FindIt on GitHub',
    featured: true,
  },
  {
    number: '02',
    icon: '▤',
    title: 'Loan Management System',
    description: 'A Python-based application to manage customer details, loan applications and payment records.',
    points: [
      'Implemented CRUD operations with MySQL for customer, loan and payment information.',
      'Designed relational tables using primary keys, foreign keys, normalization and SQL joins.',
      'Added input validation, exception handling and loan/payment calculations.',
    ],
    stack: ['Python', 'MySQL', 'SQL', 'OOP'],
    // Replace with the direct repository URL if the shortened LinkedIn URL changes.
    githubUrl: 'https://github.com/YandrapuJahnavi/loan-management-system',
    githubLabel: 'View project on GitHub',
  },
  {
    number: '03',
    icon: '◈',
    title: 'Deep Learning for Edge Computing in Indian Smart Cities',
    description: 'An academic project exploring deep learning applications in edge computing environments for smart-city solutions in India.',
    points: [
      'Explored deep learning applications and AI-based data processing approaches to reduce latency and improve response time.',
      'Analyzed system architecture, performance considerations and deployment challenges.',
    ],
    stack: ['Deep Learning', 'Edge Computing', 'Research']
  },
];

export const skillGroups = [
  { title: 'Programming', skills: ['Python', 'JavaScript (ES6+)'] },
  { title: 'Frontend', skills: ['HTML5', 'CSS3', 'React.js'] },
  { title: 'Backend', skills: ['Django', 'REST APIs'] },
  { title: 'Databases', skills: ['SQL', 'MySQL'] },
  { title: 'Core concepts', skills: ['Data Structures & Algorithms', 'OOP', 'DBMS'] },
  { title: 'AI / ML', skills: ['Deep Learning Fundamentals'] },
  { title: 'Tools', skills: ['Git', 'GitHub', 'VS Code'] },
];