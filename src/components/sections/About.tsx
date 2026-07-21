import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Zap, Target } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionTitle from '../ui/SectionTitle';
import ScrollReveal from '../ui/ScrollReveal';

gsap.registerPlugin(ScrollTrigger);

const highlights = [
  { icon: Award, value: '12+', label: 'Years of Excellence', color: 'rgba(168,85,247,0.12)', border: 'rgba(168,85,247,0.25)', text: '#c084fc' },
  { icon: Users, value: '350+', label: 'Projects Delivered', color: 'rgba(59,130,246,0.12)', border: 'rgba(59,130,246,0.25)', text: '#60a5fa' },
  { icon: Zap, value: '98%', label: 'Client Satisfaction', color: 'rgba(245,158,11,0.12)', border: 'rgba(245,158,11,0.25)', text: '#fbbf24' },
  { icon: Target, value: '50+', label: 'Team Members', color: 'rgba(16,185,129,0.12)', border: 'rgba(16,185,129,0.25)', text: '#34d399' },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-image-wrapper',
        { scale: 0.95, opacity: 0.7 },
        {
          scale: 1,
          opacity: 1,
          scrollTrigger: {
            trigger: '.about-image-wrapper',
            start: 'top 85%',
            end: 'top 40%',
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="section-padding relative overflow-hidden">
      <div className="section-separator absolute top-0 left-0 right-0" />
      <div className="absolute inset-0 bg-radial pointer-events-none opacity-30" />

      <div className="container-custom relative z-10">
        <SectionTitle
          label="About Us"
          title="We Build Digital Products That Matter"
          description="We are a collective of designers, engineers, and strategists passionate about creating premium digital experiences."
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mt-12">
          {/* Image / Artwork Side */}
          <ScrollReveal direction="left">
            <div className="about-image-wrapper relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/[0.08] shadow-2xl shadow-purple-500/10">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-bg-tertiary to-blue-900/30" />
                <div className="absolute inset-0 bg-grid opacity-20" />
                
                {/* Abstract artwork pattern */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-48 h-48 md:w-60 md:h-60">
                    <div className="absolute inset-0 rounded-full border border-purple-500/30 animate-[spin_25s_linear_infinite]" />
                    <div className="absolute inset-4 rounded-full border border-blue-500/20 animate-[spin_18s_linear_infinite_reverse]" />
                    <div className="absolute inset-8 rounded-full border border-cyan-500/15 animate-[spin_30s_linear_infinite]" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-4xl md:text-5xl font-display font-extrabold text-white/90 tracking-tight">N.</span>
                    </div>
                  </div>
                </div>

                {/* Floating Badges */}
                <motion.div
                  animate={{ y: [-6, 6, -6] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-6 right-6 px-3.5 py-2 rounded-xl glass border border-purple-500/30 text-xs text-purple-300 font-mono font-semibold shadow-lg"
                >
                  ✦ Award-Winning Agency
                </motion.div>
                <motion.div
                  animate={{ y: [6, -6, 6] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute bottom-6 left-6 px-3.5 py-2 rounded-xl glass border border-blue-500/30 text-xs text-blue-300 font-mono font-semibold shadow-lg"
                >
                  Est. 2014 · San Francisco
                </motion.div>
              </div>

              {/* Decorative Frame Glow */}
              <div className="absolute -z-10 -bottom-4 -right-4 w-full h-full rounded-2xl border border-purple-500/20 pointer-events-none" />
            </div>
          </ScrollReveal>

          {/* Content Side */}
          <div className="space-y-6">
            <ScrollReveal direction="right">
              <h3 className="text-2xl md:text-3xl font-display font-bold leading-tight tracking-tight text-text-primary">
                Pushing the boundaries of{' '}
                <span className="gradient-text">digital craftsmanship</span>
              </h3>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.1}>
              <p className="text-text-secondary text-sm md:text-base leading-relaxed">
                Founded in 2014, ZYSTRIX has grown into an international digital architecture studio. We believe that world-class design is not merely aesthetic — it is a precise strategic vehicle that scales authority and accelerates growth.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.2}>
              <p className="text-text-secondary text-sm md:text-base leading-relaxed">
                Every project is treated as an original masterpiece. Our multidisciplinary studio combines human strategic vision with AI-assisted software engineering to deliver products that redefine markets.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.3}>
              <div className="grid grid-cols-2 gap-4 pt-4">
                {highlights.map((item) => (
                  <div key={item.label} className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-purple-500/30 transition-colors group">
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center mb-3 group-hover:scale-105 transition-transform"
                      style={{ background: item.color, border: `1px solid ${item.border}` }}
                    >
                      <item.icon className="w-4 h-4" style={{ color: item.text }} />
                    </div>
                    <p className="text-xl md:text-2xl font-display font-bold text-text-primary">{item.value}</p>
                    <p className="text-[11px] font-mono text-text-muted mt-0.5">{item.label}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
