import { QrCode, Server, BarChart3, type LucideIcon } from 'lucide-react';

export interface Product {
  id: string;
  icon: LucideIcon;
  title: string;
  badge: string;
  tagline: string;
  description: string;
  features: string[];
  gradient: string;
}

export const products: Product[] = [
  {
    id: 'zystrix-qr',
    icon: QrCode,
    title: 'ZYSTRIX Matrix QR™',
    badge: 'Enterprise Platform',
    tagline: 'Dynamic QR Code Generation & Scan Telemetry Engine',
    description: 'Create dynamic, custom-branded QR codes with custom logos, live target routing, geographic scan analytics, and bulk campaign automation.',
    features: ['Dynamic Redirects (No Re-print Needed)', 'Geo-location Scan Telemetry', 'Custom SVG Branding & Gradient Vectors', 'API Access for Automated Generation'],
    gradient: 'from-purple-500 to-blue-600',
  },
  {
    id: 'zystrix-cloud',
    icon: Server,
    title: 'ZYSTRIX CloudEdge™',
    badge: 'Managed Cloud Infrastructure',
    tagline: 'Sub-100ms High Performance Edge Hosting Engine',
    description: 'Managed serverless hosting infrastructure engineered specifically for React and Next.js applications with automated SSL, daily backups, and global DDoS protection.',
    features: ['99.99% Guaranteed SLA Uptime', 'Global Edge CDN in 300+ Cities', 'Zero-Downtime Instant Deployments', 'Automated Daily Database Backups'],
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    id: 'zystrix-growth',
    icon: BarChart3,
    title: 'ZYSTRIX GrowthPulse™',
    badge: 'Marketing Intelligence',
    tagline: 'Real-Time Digital Marketing & Conversion Analytics Hub',
    description: 'All-in-one marketing telemetry platform tracking user funnel behavior, attribution modeling, keyword SEO rankings, and revenue campaign performance.',
    features: ['Real-Time Lead Attribution', 'Keyword Ranking Tracker', 'A/B Testing Funnel Optimization', 'Automated Weekly Executive Reports'],
    gradient: 'from-emerald-500 to-teal-600',
  },
];
