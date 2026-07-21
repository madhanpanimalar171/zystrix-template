import { Globe, Share2, MessageCircle } from 'lucide-react';
import { team } from '../../data/team';
import SectionTitle from '../ui/SectionTitle';
import ScrollReveal from '../ui/ScrollReveal';

export default function Team() {
  return (
    <section id="team" className="section-padding relative overflow-hidden bg-bg-secondary/40">
      <div className="container-custom relative z-10">
        <SectionTitle
          label="Our Team"
          title="Meet the Visionaries Behind the Work"
          gradientText="Visionaries Behind the Work"
          description="A world-class team of designers, engineers, and digital architects dedicated to extraordinary craftsmanship."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <ScrollReveal key={member.id} delay={index * 0.08} direction="up">
              <div className="glass-card p-8 group relative flex flex-col justify-between h-full border border-border-light hover:border-purple-500/40">
                <div>
                  {/* Avatar Placeholder */}
                  <div className="relative mb-6">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center text-white text-xl font-display font-bold shadow-lg shadow-purple-500/20 group-hover:scale-105 transition-transform duration-300">
                      {member.initials}
                    </div>
                    <div className="absolute top-0 left-0 w-20 h-20 rounded-2xl bg-purple-500/20 blur-xl group-hover:bg-purple-500/40 transition-colors pointer-events-none" />
                  </div>

                  {/* Info */}
                  <h3 className="text-xl font-display font-bold group-hover:text-purple-300 transition-colors mb-1 truncate">
                    {member.name}
                  </h3>
                  <p className="text-xs font-mono uppercase tracking-wider text-purple-400 mb-4 block">
                    {member.role}
                  </p>
                  <p className="text-text-secondary text-sm leading-relaxed mb-6">
                    {member.bio}
                  </p>
                </div>

                {/* Social links */}
                <div className="flex items-center gap-3 pt-6 border-t border-border-light/60 mt-auto">
                  <a
                    href="#"
                    aria-label={`${member.name} Portfolio`}
                    className="w-9 h-9 rounded-lg border border-border-light flex items-center justify-center text-text-muted hover:text-purple-400 hover:border-purple-500/30 hover:bg-purple-500/10 transition-all"
                  >
                    <Globe className="w-4 h-4" />
                  </a>
                  <a
                    href="#"
                    aria-label={`${member.name} Connect`}
                    className="w-9 h-9 rounded-lg border border-border-light flex items-center justify-center text-text-muted hover:text-purple-400 hover:border-purple-500/30 hover:bg-purple-500/10 transition-all"
                  >
                    <Share2 className="w-4 h-4" />
                  </a>
                  <a
                    href="#"
                    aria-label={`${member.name} Contact`}
                    className="w-9 h-9 rounded-lg border border-border-light flex items-center justify-center text-text-muted hover:text-purple-400 hover:border-purple-500/30 hover:bg-purple-500/10 transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
