export interface Strength {
  id: string;
  title: string;
  description: string;
  icon: string;
  tag: string;
}

/**
 * Working-style strengths derived from the verified summary and experience.
 * These are not separate achievements or projects.
 */
export const strengths: Strength[] = [
  {
    id: 'component-architecture',
    title: 'Component architecture',
    description:
      'I build reusable, composable UI components that keep large applications consistent and maintainable.',
    icon: 'layers',
    tag: 'Reusable UI',
  },
  {
    id: 'debugging',
    title: 'Systematic debugging',
    description:
      'I trace frontend and API issues to their root cause and fix them without guesswork.',
    icon: 'bug',
    tag: 'Root cause',
  },
  {
    id: 'api-integration',
    title: 'API integration',
    description:
      'I connect React interfaces to REST APIs with Axios, Redux and React Query, keeping data in sync.',
    icon: 'webhook',
    tag: 'Data flow',
  },
  {
    id: 'collaboration',
    title: 'Backend collaboration',
    description:
      'I work closely with backend developers on API requirements and integration details.',
    icon: 'users',
    tag: 'Team-first',
  },
  {
    id: 'business-ui',
    title: 'Business to UI',
    description:
      'I translate complex business workflows into clean, maintainable user interfaces.',
    icon: 'workflow',
    tag: 'Clarity',
  },
];
