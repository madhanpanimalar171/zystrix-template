import { useState, useCallback } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Lock,
  Server,
  QrCode,
  TrendingUp,
  Globe,
} from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import ScrollReveal from '../ui/ScrollReveal';

/* ─────────────────────────────────────────
   PARALLAX CONTAINER HELPER
───────────────────────────────────────── */
function ParallaxWrapper({ children }: { children: React.ReactNode }) {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMouse({ x, y });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setMouse({ x: 0, y: 0 });
  }, []);

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full"
      style={{
        transform: `perspective(1200px) rotateX(${mouse.y * -2.5}deg) rotateY(${mouse.x * 2.5}deg)`,
        transition: 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      }}
    >
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────
   MOCKUP STAGE 1: WEBSITE DESIGN (LARGE SAFARI BROWSER / MACBOOK)
───────────────────────────────────────── */
function WebsiteDesignMockup() {
  return (
    <ParallaxWrapper>
      <div className="relative w-full rounded-2xl overflow-hidden bg-bg-secondary border border-white/[0.1] shadow-2xl shadow-purple-500/15 group">
        {/* Outer Glow Aura */}
        <div className="absolute -inset-4 bg-gradient-to-r from-purple-600/20 via-blue-600/15 to-cyan-500/20 rounded-3xl blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

        {/* Window Chrome Header */}
        <div className="relative z-10 flex items-center justify-between px-4 py-3 bg-bg-tertiary border-b border-white/[0.08]">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <div className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>

          <div className="flex-1 max-w-sm mx-4 h-6 rounded-md bg-white/[0.05] border border-white/[0.08] flex items-center justify-center px-3 gap-2">
            <Lock className="w-2.5 h-2.5 text-emerald-400" />
            <span className="text-[10px] font-mono text-slate-300 truncate">https://zystrix.digital/work/bespoke-design</span>
          </div>

          <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[9px] font-mono font-semibold border border-purple-500/30">
            AWWWARDS GRADE
          </span>
        </div>

        {/* Showcase Image */}
        <div className="relative aspect-[16/10] overflow-hidden bg-bg-tertiary">
          <img
            src="/assets/showcase/fintech.webp"
            alt="Bespoke Website Design Showcase"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-secondary/50 via-transparent to-transparent pointer-events-none" />
        </div>
      </div>
    </ParallaxWrapper>
  );
}

