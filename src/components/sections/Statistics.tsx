import { useInView } from 'react-intersection-observer';
import AnimatedCounter from '../ui/AnimatedCounter';
import ScrollReveal from '../ui/ScrollReveal';

const stats = [
  { value: 350, suffix: '+', label: 'Projects Completed', description: 'Across tech, fintech, luxury, & enterprise sectors' },
  { value: 98, suffix: '%', label: 'Client Satisfaction', description: 'Based on post-delivery client reviews and NPS' },
  { value: 45, suffix: 'M+', label: 'End Users Reached', description: 'Through digital products built by our team' },
  { value: 18, suffix: '+', label: 'Awwwards & Honors', description: 'Recognized globally for UI/UX & Web development' },
];

export default function Statistics() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section className="section-padding relative overflow-hidden bg-gradient-to-b from-bg-primary via-bg-secondary/60 to-bg-primary border-y border-border-light">
      <div className="absolute inset-0 bg-radial pointer-events-none opacity-40" />

      <div ref={ref} className="container-custom relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <div className="glass-card p-8 text-center relative group hover:border-purple-500/40 transition-all">
                <div className="text-4xl md:text-5xl lg:text-6xl font-display font-bold gradient-text mb-3">
                  <AnimatedCounter end={stat.value} duration={2.2} inView={inView} />
                  <span>{stat.suffix}</span>
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">
                  {stat.label}
                </h3>
                <p className="text-xs text-text-muted leading-relaxed">
                  {stat.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
