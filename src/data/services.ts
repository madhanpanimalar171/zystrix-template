import {
  Palette,
  RefreshCw,
  Code2,
  Server,
  TrendingUp,
  QrCode,
  type LucideIcon,
} from 'lucide-react';

export interface Service {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
}

export const services: Service[] = [
  {
    id: 'website-design',
    icon: Palette,
    title: 'Website Design',
    description: 'Crafting visually stunning, conversion-focused websites that captivate your audience, express luxury brand authority, and turn visitors into loyal clients.',
    features: ['Custom Design Systems', 'High-Fidelity Prototypes', 'Spatial UI/UX Research', 'Conversion Rate Optimization'],
  },
  {
    id: 'website-redesign',
    icon: RefreshCw,
    title: 'Website Redesign',
    description: 'Overhauling legacy websites into modern, lightning-fast digital assets. We revitalize outdated user flows and transform bounce rates into market dominance.',
    features: ['Legacy UX Audits', 'Brand Modernization', 'Mobile-First Overhaul', 'SEO Traffic Preservation'],
  },
  {
    id: 'responsive-development',
    icon: Code2,
    title: 'Responsive Website Development',
    description: 'Building bulletproof web applications with React 18, Next.js, and TypeScript. Engineered for sub-second load times and 100/100 Lighthouse performance.',
    features: ['React 18 Architecture', '100% Responsive Grids', '100/100 Core Web Vitals', 'API & CMS Integrations'],
  },
  {
    id: 'hosting-services',
    icon: Server,
    title: 'Hosting Services',
    description: 'Enterprise-grade edge hosting infrastructure with 99.99% guaranteed uptime, automated SSL, global CDN edge distribution, and sub-100ms response times.',
    features: ['99.99% Guaranteed Uptime', 'Global CDN Acceleration', 'Automated Daily Backups', 'Enterprise DDoS Shield'],
  },
  {
    id: 'digital-marketing',
    icon: TrendingUp,
    title: 'Digital Marketing',
    description: 'Data-driven performance marketing campaigns that scale revenue. Encompassing organic technical SEO, Google Ads, funnel optimization, and lead attribution.',
    features: ['Technical SEO Audits', 'Conversion Funnel Strategy', 'PPC Lead Generation', 'Real-Time ROI Telemetry'],
  },
  {
    id: 'qr-solutions',
    icon: QrCode,
    title: 'QR Code Solutions',
    description: 'Custom branded dynamic QR code matrix generation. Bridge offline marketing directly into digital conversion funnels with live scan analytics and dynamic routing.',
    features: ['Dynamic Target URL Routing', 'Real-Time Scan Telemetry', 'Custom Logo & Color Matrix', 'High-Res Vector Export'],
  },
];
