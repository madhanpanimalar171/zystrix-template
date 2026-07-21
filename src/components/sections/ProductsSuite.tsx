import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  QrCode,
  Server,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Lock,
  Sparkles,
} from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import ScrollReveal from '../ui/ScrollReveal';
import { products } from '../../data/products';

/* ─────────────────────────────────────────
   APPLE-STYLE DEVICE SHOWCASE STAGES FOR EACH PRODUCT
───────────────────────────────────────── */

// Showcase Stage 1: QR Platform (Mobile Preview + Floating QR Hologram)
function QRPlatformShowcase() {
  return (
    <div className="relative w-full aspect-[16/10] rounded-2xl bg-bg-secondary border border-purple-500/30 p-6 md:p-8 shadow-2xl shadow-purple-500/15 overflow-hidden flex items-center justify-between gap-6 group">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/15 via-transparent to-cyan-500/15 pointer-events-none" />

      {/* Floating Telemetry Card Left */}
      <div className="space-y-3 relative z-10 hidden xs:block flex-1">
        <div className="p-3.5 rounded-xl glass border border-purple-500/30 backdrop-blur-md">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px] font-mono text-purple-300 font-bold">DYNAMIC TARGET ROUTING</span>
          </div>
          <p className="text-xs font-semibold text-white">Live Campaign Active</p>
          <p className="text-[9px] font-mono text-slate-400 mt-0.5">14,892 Scans Today</p>
        </div>

        <div className="p-3.5 rounded-xl glass border border-blue-500/30 backdrop-blur-md">
          <span className="text-[9px] font-mono text-blue-300 block mb-1">ATTRIBUTION TELEMETRY</span>
          <p className="text-xs font-bold text-white">+38.4% Offline-to-Online Lift</p>
        </div>
      </div>

      {/* Floating iPhone Scan Mockup Right */}
      <div className="relative mx-auto max-w-[220px] sm:max-w-[250px] w-full rounded-[32px] p-2.5 bg-bg-tertiary border border-purple-400/40 shadow-2xl relative z-10 shrink-0">
        <div className="relative rounded-[24px] overflow-hidden aspect-[9/17] bg-black p-4 flex flex-col justify-between items-center text-center">
          <div className="w-10 h-1 rounded-full bg-white/20" />

          {/* Hologram QR Matrix Target */}
          <div className="p-4 rounded-2xl bg-purple-500/20 border border-purple-400/50 shadow-xl group-hover:scale-105 transition-transform duration-500">
            <QrCode className="w-16 h-16 text-purple-300 animate-pulse" />
          </div>

          <div className="w-full py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-[9px] font-mono text-emerald-300 font-bold">
            SCAN VERIFIED · REDIRECTING
          </div>
        </div>
      </div>
    </div>
  );
}

