import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(() => {
    if (typeof window !== 'undefined') {
      const hasLoaded = sessionStorage.getItem('hasLoadedBefore');
      return !hasLoaded;
    }
    return true;
  });

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isLoading) return;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          sessionStorage.setItem('hasLoadedBefore', 'true');
          setTimeout(() => setIsLoading(false), 400);
          return 100;
        }
        return prev + 4;
      });
    }, 20);

    return () => clearInterval(timer);
  }, [isLoading]);

  if (!isLoading) return null;

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-bg-primary pointer-events-none overflow-hidden"
        >
          {/* Ambient gradient mesh background */}
          <div className="absolute inset-0">
            <div className="absolute top-1/3 left-1/3 w-[600px] h-[600px] bg-purple-600/15 rounded-full blur-[160px] animate-pulse-glow" />
            <div className="absolute bottom-1/3 right-1/3 w-[500px] h-[500px] bg-cyan-600/12 rounded-full blur-[140px] animate-pulse-glow" style={{ animationDelay: '1s' }} />
            <div className="absolute inset-0 bg-grid opacity-20" />
            <div className="noise absolute inset-0 opacity-40" />
          </div>

          {/* Animated Logo Mark & Text Reveal */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative z-10 flex flex-col items-center mb-10"
          >
            {/* Logo Mark with rotating gradient border */}
            <div className="relative mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 via-blue-600 to-cyan-500 flex items-center justify-center shadow-2xl shadow-purple-500/30">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-white">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="absolute -inset-2 rounded-3xl border border-purple-500/30 animate-[spin_8s_linear_infinite]" />
              <div className="absolute -inset-4 rounded-full border border-cyan-500/20 animate-[spin_12s_linear_infinite_reverse]" />
            </div>

            <p className="text-3xl md:text-5xl font-display font-extrabold tracking-tight" aria-hidden="true">
              ZYSTRIX<span className="text-purple-400">.</span>
            </p>
            <p className="text-text-muted text-[10px] font-mono tracking-[0.35em] uppercase mt-2">
              Digital Architects
            </p>
          </motion.div>

          {/* Sleek Progress Bar */}
          <div className="relative z-10 w-56 md:w-72">
            <div className="h-[3px] bg-white/10 rounded-full overflow-hidden p-0.5">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400"
                style={{ width: `${progress}%` }}
                transition={{ duration: 0.05 }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] font-mono text-text-muted mt-3">
              <span>INITIALIZING SYSTEM</span>
              <span className="text-purple-300 font-bold">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
