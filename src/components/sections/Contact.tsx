import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import ScrollReveal from '../ui/ScrollReveal';

/* ─── Inline Social SVG Icons ─── */
function SocialIcon({ d, label }: { d: string; label: string }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-label={label}
    >
      <path d={d} />
    </svg>
  );
}

const SOCIAL_LINKS = [
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com',
    d: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  },
  {
    label: 'Twitter / X',
    href: 'https://twitter.com',
    d: 'M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z',
  },
  {
    label: 'Dribbble',
    href: 'https://dribbble.com',
    d: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 0c2.8 4.5 4 9.2 4 14M12 2c-2.8 4.5-4 9.2-4 14M2.5 9h19M2.5 15h19',
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com',
    d: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2z',
  },
  {
    label: 'Behance',
    href: 'https://behance.net',
    d: 'M1 5h7a3 3 0 0 1 0 6H1V5zm0 6h8a3 3 0 0 1 0 6H1v-6zM15 5h6M15 12a5 5 0 1 0 10 0 5 5 0 0 0-10 0z',
  },
];

/* ─── Contact Method Row ─── */
function ContactMethod({
  icon: Icon,
  iconColor,
  bgColor,
  borderColor,
  label,
  value,
  href,
  subtext,
}: {
  icon: React.ElementType;
  iconColor: string;
  bgColor: string;
  borderColor: string;
  label: string;
  value: string;
  href: string;
  subtext?: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      className="group flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/[0.03] transition-all duration-300"
    >
      <div
        className={`w-9 h-9 rounded-lg ${bgColor} border ${borderColor} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300`}
      >
        <Icon className={`w-4 h-4 ${iconColor}`} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
            {label}
          </span>
          {subtext && (
            <span className="text-[10px] font-mono text-slate-500 hidden sm:inline">
              {subtext}
            </span>
          )}
        </div>
        <span className="text-xs sm:text-[13px] text-white font-medium block group-hover:text-purple-300 transition-colors mt-0.5">
          {value}
        </span>
      </div>
    </a>
  );
}

