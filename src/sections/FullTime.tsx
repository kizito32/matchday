import { useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { LINKS } from '../data';
import { useGame } from '../state';
import { Marquee } from './Hero';

export function FullTime() {
  const { unlock } = useGame();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.2 });

  useEffect(() => {
    if (inView) unlock('full-time');
  }, [inView, unlock]);

  return (
    <footer id="full-time" ref={ref} className="fulltime" data-theme="footer">
      <p className="mono section-tag">90+ / FINAL WHISTLE</p>
      <div className="ft-grid">
        <motion.h2 initial={{ y: 60, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
          FULL
          <br />
          TIME
        </motion.h2>
        <div className="ft-side">
          <div className="scoreboard mono" aria-label="Final score: Kizito 1, Boring websites 0">
            <span>KIZITO</span>
            <b>1</b>
            <i>-</i>
            <b>0</b>
            <span>BORING WEBSITES</span>
          </div>
          <ul className="links">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noreferrer">
                  <span>{l.label}</span>
                  <small className="mono">{l.note}</small>
                  <i aria-hidden="true">↗</i>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Marquee reverse />
      <p className="credit mono">
        Inspired by the energy of landonorris.com. No code, copy or assets were taken. Built with React, Motion, Lenis and the Web Audio API.
      </p>
    </footer>
  );
}
