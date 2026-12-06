export const routePaths = {
  home: '/',
  about: '/about',
  experience: '/experience',
  projects: '/projects',
  contact: '/contact',
} as const;

export type RouteId = keyof typeof routePaths;

export interface RouteMeta {
  id: RouteId;
  path: string;
  label: string;
  title: string;
  description: string;
  index: string;
  eyebrow: string;
}

/**
 * Single source of truth for route labels, page headers and metadata.
 * Route components are mapped in `src/routes/router.tsx`.
 */
export const routeMeta: Record<RouteId, RouteMeta> = {
  home: {
    id: 'home',
    path: routePaths.home,
    label: 'Home',
    title: 'Kapil Kumar — Frontend Developer (React.js)',
    description:
      'Kapil Kumar is a Frontend Developer specializing in React.js, JavaScript (ES6+) and TypeScript, building responsive enterprise ERP and web applications.',
    index: '00',
    eyebrow: 'Frontend Developer',
  },
  about: {
    id: 'about',
    path: routePaths.about,
    label: 'About',
    title: 'About — Kapil Kumar',
    description:
      'The full story: frontend development with React.js, a practical toolkit spanning state, APIs and databases, education, and how I approach interface work.',
    index: '01',
    eyebrow: 'About',
  },
  experience: {
    id: 'experience',
    path: routePaths.experience,
    label: 'Experience',
    title: 'Experience — Kapil Kumar',
    description:
      'Professional experience at Edunext Technologies and Revenza Tech, including frontend contributions to the Total School Management (TSM) enterprise ERP platform.',
    index: '02',
    eyebrow: 'Experience',
  },
  projects: {
    id: 'projects',
    path: routePaths.projects,
    label: 'Projects',
    title: 'Projects — Kapil Kumar',
    description:
      'Personal and standalone frontend projects by Kapil Kumar, kept separate from professional enterprise experience.',
    index: '03',
    eyebrow: 'Projects',
  },
  contact: {
    id: 'contact',
    path: routePaths.contact,
    label: 'Contact',
    title: 'Contact — Kapil Kumar',
    description:
      'Contact Kapil Kumar, Frontend Developer (React.js), by email or phone. Based in Noida, India.',
    index: '04',
    eyebrow: 'Contact',
  },
};
