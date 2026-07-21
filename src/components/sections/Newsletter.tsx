import { useState } from 'react';
import type { FormEvent } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import ScrollReveal from '../ui/ScrollReveal';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="container-custom relative z-10 max-w-4xl">
        <ScrollReveal>
          <div className="glow-card p-8 md:p-12 text-center relative overflow-hidden">
            {/* Background glowing orb */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/15 rounded-full blur-[120px] pointer-events-none" />

            <div className="relative z-10">
              <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-[0.2em] uppercase rounded-full bg-accent-light border border-border text-purple-400 mb-6">
                Stay Ahead of Design Trends
              </span>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-4">
                Subscribe to <span className="gradient-text">ZYSTRIX Digest</span>
              </h2>

              <p className="text-text-secondary text-base md:text-lg max-w-xl mx-auto mb-8">
                Get our bi-weekly newsletter covering web design trends, UX strategies, high-performance code, and exclusive agency insights.
              </p>

              {submitted ? (
                <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/30 inline-flex items-center gap-3 text-purple-300">
                  <CheckCircle2 className="w-5 h-5 text-purple-400 shrink-0" />
                  <span>Thank you for subscribing! Check your inbox for confirmation.</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-5 py-4 rounded-xl glass border border-border-light focus:border-purple-500 focus:outline-none text-text-primary placeholder:text-text-muted text-sm transition-all"
                  />
                  <button type="submit" className="btn-primary shrink-0 w-full sm:w-auto py-4 px-6 justify-center">
                    <span>Subscribe</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}

              <p className="text-xs text-text-muted mt-4">
                No spam ever. Unsubscribe at any time with one click.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
