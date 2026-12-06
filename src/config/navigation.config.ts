import { routeMeta, type RouteMeta } from '@/config/routes.config';

export interface HomeSection {
  id: string;
  label: string;
  hint: string;
}

/** Primary route navigation, in display order. */
export const primaryNavigation: RouteMeta[] = [
  routeMeta.home,
  routeMeta.about,
  routeMeta.experience,
  routeMeta.projects,
  routeMeta.contact,
];

/** Anchor targets on the homepage, used by the command palette. */
export const homeSections: HomeSection[] = [
  { id: 'about', label: 'About', hint: 'Introduction' },
  { id: 'work', label: 'Selected work', hint: 'Featured project' },
  { id: 'experience', label: 'Experience', hint: 'Professional roles' },
  { id: 'skills', label: 'Toolkit', hint: 'Technologies' },
  { id: 'contact', label: 'Contact', hint: 'Start a conversation' },
];