/* ═══════════════════════════════════════════════════════════════ */
/*  CONTACT – SINGLE FRAME ENTERPRISE CONSULTATION SECTION        */
/* ═══════════════════════════════════════════════════════════════ */

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: 'Website Design',
    budget: '$10k - $25k',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        company: '',
        service: 'Website Design',
        budget: '$10k - $25k',
        message: '',
      });
    }, 4000);
  };

  /* Shared input styling */
  const inputClass =
    'w-full px-4 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-purple-500/50 focus:bg-purple-500/[0.02] focus:shadow-[0_0_0_3px_rgba(124,58,237,0.08)] hover:border-white/[0.15] transition-all duration-300';

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-bg-primary py-10 lg:py-14 flex flex-col justify-center min-h-[calc(100vh-80px)] lg:min-h-screen"
    >
      {/* Top Separator */}
      <div className="section-separator absolute top-0 left-0 right-0" />

      {/* Ambient Meshes */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '20%',
          left: '10%',
          width: 700,
          height: 700,
          background:
            'radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 60%)',
          filter: 'blur(120px)',
        }}
      />

      <div className="container-custom relative z-10 my-auto">
        {/* ── SECTION HEADER (Compact for single frame fit) ── */}
        <ScrollReveal>
          <div className="text-center mx-auto mb-6 lg:mb-8 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-[10px] font-mono font-bold mb-3">
              <Sparkles className="w-3 h-3 text-purple-400" />
              <span>INITIATE ENGAGEMENT</span>
            </div>

            <h2 className="font-display font-extrabold text-white tracking-tight mb-2 text-2xl sm:text-3xl lg:text-4xl leading-tight">
              Start Your <span className="gradient-text">Brand Transformation</span>
            </h2>

            <p className="text-text-secondary font-sans text-xs sm:text-sm leading-relaxed max-w-xl mx-auto">
              Ready to elevate your market positioning? Speak directly with our executive partners or submit your brief below.
            </p>
          </div>
        </ScrollReveal>

        {/* ── TWO-COLUMN SINGLE FRAME LAYOUT (40 / 60) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch max-w-[1320px] mx-auto">
          {/* ──────────────────────────────────── */}
          {/* LEFT PANEL – COMPANY INFO CARD      */}
          {/* ──────────────────────────────────── */}
          <div className="lg:col-span-5 flex flex-col">
            <ScrollReveal direction="right" className="h-full">
              <div className="rounded-2xl bg-bg-card/70 border border-white/[0.08] backdrop-blur-2xl shadow-2xl p-5 sm:p-6 flex flex-col justify-between h-full space-y-4">
                <div>
                  {/* Company Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center text-white font-extrabold text-base shadow-lg shadow-purple-500/25 shrink-0">
                      N
                    </div>
                    <div>
                      <h3 className="text-base font-display font-extrabold text-white leading-tight">
                        ZYSTRIX Digital Architects
                      </h3>
                      <p className="text-[10px] font-mono text-purple-300/80 mt-0.5">
                        GLOBAL HEADQUARTERS
                      </p>
                    </div>
                  </div>

                  <p className="text-text-secondary text-xs leading-relaxed font-sans mb-4">
                    We partner selectively with ambitious founders and enterprise brands to build iconic digital platforms that drive market dominance.
                  </p>

                  <div className="h-px bg-white/[0.06] mb-3" />

                  {/* Direct Contact Touchpoints */}
                  <div className="space-y-1">
                    <ContactMethod
                      icon={Phone}
                      iconColor="text-purple-400"
                      bgColor="bg-purple-500/10"
                      borderColor="border-purple-500/20"
                      label="Call Direct"
                      value="+1 (800) 888-ZYSTRIX"
                      href="tel:+18008886398"
                      subtext="Mon-Fri EST"
                    />
                    <ContactMethod
                      icon={MessageCircle}
                      iconColor="text-emerald-400"
                      bgColor="bg-emerald-500/10"
                      borderColor="border-emerald-500/20"
                      label="WhatsApp 24/7"
                      value="Instant Enterprise Line"
                      href="https://wa.me/18008886398"
                      subtext="Response < 5m"
                    />
                    <ContactMethod
                      icon={Mail}
                      iconColor="text-blue-400"
                      bgColor="bg-blue-500/10"
                      borderColor="border-blue-500/20"
                      label="Executive Email"
                      value="hello@zystrix.digital"
                      href="mailto:hello@zystrix.digital"
                    />
                  </div>

                  <div className="h-px bg-white/[0.06] my-3" />

                  {/* Hours & Address Row */}
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0 mt-0.5">
                        <Clock className="w-3.5 h-3.5 text-amber-400" />
                      </div>
                      <div>
                        <span className="text-[9px] font-mono font-bold text-slate-400 uppercase block">
                          Working Hours
                        </span>
                        <p className="text-[11px] text-white font-medium">Mon-Fri: 8am-8pm EST</p>
                        <p className="text-[10px] text-slate-400">Sat: 9am-3pm EST</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                      </div>
                      <div>
                        <span className="text-[9px] font-mono font-bold text-slate-400 uppercase block">
                          New York HQ
                        </span>
                        <p className="text-[11px] text-white font-medium">757 Fifth Ave, 32nd Fl</p>
                        <p className="text-[10px] text-slate-400">New York, NY 10022</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Status & Social Links */}
                <div>
                  <div className="h-px bg-white/[0.06] mb-3" />
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-[11px] font-mono text-emerald-300 font-medium">
                        Available Now
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {SOCIAL_LINKS.map((s) => (
                        <a
                          key={s.label}
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={s.label}
                          className="w-7 h-7 rounded-lg bg-white/[0.03] border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-purple-500/40 hover:bg-purple-500/10 transition-all"
                        >
                          <SocialIcon d={s.d} label={s.label} />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* ──────────────────────────────────── */}
          {/* RIGHT PANEL – CONSULTATION FORM     */}
          {/* ──────────────────────────────────── */}
          <div className="lg:col-span-7 flex flex-col">
            <ScrollReveal direction="left" className="h-full">
              <div className="rounded-2xl bg-bg-card/70 border border-white/[0.08] backdrop-blur-2xl shadow-2xl p-5 sm:p-6 lg:p-7 flex flex-col justify-between h-full">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="py-16 text-center space-y-4 my-auto"
                    >
                      <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto shadow-xl">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <h3 className="text-xl font-display font-bold text-white">Project Brief Transmitted</h3>
                      <p className="text-text-secondary text-xs max-w-sm mx-auto leading-relaxed">
                        Thank you for initiating contact. A ZYSTRIX Managing Partner will contact you within 4 hours.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-4 flex flex-col justify-between h-full"
                    >
                      {/* Form Header */}
                      <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
                        <div className="flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-purple-400" />
                          <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                            Project Specification Brief
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-purple-300/80">
                          ESTIMATED SLA: &lt; 4 HOURS
                        </span>
                      </div>

                      {/* Row 1: Name & Email */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div className="space-y-1">
                          <label className="block font-mono text-slate-300 text-xs font-medium">Your Name *</label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Alexander Vance"
                            className={inputClass}
                            style={{ height: 46 }}
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="block font-mono text-slate-300 text-xs font-medium">Business Email *</label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="alexander@brand.com"
                            className={inputClass}
                            style={{ height: 46 }}
                          />
                        </div>
                      </div>

                      {/* Row 2: Company & Service */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div className="space-y-1">
                          <label className="block font-mono text-slate-300 text-xs font-medium">Company / Organization</label>
                          <input
                            type="text"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            placeholder="Vance Capital Group"
                            className={inputClass}
                            style={{ height: 46 }}
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="block font-mono text-slate-300 text-xs font-medium">Target Capability</label>
                          <select
                            value={formData.service}
                            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                            className="w-full px-4 rounded-xl border border-white/[0.08] text-white text-xs sm:text-sm focus:outline-none focus:border-purple-500/50 bg-[#0e0e1a] transition-all"
                            style={{ height: 46 }}
                          >
                            <option value="Website Design">Website Design</option>
                            <option value="Website Redesign">Website Redesign</option>
                            <option value="Responsive Web Development">Responsive Web Development</option>
                            <option value="Hosting Services">Hosting Services</option>
                            <option value="Digital Marketing">Digital Marketing</option>
                            <option value="QR Code Solutions">QR Code Solutions</option>
                          </select>
                        </div>
                      </div>

                      {/* Budget Selection */}
                      <div className="space-y-1.5">
                        <label className="block font-mono text-slate-300 text-xs font-medium">Estimated Project Investment</label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {['$5k - $10k', '$10k - $25k', '$25k - $50k', '$50k+'].map((budget) => (
                            <button
                              type="button"
                              key={budget}
                              onClick={() => setFormData({ ...formData, budget })}
                              className={`py-2 px-2.5 rounded-xl font-mono text-xs font-semibold transition-all border cursor-pointer ${
                                formData.budget === budget
                                  ? 'bg-purple-500/20 border-purple-500/60 text-purple-300 shadow-md'
                                  : 'bg-white/[0.02] border-white/10 text-slate-400 hover:text-white hover:border-white/20'
                              }`}
                            >
                              {budget}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Message Scope */}
                      <div className="space-y-1.5">
                        <label className="block font-mono text-slate-300 text-xs font-medium">Project Scope & Objectives *</label>
                        <textarea
                          required
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Tell us about your brand vision, key project goals, desired timeline, or current website friction points..."
                          className={`${inputClass} py-3 resize-none`}
                          style={{ height: 110 }}
                        />
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-white shadow-xl transition-all cursor-pointer group hover:opacity-95 active:scale-[0.99]"
                        style={{
                          height: 48,
                          background: 'linear-gradient(135deg, #7c3aed 0%, #2563eb 100%)',
                        }}
                      >
                        <span>Transmit Specification Brief</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
