import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Compass,
  Layout,
  Palette,
  Code2,
  TestTube2,
  Rocket,
  Headphones,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ChevronRight,
} from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import ScrollReveal from '../ui/ScrollReveal';

/* ─────────────────────────────────────────
   8-STEP CINEMATIC PROCESS DATA
───────────────────────────────────────── */
const PROCESS_STEPS = [
  {
    stepNumber: '01',
    id: 'discover',
    icon: Search,
    title: 'Discover',
    label: 'Phase 01 // Strategic Immersion',
    tagline: 'Uncovering Brand DNA & Executive Alignment',
    description: 'We initiate every partnership with deep strategic immersion into your vision, core business goals, target client personas, and competitive landscape.',
    deliverables: ['Executive Discovery Workshops', 'Brand Identity Alignment', 'Business Goal Mapping', 'Project Scope & Benchmark Specs'],
    metric: '100% Strategic Alignment',
    accent: '#a855f7',
    gradient: 'from-purple-500 to-violet-600',
    border: 'border-purple-500/40',
    glow: 'rgba(168,85,247,0.25)',
  },
  {
    stepNumber: '02',
    id: 'research',
    icon: Compass,
    title: 'Research',
    label: 'Phase 02 // Market Intelligence',
    tagline: 'Competitive Audit & User Persona Telemetry',
    description: 'Our strategist team conducts thorough competitive audits and analytics telemetry to identify friction points and map high-converting user journeys.',
    deliverables: ['Competitive Matrix Audit', 'User Friction Mapping', 'Search Intent Research', 'Conversion Funnel Strategy'],
    metric: '360° Market Audit',
    accent: '#3b82f6',
    gradient: 'from-blue-500 to-cyan-600',
    border: 'border-blue-500/40',
    glow: 'rgba(59,130,246,0.25)',
  },
  {
    stepNumber: '03',
    id: 'wireframe',
    icon: Layout,
    title: 'Wireframe',
    label: 'Phase 03 // Spatial Blueprint',
    tagline: 'Information Architecture & UX Flow Engineering',
    description: 'We construct low-fidelity wireframes and spatial blueprints to establish information hierarchy, navigation logic, and frictionless user conversion pathways.',
    deliverables: ['Spatial Wireframe Blueprints', 'User Journey Flowcharts', 'Content Hierarchy Maps', 'Interactive UX Prototypes'],
    metric: 'Frictionless Flow',
    accent: '#06b6d4',
    gradient: 'from-cyan-500 to-teal-600',
    border: 'border-cyan-500/40',
    glow: 'rgba(6,182,212,0.25)',
  },
  {
    stepNumber: '04',
    id: 'ui-design',
    icon: Palette,
    title: 'UI Design',
    label: 'Phase 04 // Artistic Mastery',
    tagline: 'Bespoke Figma Systems & Motion Art Direction',
    description: 'Our art directors craft custom Figma design systems, dark spatial aesthetics, high-fidelity prototypes, and 60 FPS motion specifications inspired by Apple and Stripe.',
    deliverables: ['Atomic Figma Design System', 'High-Fidelity Screen Kits', 'Custom Motion & Shader Specs', 'Design Token Documentation'],
    metric: 'Awwwards-Grade Design',
    accent: '#c084fc',
    gradient: 'from-purple-400 to-indigo-600',
    border: 'border-purple-400/40',
    glow: 'rgba(192,132,252,0.25)',
  },
  {
    stepNumber: '05',
    id: 'development',
    icon: Code2,
    title: 'Development',
    label: 'Phase 05 // High-Speed Engineering',
    tagline: 'React 18, Next.js & Sub-Second Edge Stack',
    description: 'We translate design systems into bulletproof TypeScript code using React 18, Vite, and Next.js. Engineered for sub-second response times and modular scalability.',
    deliverables: ['React 18 & TypeScript Architecture', 'GSAP & Framer Motion Physics', 'Headless CMS & API Ecosystems', '100% Type-Safe Codebase'],
    metric: 'Sub-Second Speeds',
    accent: '#10b981',
    gradient: 'from-emerald-500 to-teal-600',
    border: 'border-emerald-500/40',
    glow: 'rgba(16,185,129,0.25)',
  },
  {
    stepNumber: '06',
    id: 'testing',
    icon: TestTube2,
    title: 'Testing',
    label: 'Phase 06 // Quality Assurance',
    tagline: 'Lighthouse 100/100 & Cross-Device QA Audits',
    description: 'Rigorous automated and manual audits across desktop, tablet, and mobile viewports. We guarantee 100/100 Core Web Vitals, WCAG AA compliance, and zero security flaws.',
    deliverables: ['Lighthouse 100/100 Audit', 'Cross-Device & Viewport QA', 'WCAG AA Accessibility Check', 'Cybersecurity Vulnerability Audit'],
    metric: '100/100 Lighthouse',
    accent: '#f59e0b',
    gradient: 'from-amber-500 to-orange-600',
    border: 'border-amber-500/40',
    glow: 'rgba(245,158,11,0.25)',
  },
  {
    stepNumber: '07',
    id: 'launch',
    icon: Rocket,
    title: 'Launch',
    label: 'Phase 07 // Edge Deployment',
    tagline: 'Zero-Downtime Migration & Multi-Region Edge CDN',
    description: 'Seamless deployment to global CloudEdge™ serverless infrastructure with automated SSL certificates, DNS routing, and real-time analytics telemetry.',
    deliverables: ['Zero-Downtime Deployment', 'Global Multi-Region Edge CDN', 'SSL & DNS Automated Orchestration', 'Real-Time Telemetry Setup'],
    metric: 'Zero-Downtime Launch',
    accent: '#38bdf8',
    gradient: 'from-sky-400 to-blue-600',
    border: 'border-sky-400/40',
    glow: 'rgba(56,189,248,0.25)',
  },
  {
    stepNumber: '08',
    id: 'support',
    icon: Headphones,
    title: 'Support',
    label: 'Phase 08 // Continuous Partnership',
    tagline: '24/7 SLA Guarantee & Dedicated Account Engineering',
    description: 'Post-launch dedicated account engineering, quarterly feature enhancements, 99.99% uptime monitoring, and continuous conversion rate optimizations.',
    deliverables: ['24/7 Priority SLA Support', '99.99% Guaranteed Uptime', 'Quarterly Feature Enhancements', 'Conversion Telemetry Audits'],
    metric: '99.99% SLA Uptime',
    accent: '#f43f5e',
    gradient: 'from-rose-500 to-pink-600',
    border: 'border-rose-500/40',
    glow: 'rgba(244,63,94,0.25)',
  },
];

