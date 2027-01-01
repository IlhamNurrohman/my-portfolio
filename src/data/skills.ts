export interface SkillGroup {
  category: string;
  icon: string;
  accent: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Frontend',
    icon: '🎨',
    accent: '#0052cc',
    skills: ['React.js', 'Next.js', 'Laravel', 'TypeScript', 'JS (ES6+)', 'HTML5', 'CSS3', 'SCSS', 'Ant Design', 'Tailwind'],
  },
  {
    category: 'Backend',
    icon: '⚙️',
    accent: '#007a5e',
    skills: ['Laravel', 'Node.js', 'Express.js', 'REST API', 'Microservices'],
  },
  {
    category: 'DevOps',
    icon: '🚀',
    accent: '#6b3fa0',
    skills: ['Docker', 'Nginx', 'Git', 'Linux', 'CI/CD'],
  },
  {
    category: 'Database',
    icon: '🗄️',
    accent: '#b5580e',
    skills: ['MySQL', 'PostgreSQL'],
  },
];
