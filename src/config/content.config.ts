import { education } from '@/config/education.config';
import { personalInfo } from '@/config/personal.config';
import { routePaths } from '@/config/routes.config';

export interface Cta {
  label: string;
  to: string;
}

export interface SectionIntro {
  index: string;
  label: string;
  title: string;
  description: string;
}

/** Display titles for dedicated page headers. */
export const pageTitles = {
  about: 'A frontend developer who cares how it works.',
  experience: "Where I've worked.",
  projects: 'Work outside the enterprise.',
  contact: "Let's talk.",
} as const;

/** Copy specific to the homepage. Facts still come from the data config files. */
export const homeContent = {
  hero: {
    eyebrow: 'Frontend Developer (React.js)',
    status: personalInfo.location,
    headline: [
      [
        { text: 'Clear', accent: false },
        { text: 'interfaces', accent: false },
      ],
      [
        { text: 'for', accent: false },
        { text: 'complex', accent: true },
      ],
      [{ text: 'workflows.', accent: false }],
    ],
    intro: personalInfo.summary.lead,
    primaryCta: { label: 'View selected work', to: routePaths.projects },
    secondaryCta: { label: "Let's talk", to: routePaths.contact },
    panel: {
      label: 'Current focus',
      meta: '2026 — Present',
      title: personalInfo.currentProjectShort,
      description: `Frontend development and maintenance for a large-scale School ERP platform at ${personalInfo.currentCompany}.`,
      rows: [
        { label: 'Company', value: personalInfo.currentCompany },
        { label: 'Role', value: personalInfo.title },
        { label: 'Focus', value: 'Responsive UI · reusable components · REST APIs' },
        { label: 'Since', value: 'January 2026' },
      ],
      note: 'Team-built platform. Internal screens, APIs and source code stay private.',
    },
    scrollHint: 'Scroll to explore',
  },
  about: {
    index: '01',
    label: 'About',
    title: 'The details are the work.',
    statement:
      'Good interfaces feel quiet. The hierarchy does the work, the state stays predictable, and the next action is obvious.',
    body: personalInfo.summary.paragraphs[0],
    facts: [
      { label: 'Based in', value: personalInfo.location },
      { label: 'Current role', value: personalInfo.title },
      { label: 'Company', value: personalInfo.currentCompany },
      { label: 'Education', value: education[1]?.title ?? 'B.Tech — CS / IT' },
    ],
    cta: { label: 'More about me', to: routePaths.about },
  },
  work: {
    index: '02',
    label: 'Selected work',
    title: 'One project, built independently.',
    description:
      'A responsive employee management application with full CRUD, authentication, Firebase and SAP integration — documented separately from enterprise work.',
    cta: { label: 'Read the case study', to: routePaths.projects },
  },
  experience: {
    index: '03',
    label: 'Experience',
    title: 'Enterprise scale, client work, real constraints.',
    description:
      'From a frontend internship across three client applications to contributing to a large-scale School ERP platform.',
    cta: { label: 'Full experience', to: routePaths.experience },
  },
  skills: {
    index: '04',
    label: 'Toolkit',
    title: 'A practical toolkit, shaped by product work.',
    description:
      'No arbitrary proficiency bars. Just the technologies I use to build interfaces, connect APIs and keep data in sync.',
    cta: { label: 'Explore the toolkit', to: `${routePaths.about}#skills` },
  },
  contact: {
    index: '05',
    label: 'Contact',
    title: "Let's build something clear.",
    description:
      "If you'd like to talk frontend, a role or a product, email is the fastest way to reach me.",
    cta: { label: 'Get in touch', to: routePaths.contact },
  },
} as const;

export const aboutPageContent = {
  profileLabel: 'Profile',
  profileTitle: 'A frontend developer who cares how it works.',
  skills: {
    index: '02',
    label: 'Toolkit',
    title: 'Skills, grouped by how I use them.',
    description:
      'A practical toolkit built through real product work — interfaces, API integration, state, and the tools that keep the process moving.',
    note: 'No proficiency percentages are shown because they would be invented. These are the technologies named in my verified experience.',
  } satisfies SectionIntro & { note: string },
  education: {
    index: '03',
    label: 'Education',
    title: 'Education & training.',
    description: 'Formal computer science education and full-stack development training.',
  } satisfies SectionIntro,
  beyond: {
    index: '04',
    label: 'Beyond code',
    title: 'How I work, not just what I ship.',
    description:
      "The parts of the job that don't show up in a commit — component thinking, debugging, API collaboration and clear interfaces.",
    statement:
      'Reusable by default. Debug to the root cause. Keep the API contract honest. Make the next action obvious.',
  } satisfies SectionIntro & { statement: string },
} as const;

export const experiencePageContent = {
  intro: {
    label: 'Roles',
    note: 'Company source code, internal APIs and confidential implementation details are intentionally not shown.',
  },
  enterprise: {
    index: '02',
    label: 'Enterprise work',
    title: `Inside ${personalInfo.currentProjectShort}.`,
    description: `A large-scale School ERP platform at ${personalInfo.currentCompany}. My contribution is frontend-focused within a team-built product.`,
    note: 'Module names reflect the verified experience. Internal screens and workflows stay private.',
  } satisfies SectionIntro & { note: string },
  role: {
    index: '03',
    label: 'The role',
    title: 'Behind the interface.',
    description:
      'TSM is a large, team-built product. My work is focused on the frontend — turning business requirements into interfaces that are clear, reusable and reliable.',
    note: 'TSM is developed by a team. I contribute to the frontend of the product — I do not claim independent ownership of the entire platform, its backend or every module.',
  } satisfies SectionIntro & { note: string },
} as const;

export const projectsPageContent = {
  caseStudyLabel: 'Case study',
  intro:
    'Standalone work built outside enterprise projects. Client and enterprise applications are documented separately in my experience.',
  enterpriseCta: {
    label: 'See the enterprise work',
    to: routePaths.experience,
  },
} as const;

export const contactPageContent = {
  intro:
    'The fastest way to reach me is email. I am based in Noida, India (IST, UTC+5:30).',
  formNote:
    'Submitting validates the fields and opens your email app with the message pre-filled. No data is stored on this site.',
  emailLabel: 'Email',
  phoneLabel: 'Phone',
  socialsLabel: 'Elsewhere',
  formTitle: 'Send a message',
  formDescription: 'Tell me about the role, product or problem.',
} as const;

export const notFoundContent = {
  index: '404',
  label: 'Page not found',
  title: "This page hasn't shipped.",
  description: 'The URL may be wrong, or the page may have moved. The rest of the portfolio is still here.',
  cta: { label: 'Back to home', to: routePaths.home },
  secondaryCta: { label: 'View projects', to: routePaths.projects },
} as const;
