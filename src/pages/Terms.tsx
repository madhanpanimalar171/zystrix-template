import { Link } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';

export default function Terms() {
  return (
    <div className="min-h-screen bg-bg-primary py-20 px-4">
      <div className="container-custom max-w-4xl">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-purple-400 font-semibold mb-8 hover:text-purple-300 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <div className="glass-card p-8 md:p-12 space-y-8">
          <div className="flex items-center gap-4 border-b border-border-light pb-6">
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-3xl font-display font-bold">Terms of Service</h1>
              <p className="text-xs text-text-muted mt-1">Last Updated: July 2026</p>
            </div>
          </div>

          <div className="space-y-6 text-text-secondary text-sm md:text-base leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-xl font-display font-semibold text-text-primary">1. Agreement to Terms</h2>
              <p>
                By accessing or using the services provided by ZYSTRIX Studio, you agree to be bound by these Terms of Service. If you disagree with any part of these terms, you may not access our services or template assets.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-display font-semibold text-text-primary">2. Intellectual Property Rights</h2>
              <p>
                All digital assets, UI components, custom codebases, design systems, and brand graphics developed by ZYSTRIX Studio remain the sole intellectual property of ZYSTRIX Studio until final project payment and license transfer agreements are fully executed.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-display font-semibold text-text-primary">3. Scope of Work & Deliverables</h2>
              <p>
                Project scopes, milestones, revision limits, and completion schedules are strictly governed by individual Master Services Agreements (MSA) signed prior to project kickoff.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-display font-semibold text-text-primary">4. Limitation of Liability</h2>
              <p>
                ZYSTRIX Studio shall not be liable for any indirect, incidental, special, or consequential damages resulting from the use or inability to use our services, server outages beyond our direct control, or third-party API deprecations.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-display font-semibold text-text-primary">5. Governing Law</h2>
              <p>
                These terms shall be governed and construed in accordance with the laws of the State of California, United States, without regard to its conflict of law provisions.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
