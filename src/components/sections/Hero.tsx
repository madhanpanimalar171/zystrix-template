import { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Phone,
  MessageCircle,
  Mail,
  Sparkles,
  ChevronDown,
} from 'lucide-react';
import gsap from 'gsap';

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const CONTACT_CARDS = [
  {
    id: 'call',
    icon: Phone,
    label: 'Call Direct',
    value: '+1 (800) 555-6398',
    sub: 'Mon–Fri · 9am–6pm PST',
    href: 'tel:+18005556398',
    accent: '#a855f7',
    glow: 'rgba(168,85,247,0.35)',
    border: 'rgba(168,85,247,0.3)',
    bg: 'rgba(168,85,247,0.08)',
  },
  {
    id: 'whatsapp',
    icon: MessageCircle,
    label: 'WhatsApp 24/7',
    value: 'Instant Response',
    sub: 'Always available',
    href: 'https://wa.me/15551234567',
    accent: '#10b981',
    glow: 'rgba(16,185,129,0.35)',
    border: 'rgba(16,185,129,0.3)',
    bg: 'rgba(16,185,129,0.08)',
  },
  {
    id: 'email',
    icon: Mail,
    label: 'Direct Email',
    value: 'hello@zystrix.digital',
    sub: 'Reply within 2 hours',
    href: 'mailto:hello@zystrix.digital',
    accent: '#38bdf8',
    glow: 'rgba(56,189,248,0.35)',
    border: 'rgba(56,189,248,0.3)',
    bg: 'rgba(56,189,248,0.08)',
  },
];

const BRAND_LOGOS = [
  { name: 'Stripe', weight: 'font-bold tracking-tight' },
  { name: 'Apple', weight: 'font-semibold tracking-widest' },
  { name: 'Framer', weight: 'font-bold tracking-tight' },
  { name: 'Vercel', weight: 'font-extrabold tracking-widest uppercase text-[10px]' },
  { name: 'Linear', weight: 'font-medium tracking-wide' },
];

