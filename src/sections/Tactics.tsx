import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { PLAYERS, type Player } from '../data';
import { blip } from '../audio';
import { useGame } from '../state';
import { Penalty } from './Penalty';

const LINES = [
  'M 40 40 H 960 V 600 H 40 Z',
  'M 500 40 V 600',
  'M 570 320 A 70 70 0 1 0 430 320 A 70 70 0 1 0 570 320',
  'M 40 170 H 190 V 470 H 40',
  'M 40 260 H 90 V 380 H 40',
  'M 960 170 H 810 V 470 H 960',
  'M 960 260 H 910 V 380 H 960',
];

export function Tactics() {
  const { unlock } = useGame();
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState<Player>(PLAYERS[9]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'start 15%'] });
  const draw = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const pick = (p: Player) => {
    setActive(p);
    unlock('tactician');
    blip(420 + p.no * 30, 0.05, 'triangle', 0.1);
  };

  return (
    <section id="tactics" ref={ref} className="tactics" data-theme="football">
      <div className="tactics-head">
        <p className="mono section-tag">02 / THE TACTICS BOARD</p>
        <div className="head-row">
          <h2>
            STARTING <em>XI</em>
          </h2>
          <p className="lede">
            The tools I trust, lined up 4-3-3. Hover or tap a player to see what they do for the team. Then take a penalty.
          </p>
        </div>
      </div>

      <div className="board">
        <svg className="pitch" viewBox="0 0 1000 640" role="group" aria-label="Formation, 4-3-3">
          <defs>
            <pattern id="stripes" width="92" height="640" patternUnits="userSpaceOnUse">
              <rect width="46" height="640" fill="rgba(255,255,255,0.035)" />
            </pattern>
          </defs>
          <rect x="40" y="40" width="920" height="560" fill="url(#stripes)" />
          <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            {LINES.map((d) => (
              <motion.path key={d} d={d} style={{ pathLength: draw }} />
            ))}
          </g>
          <circle cx="500" cy="320" r="5" fill="currentColor" />
          {PLAYERS.map((p) => (
            <g
              key={p.no}
              className={`player${active.no === p.no ? ' active' : ''}`}
              transform={`translate(${p.x} ${p.y})`}
              role="button"
              tabIndex={0}
              aria-label={`${p.role} number ${p.no}, ${p.skill}`}
              onMouseEnter={() => pick(p)}
              onFocus={() => pick(p)}
              onClick={() => pick(p)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  pick(p);
                }
              }}
            >
              <circle className="ring" r="34" />
              <circle className="dot" r="26" />
              <text className="num" textAnchor="middle" dy="9">
                {p.no}
              </text>
              <text className="tag" textAnchor="middle" y="52">
                {p.skill.toUpperCase()}
              </text>
            </g>
          ))}
        </svg>

        <motion.aside key={active.no} className="card" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35 }} aria-live="polite">
          <p className="mono">
            {active.role} / NO. {active.no}
          </p>
          <h3>{active.skill}</h3>
          <p>{active.note}</p>
        </motion.aside>
      </div>

      <Penalty />
    </section>
  );
}
