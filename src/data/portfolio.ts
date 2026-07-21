export interface PortfolioProject {
  id: string;
  clientName: string;
  industry: string;
  title: string;
  year: string;
  category: string;
  problem: string;
  solution: string;
  results: { metric: string; label: string }[];
  desktopImage: string;
  mobileImage: string;
  previewImage: string;
  tags: string[];
  gradient: string;
}

export const portfolioCategories = ['All', 'Fintech', 'Ecommerce', 'SaaS', 'Automotive', 'Luxury'];

export const projects: PortfolioProject[] = [
  {
    id: 'apex-fintech',
    clientName: 'Apex Quantitative Capital',
    industry: 'Fintech & Quantitative Banking',
    title: 'Spatial Next-Gen Banking Platform',
    year: '2026',
    category: 'Fintech',
    problem: 'Apex faced a 64% drop-off rate on legacy desktop portals due to clunky 4.8s page loads and fragmented mobile navigation.',
    solution: 'Engineered an ultra-fast React 18 spatial web app with instant sub-100ms telemetry, fluid dark mode UI, and 100/100 Core Web Vitals.',
    results: [
      { metric: '+340%', label: 'Conversion Rate Lift' },
      { metric: '0.3s', label: 'Interactive Latency' },
      { metric: '$18.4M', label: 'New Client Capital' },
    ],
    desktopImage: '/assets/showcase/fintech.webp',
    mobileImage: '/assets/showcase/mobile.webp',
    previewImage: '/assets/showcase/fintech.webp',
    tags: ['React 18', 'Fintech UI', 'Spatial Motion'],
    gradient: 'from-purple-500 to-blue-600',
  },
  {
    id: 'aurelius-luxury',
    clientName: 'Aurelius Maison De Haute',
    industry: 'Luxury Fashion & E-Commerce',
    title: 'Bespoke High-Fashion Flagship',
    year: '2026',
    category: 'Luxury',
    problem: 'Legacy Shopify template failed to express $10k+ product exclusivity, leading to low mobile cart conversions.',
    solution: 'Designed an Awwwards-winning spatial web experience with 3D product previews, instant checkout routing, and bespoke typography.',
    results: [
      { metric: '+280%', label: 'Mobile Checkout Lift' },
      { metric: '4.9/5', label: 'User Satisfaction' },
      { metric: '$9.2M', label: 'Q1 Revenue Scale' },
    ],
    desktopImage: '/assets/showcase/ecommerce.webp',
    mobileImage: '/assets/showcase/mobile.webp',
    previewImage: '/assets/showcase/ecommerce.webp',
    tags: ['Headless E-Commerce', 'WebGL 3D', 'Luxury Brand'],
    gradient: 'from-amber-500 to-orange-600',
  },
  {
    id: 'prism-analytics',
    clientName: 'Prism Intelligence Systems',
    industry: 'Enterprise SaaS & AI Intelligence',
    title: 'Real-Time Cybernetic Analytics Hub',
    year: '2026',
    category: 'SaaS',
    problem: 'Complex multi-cloud data metrics caused cognitive fatigue, resulting in high churn among enterprise account executives.',
    solution: 'Streamlined enterprise telemetry into a clean, dark-mode analytics console with automated AI lead attribution.',
    results: [
      { metric: '-42%', label: 'Customer Churn Reduction' },
      { metric: '99.99%', label: 'Platform SLA Uptime' },
      { metric: '100/100', label: 'Lighthouse Score' },
    ],
    desktopImage: '/assets/showcase/saas.webp',
    mobileImage: '/assets/showcase/mobile.webp',
    previewImage: '/assets/showcase/saas.webp',
    tags: ['SaaS Intelligence', 'TypeScript', 'Edge CDN'],
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    id: 'velocity-mobility',
    clientName: 'Velocity Autonomous EV',
    industry: 'Automotive & Telematics',
    title: 'Autonomous EV Fleet Command Center',
    year: '2025',
    category: 'Automotive',
    problem: 'Real-time telemetry from 5,000+ electric vehicles overflowed dispatcher screens with unorganized raw data logs.',
    solution: 'Architected a 60 FPS real-time vector map interface with predictive battery telemetry and automated charging dispatch.',
    results: [
      { metric: '+190%', label: 'Dispatch Efficiency' },
      { metric: '12ms', label: 'Telemetry Latency' },
      { metric: '5,000+', label: 'Active EV Fleet Nodes' },
    ],
    desktopImage: '/assets/showcase/automotive.webp',
    mobileImage: '/assets/showcase/mobile.webp',
    previewImage: '/assets/showcase/automotive.webp',
    tags: ['EV Telematics', 'Vector Engine', 'Real-Time Data'],
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'solstice-acoustics',
    clientName: 'Solstice Spatial Audio Labs',
    industry: 'High-End Audio & Consumer Tech',
    title: 'Immersive Spatial Audio Experience',
    year: '2025',
    category: 'Luxury',
    problem: 'Traditional e-commerce pages could not communicate the acoustic quality of $3,000 audiophile headphones.',
    solution: 'Crafted an interactive audio visualizer with interactive 360 soundstage simulations and spatial product showcases.',
    results: [
      { metric: '+310%', label: 'Engagement Duration' },
      { metric: '$6.5M', label: 'Pre-Order Volume' },
      { metric: 'Awwwards', label: 'Site of the Day' },
    ],
    desktopImage: '/assets/showcase/audio.webp',
    mobileImage: '/assets/showcase/mobile.webp',
    previewImage: '/assets/showcase/audio.webp',
    tags: ['WebAudio API', '3D Visualizer', 'Spatial UI'],
    gradient: 'from-rose-500 to-purple-600',
  },
  {
    id: 'quantum-health',
    clientName: 'Quantum Telehealth Engine',
    industry: 'Healthcare & Clinical AI',
    title: 'AI-Powered Clinical Consultation Hub',
    year: '2026',
    category: 'SaaS',
    problem: 'Patient onboarding required 14 manual steps, causing a 52% drop-off before booking a specialist consultation.',
    solution: 'Redesigned the intake workflow into a 3-step AI-guided triage funnel with automated HIPAA-compliant video routing.',
    results: [
      { metric: '+245%', label: 'Completed Consultations' },
      { metric: '1.2 min', label: 'Avg Intake Time' },
      { metric: '100%', label: 'HIPAA Compliant' },
    ],
    desktopImage: '/assets/showcase/saas.webp',
    mobileImage: '/assets/showcase/mobile.webp',
    previewImage: '/assets/showcase/saas.webp',
    tags: ['Telehealth UI', 'HIPAA Secure', 'AI Triage'],
    gradient: 'from-blue-500 to-cyan-600',
  },
];

// Deprecated export for backwards compatibility
export const portfolio = projects.map((p, idx) => ({
  id: idx + 1,
  title: p.title,
  category: p.category,
  description: p.solution,
  tags: p.tags,
  color: p.gradient,
  year: p.year,
}));
