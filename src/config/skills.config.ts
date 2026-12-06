export type SkillCategory = 'frontend' | 'state' | 'backend' | 'database' | 'tools';

export interface Skill {
  name: string;
  category: SkillCategory;
  note?: string;
}

export interface SkillCategoryMeta {
  label: string;
  description: string;
}

export const skillCategories: Record<SkillCategory, SkillCategoryMeta> = {
  frontend: {
    label: 'Frontend',
    description: 'Interfaces, component systems and responsive layouts.',
  },
  state: {
    label: 'State management',
    description: 'Client and server state across data-heavy workflows.',
  },
  backend: {
    label: 'Backend',
    description: 'APIs, data flow and server-side fundamentals.',
  },
  database: {
    label: 'Database',
    description: 'Relational and document data stores.',
  },
  tools: {
    label: 'Tools',
    description: 'The workflow around the code.',
  },
};

export const skills: Skill[] = [
  { name: 'React.js', category: 'frontend' },
  { name: 'JavaScript', category: 'frontend', note: 'ES6+' },
  { name: 'TypeScript', category: 'frontend' },
  { name: 'HTML5', category: 'frontend' },
  { name: 'CSS3', category: 'frontend' },
  { name: 'Tailwind CSS', category: 'frontend' },
  { name: 'Bootstrap', category: 'frontend' },
  { name: 'Material UI', category: 'frontend' },

  { name: 'Redux', category: 'state' },
  { name: 'React Query', category: 'state' },

  { name: 'Node.js', category: 'backend' },
  { name: 'Express.js', category: 'backend' },
  { name: 'REST APIs', category: 'backend' },

  { name: 'MongoDB', category: 'database' },
  { name: 'SQL', category: 'database' },
  { name: 'PostgreSQL', category: 'database' },

  { name: 'Git', category: 'tools' },
  { name: 'GitHub', category: 'tools' },
  { name: 'Postman', category: 'tools' },
  { name: 'VS Code', category: 'tools' },
];

export const featuredTech = skills.map((skill) => skill.name);

export const skillsByCategory = (Object.keys(skillCategories) as SkillCategory[]).map((id) => ({
  id,
  ...skillCategories[id],
  skills: skills.filter((skill) => skill.category === id),
}));