// Showcase Stage 2: Hosting Platform (MacBook Edge Infrastructure Dashboard)
function HostingPlatformShowcase() {
  return (
    <div className="relative w-full aspect-[16/10] rounded-2xl bg-bg-secondary border border-cyan-500/30 p-6 md:p-8 shadow-2xl shadow-cyan-500/15 overflow-hidden flex flex-col justify-between group">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-600/15 pointer-events-none" />

      {/* MacBook Screen Window */}
      <div className="relative z-10 rounded-xl overflow-hidden bg-bg-tertiary border border-white/[0.1] shadow-2xl my-auto">
        <div className="flex items-center justify-between px-4 py-2.5 bg-bg-tertiary border-b border-white/[0.08]">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex items-center gap-1.5 text-[9px] font-mono text-slate-300">
            <Lock className="w-2.5 h-2.5 text-emerald-400" />
            <span>cloudedge.zystrix.digital/dashboard</span>
          </div>
          <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[8px] font-mono font-bold">
            99.99% SLA UPTIME
          </span>
        </div>

        {/* Browser Image Preview */}
        <div className="aspect-[16/9] overflow-hidden relative">
          <img src="/assets/showcase/fintech.webp" alt="CloudEdge Dashboard Preview" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" decoding="async" />
          <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl glass border border-white/10 flex items-center justify-between text-white text-xs font-mono">
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Multi-Region Edge Active (300+ Cities)
            </span>
            <span className="text-cyan-300 font-bold">Sub-100ms Response</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Showcase Stage 3: Marketing Platform (MacBook + Mobile Revenue Growth Dashboard)
function MarketingPlatformShowcase() {
  return (
    <div className="relative w-full aspect-[16/10] rounded-2xl bg-bg-secondary border border-emerald-500/30 p-6 md:p-8 shadow-2xl shadow-emerald-500/15 overflow-hidden flex flex-col justify-between group">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-amber-500/10 pointer-events-none" />

      {/* Safari Window Header */}
      <div className="relative z-10 flex items-center justify-between px-4 py-2.5 bg-bg-tertiary border-b border-white/[0.08] rounded-t-xl">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        </div>
        <span className="text-[9px] font-mono text-amber-300 font-bold">
          GROWTHPULSE™ REVENUE TELEMETRY
        </span>
        <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[8px] font-mono font-bold">
          +48.2% ROI LIFT
        </span>
      </div>

      {/* Image Preview with Revenue Overlay */}
      <div className="relative aspect-[16/9] rounded-b-xl overflow-hidden border border-white/[0.08] my-auto">
        <img src="/assets/showcase/ecommerce.webp" alt="Growth Analytics Showcase" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" decoding="async" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-4">
          <div className="flex items-center justify-between text-white">
            <div>
              <p className="text-sm font-bold text-amber-300">$1,420,000 Verified Campaign Revenue</p>
              <p className="text-[10px] font-mono text-slate-300">Organic SEO & Paid Conversion Funnel Attribution</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-amber-500/30 text-amber-200 text-[10px] font-mono font-bold border border-amber-400/40">
              REAL-TIME ROI
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   MAIN PRODUCTS SUITE COMPONENT
───────────────────────────────────────── */
export default function ProductsSuite() {
  const [activeTab, setActiveTab] = useState(0);
  const currentProduct = products[activeTab];

  const productIcons = [QrCode, Server, TrendingUp];
  const productShowcases = [QRPlatformShowcase, HostingPlatformShowcase, MarketingPlatformShowcase];

  const CurrentShowcase = productShowcases[activeTab];

  return (
    <section id="products" className="section-padding relative overflow-hidden bg-bg-primary">
      <div className="section-separator absolute top-0 left-0 right-0" />

      <div className="container-custom relative z-10">
        <SectionTitle
          label="Proprietary Technology"
          title="Proprietary Product Platforms"
          gradientText="Product Platforms"
          description="Enterprise software platforms engineered to supercharge customer acquisition, edge hosting, and revenue growth."
        />

        {/* ─── APPLE-STYLE PRODUCT SELECTOR TAB PILLS ─── */}
        <ScrollReveal>
          <div className="flex items-center justify-center gap-3 mb-16 flex-wrap">
            {products.map((p, i) => {
              const TabIcon = productIcons[i];
              const isActive = activeTab === i;
              return (
                <button
                  key={p.id}
                  onClick={() => setActiveTab(i)}
                  className={`relative flex items-center gap-2.5 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 border ${isActive
                      ? 'bg-gradient-to-r from-purple-500/20 to-blue-500/20 border-purple-500/50 text-white shadow-xl shadow-purple-500/15 scale-105'
                      : 'border-white/[0.08] text-slate-400 hover:text-white hover:border-purple-500/30 hover:bg-white/[0.03]'
                    }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeProductPill"
                      className="absolute inset-0 rounded-full bg-purple-500/10 border border-purple-500/40"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <TabIcon className={`w-4 h-4 relative z-10 ${isActive ? 'text-purple-400' : ''}`} />
                  <span className="relative z-10">{p.title}</span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* ─── FULL-WIDTH APPLE-STYLE SHOWCASE PRESENTATION ─── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentProduct.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center"
          >
            {/* Left Column: Product Story, Headline, & Features (45%) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/25 text-purple-300 text-xs font-mono">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                <span>{currentProduct.badge}</span>
              </div>

              <h3 className="font-display font-extrabold text-white text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.08]">
                {currentProduct.title}
              </h3>

              <p className="text-purple-300 font-mono text-xs font-semibold tracking-wide">
                {currentProduct.tagline}
              </p>

              <p className="text-text-secondary text-sm sm:text-base leading-relaxed font-sans">
                {currentProduct.description}
              </p>

              {/* 4 Feature Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {currentProduct.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-text-primary">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                    <span className="font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Action CTA Button */}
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
                  <span>Request Platform Demo</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Right Column: Device Showcase Stage (55%) */}
            <div className="lg:col-span-7">
              <CurrentShowcase />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
