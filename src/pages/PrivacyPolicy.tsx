import { Link } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';

export default function PrivacyPolicy() {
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
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-3xl font-display font-bold">Privacy Policy</h1>
              <p className="text-xs text-text-muted mt-1">Last Updated: July 2026</p>
            </div>
          </div>

          <div className="space-y-6 text-text-secondary text-sm md:text-base leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-xl font-display font-semibold text-text-primary">1. Information Collection</h2>
              <p>
                At ZYSTRIX Studio, we collect personal information that you provide to us directly when submitting forms, requesting project proposals, or subscribing to our newsletter. This information may include your name, email address, phone number, company name, and project specifications.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-display font-semibold text-text-primary">2. Use of Information</h2>
              <p>
                We use collected information exclusively to deliver, maintain, and optimize our digital services. This includes responding to your inquiries, providing tailored project estimates, sending industry updates via our newsletter (if opted-in), and improving website performance through analytical metrics.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-display font-semibold text-text-primary">3. Data Protection & Security</h2>
              <p>
                We implement bank-grade 256-bit SSL encryption, strict data access controls, and regular vulnerability audits to ensure your privacy is safeguarded against unauthorized access, disclosure, or alteration.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-display font-semibold text-text-primary">4. Cookies & Analytics</h2>
              <p>
                Our site uses essential and analytical cookies to personalize content and analyze user traffic patterns. You have full control over cookie permissions through our interactive cookie management banner.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-display font-semibold text-text-primary">5. Contact Privacy Team</h2>
              <p>
                For questions regarding your privacy rights or to request data erasure under GDPR/CCPA regulations, please contact our Compliance Officer at <a href="mailto:privacy@zystrix.digital" className="text-purple-400 underline">privacy@zystrix.digital</a>.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
