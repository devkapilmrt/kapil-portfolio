export type ExperienceStatus = 'current' | 'previous';

export interface ClientProject {
  name: string;
  description: string;
  url?: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  location: string;
  role: string;
  period: string;
  status: ExperienceStatus;
  summary: string;
  responsibilities: string[];
  modules?: string[];
  projects?: string[];
  clients?: ClientProject[];
  note?: string;
  stack: string[];
  monogram: string;
  accent: string;
}

/**
 * Professional experience. Dates, companies and client projects must match the
 * verified resume content exactly.
 */
export const experiences: ExperienceEntry[] = [
  {
    id: 'edunext',
    company: 'Edunext Technologies',
    location: 'Noida, India',
    role: 'Frontend Developer (React.js)',
    period: 'January 2026 – Present',
    status: 'current',
    summary:
      'Contribute to frontend development and maintenance for Total School Management (TSM), a large-scale School ERP platform.',
    responsibilities: [
      'Contribute to frontend development and maintenance for Total School Management (TSM), a large-scale School ERP platform, working across Student Management, Student Attendance, Inventory, Fee Management, Cafeteria, and Grievance modules.',
      'Develop responsive UI screens and reusable component architectures using React.js, building forms, client-side validations, data tables, filters, modals, and dynamic dropdowns.',
      'Integrate REST APIs using Axios and manage client and server state with Redux and React Query to support reliable data synchronization across operational workflows.',
      'Contribute frontend features and UI enhancements to Student Dashboard, My Cafeteria, and MoveNext projects.',
      'Debug and resolve frontend issues while collaborating closely with backend developers on API requirements and integration.',
    ],
    modules: [
      'Student Management',
      'Student Attendance',
      'Inventory',
      'Fee Management',
      'Cafeteria',
      'Grievance',
    ],
    projects: ['Student Dashboard', 'My Cafeteria', 'MoveNext'],
    stack: ['React.js', 'JavaScript', 'Redux', 'React Query', 'REST APIs', 'Axios'],
    monogram: 'ET',
    accent: 'from-violet-500 to-indigo-500',
    note: 'Team-built enterprise platform. Company source code, internal APIs and live URLs are private.',
  },
  {
    id: 'revenza',
    company: 'Revenza Tech Pvt. Ltd.',
    location: 'Noida, India',
    role: 'Frontend Developer Intern (React.js)',
    period: 'August 2025 – December 2025',
    status: 'previous',
    summary:
      'Developed and maintained responsive React.js user interfaces, reusable UI components, API integrations, bug fixes, and functionality enhancements across three client web applications.',
    responsibilities: [
      'Developed and maintained responsive React.js user interfaces, reusable UI components, API integrations, bug fixes, and functionality enhancements across three client web applications.',
    ],
    clients: [
      {
        name: 'Mechanic Motor',
        description:
          'Motor Parts Shopping Application — built product browsing interfaces, reusable UI components, and backend API integrations.',
      },
      {
        name: 'Emerald International',
        description:
          'Company Website — developed responsive layouts, UI components, and front-end enhancements.',
        url: 'https://www.emeroldinternational.com/',
      },
      {
        name: 'Arihant Books',
        description:
          'Books and Stationery Products Application — implemented responsive product views, reusable components, and API-driven features.',
      },
    ],
    stack: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'REST APIs'],
    monogram: 'RT',
    accent: 'from-cyan-400 to-blue-500',
    note: 'Client applications delivered during a frontend development internship.',
  },
];

export interface TsmModule {
  id: string;
  name: string;
  icon: string;
  accent: string;
}

/**
 * TSM module areas named in the verified professional experience.
 * Internal screens, module counts and implementation details are not exposed.
 */
export const tsmModules: TsmModule[] = [
  {
    id: 'student-management',
    name: 'Student Management',
    icon: 'users',
    accent: 'from-cyan-400 to-blue-500',
  },
  {
    id: 'student-attendance',
    name: 'Student Attendance',
    icon: 'calendar-check',
    accent: 'from-violet-500 to-fuchsia-500',
  },
  {
    id: 'inventory',
    name: 'Inventory',
    icon: 'boxes',
    accent: 'from-amber-400 to-orange-500',
  },
  {
    id: 'fee-management',
    name: 'Fee Management',
    icon: 'receipt',
    accent: 'from-rose-400 to-pink-500',
  },
  {
    id: 'cafeteria',
    name: 'Cafeteria',
    icon: 'utensils',
    accent: 'from-emerald-400 to-teal-500',
  },
  {
    id: 'grievance',
    name: 'Grievance',
    icon: 'message',
    accent: 'from-blue-400 to-indigo-500',
  },
];

/** Related TSM projects named in the verified professional experience. */
export const tsmProjects = ['Student Dashboard', 'My Cafeteria', 'MoveNext'] as const;