/* ─────────────────────────────────────────
   MAIN CINEMATIC PROCESS SECTION COMPONENT
───────────────────────────────────────── */
export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);
  const current = PROCESS_STEPS[activeStep];
  const StepIcon = current.icon;

  return (
    <section id="process" className="section-padding relative overflow-hidden bg-bg-primary">
      <div className="section-separator absolute top-0 left-0 right-0" />

      {/* Background Ambient Mesh Light */}
      <div
        className="absolute pointer-events-none transition-all duration-700"
        style={{
          top: '40%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 700,
          height: 700,
          background: `radial-gradient(circle, ${current.glow} 0%, transparent 70%)`,
          filter: 'blur(100px)',
        }}
      />

      <div className="container-custom relative z-10">
        <SectionTitle
          label="Our Workflow"
          title="The 8-Step Precision Engineering Journey"
          gradientText="Precision Engineering"
          description="From initial strategy immersion to 24/7 post-launch SLA support, our structured workflow guarantees market dominance."
        />

        {/* ─── CINEMATIC PIPELINE PROGRESS TRACKER (DESKTOP) ─── */}
        <ScrollReveal>
          <div className="hidden lg:block mb-10 lg:mb-12 relative z-10">
            {/* Glowing Connecting Progress Line */}
            <div className="absolute top-1/2 left-8 right-8 h-[2px] bg-white/[0.08] -translate-y-1/2 z-0" />
            <motion.div
              className="absolute top-1/2 left-8 h-[2px] bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 -translate-y-1/2 z-0 shadow-lg shadow-purple-500/50"
              initial={{ width: '0%' }}
              animate={{ width: `${(activeStep / (PROCESS_STEPS.length - 1)) * 92}%` }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
            />

            {/* 8 Interactive Nodes */}
            <div className="grid grid-cols-8 gap-3 relative z-10">
              {PROCESS_STEPS.map((step, idx) => {
                const IconComp = step.icon;
                const isActive = idx === activeStep;
                const isPassed = idx < activeStep;

                return (
                  <button
                    key={step.id}
                    onClick={() => setActiveStep(idx)}
                    className={`group flex flex-col items-center text-center p-3.5 rounded-2xl transition-all duration-300 relative border cursor-pointer ${isActive
                        ? 'bg-bg-tertiary border-purple-500/60 shadow-xl shadow-purple-500/15 scale-105 z-20'
                        : isPassed
                          ? 'bg-white/[0.03] border-white/10 text-purple-300 hover:border-purple-500/30'
                          : 'bg-white/[0.01] border-white/[0.04] text-slate-500 hover:text-slate-200 hover:border-white/10'
                      }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2.5 transition-all duration-300 ${isActive
                          ? `bg-gradient-to-br ${step.gradient} text-white shadow-lg shadow-purple-500/30 scale-110`
                          : isPassed
                            ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                            : 'bg-white/5 text-slate-500 group-hover:text-white'
                        }`}
                    >
                      <IconComp className="w-4 h-4" />
                    </div>

                    <span className="text-[9px] font-mono font-bold uppercase tracking-wider block opacity-70">
                      {step.stepNumber}
                    </span>
                    <span className={`text-xs font-bold font-display truncate max-w-full ${isActive ? 'text-white' : ''}`}>
                      {step.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* ─── MOBILE & TABLET STEP SELECTOR ─── */}
        <div className="flex lg:hidden overflow-x-auto gap-2.5 pb-3 mb-6 no-scrollbar relative z-10">
          {PROCESS_STEPS.map((step, idx) => (
            <button
              key={step.id}
              onClick={() => setActiveStep(idx)}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold shrink-0 transition-all border cursor-pointer ${idx === activeStep
                  ? 'bg-purple-500/20 border-purple-500/50 text-purple-300 shadow-lg'
                  : 'glass text-slate-400 border-white/[0.06]'
                }`}
            >
              {step.stepNumber}. {step.title}
            </button>
          ))}
        </div>

        {/* ─── ACTIVE STEP CINEMATIC SHOWCASE STAGE ─── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className={`p-8 md:p-12 lg:p-14 rounded-3xl bg-bg-card/70 border backdrop-blur-2xl relative overflow-hidden shadow-2xl mt-4 lg:mt-6 ${current.border}`}
          >
            {/* Ambient Corner Glow */}
            <div
              className="absolute -top-24 -right-24 w-80 h-80 rounded-full blur-3xl pointer-events-none opacity-40"
              style={{ background: current.accent }}
            />

            <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center relative z-10">
              {/* Left Column: Phase Story, Headline & Description (7 Cols) */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${current.gradient} flex items-center justify-center text-white shadow-xl shrink-0`}
                    style={{ boxShadow: `0 8px 24px ${current.glow}` }}
                  >
                    <StepIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-purple-300 font-bold uppercase tracking-widest block">
                      {current.label}
                    </span>
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-white tracking-tight">
                      {current.title}: {current.tagline}
                    </h3>
                  </div>
                </div>

                <p className="text-text-secondary text-sm sm:text-base lg:text-lg leading-relaxed font-sans">
                  {current.description}
                </p>

                {/* Phase Metric Pill */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-xs font-mono text-slate-300">
                  <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                  <span>Phase Benchmark: <strong className="text-white">{current.metric}</strong></span>
                </div>

                {/* Step Navigation Controls */}
                <div className="flex items-center gap-4 pt-4 border-t border-white/[0.06]">
                  <button
                    disabled={activeStep === 0}
                    onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
                    className="px-4 py-2.5 rounded-xl border border-white/[0.08] text-xs font-semibold text-slate-300 hover:text-white hover:border-purple-500/30 disabled:opacity-30 disabled:pointer-events-none transition-all"
                  >
                    Previous Phase
                  </button>

                  <button
                    disabled={activeStep === PROCESS_STEPS.length - 1}
                    onClick={() => setActiveStep((prev) => Math.min(PROCESS_STEPS.length - 1, prev + 1))}
                    className="btn-primary text-xs !py-2.5 !px-5"
                  >
                    <span>Next Phase</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <span className="text-xs font-mono text-slate-500 ml-auto hidden sm:inline">
                    Step {activeStep + 1} of {PROCESS_STEPS.length}
                  </span>
                </div>
              </div>

              {/* Right Column: Key Phase Deliverables (5 Cols) */}
              <div className="lg:col-span-5 bg-white/[0.02] border border-white/[0.06] rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-purple-400 font-bold">
                    Key Phase Deliverables
                  </h4>
                  <ChevronRight className="w-4 h-4 text-purple-400/50" />
                </div>

                <ul className="space-y-3.5">
                  {current.deliverables.map((item, idx) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 * idx }}
                      className="flex items-center gap-3 text-xs sm:text-sm text-white font-medium"
                    >
                      <div className="w-5 h-5 rounded-full bg-purple-500/20 border border-purple-500/30 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
                      </div>
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
