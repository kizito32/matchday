import { useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useGame } from '../state';
import { ACHIEVEMENTS } from '../data';
import { blip } from '../audio';

const NAV = [
  { href: '#sound', label: 'SOUND' },
  { href: '#tactics', label: 'TACTICS' },
  { href: '#player-one', label: 'PLAYER ONE' },
];

export function Hud() {
  const { sound, setSound, unlocked } = useGame();
  const { scrollYProgress } = useScroll();
  const [minute, setMinute] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', (v) => setMinute(Math.max(0, Math.min(90, Math.round(v * 90)))));

  return (
    <header className="hud">
      <a href="#top" className="hud-brand" aria-label="Back to top">
        KK<span>10</span>
      </a>
      <nav className="hud-nav" aria-label="Sections">
        {NAV.map((n) => (
          <a key={n.href} href={n.href} onMouseEnter={() => blip(880, 0.03)}>
            {n.label}
          </a>
        ))}
      </nav>
      <div className="hud-right">
        <span className="hud-clock mono" aria-label={`Match clock, minute ${minute}`}>
          {minute >= 90 ? '90+' : String(minute).padStart(2, '0')}'
        </span>
        <span className="hud-score mono">
          {unlocked.size}/{ACHIEVEMENTS.length}
        </span>
        <button className="hud-sound mono" aria-pressed={sound} onClick={() => setSound(!sound)}>
          SOUND {sound ? 'ON' : 'OFF'}
        </button>
      </div>
    </header>
  );
}

export function Toast() {
  const { toast } = useGame();
  return (
    <div className="toast-wrap" aria-live="polite">
      <AnimatePresence mode="wait">
        {toast && (
          <motion.div
            key={toast.id}
            className="toast"
            initial={{ y: 40, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
          >
            <span className="toast-star">★</span>
            <span>
              <small className="mono">ACHIEVEMENT UNLOCKED</small>
              <strong>{toast.title}</strong>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
