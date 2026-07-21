export interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  initials: string;
}

export const team: TeamMember[] = [
  {
    id: 1,
    name: 'Alexander Chen',
    role: 'Founder & Creative Director',
    bio: '15+ years leading design for Fortune 500 brands. Former Apple Design.',
    initials: 'AC',
  },
  {
    id: 2,
    name: 'Sophia Rodriguez',
    role: 'Head of Engineering',
    bio: 'Full-stack architect. Ex-Google. Building scalable solutions since 2012.',
    initials: 'SR',
  },
  {
    id: 3,
    name: 'Marcus Williams',
    role: 'Lead UI/UX Designer',
    bio: 'Design systems expert. Award-winning interface designer.',
    initials: 'MW',
  },
  {
    id: 4,
    name: 'Elena Petrova',
    role: 'Brand Strategist',
    bio: 'Brand identity specialist with expertise in luxury and tech sectors.',
    initials: 'EP',
  },
  {
    id: 5,
    name: 'James Nakamura',
    role: 'Senior Developer',
    bio: 'React & TypeScript specialist. Open source contributor.',
    initials: 'JN',
  },
  {
    id: 6,
    name: 'Aria Patel',
    role: 'Motion Designer',
    bio: 'Creating captivating animations and micro-interactions for digital products.',
    initials: 'AP',
  },
];
