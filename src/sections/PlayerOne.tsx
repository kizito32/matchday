import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ACHIEVEMENTS, ATTRS } from '../data';
import { useGame } from '../state';

export function PlayerOne() {
  const { unlocked } = useGame();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 70%'] });
  const grind = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const level = unlocked.size;
  const pct = Math.round((unlocked.size / ACHIEVEMENTS.length) * 100);

  return (
    <section id="player-one" ref={ref} className="player-one" data-theme="gaming">
      <div className="crt" aria-hidden="true" />
      <div className="p1-head">
        <p className="mono section-tag">03 / PLAYER SELECT</p>
        <div className="head-row">
          <h2>
            PLAYER <em>ONE</em>
          </h2>
          <p className="lede">Stats, a level, and a trophy cabinet. Four trophies are real. The rest are hidden in this page.</p>
        </div>
      </div>

      <div className="p1-grid">
        <div className="sheet">
          <div className="sheet-top">
            <div className="avatar" aria-hidden="true">
              KK
            </div>
            <div>
              <h3>KIZITO KAYIZZI</h3>
              <p className="mono">CLASS: SOFTWARE / CLOUD / AI / TEST AUTOMATION ENGINEER</p>
              <p className="mono">ZONE: JOHANNESBURG, ZA</p>
            </div>
          </div>

          <div className="xp">
            <div className="xp-row mono">
              <span>
                LVL <b data-testid="level">{level}</b>
              </span>
              <span>{pct}% COMPLETE</span>
            </div>
            <div className="bar">
              <span style={{ width: `${pct}%` }} />
            </div>
          </div>

          <div className="xp scroll-xp">
            <div className="xp-row mono">
              <span>PAGE PROGRESS</span>
            </div>
            <div className="bar thin">
              <motion.span style={{ width: grind }} />
            </div>
          </div>

          <ul className="attrs">
            {ATTRS.map((a) => (
              <li key={a.name}>
                <span className="mono">{a.name.toUpperCase()}</span>
                <div className="bar thin">
                  <motion.span initial={{ width: 0 }} whileInView={{ width: `${a.value}%` }} viewport={{ once: true }} transition={{ duration: 1.1, ease: 'easeOut' }} />
                </div>
                <b className="mono">{a.value}</b>
              </li>
            ))}
          </ul>
          <p className="mono fine">Self-rated, for fun.</p>
        </div>

        <div className="trophies">
          <p className="mono">ACHIEVEMENTS / {unlocked.size} OF {ACHIEVEMENTS.length}</p>
          <ul>
            {ACHIEVEMENTS.map((a) => {
              const on = unlocked.has(a.id);
              return (
                <li key={a.id} className={`trophy${on ? ' on' : ''}`} data-kind={a.kind}>
                  <span className="trophy-icon" aria-hidden="true">
                    {on ? '★' : '?'}
                  </span>
                  <span>
                    <strong>{on ? a.title : '???'}</strong>
                    <small>{on ? a.text : a.hint}</small>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
