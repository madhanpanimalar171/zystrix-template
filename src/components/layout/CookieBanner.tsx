import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, X } from 'lucide-react';

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setIsVisible(false);
  };

  const decline = () => {
    localStorage.setItem('cookieConsent', 'declined');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:max-w-md z-[90] glass-card p-6 shadow-2xl"
        >
          <button
            onClick={decline}
            className="absolute top-4 right-4 text-text-muted hover:text-text-primary transition-colors"
            aria-label="Close cookie banner"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-1">We Value Your Privacy</h4>
              <p className="text-xs text-text-secondary leading-relaxed mb-4">
                We use cookies to enhance your browsing experience and analyze our traffic. By clicking "Accept", you consent to our use of cookies.
              </p>
              <div className="flex gap-3">
                <button onClick={accept} className="px-4 py-2 text-xs font-semibold bg-gradient-to-r from-purple-500 to-blue-600 text-white rounded-lg hover:opacity-90 transition-opacity">
                  Accept All
                </button>
                <button onClick={decline} className="px-4 py-2 text-xs font-semibold border border-border text-text-secondary rounded-lg hover:text-text-primary hover:border-purple-500/30 transition-all">
                  Decline
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
