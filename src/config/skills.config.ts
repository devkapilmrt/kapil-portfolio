export type SkillCategory = 'frontend' | 'state' | 'backend' | 'database' | 'tools';

export interface Skill {
  name: string;
  category: SkillCategory;
  icon: string;
  note?: string;
}

export interface SkillCategoryMeta {
  label: string;
  description: string;
  accent: string;
}

export const skillCategories: Record<SkillCategory, SkillCategoryMeta> = {
  frontend: {
    label: 'Frontend',
    description: 'Interfaces, component systems and responsive layouts',
    accent: 'from-violet-500 to-fuchsia-500',
  },
  state: {
    label: 'State Management',
    description: 'Client and server state across data-heavy workflows',
    accent: 'from-rose-400 to-pink-500',
  },
  backend: {
    label: 'Backend',
    description: 'APIs, data flow and server-side fundamentals',
    accent: 'from-blue-500 to-cyan-400',
  },
  database: {
    label: 'Database',
    description: 'Relational and document data stores',
    accent: 'from-emerald-400 to-teal-500',
  },
  tools: {
    label: 'Tools',
    description: 'The workflow around the code',
    accent: 'from-amber-400 to-orange-500',
  },
};

export const skills: Skill[] = [
  { name: 'React.js', category: 'frontend', icon: 'react' },
  { name: 'JavaScript', category: 'frontend', icon: 'javascript', note: 'ES6+' },
  { name: 'TypeScript', category: 'frontend', icon: 'typescript' },
  { name: 'HTML5', category: 'frontend', icon: 'html' },
  { name: 'CSS3', category: 'frontend', icon: 'css' },
  { name: 'Tailwind CSS', category: 'frontend', icon: 'tailwind' },
  { name: 'Bootstrap', category: 'frontend', icon: 'bootstrap' },
  { name: 'Material UI', category: 'frontend', icon: 'mui' },

  { name: 'Redux', category: 'state', icon: 'redux' },
  { name: 'React Query', category: 'state', icon: 'reactquery' },

  { name: 'Node.js', category: 'backend', icon: 'node' },
  { name: 'Express.js', category: 'backend', icon: 'express' },
  { name: 'REST APIs', category: 'backend', icon: 'rest' },

  { name: 'MongoDB', category: 'database', icon: 'mongodb' },
  { name: 'SQL', category: 'database', icon: 'sql' },
  { name: 'PostgreSQL', category: 'database', icon: 'postgresql' },

  { name: 'Git', category: 'tools', icon: 'git' },
  { name: 'GitHub', category: 'tools', icon: 'github' },
  { name: 'Postman', category: 'tools', icon: 'postman' },
  { name: 'VS Code', category: 'tools', icon: 'vscode' },
];

export const featuredTech = skills.map((skill) => skill.name);
