import { socialLinks, type SocialLink } from "@/config/social.config";

export interface Stat {
  id: string;
  value: number | null;
  suffix?: string;
  display?: string;
  label: string;
  caption: string;
  companyImpact?: boolean;
}

export interface PersonalInfo {
  name: string;
  firstName: string;
  initials: string;
  title: string;
  currentCompany: string;
  currentProject: string;
  currentProjectShort: string;
  currentProjectAbbr: string;
  roles: string[];
  primaryStack: string[];
  availability: string;
  location: string;
  phone: string;
  phoneHref: string;
  email: string;
  resumeUrl: string;
  profileImage: string;
  portfolioUrl: string;
  summary: {
    lead: string;
    paragraphs: string[];
  };
  highlights: string[];
  stats: Stat[];
  socials: SocialLink[];
}

/**
 * Personal content and contact details.
 * Update name, title, phone, email, resume URL or summary here — never in components.
 */
export const personalInfo: PersonalInfo = {
  name: "Kapil Kumar",
  firstName: "Kapil",
  initials: "KK",
  title: "Frontend Developer (React.js)",
  currentCompany: "Edunext Technologies",
  currentProject: "Total School Management (TSM)",
  currentProjectShort: "Total School Management",
  currentProjectAbbr: "TSM",
  roles: [
    "Frontend Developer (React.js)",
    "React.js Developer",
    "Frontend Engineer",
  ],
  primaryStack: ["React", "JavaScript", "TypeScript"],
  availability: "Available for frontend opportunities",
  location: "Noida, India",
  phone: "+91-9084660803",
  phoneHref: "tel:+919084660803",
  email: "devkapilkumar03@gmail.com",
  resumeUrl: "/resume/kapil-kumar-resume.pdf",
  profileImage: "/images/profile.jpg",
  portfolioUrl: "https://dev-kapil-portfolio.vercel.app/",
  summary: {
    lead: "Frontend Developer specializing in React.js, JavaScript (ES6+), and TypeScript with hands-on experience building and maintaining responsive, enterprise-level ERP and web applications.",
    paragraphs: [
      "Skilled in reusable component architecture, state management with Redux and React Query, REST API integration using Axios, and systematic debugging.",
      "Experienced in translating complex business workflows into clean, maintainable user interfaces in collaboration with backend teams.",
    ],
  },
  highlights: [
    "React.js, JavaScript (ES6+) & TypeScript",
    "Reusable component architecture",
    "Redux & React Query state management",
    "REST API integration with Axios",
    "Systematic debugging",
    "Enterprise ERP & web applications",
    "Collaboration with backend teams",
    "Responsive, clean UI implementation",
  ],
  stats: [
    {
      id: "experience",
      value: 1,
      suffix: "+",
      label: "Year of development",
      caption: "Professional frontend experience",
    },
    {
      id: "modules",
      value: 10,
      label: "TSM modules",
      caption: "Student, attendance, inventory, fees, cafeteria, grievance etc",
      companyImpact: true,
    },
    {
      id: "clients",
      value: 3,
      label: "Client applications",
      caption: "Built at Revenza Tech",
      companyImpact: true,
    },
    {
      id: "personal",
      value: 1,
      label: "Personal project",
      caption: "Employee Management System",
    },
  ],
  socials: socialLinks,
};
