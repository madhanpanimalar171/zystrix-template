import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ShieldCheck, Cpu, Zap, Flame } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import ScrollReveal from '../ui/ScrollReveal';

const whyChoosePillars = [
  {
    id: 'craftsmanship',
    icon: Sparkles,
    title: 'Pixel-Perfect Craftsmanship',
    subtitle: 'Pillar 01 — Aesthetic Excellence',
    description: 'Every micro-interaction, motion sequence, and pixel grid is crafted with obsessive attention to detail. We engineer digital assets that demand attention and evoke emotion.',
    metrics: [
      { label: 'Animation Rate', value: '60 FPS' },
      { label: 'Latency Target', value: '<50ms' },
      { label: 'Visual Precision', value: '100%' },
    ],
    timeline: '2014 — Originating as a bespoke typography studio.',
    badge: 'Awwwards Quality',
  },
  {
    id: 'performance',
    icon: Zap,
    title: 'Extreme Edge Performance',
    subtitle: 'Pillar 02 — Technical Velocity',
    description: 'Guaranteed 100/100 Lighthouse performance scores out of the box. Sub-second load times keep user drop-off near zero and maximize organic Google search visibility.',
    metrics: [
      { label: 'Lighthouse Score', value: '100 / 100' },
      { label: 'Time To Interactive', value: '0.3s' },
      { label: 'Core Web Vitals', value: 'Passed' },
    ],
    timeline: '2018 — Pioneering serverless edge rendering pipelines.',
    badge: 'Sub-Second Speeds',
  },
  {
    id: 'scalability',
    icon: Cpu,
    title: 'Future-Proof Tech Architecture',
    subtitle: 'Pillar 03 — System Scalability',
    description: 'Built on modular React 18, Vite, and TypeScript frameworks with clean atomic design systems that scale effortlessly from seed stage to enterprise IPO.',
    metrics: [
      { label: 'Type Coverage', value: '100%' },
      { label: 'Code Reusability', value: '95%' },
      { label: 'Build Time', value: '<2.0s' },
    ],
    timeline: '2022 — Launching proprietary ZYSTRIX CloudEdge architecture.',
    badge: 'Enterprise Stack',
  },
  {
    id: 'security',
    icon: ShieldCheck,
    title: 'Enterprise-Grade Security',
    subtitle: 'Pillar 04 — Cybernetic Protection',
    description: 'Zero vulnerability architecture with automated SSL orchestration, global DDoS mitigation, GDPR readiness, and 256-bit AES data encryption.',
    metrics: [
      { label: 'Guaranteed Uptime', value: '99.99%' },
      { label: 'Encryption', value: 'AES-256' },
      { label: 'Audit Log', value: 'Real-Time' },
    ],
    timeline: '2024 — Achieving 99.99% SLA across all global clients.',
    badge: 'SOC-2 Ready',
  },
];

export default function Features() {
  const [activeTab, setActiveTab] = useState(whyChoosePillars[0].id);
  const activeFeature = whyChoosePillars.find((f) => f.id === activeTab) || whyChoosePillars[0];

  return (
    <section id="features" className="section-padding relative overflow-hidden">
      <div className="section-separator absolute top-0 left-0 right-0" />
      <div className="container-custom relative z-10">
        <SectionTitle
          label="Why Choose Us"
          title="Engineered for Market Leadership"
          gradientText="Market Leadership"
          description="We blend high-end design artistry with edge technology to build web applications that dominate competitors."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-center mt-8">
          {/* Left Navigation Pillar Buttons */}
          <div className="lg:col-span-5 space-y-3">
            {whyChoosePillars.map((tab) => {
              const Icon = tab.icon;
              const isActive = tab.id === activeTab;
              return (
                <ScrollReveal key={tab.id} direction="right">
                  <button
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full text-left p-5 rounded-2xl transition-all duration-300 border flex items-center justify-between relative overflow-hidden ${
                      isActive
                        ? 'bg-bg-tertiary border-purple-500/50 shadow-xl shadow-purple-500/10'
                        : 'bg-white/[0.02] border-white/[0.06] hover:border-purple-500/30 hover:bg-white/[0.04]'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeFeatureIndicator"
                        className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 to-blue-600 rounded-r-full"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          isActive
                            ? 'bg-gradient-to-br from-purple-500 to-blue-600 text-white shadow-md'
                            : 'bg-white/5 text-text-muted'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className={`text-sm font-display font-bold transition-colors ${isActive ? 'text-text-primary' : 'text-text-secondary'}`}>
                          {tab.title}
                        </h4>
                        <p className="text-[10px] font-mono text-text-muted mt-0.5">{tab.subtitle}</p>
                      </div>
                    </div>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${isActive ? 'bg-purple-500/10 border-purple-500/30 text-purple-300' : 'bg-white/5 border-white/5 text-text-muted'}`}>
                      {tab.badge}
                    </span>
                  </button>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Right Showcase & Metrics Display Area */}
          <div className="lg:col-span-7">
            <ScrollReveal direction="left">
              <div className="p-8 md:p-10 rounded-2xl bg-bg-card/70 border border-white/[0.06] backdrop-blur-xl relative overflow-hidden min-h-[380px] flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFeature.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center justify-between mb-6">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-mono">
                        <activeFeature.icon className="w-3.5 h-3.5" />
                        <span>{activeFeature.subtitle}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-text-muted">
                        <Flame className="w-3 h-3 text-purple-400" />
                        <span>{activeFeature.timeline}</span>
                      </div>
                    </div>

                    <h3 className="text-xl md:text-3xl font-display font-bold mb-4 text-text-primary">
                      {activeFeature.title}
                    </h3>

                    <p className="text-text-secondary text-xs md:text-sm leading-relaxed mb-8">
                      {activeFeature.description}
                    </p>

                    {/* Animated Metrics Box */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-white/[0.06]">
                      {activeFeature.metrics.map((metric, i) => (
                        <div key={i} className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] text-center">
                          <p className="text-lg font-display font-bold gradient-text">{metric.value}</p>
                          <p className="text-[10px] font-mono text-text-muted mt-0.5">{metric.label}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