/* ─────────────────────────────────────────
   MOCKUP STAGE 2: WEBSITE REDESIGN (BEFORE / AFTER MOBILE MOCKUP)
───────────────────────────────────────── */
function WebsiteRedesignMockup() {
  const [mode, setMode] = useState<'after' | 'before'>('after');

  return (
    <ParallaxWrapper>
      <div className="relative w-full rounded-2xl bg-bg-secondary border border-white/[0.1] p-6 shadow-2xl shadow-blue-500/15 group">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/15 via-transparent to-cyan-500/15 rounded-2xl pointer-events-none" />

        {/* Toggle Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] relative z-10">
          <span className="text-xs font-mono font-bold text-purple-300 uppercase tracking-wider">
            TRANSFORMATION PREVIEW
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMode('before')}
              className={`px-3 py-1 rounded-lg text-[10px] font-mono font-semibold transition-all ${mode === 'before'
                  ? 'bg-rose-500/25 border border-rose-500/40 text-rose-300'
                  : 'bg-white/5 text-slate-400 hover:text-white'
                }`}
            >
              Legacy (Before)
            </button>
            <button
              onClick={() => setMode('after')}
              className={`px-3 py-1 rounded-lg text-[10px] font-mono font-semibold transition-all ${mode === 'after'
                  ? 'bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 shadow-md'
                  : 'bg-white/5 text-slate-400 hover:text-white'
                }`}
            >
              ZYSTRIX Build (After)
            </button>
          </div>
        </div>

        {/* Preview Device Canvas */}
        <div className="pt-6 relative z-10 flex items-center justify-center min-h-[320px] sm:min-h-[360px]">
          {mode === 'after' ? (
            <div className="relative mx-auto w-full max-w-[280px] rounded-[32px] p-2.5 bg-bg-tertiary border border-cyan-400/40 shadow-2xl">
              <div className="relative rounded-[24px] overflow-hidden aspect-[9/17] bg-black">
                <img
                  src="/assets/showcase/mobile.webp"
                  alt="ZYSTRIX Redesign Preview"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl glass border border-emerald-500/30 text-center">
                  <span className="text-[10px] font-mono font-bold text-emerald-300 block">+340% CONVERSIONS</span>
                  <span className="text-[8px] font-mono text-slate-300">0.3s Interactive · 100/100 Speed</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="relative mx-auto w-full max-w-[280px] rounded-[32px] p-2.5 bg-zinc-950 border border-zinc-800 opacity-60">
              <div className="relative rounded-[24px] overflow-hidden aspect-[9/17] bg-zinc-900 p-4 flex flex-col justify-between text-left">
                <div className="space-y-2">
                  <div className="h-3 w-3/4 bg-zinc-700 rounded" />
                  <div className="h-2.5 w-1/2 bg-zinc-800 rounded" />
                </div>
                <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-center space-y-1">
                  <span className="text-[10px] font-mono font-bold text-rose-400 block">LEGACY PHP MONOLITH</span>
                  <span className="text-[8px] font-mono text-zinc-400">4.8s Load · 68% Bounce Rate</span>
                </div>
                <div className="space-y-1.5">
                  <div className="h-2.5 bg-zinc-800 rounded" />
                  <div className="h-2.5 bg-zinc-800 rounded" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </ParallaxWrapper>
  );
}

/* ─────────────────────────────────────────
   MOCKUP STAGE 3: RESPONSIVE MULTI-DEVICE SHOWCASE (LAPTOP + TABLET + MOBILE)
───────────────────────────────────────── */
function ResponsiveMultiDeviceMockup() {
  return (
    <ParallaxWrapper>
      <div className="relative w-full aspect-[16/11] rounded-2xl overflow-hidden bg-bg-secondary border border-white/[0.1] p-6 shadow-2xl shadow-cyan-500/15 group flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-600/15 pointer-events-none" />

        {/* Laptop Frame (Back Center) */}
        <div className="relative w-full max-w-[420px] rounded-xl overflow-hidden bg-bg-tertiary border border-cyan-500/40 shadow-2xl z-10">
          <div className="flex items-center px-3 py-1.5 bg-bg-tertiary border-b border-white/[0.08] gap-1.5">
            <div className="w-2 h-2 rounded-full bg-[#ff5f57]" />
            <div className="w-2 h-2 rounded-full bg-[#febc2e]" />
            <div className="w-2 h-2 rounded-full bg-[#28c840]" />
            <span className="text-[8px] font-mono text-slate-400 ml-2">Desktop 1920px</span>
          </div>
          <div className="aspect-[16/9] overflow-hidden">
            <img src="/assets/showcase/fintech.webp" alt="Desktop Viewport" className="w-full h-full object-cover" loading="lazy" decoding="async" />
          </div>
        </div>

        {/* Tablet Frame (Overlapping Left) */}
        <div className="absolute bottom-4 left-4 sm:left-8 w-[160px] sm:w-[200px] rounded-xl overflow-hidden bg-bg-tertiary border border-purple-500/40 shadow-2xl z-20 hidden xs:block">
          <div className="flex items-center px-2 py-1 bg-bg-tertiary border-b border-white/[0.08]">
            <span className="text-[7px] font-mono text-purple-300">iPad 768px</span>
          </div>
          <div className="aspect-[4/3] overflow-hidden">
            <img src="/assets/showcase/ecommerce.webp" alt="Tablet Viewport" className="w-full h-full object-cover" loading="lazy" decoding="async" />
          </div>
        </div>

        {/* Mobile Frame (Overlapping Right) */}
        <div className="absolute bottom-2 right-4 sm:right-8 w-[100px] sm:w-[130px] rounded-2xl overflow-hidden bg-bg-tertiary border border-emerald-500/40 shadow-2xl z-30">
          <div className="flex justify-center pt-1 pb-0.5 bg-bg-tertiary">
            <div className="w-6 h-0.5 rounded-full bg-white/20" />
          </div>
          <div className="aspect-[9/16] overflow-hidden">
            <img src="/assets/showcase/mobile.webp" alt="Mobile Viewport" className="w-full h-full object-cover" loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </ParallaxWrapper>
  );
}

/* ─────────────────────────────────────────
   MOCKUP STAGE 4: CLOUD HOSTING & SERVER VISUALIZATION
───────────────────────────────────────── */
function CloudHostingMockup() {
  return (
    <ParallaxWrapper>
      <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-bg-secondary border border-emerald-500/30 p-6 shadow-2xl shadow-emerald-500/15 group flex flex-col justify-between">
        <div className="absolute inset-0 bg-radial pointer-events-none opacity-40" />

        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/[0.06] relative z-10">
          <div className="flex items-center gap-2">
            <Server className="w-4 h-4 text-emerald-400" />
            <span className="text-[10px] font-mono text-emerald-300 font-bold">ZYSTRIX CLOUDEDGE™ MULTI-REGION TOPOLOGY</span>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[9px] font-mono border border-emerald-500/30">
            99.99% GUARANTEED SLA
          </span>
        </div>

        {/* Multi-Region Node Topology Display */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-auto relative z-10">
          {[
            { region: 'San Francisco (US-West)', ping: '12ms', status: 'Optimal' },
            { region: 'London (EU-Central)', ping: '18ms', status: 'Optimal' },
            { region: 'Tokyo (AP-East)', ping: '24ms', status: 'Optimal' },
            { region: 'Frankfurt (EU-West)', ping: '15ms', status: 'Optimal' },
          ].map((node) => (
            <div key={node.region} className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] space-y-1.5">
              <div className="flex items-center justify-between">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[8px] font-mono text-emerald-300">{node.status}</span>
              </div>
              <p className="text-[10px] font-mono font-bold text-white leading-tight truncate">{node.region}</p>
              <p className="text-[9px] font-mono text-slate-400">Latency: {node.ping}</p>
            </div>
          ))}
        </div>

        {/* Bottom Telemetry Bar */}
        <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] text-[9px] font-mono text-slate-400 relative z-10">
          <span className="flex items-center gap-1.5 text-emerald-300 font-bold">
            <Globe className="w-3 h-3 text-emerald-400" />
            GLOBAL CDN EDGE ROUTING
          </span>
          <span>SUB-100MS RESPONSE TIME</span>
        </div>
      </div>
    </ParallaxWrapper>
  );
}

/* ─────────────────────────────────────────
   MOCKUP STAGE 5: DIGITAL MARKETING & CAMPAIGN PREVIEW
───────────────────────────────────────── */
function DigitalMarketingMockup() {
  return (
    <ParallaxWrapper>
      <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-bg-secondary border border-amber-500/30 p-6 shadow-2xl shadow-amber-500/15 group">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-transparent to-orange-500/10 pointer-events-none" />

        {/* Chrome Bar */}
        <div className="flex items-center justify-between pb-3 border-b border-white/[0.06] relative z-10">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-amber-400" />
            <span className="text-[10px] font-mono text-amber-300 font-bold">GROWTHPULSE™ REVENUE & SEO TELEMETRY</span>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[9px] font-mono border border-amber-500/30">
            +48.2% ROI LIFT
          </span>
        </div>

        {/* Image Frame with Growth Overlay */}
        <div className="relative aspect-[16/9] mt-3 rounded-xl overflow-hidden border border-white/[0.08]">
          <img src="/assets/showcase/ecommerce.webp" alt="Growth Analytics Showcase" className="w-full h-full object-cover" loading="lazy" decoding="async" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-4">
            <div className="flex items-center justify-between text-white">
              <div>
                <p className="text-xs font-bold text-amber-300">$1,420,000 Verified Pipeline</p>
                <p className="text-[9px] font-mono text-slate-300">Organic SEO & PPC Funnel Attribution</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-amber-500/30 text-amber-200 text-[10px] font-mono font-bold border border-amber-400/40">
                +48.2% ROI
              </span>
            </div>
          </div>
        </div>
      </div>
    </ParallaxWrapper>
  );
}

/* ─────────────────────────────────────────
   MOCKUP STAGE 6: QR CODE PHONE SCAN & LUXURY BUSINESS CARD MOCKUP
───────────────────────────────────────── */
function QRCodeMockup() {
  return (
    <ParallaxWrapper>
      <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-bg-tertiary border border-purple-500/30 p-6 shadow-2xl shadow-purple-500/15 group flex items-center justify-between gap-6">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/15 via-transparent to-cyan-500/15 pointer-events-none" />

        {/* Luxury Business Card Mockup */}
        <div className="relative flex-1 rounded-2xl bg-gradient-to-br from-bg-tertiary via-bg-tertiary to-bg-tertiary border border-purple-500/40 p-5 shadow-2xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center text-white font-bold text-xs">
                N
              </div>
              <span className="text-xs font-display font-extrabold text-white">ZYSTRIX</span>
            </div>
            <span className="text-[9px] font-mono text-purple-300">EXECUTIVE PASS</span>
          </div>

          <div className="pt-2">
            <p className="text-xs font-bold text-white">Alexander Vance</p>
            <p className="text-[9px] font-mono text-slate-400">Chief Managing Partner</p>
          </div>

          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[8px] font-mono text-slate-400">
            <span>SCAN TO CONNECT</span>
            <span className="text-emerald-400 font-bold">LIVE TELEMETRY</span>
          </div>
        </div>

        {/* Scanning Smartphone Mockup */}
        <div className="relative w-[140px] sm:w-[170px] rounded-2xl p-2 bg-bg-tertiary border border-cyan-400/40 shadow-2xl shrink-0">
          <div className="relative rounded-xl overflow-hidden aspect-[9/16] bg-black p-3 flex flex-col justify-between items-center text-center">
            <div className="w-10 h-1 rounded-full bg-white/20" />

            {/* Pulsing QR Target */}
            <div className="p-3 rounded-xl bg-purple-500/20 border border-purple-400/50 shadow-xl">
              <QrCode className="w-14 h-14 text-purple-300 animate-pulse" />
            </div>

            <div className="w-full py-1 rounded bg-emerald-500/20 border border-emerald-500/40 text-[8px] font-mono text-emerald-300 font-bold">
              SCAN VERIFIED
            </div>
          </div>
        </div>
      </div>
    </ParallaxWrapper>
  );
}

/* ─────────────────────────────────────────
   STORIED SERVICES DATA ARRAY (EXACT 6 SERVICES REQUESTED)
───────────────────────────────────────── */
const SERVICES_STORY = [
  {
    id: 'website-design',
    number: '01',
    label: 'Bespoke UI/UX Architecture',
    headline: 'Website Design That Captivates Market Leaders',
    description: 'We construct iconic visual design systems and spatial layouts that express brand authority and turn high-intent visitors into high-ticket clients.',
    features: [
      'Custom Design Systems',
      'High-Fidelity Interactive Prototypes',
      'Spatial UX & Motion Research',
      'Conversion Rate Optimization',
    ],
    cta: 'Initiate Design Sprint',
    mockup: WebsiteDesignMockup,
    layout: 'text-left',
  },
  {
    id: 'website-redesign',
    number: '02',
    label: 'Enterprise Modernization',
    headline: 'Website Redesign Built For Market Dominance',
    description: 'Overhaul sluggish, outdated websites into sub-second digital flagships. We revitalize high-friction user flows while preserving 100% of organic search equity.',
    features: [
      'Legacy UX & Security Audits',
      'Full Brand Modernization',
      'Mobile-First Layout Overhauls',
      'SEO Traffic & Domain Preservation',
    ],
    cta: 'Explore Redesign Strategy',
    mockup: WebsiteRedesignMockup,
    layout: 'text-right',
  },
  {
    id: 'responsive-development',
    number: '03',
    label: 'High-Performance Engineering',
    headline: 'Responsive Website & Web App Development',
    description: 'Bulletproof web applications crafted with React 18, Next.js, and TypeScript. Engineered for sub-second load times and 100/100 Lighthouse performance.',
    features: [
      'React 18 Architecture',
      '100% Responsive Grid Engine',
      '100/100 Core Web Vitals',
      'API & Headless CMS Integrations',
    ],
    cta: 'Build Edge Application',
    mockup: ResponsiveMultiDeviceMockup,
    layout: 'text-left',
  },
  {
    id: 'hosting-services',
    number: '04',
    label: 'Global Edge Infrastructure',
    headline: 'Enterprise CloudEdge™ Hosting Infrastructure',
    description: 'Enterprise-grade edge hosting infrastructure with 99.99% guaranteed uptime SLA, global CDN edge distribution, and sub-100ms response times.',
    features: [
      '99.99% Guaranteed SLA Uptime',
      'Global CDN Edge Acceleration',
      'Automated Daily Encrypted Backups',
      'Enterprise DDoS Shield Security',
    ],
    cta: 'Deploy CloudEdge Hosting',
    mockup: CloudHostingMockup,
    layout: 'text-right',
  },
  {
    id: 'digital-marketing',
    number: '05',
    label: 'Predictable Revenue Growth',
    headline: 'ZYSTRIX GrowthPulse™ Performance & SEO Strategy',
    description: 'Data-driven performance marketing campaigns that scale revenue. Encompassing organic technical SEO, Google Ads, funnel optimization, and lead attribution.',
    features: [
      'Technical Organic SEO Audits',
      'Conversion Funnel Strategy',
      'High-Ticket PPC Lead Generation',
      'Real-Time ROI Telemetry',
    ],
    cta: 'Scale Revenue Growth',
    mockup: DigitalMarketingMockup,
    layout: 'text-left',
  },
  {
    id: 'qr-solutions',
    number: '06',
    label: 'Offline-to-Digital Bridge',
    headline: 'ZYSTRIX Matrix QR™ Dynamic Marketing Ecosystems',
    description: 'Bridge print and physical marketing directly into digital conversion funnels with real-time scan analytics and dynamic URL target routing.',
    features: [
      'Dynamic Target URL Routing',
      'Real-Time Scan Telemetry',
      'Custom Branded Vector Matrix',
      'High-Res Vector Export Options',
    ],
    cta: 'Deploy Matrix QR System',
    mockup: QRCodeMockup,
    layout: 'text-right',
  },
];

/* ─────────────────────────────────────────
   MAIN SERVICES SECTION COMPONENT
───────────────────────────────────────── */
export default function Services() {
  return (
    <section id="services" className="section-padding relative overflow-hidden bg-bg-primary">
      <div className="section-separator absolute top-0 left-0 right-0" />

      {/* Section Header */}
      <div className="container-custom relative z-10 mb-20 lg:mb-32 text-center">
        <SectionTitle
          label="Full-Service Capabilities"
          title="Master-Level Digital Capabilities"
          gradientText="Digital Capabilities"
          description="End-to-end digital solutions combining strategic vision, artistic mastery, and cutting-edge technical engineering."
        />
      </div>

      {/* 6 INDEPENDENT STANDALONE SERVICE SHOWCASE CHAPTER CARDS */}
      <div className="container-custom space-y-24 lg:space-y-36 relative z-10">
        {SERVICES_STORY.map((service) => {
          const isTextLeft = service.layout === 'text-left';
          const MockupComp = service.mockup;

          return (
            <div
              key={service.id}
              className="relative rounded-3xl p-8 sm:p-12 lg:p-16 bg-bg-secondary/80 border border-white/[0.08] backdrop-blur-2xl overflow-hidden shadow-2xl hover:border-purple-500/30 transition-all duration-500"
            >
              {/* Soft background ambient mesh lighting strictly contained inside card */}
              <div
                className="absolute pointer-events-none opacity-40"
                style={{
                  top: '50%',
                  left: isTextLeft ? '75%' : '20%',
                  transform: 'translateY(-50%)',
                  width: 500,
                  height: 500,
                  background: isTextLeft
                    ? 'radial-gradient(circle, rgba(124,58,237,0.18) 0%, transparent 70%)'
                    : 'radial-gradient(circle, rgba(37,99,235,0.18) 0%, transparent 70%)',
                  filter: 'blur(80px)',
                }}
              />

              <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">

                {/* TEXT COLUMN (45% Desktop) */}
                <div className={`lg:col-span-5 space-y-6 sm:space-y-7 ${isTextLeft ? 'lg:order-1' : 'lg:order-2'}`}>
                  <ScrollReveal direction={isTextLeft ? 'right' : 'left'}>
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/25 text-purple-300 text-xs font-mono">
                      <span className="font-bold text-purple-400">{service.number} //</span>
                      <span>{service.label}</span>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal direction={isTextLeft ? 'right' : 'left'} delay={0.1}>
                    <h3 className="font-display font-extrabold text-white text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.08]">
                      {service.headline}
                    </h3>
                  </ScrollReveal>

                  <ScrollReveal direction={isTextLeft ? 'right' : 'left'} delay={0.2}>
                    <p className="text-text-secondary text-sm sm:text-base lg:text-lg leading-relaxed font-sans">
                      {service.description}
                    </p>
                  </ScrollReveal>

                  {/* 4 Feature Checkpoints */}
                  <ScrollReveal direction={isTextLeft ? 'right' : 'left'} delay={0.3}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                      {service.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-text-primary">
                          <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                          <span className="font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </ScrollReveal>

                  {/* CTA Button */}
                  <ScrollReveal direction={isTextLeft ? 'right' : 'left'} delay={0.4}>
                    <div className="pt-4">
                      <a
                        href="#contact"
                        onClick={(e) => {
                          e.preventDefault();
                          document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl font-bold text-xs uppercase tracking-wider text-white shadow-xl transition-all group"
                        style={{
                          background: 'linear-gradient(135deg, #7c3aed 0%, #2563eb 100%)',
                          boxShadow: '0 8px 24px rgba(124,58,237,0.35)',
                        }}
                      >
                        <span>{service.cta}</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </a>
                    </div>
                  </ScrollReveal>
                </div>

                {/* VISUAL MOCKUP COLUMN (55% Desktop) */}
                <div className={`lg:col-span-7 ${isTextLeft ? 'lg:order-2' : 'lg:order-1'}`}>
                  <ScrollReveal direction={isTextLeft ? 'left' : 'right'} delay={0.2}>
                    <MockupComp />
                  </ScrollReveal>
                </div>

              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
