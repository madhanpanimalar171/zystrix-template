import { useState } from 'react';
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Globe,
  ChevronDown,
} from 'lucide-react';

export default function TopContactBar() {
  const [langOpen, setLangOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState('EN ($ USD)');

  const languages = ['EN ($ USD)', 'EUR (€ EUR)', 'GBP (£ GBP)', 'JPY (¥ JPY)'];

  return (
    <div className="bg-bg-primary/90 backdrop-blur-xl border-b border-white/[0.04] text-[11px] py-1.5 px-4 relative z-[101]">
      <div className="container-custom flex flex-wrap items-center justify-between gap-3 text-text-muted">
        {/* Left Information Items */}
        <div className="flex items-center gap-6 flex-wrap">
          {/* Phone */}
          <a
            href="tel:+18005556398"
            className="flex items-center gap-1.5 hover:text-purple-300 transition-colors group font-mono"
          >
            <Phone className="w-3 h-3 text-purple-400 group-hover:scale-110 transition-transform shrink-0" />
            <span>+1 (800) 555-6398</span>
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/15551234567"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-emerald-300 transition-colors group font-mono"
          >
            <MessageCircle className="w-3 h-3 text-emerald-400 group-hover:scale-110 transition-transform shrink-0" />
            <span>WhatsApp 24/7</span>
          </a>

          {/* Email */}
          <a
            href="mailto:hello@zystrix.digital"
            className="flex items-center gap-1.5 hover:text-purple-300 transition-colors group hidden sm:flex font-mono"
          >
            <Mail className="w-3 h-3 text-purple-400 group-hover:scale-110 transition-transform shrink-0" />
            <span>hello@zystrix.digital</span>
          </a>

          {/* Office Address */}
          <div className="hidden lg:flex items-center gap-1.5 text-text-muted">
            <MapPin className="w-3 h-3 text-purple-400/70 shrink-0" />
            <span>San Francisco, CA</span>
          </div>

          {/* Working Hours */}
          <div className="hidden xl:flex items-center gap-1.5 text-text-muted">
            <Clock className="w-3 h-3 text-purple-400/70 shrink-0" />
            <span>Mon - Fri: 9am - 6pm PST</span>
          </div>
        </div>

        {/* Right Information & Controls */}
        <div className="flex items-center gap-4 shrink-0">
          {/* Live Status Indicator */}
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-text-secondary text-[10px] uppercase tracking-wider hidden xs:inline">
              Available Q3
            </span>
          </div>

          <div className="h-3 w-[1px] bg-white/[0.08]" />

          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1 text-[10px] font-mono text-text-muted hover:text-text-primary transition-colors py-0.5 px-1.5 rounded hover:bg-white/5"
            >
              <Globe className="w-3 h-3 opacity-70" />
              <span>{selectedLang}</span>
              <ChevronDown className="w-3 h-3 opacity-60" />
            </button>

            {langOpen && (
              <div className="absolute right-0 top-full mt-1.5 w-36 glass-card p-1 shadow-2xl z-[110] border border-purple-500/20">
                {languages.map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      setSelectedLang(lang);
                      setLangOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-[10px] font-mono rounded-lg transition-all ${
                      selectedLang === lang
                        ? 'bg-purple-500/20 text-purple-300 font-semibold'
                        : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
