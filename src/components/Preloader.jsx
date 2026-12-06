import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setDone(true), 220);
          return 100;
        }
        return prev + 10;
      });
    }, 45);
    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="preloader"
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
          aria-label="Loading Marwan Pablo archive"
        >
          <svg viewBox="0 0 64 64" className="preloader-emblem" fill="none" aria-hidden="true">
            <polygon points="32,4 58,20 58,44 32,60 6,44 6,20" stroke="currentColor" strokeWidth="2.5" />
            <path d="M20 42V22L32 34L44 22V42" stroke="currentColor" strokeWidth="3" strokeLinecap="square" />
          </svg>
          <div className="preloader-bar">
            <div className="preloader-fill" style={{ width: `${progress}%` }} />
          </div>
          <span className="preloader-pct">{progress}% // ALEXANDRIA</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
