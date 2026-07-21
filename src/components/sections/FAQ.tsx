import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { faqs } from '../../data/faq';
import SectionTitle from '../ui/SectionTitle';
import ScrollReveal from '../ui/ScrollReveal';

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggle = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="section-padding relative overflow-hidden">
      <div className="section-separator absolute top-0 left-0 right-0" />
      <div className="container-custom relative z-10 max-w-4xl">
        <SectionTitle
          label="Got Questions?"
          title="Frequently Asked Questions"
          description="Everything you need to know about our design process, deliverables, timelines, and terms."
        />

        <div className="space-y-5 md:space-y-6">
          {faqs.map((faq, index) => {
            const isOpen = openId === faq.id;
            return (
              <ScrollReveal key={faq.id} delay={index * 0.04}>
                <div
                  className={`rounded-3xl border transition-all duration-300 overflow-hidden p-6 sm:p-8 ${
                    isOpen
                      ? 'border-purple-500/50 bg-purple-500/[0.06] shadow-xl shadow-purple-500/10'
                      : 'border-white/[0.08] bg-bg-card/60 hover:border-purple-500/30 hover:bg-bg-card/80'
                  }`}
                  style={{ padding: '32px' }}
                >
                  <button
                    onClick={() => toggle(faq.id)}
                    className="w-full text-left flex items-center justify-between gap-6 font-display font-bold text-base sm:text-lg md:text-xl transition-colors cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className={isOpen ? 'text-white' : 'text-text-primary'}>
                      {faq.question}
                    </span>
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? 'bg-purple-500 text-white shadow-md shadow-purple-500/30 rotate-180'
                          : 'bg-white/[0.06] text-text-muted hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                      >
                        <div className="mt-6 pt-6 text-text-secondary text-sm md:text-base leading-relaxed border-t border-white/[0.08]">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
