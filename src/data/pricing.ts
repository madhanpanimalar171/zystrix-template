import { Check, X } from 'lucide-react';

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: { text: string; included: boolean }[];
  popular: boolean;
  cta: string;
}

export { Check, X };

export const pricing: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: '$2,499',
    period: 'per project',
    description: 'Perfect for startups and ambitious businesses establishing a high-converting digital presence.',
    features: [
      { text: 'Bespoke Website Design System', included: true },
      { text: 'Up to 5 Custom Pages', included: true },
      { text: '100% Responsive Grid Engine', included: true },
      { text: 'Core Web Vitals SEO Setup', included: true },
      { text: 'Interactive Contact Form', included: true },
      { text: '2 Rounds of Design Iteration', included: true },
      { text: 'Headless CMS Integration', included: false },
      { text: 'E-commerce Payments (Stripe)', included: false },
      { text: '24/7 Priority SLA Support', included: false },
      { text: '60 FPS Motion & Shader Physics', included: false },
    ],
    popular: false,
    cta: 'Get Started',
  },
  {
    id: 'business',
    name: 'Business',
    price: '$5,999',
    period: 'per project',
    description: 'Ideal for market-leading brands seeking a complete spatial web platform and revenue acceleration.',
    features: [
      { text: 'Bespoke Website Design System', included: true },
      { text: 'Up to 15 Custom Pages', included: true },
      { text: '100% Responsive Grid Engine', included: true },
      { text: 'Advanced Technical SEO Suite', included: true },
      { text: 'Interactive Contact Form', included: true },
      { text: '5 Rounds of Design Iteration', included: true },
      { text: 'Headless CMS Integration', included: true },
      { text: 'E-commerce Payments (Stripe)', included: true },
      { text: '1 Year CloudEdge™ Hosting', included: true },
      { text: '60 FPS Motion & Shader Physics', included: true },
    ],
    popular: true,
    cta: 'Start Business Project',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: '$12,999',
    period: 'per project',
    description: 'Full-scale digital transformation, custom AI assistant integration, and 24/7 SLA engineering.',
    features: [
      { text: 'Bespoke Website Design System', included: true },
      { text: 'Unlimited Custom Pages', included: true },
      { text: '100% Responsive Grid Engine', included: true },
      { text: '100/100 Lighthouse SEO Suite', included: true },
      { text: 'Custom AI & API Integrations', included: true },
      { text: 'Unlimited Revision Iterations', included: true },
      { text: 'Headless CMS Integration', included: true },
      { text: 'E-commerce Payments (Stripe)', included: true },
      { text: '24/7 Priority SLA Support', included: true },
      { text: 'Dedicated Account Engineer', included: true },
    ],
    popular: false,
    cta: 'Contact Enterprise',
  },
];
