export type ProjectCategory = 'personal';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  description: string;
  longDescription: string;
  tech: string[];
  features: string[];
  repoUrl?: string;
  demoUrl?: string;
  demoLabel?: string;
  image?: string;
  gallery?: string[];
  confidential?: boolean;
  featured?: boolean;
  accent: string;
  note?: string;
}

export const projectCategoryMeta: Record<
  ProjectCategory,
  { label: string; className: string; dot: string }
> = {
  personal: {
    label: 'Personal project',
    className: 'border-aqua/20 bg-aqua/10 text-aqua',
    dot: 'bg-aqua',
  },
};

export const projects: Project[] = [
  {
    id: 'employee-management-system',
    title: 'Employee Management System',
    category: 'personal',
    year: 'Personal project',
    description:
      'A responsive web application for managing employee records with full CRUD, authentication, Firebase and SAP integration.',
    longDescription:
      'Developed a responsive web application using React.js and Bootstrap to manage employee records with full CRUD (Create, Read, Update, Delete) functionality. Implemented user authentication to secure access to employee data and administrative workflows. Integrated Firebase as the backend and database solution alongside SAP integration for record handling.',
    tech: ['React.js', 'Bootstrap', 'Firebase', 'SAP Integration'],
    features: [
      'Responsive employee records application with full CRUD functionality',
      'User authentication securing employee data and administrative workflows',
      'Firebase backend and database with SAP integration for record handling',
    ],
    image: '/images/projects/ems.jpg',
    gallery: ['/images/projects/ems.jpg'],
    featured: true,
    accent: 'from-sky-400 via-cyan-400 to-teal-400',
    note: 'Personal / standalone project — kept separate from enterprise experience.',
  },
];
