import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Phone, ArrowRight } from 'lucide-react';
import { scrollToTarget } from '../../hooks/useSmoothScroll';
import { services } from '../../data/services';
import { products } from '../../data/products';

const navLinks = [
  { label: 'Home', href: '#hero' },
  {
    label: 'Services',
    href: '#services',
    children: services.map((s) => ({ label: s.title, href: '#services', description: s.description })),
  },
  {
    label: 'Products',
    href: '#products',
    children: products.map((p) => ({ label: p.title, href: '#products', description: p.tagline })),
  },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  isScrolled?: boolean;
}

export default function Navbar({ isScrolled: isScrolledProp }: NavbarProps) {
  const [isScrolledInternal, setIsScrolledInternal] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const isScrolled = isScrolledProp ?? isScrolledInternal;

  useEffect(() => {
    if (isScrolledProp !== undefined) return;
    const handleScroll = () => {
      setIsScrolledInternal(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isScrolledProp]);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileOpen]);

  const handleClick = (href: string) => {
    setIsMobileOpen(false);
    setActiveDropdown(null);
    scrollToTarget(href);
  };

  return (
    <div
      className={`w-full transition-all duration-500 backdrop-blur-2xl saturate-150 ${
        isScrolled
          ? 'bg-bg-primary/85 py-3.5 sm:py-4 border-b border-white/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(124,58,237,0.18)]'
          : 'bg-bg-primary/70 py-4.5 sm:py-5.5 border-b border-white/[0.05] shadow-[0_10px_30px_rgba(0,0,0,0.4)]'
      }`}
    >
      <div className="container-custom flex items-center justify-between gap-6">

        {/* ─── 1. PROMINENT LOGO (FAR LEFT) ─── */}
        <a
          href="#hero"
          onClick={(e) => { e.preventDefault(); handleClick('#hero'); }}
          className="relative z-10 flex items-center gap-3.5 group shrink-0"
        >
          <div className="relative">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-purple-500 via-blue-600 to-cyan-500 flex items-center justify-center shadow-xl shadow-purple-500/30 group-hover:shadow-purple-500/50 group-hover:scale-105 transition-all duration-300">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-white">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-500 opacity-0 group-hover:opacity-25 blur-md transition-opacity duration-300" />
          </div>

          <div className="flex flex-col">
            <span className="text-2xl font-display font-extrabold tracking-tight text-white group-hover:text-purple-300 transition-colors duration-300">
              ZYSTRIX<span className="text-purple-400">.</span>
            </span>
            <span className="text-[9.5px] font-mono uppercase tracking-[0.25em] text-slate-400 -mt-1 hidden sm:block">
              Digital Architects
            </span>
          </div>
        </a>

        {/* ─── 2. SPACIOUS CENTERED NAVIGATION (MIDDLE WITH GENEROUSE GAPS) ─── */}
        <nav ref={navRef} className="hidden lg:flex items-center gap-7 xl:gap-11 mx-auto">
          {navLinks.map((link) => (
            <div
              key={link.label}
              className="relative"
              onMouseEnter={() => {
                link.children && setActiveDropdown(link.label);
                setHoveredLink(link.label);
              }}
              onMouseLeave={() => {
                setActiveDropdown(null);
                setHoveredLink(null);
              }}
            >
              <a
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleClick(link.href); }}
                className="relative flex items-center gap-1.5 px-3 py-2 text-sm font-semibold tracking-wide text-slate-300 hover:text-white transition-colors rounded-xl"
              >
                {hoveredLink === link.label && (
                  <motion.div
                    layoutId="navHoverPill"
                    className="absolute inset-0 rounded-xl bg-purple-500/15 border border-purple-500/30"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
                {link.children && (
                  <ChevronDown className={`w-3.5 h-3.5 opacity-60 relative z-10 transition-transform duration-200 ${activeDropdown === link.label ? 'rotate-180 text-purple-400' : ''}`} />
                )}
              </a>

              {/* Mega Dropdown */}
              <AnimatePresence>
                {link.children && activeDropdown === link.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 12, scale: 0.96 }}
                    transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-88 rounded-2xl bg-bg-tertiary/95 backdrop-blur-2xl p-2.5 shadow-2xl shadow-black/70 border border-white/[0.1] ring-1 ring-purple-500/20"
                  >
                    <div className="absolute -top-px left-1/2 -translate-x-1/2 w-24 h-[2px] bg-gradient-to-r from-transparent via-purple-500 to-transparent" />
                    
                    {link.children.map((child, idx) => (
                      <a
                        key={child.label + idx}
                        href={child.href}
                        onClick={(e) => { e.preventDefault(); handleClick(child.href); }}
                        className="flex flex-col gap-0.5 px-4 py-3 rounded-xl text-slate-300 hover:text-purple-300 hover:bg-purple-500/[0.12] transition-all group/item"
                      >
                        <span className="text-sm font-semibold group-hover/item:text-purple-300 transition-colors">{child.label}</span>
                        {'description' in child && (
                          <span className="text-[11px] font-mono text-slate-400 line-clamp-1">{child.description}</span>
                        )}
                      </a>
                    ))}
                    
                    <div className="mt-1 pt-2 border-t border-white/[0.06]">
                      <a
                        href="#contact"
                        onClick={(e) => { e.preventDefault(); handleClick('#contact'); }}
                        className="flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-semibold text-purple-400 hover:bg-purple-500/10 transition-all"
                      >
                        <span>View All {link.label}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        {/* ─── 3. UPGRADED LUXURY CTA BUTTON (FAR RIGHT) ─── */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); handleClick('#contact'); }}
            className="inline-flex items-center gap-2.5 text-xs uppercase font-bold tracking-wider px-7 py-3.5 rounded-full transition-all duration-300 group shadow-xl shadow-purple-500/30 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #7c3aed 0%, #2563eb 100%)',
              color: 'white',
            }}
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="flex lg:hidden items-center gap-3">
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="relative w-10 h-10 rounded-xl border border-white/[0.08] hover:border-purple-500/30 transition-all flex items-center justify-center bg-white/[0.02]"
            aria-label="Toggle menu"
          >
            <div className="relative w-4 h-3.5 flex flex-col justify-between">
              <motion.span
                animate={isMobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="block w-full h-[2px] bg-slate-200 rounded-full origin-left"
              />
              <motion.span
                animate={isMobileOpen ? { opacity: 0, x: 10 } : { opacity: 1, x: 0 }}
                className="block w-3/4 h-[2px] bg-slate-200 rounded-full"
              />
              <motion.span
                animate={isMobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="block w-full h-[2px] bg-slate-200 rounded-full origin-left"
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[99] lg:hidden"
          >
            <div className="absolute inset-0 bg-bg-primary/95 backdrop-blur-xl" />
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-bg-secondary/98 backdrop-blur-2xl border-l border-white/[0.08] p-8 pt-24 overflow-y-auto"
            >
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleClick(link.href); }}
                    className="flex items-center justify-between py-4 text-base font-semibold text-slate-200 hover:text-purple-300 transition-colors border-b border-white/[0.06]"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-4 h-4 opacity-40" />
                  </a>
                </motion.div>
              ))}

              <div className="mt-8 space-y-4">
                <a
                  href="tel:+18008886398"
                  className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl glass border border-white/[0.08] text-xs text-white font-semibold"
                >
                  <Phone className="w-4 h-4 text-purple-400" />
                  <span>Call +1 (800) 888-ZYSTRIX</span>
                </a>
                <a
                  href="#contact"
                  onClick={(e) => { e.preventDefault(); handleClick('#contact'); }}
                  className="btn-primary w-full justify-center text-xs uppercase font-bold tracking-wider py-4 rounded-full"
                >
                  <span>Start a Project</span>
                </a>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
