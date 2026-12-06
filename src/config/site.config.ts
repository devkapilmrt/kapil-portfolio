import { personalInfo } from '@/config/personal.config';

/**
 * Site-level metadata used by the document head, Open Graph tags and JSON-LD.
 * Keep copy here in sync with index.html where static tags are required.
 */
export const siteConfig = {
  name: personalInfo.name,
  title: `${personalInfo.name} — ${personalInfo.title}`,
  description:
    'Software Engineer specializing in React.js, JavaScript (ES6+) and TypeScript, building responsive enterprise ERP and web applications.',
  author: personalInfo.name,
  locale: 'en_IN',
  canonicalUrl: personalInfo.portfolioUrl,
  ogImage: `${personalInfo.portfolioUrl}og.png`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: `${personalInfo.name} — ${personalInfo.title} portfolio`,
  themeColor: {
    light: '#fafaf8',
    dark: '#0a0a0c',
  },
  keywords: [
    'Kapil Kumar',
    'software engineer',
    'frontend development',
    'React developer',
    'React.js',
    'JavaScript',
    'TypeScript',
    'enterprise applications',
    'school ERP',
    'Total School Management',
    'portfolio',
    'Edunext Technologies',
    'Revenza Tech',
  ],
} as const;
