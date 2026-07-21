import { ArrowUpRight, Clock, BookOpen } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import ScrollReveal from '../ui/ScrollReveal';

const JOURNAL_ARTICLES = [
  {
    id: 'spatial-ux-2026',
    category: 'Design Engineering',
    date: 'July 18, 2026',
    readTime: '6 min read',
    title: 'Spatial Web Architecture & High-Converting Dark Aesthetics',
    excerpt: 'How leading digital agencies use spatial depth, micro-interactions, and 60 FPS motion to increase client conversion rates by over 300%.',
    image: '/assets/showcase/fintech.webp',
    author: 'Alexander Vance',
  },
  {
    id: 'sub-second-edge-speed',
    category: 'Edge Infrastructure',
    date: 'July 10, 2026',
    readTime: '8 min read',
    title: 'Achieving Sub-100ms Global Speed with React 18 & Edge CDN',
    excerpt: 'A technical breakdown of serverless multi-region routing, Core Web Vitals optimization, and zero-downtime deployment pipelines.',
    image: '/assets/showcase/saas.webp',
    author: 'Elena Rostova',
  },
  {
    id: 'conversion-design-psychology',
    category: 'Brand Strategy',
    date: 'June 28, 2026',
    readTime: '5 min read',
    title: 'The Psychology of High-Ticket Brand Authority & Trust',
    excerpt: 'Why minimalist typography, generous whitespace, and luxury product presentation out-convert noisy, feature-stuffed interfaces.',
    image: '/assets/showcase/ecommerce.webp',
    author: 'Marcus Sterling',
  },
];

export default function Blog() {
  return (
    <section id="blog" className="section-padding relative overflow-hidden bg-bg-primary">
      <div className="section-separator absolute top-0 left-0 right-0" />

      <div className="container-custom relative z-10">
        <SectionTitle
          label="Insights & Research"
          title="Executive Design & Engineering Journal"
          gradientText="Engineering Journal"
          description="Thought leadership, spatial design studies, and technical performance breakdowns from our creative engineering teams."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {JOURNAL_ARTICLES.map((post, i) => (
            <ScrollReveal key={post.id} delay={i * 0.1}>
              <div className="group rounded-3xl p-6 bg-bg-card/70 border border-white/[0.08] backdrop-blur-xl flex flex-col justify-between h-full hover:border-purple-500/40 transition-all duration-500 shadow-2xl hover:-translate-y-2">
                <div>
                  {/* Article Category & Time */}
                  <div className="flex items-center justify-between text-xs text-text-muted mb-4">
                    <span className="px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 font-mono text-[10px] font-bold">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
                      <Clock className="w-3 h-3 text-purple-400" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  {/* High-Resolution Article Preview Thumbnail */}
                  <div className="aspect-[16/10] rounded-2xl overflow-hidden mb-6 relative border border-white/[0.08] bg-bg-secondary">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                  </div>

                  {/* Title & Excerpt */}
                  <h3 className="text-lg sm:text-xl font-display font-bold text-white mb-3 group-hover:text-purple-300 transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-text-secondary text-xs sm:text-sm leading-relaxed mb-6 font-sans">
                    {post.excerpt}
                  </p>
                </div>

                {/* Author & Read Link */}
                <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-3.5 h-3.5 text-purple-400" />
                    <span className="text-[11px] font-mono text-slate-300">{post.author}</span>
                  </div>

                  <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 group-hover:bg-purple-500 group-hover:text-white group-hover:border-purple-400 transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
