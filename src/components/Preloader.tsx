import { useEffect, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';

const SESSION_KEY = 'nafis.preloader.seen';

function shouldShowPreloader(reduced: boolean | null): boolean {
  if (reduced) return false;
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(SESSION_KEY) !== '1';
  } catch {
    return false;
  }
}

export function Preloader() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(() => shouldShowPreloader(reduced));

  useEffect(() => {
    if (!visible) return;
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
    const timer = window.setTimeout(() => setVisible(false), 450);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 bg-obsidian flex flex-col items-center justify-center gap-6 pointer-events-none"
        >
          <m.img
            src="assets/brand/nun-needle-gold.svg"
            alt=""
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="h-14 w-auto"
          />
          <div className="w-28 h-px bg-plaster/20 overflow-hidden">
            <m.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: '50% 50%' }}
              className="h-full w-full bg-gold"
            />
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
