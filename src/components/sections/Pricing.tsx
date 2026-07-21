import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Sparkles, ArrowRight, Table } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import ScrollReveal from '../ui/ScrollReveal';
import { pricing } from '../../data/pricing';

export default function Pricing() {
  const [showMatrix, setShowMatrix] = useState(false);

  return (
    <section id="pricing" className="section-padding relative overflow-hidden bg-bg-primary">
      <div className="section-separator absolute top-0 left-0 right-0" />

      {/* Ambient Radial Background Glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 700,
          height: 700,
          background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)',
          filter: 'blur(90px)',
        }}
      />

      <div className="container-custom relative z-10">
        <SectionTitle
          label="Transparent Investments"
          title="Simple, Transparent Enterprise Pricing"
          gradientText="Enterprise Pricing"
          description="Transparent, value-driven pricing plans designed to scale with your ambition. Zero hidden fees."
        />

        {/* Matrix Comparison Toggle Button */}
        <ScrollReveal>
          <div className="flex justify-center mb-14">
            <button
              onClick={() => setShowMatrix(!showMatrix)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass border border-purple-500/30 text-purple-300 text-xs font-semibold hover:border-purple-500/60 transition-all shadow-lg hover:scale-105"
            >
              <Table className="w-4 h-4 text-purple-400" />
              <span>{showMatrix ? 'Hide Feature Comparison' : 'View Full Feature Comparison Table'}</span>
            </button>
          </div>
        </ScrollReveal>

        {/* ─── 3 LUXURY GLASS PRICING CARDS ─── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-stretch mb-20">
          {pricing.map((plan, index) => (
            <ScrollReveal key={plan.id} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                className={`relative rounded-3xl p-8 sm:p-10 flex flex-col justify-between h-full backdrop-blur-2xl transition-all duration-500 ${plan.popular
                    ? 'bg-gradient-to-b from-bg-tertiary/90 to-bg-tertiary/95 border-2 border-purple-500/60 shadow-2xl shadow-purple-500/25'
                    : 'bg-bg-card/70 border border-white/[0.08] hover:border-purple-500/30 shadow-xl'
                  }`}
              >
                {/* POPULAR BADGE FOR BUSINESS TIER */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white text-[10px] font-mono font-bold uppercase tracking-widest shadow-lg shadow-purple-500/40 border border-purple-400/40">
                      <Sparkles className="w-3 h-3 text-amber-300" />
                      MOST POPULAR
                    </span>
                  </div>
                )}

                <div>
                  {/* Header */}
                  <div className="mb-6">
                    <h3 className="text-2xl font-display font-bold text-white mb-2">{plan.name}</h3>
                    <p className="text-text-secondary text-xs sm:text-sm leading-relaxed">{plan.description}</p>
                  </div>

                  {/* Price Display */}
                  <div className="mb-8 pb-6 border-b border-white/[0.08]">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
                        {plan.price}
                      </span>
                      <span className="text-xs font-mono text-purple-300/80">{plan.period}</span>
                    </div>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-3.5 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-xs sm:text-sm">
                        {feature.included ? (
                          <div className="w-4 h-4 rounded-full bg-purple-500/20 border border-purple-500/40 flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 text-purple-400" />
                          </div>
                        ) : (
                          <div className="w-4 h-4 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                            <X className="w-3 h-3 text-slate-600" />
                          </div>
                        )}
                        <span className={feature.included ? 'text-text-primary font-medium' : 'text-slate-500 line-through'}>
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <div className="pt-4 border-t border-white/[0.06]">
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-300 ${plan.popular
                        ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-xl shadow-purple-500/35 hover:scale-[1.02]'
                        : 'glass text-white border-white/10 hover:border-purple-500/40 hover:bg-purple-500/10'
                      }`}
                  >
                    <span>{plan.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* ─── FEATURE COMPARISON MATRIX TABLE ─── */}
        <AnimatePresence>
          {showMatrix && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
              className="overflow-hidden mb-16"
            >
              <div className="rounded-3xl p-6 md:p-8 bg-bg-card/80 border border-white/10 backdrop-blur-2xl overflow-x-auto shadow-2xl">
                <h4 className="text-lg font-display font-bold text-white mb-6">Detailed Feature Comparison Matrix</h4>

                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="border-b border-white/10 text-xs font-mono text-purple-300">
                      <th className="py-4 px-4 font-bold uppercase">Deliverable / Feature</th>
                      <th className="py-4 px-4 text-center font-bold uppercase">Starter</th>
                      <th className="py-4 px-4 text-center font-bold uppercase text-purple-400">Business (Popular)</th>
                      <th className="py-4 px-4 text-center font-bold uppercase">Enterprise</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06] text-xs sm:text-sm">
                    {[
                      { name: 'Bespoke Website Design System', starter: '✓', business: '✓', enterprise: '✓' },
                      { name: 'Included Page Count', starter: 'Up to 5 Pages', business: 'Up to 15 Pages', enterprise: 'Unlimited Pages' },
                      { name: '100/100 Core Web Vitals Standard', starter: '✓', business: '✓', enterprise: '✓' },
                      { name: 'Headless CMS Integration', starter: '—', business: '✓', enterprise: '✓' },
                      { name: 'E-commerce Payments (Stripe)', starter: '—', business: '✓', enterprise: '✓' },
                      { name: 'CloudEdge™ Global Edge Hosting', starter: '—', business: '1 Year Included', enterprise: 'Unlimited Edge' },
                      { name: 'Custom AI Assistant & LLM API', starter: '—', business: '—', enterprise: '✓' },
                      { name: 'Revision Iteration Guarantee', starter: '2 Rounds', business: '5 Rounds', enterprise: 'Unlimited' },
                      { name: '24/7 SLA Priority Support', starter: '—', business: '—', enterprise: '✓' },
                    ].map((row, idx) => (
                      <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-3.5 px-4 font-medium text-white">{row.name}</td>
                        <td className="py-3.5 px-4 text-center text-text-secondary">{row.starter}</td>
                        <td className="py-3.5 px-4 text-center text-purple-300 font-bold">{row.business}</td>
                        <td className="py-3.5 px-4 text-center text-emerald-400 font-bold">{row.enterprise}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
