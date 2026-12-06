export interface Strength {
  id: string;
  title: string;
  description: string;
  icon: string;
  accent: string;
  tag: string;
}

export const strengths: Strength[] = [
  {
    id: 'component-architecture',
    title: 'Component Architecture',
    description:
      'I build reusable, composable UI components that keep large applications consistent and maintainable.',
    icon: 'layers',
    accent: 'from-violet-500 to-fuchsia-500',
    tag: 'Reusable UI',
  },
  {
    id: 'debugging',
    title: 'Systematic Debugging',
    description:
      'I trace frontend and API issues to their root cause and fix them without guesswork.',
    icon: 'bug',
    accent: 'from-cyan-400 to-blue-500',
    tag: 'Root cause',
  },
  {
    id: 'api-integration',
    title: 'API Integration',
    description:
      'I connect React interfaces to REST APIs with Axios, Redux and React Query, keeping data in sync.',
    icon: 'webhook',
    accent: 'from-blue-500 to-cyan-400',
    tag: 'Data flow',
  },
  {
    id: 'collaboration',
    title: 'Backend Collaboration',
    description:
      'I work closely with backend developers on API requirements and integration details.',
    icon: 'users',
    accent: 'from-amber-400 to-orange-500',
    tag: 'Team-first',
  },
  {
    id: 'business-ui',
    title: 'Business to UI',
    description:
      'I translate complex business workflows into clean, maintainable user interfaces.',
    icon: 'workflow',
    accent: 'from-emerald-400 to-teal-500',
    tag: 'Clarity',
  },
];
