export type SocialId = 'github' | 'linkedin' | 'portfolio';

export interface SocialLink {
  id: SocialId;
  label: string;
  handle: string;
  url: string;
}

/**
 * Single source of truth for public profile links.
 * Used by the navbar, footer, hero, command palette and structured data.
 */
export const socialLinks: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@devkapilmrt',
    url: 'https://github.com/devkapilmrt/',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/devkapilmrt',
    url: 'https://www.linkedin.com/in/devkapilmrt/',
  },
  {
    id: 'portfolio',
    label: 'Portfolio',
    handle: 'dev-kapil-portfolio.vercel.app',
    url: 'https://dev-kapil-portfolio.vercel.app/',
  },
];
