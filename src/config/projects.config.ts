export interface Project {
  id: string;
  title: string;
  context: string;
  description: string;
  longDescription: string;
  tech: string[];
  features: string[];
  image?: string;
  imageAlt?: string;
  repoUrl?: string;
  demoUrl?: string;
  note?: string;
}

/**
 * Personal and standalone projects only. Professional enterprise work lives in
 * `experience.config.ts` so the two never blur together.
 */
export const projects: Project[] = [
  {
    id: 'employee-management-system',
    title: 'Employee Management System',
    context: 'Personal / standalone project',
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
    imageAlt: 'Employee Management System application preview',
    note: 'Built independently as a personal project — separate from my professional enterprise work.',
  },
];

export const featuredProject = projects[0];
