export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  initials: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'David Park',
    role: 'CEO',
    company: 'TechVista Inc.',
    content: 'ZYSTRIX transformed our entire digital presence. The attention to detail and creative vision they brought to our project exceeded every expectation. Our conversion rate increased by 340% within the first quarter.',
    rating: 5,
    initials: 'DP',
  },
  {
    id: 2,
    name: 'Sarah Mitchell',
    role: 'Marketing Director',
    company: 'Bloom & Co.',
    content: 'Working with ZYSTRIX was an absolute game-changer. They understood our brand DNA perfectly and translated it into a digital experience that our customers love. The design quality is unmatched.',
    rating: 5,
    initials: 'SM',
  },
  {
    id: 3,
    name: 'Michael Torres',
    role: 'Founder',
    company: 'Vantage Dynamics',
    content: 'The team delivered a product that not only looks incredible but performs flawlessly. Their technical expertise combined with design sensibility is rare. Best investment we made this year.',
    rating: 5,
    initials: 'MT',
  },
  {
    id: 4,
    name: 'Emily Chen',
    role: 'Product Lead',
    company: 'Quantum Labs',
    content: 'From wireframes to final deployment, every step was handled with precision and care. The animations and interactions they created give our platform a premium feel that sets us apart.',
    rating: 5,
    initials: 'EC',
  },
  {
    id: 5,
    name: 'Robert Kline',
    role: 'CTO',
    company: 'Atlas Cloud',
    content: 'ZYSTRIX rebuilt our SaaS dashboard from the ground up. The result is a fast, intuitive, and beautiful product. Our user engagement metrics have never been higher. Exceptional work.',
    rating: 5,
    initials: 'RK',
  },
  {
    id: 6,
    name: 'Jessica Wang',
    role: 'Creative Director',
    company: 'Luxe Brands',
    content: 'As a fellow creative, I have high standards. ZYSTRIX not only met them but surpassed them entirely. Their design philosophy aligns perfectly with luxury brand positioning.',
    rating: 5,
    initials: 'JW',
  },
];
