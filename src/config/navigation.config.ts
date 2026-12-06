export interface NavSection {
  id: string;
  label: string;
}

/**
 * Primary navigation and scroll-spy sections.
 * Adding a section here updates the navbar, mobile menu, footer and command palette.
 */
export const navSections: NavSection[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'tsm', label: 'Enterprise' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];
