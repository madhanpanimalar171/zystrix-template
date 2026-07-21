import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  ArrowUpRight,
  Lock,
  Building2,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { projects, portfolioCategories, type PortfolioProject } from '../../data/portfolio';
import SectionTitle from '../ui/SectionTitle';
import ScrollReveal from '../ui/ScrollReveal';

/* ─────────────────────────────────────────
   AWWWARDS-GRADE CLIENT PROJECT SHOWCASE CARD
───────────────────────────────────────── */
function ProjectShowcaseCard({ project }: { project: PortfolioProject }) {

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      className="group relative rounded-3xl p-6 sm:p-8 lg:p-10 bg-bg-card/70 border border-white/[0.08] backdrop-blur-xl flex flex-col justify-between overflow-hidden shadow-2xl hover:border-purple-500/40 transition-all duration-500"
    >
      {/* Background Hover Aura Glow */}
      <div className="absolute -inset-4 bg-gradient-to-r from-purple-600/10 via-blue-600/10 to-cyan-500/10 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

      <div>
        {/* Top Header Row: Client Name, Industry & Year */}
        <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/[0.06] mb-6 relative z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-600/20 border border-purple-500/30 flex items-center justify-center text-purple-300 shrink-0">
              <Building2 className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white font-display leading-tight">{project.clientName}</h4>
              <p className="text-[10px] font-mono text-purple-300/80">{project.industry}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-purple-300 text-[10px] font-mono">
              {project.year}
            </span>
            <div className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-white group-hover:bg-purple-500 group-hover:scale-110 transition-all duration-300">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* ─── DUAL DEVICE MOCKUP SHOWCASE ─── */}
        <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-8 bg-bg-secondary border border-white/[0.08] group-hover:border-purple-500/30 transition-all">
          {/* Safari Browser Frame (Desktop Viewport) */}
          <div className="w-full h-full flex flex-col">
            <div className="flex items-center justify-between px-3 py-2 bg-bg-tertiary border-b border-white/[0.06]">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-[#ff5f57]" />
                <div className="w-2 h-2 rounded-full bg-[#febc2e]" />
                <div className="w-2 h-2 rounded-full bg-[#28c840]" />
              </div>
              <div className="flex items-center gap-1 text-[8px] font-mono text-slate-400">
                <Lock className="w-2 h-2 text-emerald-400" />
                <span>zystrix.digital/case-study/{project.id}</span>
              </div>
              <span className="text-[8px] font-mono text-purple-300 font-bold">{project.category}</span>
            </div>

            <div className="relative flex-1 overflow-hidden">
              <img
                src={project.desktopImage}
                alt={`${project.clientName} Desktop Preview`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Floating Mobile Smartphone Frame (Overlapping Bottom Right) */}
          <div className="absolute bottom-3 right-3 w-[85px] sm:w-[105px] rounded-xl overflow-hidden bg-bg-tertiary border border-purple-400/40 shadow-2xl z-20 group-hover:translate-y-1 group-hover:scale-105 transition-all duration-500">
            <div className="flex justify-center pt-1 pb-0.5 bg-bg-tertiary">
              <div className="w-5 h-0.5 rounded-full bg-white/20" />
            </div>
            <div className="aspect-[9/16] overflow-hidden">
              <img
                src={project.mobileImage}
                alt={`${project.clientName} Mobile Preview`}
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>

        {/* Project Title */}
        <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-4 group-hover:text-purple-300 transition-colors">
          {project.title}
        </h3>

        {/* Problem & Solution Accordion / Grid */}
        <div className="space-y-3 mb-6 font-sans">
          {/* Problem */}
          <div className="p-3.5 rounded-xl bg-rose-500/[0.04] border border-rose-500/20 text-xs">
            <div className="flex items-center gap-1.5 text-rose-300 font-mono font-bold text-[10px] uppercase mb-1">
              <AlertCircle className="w-3 h-3 text-rose-400" />
              <span>The Client Challenge</span>
            </div>
            <p className="text-text-secondary leading-relaxed">{project.problem}</p>
          </div>

          {/* Solution */}
          <div className="p-3.5 rounded-xl bg-purple-500/[0.04] border border-purple-500/20 text-xs">
            <div className="flex items-center gap-1.5 text-purple-300 font-mono font-bold text-[10px] uppercase mb-1">
              <CheckCircle2 className="w-3 h-3 text-purple-400" />
              <span>The ZYSTRIX Solution</span>
            </div>
            <p className="text-text-secondary leading-relaxed">{project.solution}</p>
          </div>
        </div>
      </div>

      <div>
        {/* Quantifiable Business Results Cards */}
        <div className="grid grid-cols-3 gap-2.5 pt-4 border-t border-white/[0.06] mb-6">
          {project.results.map((res, i) => (
            <div key={i} className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.06] text-center">
              <p className="text-base sm:text-lg font-display font-extrabold gradient-text">{res.metric}</p>
              <p className="text-[9px] font-mono text-text-muted mt-0.5 leading-tight">{res.label}</p>
            </div>
          ))}
        </div>

        {/* Bottom Tags & Case Study CTA Link */}
        <div className="flex items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            {project.tags.map((tag) => (
              <span key={tag} className="text-[10px] font-mono px-2.5 py-0.5 rounded-md bg-white/[0.03] text-purple-300/90 border border-purple-500/10">
                {tag}
              </span>
            ))}
          </div>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-400 hover:text-purple-300 transition-colors shrink-0 group/link"
          >
            <span>View Case Study</span>
            <ExternalLink className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────
   MAIN PORTFOLIO SECTION COMPONENT
───────────────────────────────────────── */
export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter((item) => item.category === selectedCategory);

  return (
    <section id="portfolio" className="section-padding relative overflow-hidden bg-bg-primary">
      <div className="section-separator absolute top-0 left-0 right-0" />
      <div className="container-custom relative z-10">
        <SectionTitle
          label="Awwwards Case Studies"
          title="Featured Client Transformations"
          gradientText="Client Transformations"
          description="Explore six real-world case studies demonstrating how our spatial design and edge technology drive measurable revenue scale."
        />

        {/* Category Filters */}
        <ScrollReveal>
          <div className="flex items-center justify-center gap-2.5 flex-wrap mb-16">
            {portfolioCategories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 border ${selectedCategory === category
                    ? 'bg-gradient-to-r from-purple-500 to-blue-600 text-white shadow-xl shadow-purple-500/20 scale-105 border-purple-500'
                    : 'glass text-text-secondary hover:text-text-primary hover:border-purple-500/30'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* 6 Client Projects Grid (2 columns on Desktop for large preview impact) */}
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <ProjectShowcaseCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