/* ─────────────────────────────────────────
   HERO VISUAL — Single cinematic composition
───────────────────────────────────────── */
function HeroVisual({ mouseX, mouseY }: { mouseX: number; mouseY: number }) {
  return (
    <div
      className="relative w-full select-none"
      style={{
        transform: `perspective(1400px) rotateX(${mouseY * -3}deg) rotateY(${mouseX * 3}deg)`,
        transition: 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      }}
    >
      {/* Outer ambient glow */}
      <div
        className="absolute -inset-8 rounded-full pointer-events-none opacity-60"
        style={{
          background:
            'radial-gradient(ellipse at 55% 45%, rgba(124,58,237,0.4) 0%, rgba(37,99,235,0.25) 35%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* ── MAIN STAGE: SAFARI BROWSER SHOWCASE ── */}
      <div
        className="relative rounded-[24px] md:rounded-[28px] overflow-hidden"
        style={{
          background: 'linear-gradient(145deg, rgba(16,16,36,0.95) 0%, rgba(10,10,22,0.98) 100%)',
          border: '1px solid rgba(124,58,237,0.25)',
          boxShadow:
            '0 0 0 1px rgba(255,255,255,0.06), 0 35px 70px rgba(0,0,0,0.7), 0 0 50px rgba(124,58,237,0.15)',
          backdropFilter: 'blur(24px)',
        }}
      >
        {/* Stage header bar */}
        <div
          className="flex items-center justify-between px-4 sm:px-5 py-3"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', background: 'var(--color-bg-tertiary)' }}
        >
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div
            className="flex items-center gap-2 px-3 py-0.5 rounded-full text-[10px] font-mono"
            style={{
              background: 'rgba(124,58,237,0.12)',
              border: '1px solid rgba(124,58,237,0.25)',
              color: '#c4b5fd',
            }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            https://zystrix.digital/work/fintech-luxury
          </div>
          <div className="flex items-center gap-1.5 opacity-60">
            <span className="text-[9px] font-mono text-purple-300 font-bold">AWWWARDS SITE OF THE DAY</span>
          </div>
        </div>

        {/* Photorealistic Client Work Showcase Image */}
        <div className="relative aspect-[16/10] overflow-hidden bg-bg-tertiary">
          <img
            src="/assets/showcase/fintech.webp"
            alt="ZYSTRIX Agency Featured Work"
            className="w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-tertiary/60 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Stage footer bar */}
        <div
          className="flex items-center justify-between px-5 py-2.5"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)', background: 'var(--color-bg-tertiary)' }}
        >
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[9px] font-mono text-white/50 tracking-wider">FEATURED CASE STUDY · FINTECH ENTERPRISE</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[9px] font-mono text-purple-300 font-bold">+340% CONVERSION LIFT</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   FLOATING CONTACT CARD
───────────────────────────────────────── */
function FloatingContactCard({
  card,
  delay,
  style,
}: {
  card: (typeof CONTACT_CARDS)[0];
  delay: number;
  style?: React.CSSProperties;
}) {
  const Icon = card.icon;
  return (
    <motion.a
      href={card.href}
      target={card.href.startsWith('http') ? '_blank' : undefined}
      rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
      initial={{ opacity: 0, y: 16, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -3, scale: 1.02 }}
      className="flex items-center gap-3 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl sm:rounded-2xl cursor-pointer transition-all"
      style={{
        background: card.bg,
        border: `1px solid ${card.border}`,
        boxShadow: `0 8px 24px rgba(0,0,0,0.3), 0 0 16px ${card.glow}`,
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        ...style,
      }}
    >
      <div
        className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0"
        style={{
          background: `linear-gradient(135deg, ${card.accent}33, ${card.accent}22)`,
          border: `1px solid ${card.border}`,
        }}
      >
        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" style={{ color: card.accent }} />
      </div>
      <div className="min-w-0">
        <p className="text-[9px] sm:text-[10px] font-mono font-semibold uppercase tracking-widest truncate" style={{ color: card.accent + 'cc' }}>
          {card.label}
        </p>
        <p className="text-xs sm:text-[13px] font-semibold text-white leading-tight truncate">{card.value}</p>
        <p className="text-[9px] sm:text-[10px] text-white/40 font-mono hidden sm:block truncate">{card.sub}</p>
      </div>
    </motion.a>
  );
}

/* ─────────────────────────────────────────
   MAIN HERO
───────────────────────────────────────── */
export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const [mouseXY, setMouseXY] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    setMouseXY({ x, y });
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  const blob1Ref = useRef<HTMLDivElement>(null);
  const blob2Ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (blob1Ref.current) {
      gsap.to(blob1Ref.current, {
        x: mouseXY.x * 30,
        y: mouseXY.y * 20,
        duration: 1.8,
        ease: 'power2.out',
      });
    }
    if (blob2Ref.current) {
      gsap.to(blob2Ref.current, {
        x: mouseXY.x * -25,
        y: mouseXY.y * -15,
        duration: 2.2,
        ease: 'power2.out',
      });
    }
  }, [mouseXY]);

  const stagger = (i: number) => ({ delay: 0.1 + i * 0.08 });

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative overflow-hidden"
      style={{
        background: 'var(--color-bg-primary)',
        paddingTop: 'clamp(120px, 12vw, 180px)',
        paddingBottom: 'clamp(60px, 6vw, 100px)',
      }}
    >
      {/* Fine grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(124,58,237,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.04) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Noise grain */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.35]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.15'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Aurora blob 1 */}
      <div
        ref={blob1Ref}
        className="absolute pointer-events-none"
        style={{
          top: '-5%',
          left: '-5%',
          width: 'clamp(400px, 50vw, 700px)',
          height: 'clamp(400px, 50vw, 700px)',
          background: 'radial-gradient(circle, rgba(124,58,237,0.4) 0%, rgba(109,40,217,0.25) 30%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(80px)',
        }}
      />

      {/* Aurora blob 2 */}
      <div
        ref={blob2Ref}
        className="absolute pointer-events-none"
        style={{
          top: '10%',
          right: '-10%',
          width: 'clamp(400px, 45vw, 650px)',
          height: 'clamp(400px, 45vw, 650px)',
          background: 'radial-gradient(circle, rgba(37,99,235,0.35) 0%, rgba(6,182,212,0.2) 30%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(90px)',
        }}
      />

      {/* Bottom depth layer */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{
          height: 200,
          background: 'linear-gradient(to top, rgba(5,5,7,0.9) 0%, transparent 100%)',
        }}
      />

      {/* ══════════════════════════════════════
          MAIN CONTENT
      ══════════════════════════════════════ */}
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-11 gap-10 lg:gap-14 items-center">

          {/* ════════════════════════════════
              LEFT TEXT COLUMN (45% Desktop)
          ════════════════════════════════ */}
          <div className="lg:col-span-5 flex flex-col gap-6 sm:gap-7">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={stagger(0)}
            >
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full"
                style={{
                  background: 'rgba(124,58,237,0.08)',
                  border: '1px solid rgba(124,58,237,0.25)',
                  boxShadow: '0 0 16px rgba(124,58,237,0.08)',
                }}
              >
                <Sparkles className="w-3 h-3 text-purple-400" />
                <span
                  className="text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] uppercase"
                  style={{ color: '#c4b5fd' }}
                >
                  Award-Winning Digital Agency
                </span>
              </div>
            </motion.div>

            {/* Headline — Maximum 2 lines */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={stagger(1)}
            >
              <h1
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 800,
                  lineHeight: 1.06,
                  letterSpacing: '-0.03em',
                  fontSize: 'clamp(34px, 4.8vw, 62px)',
                  color: '#f8fafc',
                }}
              >
                Websites Built
                <br />
                <span
                  style={{
                    background: 'linear-gradient(135deg, #c4b5fd 0%, #818cf8 35%, #38bdf8 70%, #c4b5fd 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    backgroundSize: '200% 200%',
                    animation: 'gradient-shift 5s ease infinite',
                  }}
                >
                  For The Future.
                </span>
              </h1>
            </motion.div>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={stagger(2)}
              style={{
                fontSize: 'clamp(14px, 1.2vw, 17px)',
                lineHeight: 1.7,
                color: '#94a3b8',
                maxWidth: 440,
                fontWeight: 400,
              }}
            >
              We engineer luxury digital experiences that convert visitors into
              clients — combining master-level design with AI-powered development.
            </motion.p>

            {/* Primary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={stagger(3)}
              className="flex flex-wrap items-center gap-3"
            >
              {/* Primary — gradient pill */}
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="group relative inline-flex items-center gap-2 overflow-hidden px-6 py-3.5 sm:px-7 sm:py-3.5 rounded-xl font-bold text-xs sm:text-sm text-white shadow-lg shadow-purple-500/30 hover:shadow-purple-500/45 transition-all text-decoration-none whitespace-nowrap"
                style={{
                  background: 'linear-gradient(135deg, #7c3aed 0%, #2563eb 60%, #0891b2 100%)',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              {/* Secondary — ghost glass */}
              <a
                href="#portfolio"
                onClick={(e) => { e.preventDefault(); document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-xs sm:text-sm text-slate-200 glass border border-white/10 hover:border-purple-500/40 hover:text-purple-300 transition-all text-decoration-none whitespace-nowrap"
              >
                View Our Work
              </a>
            </motion.div>

            {/* Quick contact links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={stagger(4)}
              className="flex items-center gap-4 flex-wrap"
            >
              <a
                href="tel:+18005556398"
                className="flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-purple-300 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-purple-400" />
                <span>+1 (800) 555-6398</span>
              </a>
              <div className="w-px h-3 bg-white/10 hidden sm:block" />
              <a
                href="https://wa.me/15551234567"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-emerald-300 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>WhatsApp Chat</span>
              </a>
            </motion.div>

            {/* Client trust strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="pt-2 border-t border-white/[0.06]"
            >
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-500 mb-2.5">
                Setting the standard with
              </p>
              <div className="flex items-center gap-5 sm:gap-6 flex-wrap opacity-60">
                {BRAND_LOGOS.map((b) => (
                  <span
                    key={b.name}
                    className={`text-xs ${b.weight} text-slate-400 tracking-wider`}
                  >
                    {b.name}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ════════════════════════════════
              RIGHT VISUAL COLUMN (55% Desktop)
          ════════════════════════════════ */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative mx-auto max-w-lg lg:max-w-none"
            >
              <HeroVisual mouseX={mouseXY.x} mouseY={mouseXY.y} />

              {/* 3 Floating Glass Cards (Desktop positioning) */}
              <div className="hidden lg:block">
                <div className="absolute -top-5 -left-6 z-20">
                  <FloatingContactCard card={CONTACT_CARDS[0]} delay={0.6} />
                </div>
                <div className="absolute -bottom-5 -right-4 z-20">
                  <FloatingContactCard card={CONTACT_CARDS[1]} delay={0.75} />
                </div>
                <div className="absolute top-1/2 -right-8 -translate-y-1/2 z-20">
                  <FloatingContactCard card={CONTACT_CARDS[2]} delay={0.9} />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Mobile / Tablet Floating Contact Cards */}
        <div className="lg:hidden mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {CONTACT_CARDS.map((card, i) => (
            <FloatingContactCard key={card.id} card={card} delay={0.4 + i * 0.1} />
          ))}
        </div>
      </div>

      {/* ══ SCROLL INDICATOR ══ */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="relative z-10 flex flex-col items-center justify-center cursor-pointer mt-10 sm:mt-14"
        onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-slate-600 mb-2">
          Scroll to discover
        </span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1"
        >
          <div className="w-[1px] h-8 bg-gradient-to-b from-transparent via-purple-500/50 to-transparent" />
          <ChevronDown className="w-3.5 h-3.5 text-purple-500/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
