export type ExperienceStatus = "current" | "previous";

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
}

/**
 * Professional experience. Dates, companies and client projects must match the
 * verified resume content exactly.
 */
export const experiences: ExperienceEntry[] = [
  {
    id: "edunext",
    company: "Edunext Technologies",
    location: "Noida, India",
    role: "Software Engineer",
    period: "January 2026 – Present",
    status: "current",
    summary:
      "Contribute to frontend development and maintenance for Total School Management (TSM), a large-scale School ERP platform.",
    responsibilities: [
      "Contribute to frontend development and maintenance for Total School Management (TSM), a large-scale School ERP platform, working across Student Management, Student Attendance, Inventory, Fee Management, Cafeteria Management, Grievance Management,10 + more modules.",
      "Develop responsive UI screens and reusable component architectures using React.js, building forms, client-side validations, data tables, filters, modals, and dynamic dropdowns.",
      "Integrate REST APIs using Axios and manage client and server state with Redux and React Query to support reliable data synchronization across operational workflows.",
      "Contribute frontend features and UI enhancements to Student Dashboard, My Cafeteria, and MoveNext projects.",
      "Debug and resolve frontend issues while collaborating closely with backend developers on API requirements and integration.",
    ],
    modules: [
      "Student Management",
      "Student Attendance",
      "Inventory Management",
      "Fee Management",
      "Cafeteria Management",
      "Grievance Management",
      "Academic Performance",
      "10 + more modules",
    ],
    projects: ["Student Dashboard", "My Cafeteria", "MoveNext"],
    stack: [
      "React.js",
      "JavaScript",
      "Redux",
      "React Query",
      "REST APIs",
      "Axios",
    ],
    monogram: "ET",
    note: "Team-built enterprise platform. Company source code, internal APIs and live URLs are private.",
  },
  {
    id: "revenza",
    company: "Revenza Tech Pvt. Ltd.",
    location: "Noida, India",
    role: "Frontend Developer Intern (React.js)",
    period: "August 2025 – December 2025",
    status: "previous",
    summary:
      "Developed and maintained responsive React.js user interfaces, reusable UI components, API integrations, bug fixes, and functionality enhancements across three client web applications.",
    responsibilities: [
      "Developed and maintained responsive React.js user interfaces, reusable UI components, API integrations, bug fixes, and functionality enhancements across three client web applications.",
    ],
    clients: [
      {
        name: "Mechanic Motor",
        description:
          "Motor Parts Shopping Application — built product browsing interfaces, reusable UI components, and backend API integrations.",
      },
      {
        name: "Emerald International",
        description:
          "Company Website — developed responsive layouts, UI components, and front-end enhancements.",
        url: "https://www.emeroldinternational.com/",
      },
      {
        name: "Arihant Books",
        description:
          "Books and Stationery Products Application — implemented responsive product views, reusable components, and API-driven features.",
      },
    ],
    stack: ["React.js", "JavaScript", "HTML5", "CSS3", "REST APIs"],
    monogram: "RT",
    note: "Client applications delivered during a frontend development internship.",
  },
];

export interface TsmModule {
  id: string;
  name: string;
  icon: string;
}

/**
 * TSM module areas named in the verified professional experience.
 * Internal screens, module counts and implementation details are not exposed.
 */
export const tsmModules: TsmModule[] = [
  { id: "student-management", name: "Student Management", icon: "users" },
  {
    id: "student-attendance",
    name: "Student Attendance",
    icon: "calendar-check",
  },
  { id: "inventory", name: "Inventory", icon: "boxes" },
  { id: "fee-management", name: "Fee Management", icon: "receipt" },
  { id: "cafeteria", name: "Cafeteria Management", icon: "utensils" },
  { id: "grievance", name: "Grievance Management", icon: "message" },
];

/** Related TSM projects named in the verified professional experience. */
export const tsmProjects = [
  "Student Dashboard",
  "My Cafeteria",
  "MoveNext",
] as const;

export interface RoleGroup {
  id: string;
  title: string;
  caption: string;
  icon: string;
  items: string[];
}

/**
 * How the frontend role breaks down. Every item is grounded in the verified
 * responsibilities above; nothing here is a separate achievement.
 */
export const roleGroups: RoleGroup[] = [
  {
    id: "build",
    title: "Build the interface",
    caption: "React at product scale",
    icon: "code",
    items: [
      "Responsive UI screens",
      "Reusable component architecture",
      "Forms and client-side validations",
      "Data tables, filters, modals and dynamic dropdowns",
    ],
  },
  {
    id: "connect",
    title: "Connect the data",
    caption: "APIs and async state",
    icon: "network",
    items: [
      "REST API integration",
      "Axios for API requests",
      "Redux for client state",
      "React Query for server state",
    ],
  },
  {
    id: "harden",
    title: "Keep quality high",
    caption: "Details that hold up",
    icon: "shield",
    items: [
      "Systematic debugging",
      "Frontend issue resolution",
      "API requirement collaboration",
      "Reliable data synchronization",
    ],
  },
  {
    id: "collaborate",
    title: "Work with people",
    caption: "Product over pixels",
    icon: "users",
    items: [
      "Translate business workflows into UI",
      "Collaborate with backend developers",
      "Support operational workflows",
      "Contribute to team-built products",
    ],
  },
];

export interface FrontendLayer {
  id: string;
  label: string;
  detail: string;
}

/** A simplified, illustrative view of the frontend stack — not proprietary code. */
export const frontendLayers: FrontendLayer[] = [
  {
    id: "interface",
    label: "Interface",
    detail: "Responsive screens · reusable components · forms",
  },
  {
    id: "state",
    label: "State",
    detail: "Redux · React Query · client and server data",
  },
  { id: "data", label: "Data", detail: "REST APIs · Axios" },
  {
    id: "collaboration",
    label: "Collaboration",
    detail: "API requirements · debugging · backend teams",
  },
];
