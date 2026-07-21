export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  color: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'The Future of Web Design: Trends Shaping 2026',
    excerpt: 'Explore the cutting-edge design trends that are redefining how we build digital experiences in the modern era.',
    category: 'Design',
    date: 'Jul 15, 2026',
    readTime: '6 min read',
    color: 'from-purple-500 to-blue-600',
  },
  {
    id: 2,
    title: 'Building Performant React Applications at Scale',
    excerpt: 'A deep dive into optimization strategies, architecture patterns, and best practices for enterprise React apps.',
    category: 'Development',
    date: 'Jul 08, 2026',
    readTime: '8 min read',
    color: 'from-blue-500 to-cyan-600',
  },
  {
    id: 3,
    title: 'The Psychology Behind Effective Brand Identity',
    excerpt: 'Understanding how visual elements influence perception and drive emotional connections with your audience.',
    category: 'Branding',
    date: 'Jun 28, 2026',
    readTime: '5 min read',
    color: 'from-amber-500 to-orange-600',
  },
];
