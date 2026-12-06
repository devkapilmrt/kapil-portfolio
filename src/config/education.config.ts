export interface EducationEntry {
  id: string;
  title: string;
  institution: string;
  period: string;
  description: string;
  icon: 'graduation' | 'certificate';
}

export const education: EducationEntry[] = [
  {
    id: 'ducat',
    title: 'MERN Stack / Full Stack Web Development',
    institution: 'DUCAT, Noida',
    period: 'December 2024 – August 2025',
    description: 'Full-stack web development training program.',
    icon: 'certificate',
  },
  {
    id: 'btech',
    title: 'B.Tech — Computer Science / Information Technology',
    institution: 'J.P. Institute of Engineering & Technology, Meerut',
    period: '2020 – 2024',
    description: 'Undergraduate degree in Computer Science / Information Technology.',
    icon: 'graduation',
  },
];
