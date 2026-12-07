import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useGame } from '../state';

export function Loader({ onStart }: { onStart: () => void }) {
  const { setSound, unlock } = useGame();
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const pctRef = useRef(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      pctRef.current = Math.min(100, pctRef.current + 1 + Math.floor(Math.random() * 4));
      setPct(pctRef.current);
      if (pctRef.current >= 100) window.clearInterval(id);
    }, 34);
    return () => window.clearInterval(id);
  }, []);

  const go = (withSound: boolean) => {
    setSound(withSound);
    setLeaving(true);
    document.documentElement.classList.remove('locked');
    onStart();
    if (withSound) unlock('press-start');
  };

  if (gone) return null;
  const ready = pct >= 100;

  return (
    <div className="loader" role="dialog" aria-label="Loading">
      <motion.div className="loader-half top" initial={false} animate={{ y: leaving ? '-101%' : 0 }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }} />
      <motion.div
        className="loader-half bottom"
        initial={false}
        animate={{ y: leaving ? '101%' : 0 }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        onAnimationComplete={() => leaving && setGone(true)}
      />
      <motion.div className="loader-body" initial={false} animate={{ opacity: leaving ? 0 : 1 }} transition={{ duration: 0.3 }}>
        <p className="mono loader-tag">MATCHDAY / NO. 10 / JOHANNESBURG</p>
        <p className="loader-count" aria-live="off">
          {String(pct).padStart(3, '0')}
        </p>
        <div className="loader-bar" aria-hidden="true">
          <span style={{ width: `${pct}%` }} />
        </div>
        <p className="mono loader-tag">{ready ? 'SQUAD READY' : 'LOADING SQUAD...'}</p>
        <div className="loader-actions" style={{ visibility: ready ? 'visible' : 'hidden' }}>
          <button className="btn btn-solid" onClick={() => go(true)} disabled={!ready}>
            PRESS START <small>sound on</small>
          </button>
          <button className="btn btn-ghost" onClick={() => go(false)} disabled={!ready}>
            CONTINUE SILENT
          </button>
        </div>
      </motion.div>
    </div>
  );
}
