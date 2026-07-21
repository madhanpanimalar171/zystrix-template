import { useState, useEffect } from 'react';
import {
  ArrowUp,
  Mail,
  Send,
  CheckCircle2,
} from 'lucide-react';

/* Inline SVG social icons (brand icons removed from lucide-react v1+) */
function SocialIcon({ d, label }: { d: string; label: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-label={label}>
      <path d={d} />
    </svg>
  );
}

const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com', d: 'M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4' },
  { label: 'Twitter / X', href: 'https://twitter.com', d: 'M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z' },
  { label: 'LinkedIn', href: 'https://linkedin.com', d: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z' },
  { label: 'Dribbble', href: 'https://dribbble.com', d: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 0c2.8 4.5 4 9.2 4 14M12 2c-2.8 4.5-4 9.2-4 14M2.5 9h19M2.5 15h19' },
  { label: 'Instagram', href: 'https://instagram.com', d: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2z' },
  { label: 'Behance', href: 'https://behance.net', d: 'M1 5h7a3 3 0 0 1 0 6H1V5zm0 6h8a3 3 0 0 1 0 6H1v-6zM15 5h6M15 12a5 5 0 1 0 10 0 5 5 0 0 0-10 0z' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 4000);
  };

  return (
    <footer className="relative bg-bg-primary text-text-primary pt-12 pb-8 overflow-hidden">
      {/* Top Border Glow Separator */}
      <div className="section-separator absolute top-0 left-0 right-0" />

      {/* Ambient Aurora Glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: '0%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 900,
          height: 500,
          background: 'radial-gradient(ellipse at 50% 100%, rgba(124,58,237,0.1) 0%, rgba(37,99,235,0.05) 50%, transparent 70%)',
          filter: 'blur(100px)',
        }}
      />

      <div className="container-custom relative z-10">

        {/* ─── 1. EXECUTIVE NEWSLETTER DIGEST BAND ─── */}
        <div
          className="p-6 sm:p-8 lg:p-10 rounded-3xl bg-gradient-to-r from-bg-tertiary via-bg-secondary to-bg-tertiary border border-white/[0.08] backdrop-blur-2xl shadow-2xl relative overflow-hidden"
          style={{ marginBottom: '64px' }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-6 space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 text-[10px] font-mono font-bold">
                <Mail className="w-3 h-3 text-purple-400" />
                <span>EXECUTIVE INTEL DIGEST</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight">
                Subscribe to Spatial Engineering Briefings
              </h3>
              <p className="text-text-secondary text-xs sm:text-sm font-sans">
                Join 14,000+ C-suite executives and design leaders receiving our monthly insights on spatial UX, web performance, and edge architecture.
              </p>
            </div>

            <div className="lg:col-span-6">
              {subscribed ? (
                <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Subscription Confirmed. Welcome to Executive Intel.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your executive email..."
                    className="flex-1 px-4 py-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-purple-500/60 transition-all"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider text-white shadow-xl transition-all shrink-0 group"
                    style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #2563eb 100%)' }}
                  >
                    <span>Subscribe</span>
                    <Send className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* ─── 2. PREMIUM MULTI-COLUMN NAVIGATION LAYOUT ─── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 pb-10 border-b border-white/[0.06] relative z-10">

          {/* COLUMN 1: AGENCY BRAND & MISSION (4 COLS) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center text-white font-extrabold text-sm shadow-lg shadow-purple-500/30">
                N
              </div>
              <span className="font-display font-extrabold text-xl text-white tracking-tight">ZYSTRIX</span>
            </div>

            <p className="text-text-secondary text-xs sm:text-sm leading-relaxed font-sans pr-4">
              ZYSTRIX Digital Architects is an Awwwards-winning global digital agency crafting bespoke spatial websites, edge software applications, and high-converting revenue engines.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 text-[10px] font-mono text-purple-300">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Awwwards Agency of the Year 2026 Candidate</span>
            </div>

            {/* Social Icons */}
            <div className="pt-2">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block mb-3">Connect With Us</span>
              <div className="flex items-center gap-2.5 flex-wrap">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-purple-500/50 hover:bg-purple-500/10 transition-all duration-300"
                  >
                    <SocialIcon d={social.d} label={social.label} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* COLUMN 2: QUICK LINKS (2 COLS) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-widest">Navigation</h4>
            <ul className="space-y-2.5 text-xs text-text-secondary">
              {[
                { name: 'About Zystrix', href: '#about' },
                { name: 'Capabilities', href: '#services' },
                { name: 'Product Platforms', href: '#products' },
                { name: 'Case Studies', href: '#portfolio' },
                { name: '8-Step Process', href: '#process' },
                { name: 'Pricing Tiers', href: '#pricing' },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="hover:text-purple-300 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: SERVICES (2 COLS) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-widest">Services</h4>
            <ul className="space-y-2.5 text-xs text-text-secondary">
              {[
                'Website Design',
                'Website Redesign',
                'Responsive Development',
                'Hosting Infrastructure',
                'Digital Marketing',
                'QR Code Solutions',
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="hover:text-purple-300 transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: PRODUCTS (2 COLS) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-widest">Platforms</h4>
            <ul className="space-y-2.5 text-xs text-text-secondary">
              {[
                'ZYSTRIX Matrix QR™',
                'ZYSTRIX CloudEdge™',
                'ZYSTRIX GrowthPulse™',
                'Cybernetic AI Engine',
                'Design System V4',
              ].map((product) => (
                <li key={product}>
                  <a
                    href="#products"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector('#products')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="hover:text-purple-300 transition-colors"
                  >
                    {product}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 5: CONTACT & HQ (2 COLS) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-widest">Global HQ</h4>
            <div className="space-y-2 text-xs text-text-secondary font-sans">
              <p className="text-white font-medium">New York Headquarters</p>
              <p>757 Fifth Avenue, 32nd Floor</p>
              <p>New York, NY 10022</p>
              <p className="pt-2 text-purple-300 font-mono font-bold">+1 (800) 888-ZYSTRIX</p>
              <p className="text-slate-400 font-mono">hello@zystrix.digital</p>
            </div>
          </div>

        </div>

        {/* ─── 3. BOTTOM COPYRIGHT & LEGAL BAND ─── */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <p>© 2026 ZYSTRIX Digital Architects Inc. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <a href="/privacy" className="hover:text-purple-300 transition-colors">Privacy Policy</a>
            <a href="/terms" className="hover:text-purple-300 transition-colors">Terms of Service</a>
            <span className="text-slate-600">|</span>
            <span className="text-emerald-400/80">99.99% SLA SLA Verified</span>
          </div>
        </div>

      </div>

      {/* ─── 4. FLOATING BACK-TO-TOP BUTTON ─── */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full glass border border-purple-500/40 text-purple-300 hover:text-white hover:bg-purple-600 flex items-center justify-center shadow-2xl shadow-purple-500/30 transition-all duration-300 hover:scale-110"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </footer>
  );
}
