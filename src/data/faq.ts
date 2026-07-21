export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    id: 1,
    question: 'What is your typical project timeline?',
    answer: 'Our project timelines vary based on scope and complexity. A standard website redesign typically takes 6-10 weeks, while a comprehensive digital transformation project can span 3-6 months. We provide detailed timelines during our initial consultation and keep you updated at every milestone.',
  },
  {
    id: 2,
    question: 'How does your design process work?',
    answer: 'Our design process follows a proven methodology: Discovery & Research → Strategy & Architecture → Wireframing → Visual Design → Prototyping → Development → Testing → Launch. Each phase includes client checkpoints to ensure alignment with your vision and objectives.',
  },
  {
    id: 3,
    question: 'Do you offer ongoing support after launch?',
    answer: 'Absolutely. We offer comprehensive maintenance packages that include 24/7 monitoring, security updates, performance optimization, content updates, and technical support. Our team remains your dedicated partner long after the initial launch.',
  },
  {
    id: 4,
    question: 'What technologies do you specialize in?',
    answer: 'We specialize in modern web technologies including React, Next.js, TypeScript, Node.js, and cloud platforms like AWS and Vercel. For mobile, we work with React Native and Flutter. Our design tools include Figma, Adobe Creative Suite, and Cinema 4D for 3D elements.',
  },
  {
    id: 5,
    question: 'How do you handle project communication?',
    answer: 'We maintain transparent communication through dedicated Slack channels, weekly progress calls, and real-time project dashboards. You will have a dedicated project manager as your single point of contact, ensuring smooth and efficient collaboration throughout the project.',
  },
  {
    id: 6,
    question: 'What makes ZYSTRIX different from other agencies?',
    answer: 'We combine award-winning design excellence with deep technical expertise. Our boutique approach means senior-level talent works directly on your project — no handoffs to junior teams. We focus on measurable results, not just aesthetics, delivering solutions that drive real business growth.',
  },
  {
    id: 7,
    question: 'Can you work with our existing brand guidelines?',
    answer: 'Of course. We frequently work within established brand systems. We can extend your existing visual language into digital experiences while maintaining consistency, or we can propose thoughtful evolutions that modernize your brand while preserving its core identity.',
  },
  {
    id: 8,
    question: 'What is your pricing structure?',
    answer: 'We offer project-based pricing tailored to scope and requirements. Our packages start at $2,499 for essential projects and scale based on complexity. We provide detailed proposals with transparent breakdowns so there are no surprises. Custom enterprise solutions are also available.',
  },
];
