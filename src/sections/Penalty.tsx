import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { roar, thud, whistle } from '../audio';
import { useGame } from '../state';

const COLS = [16.7, 50, 83.3];
const ROWS = [30, 72];
const NAMES = ['top left', 'top middle', 'top right', 'bottom left', 'bottom middle', 'bottom right'];
const TOTAL = 5;

interface Shot {
  zone: number;
  keeper: number;
  goal: boolean;
}

const pos = (zone: number) => ({ left: `${COLS[zone % 3]}%`, top: `${ROWS[Math.floor(zone / 3)]}%` });

export function Penalty() {
  const { unlock } = useGame();
  const [shots, setShots] = useState<Shot[]>([]);
  const [busy, setBusy] = useState(false);
  const [aim, setAim] = useState<number | null>(null);
  const [dive, setDive] = useState<number | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const t = timers.current;
    return () => t.forEach((id) => window.clearTimeout(id));
  }, []);

  const goals = shots.filter((s) => s.goal).length;
  const finished = shots.length >= TOTAL;

  const shoot = (zone: number) => {
    if (busy || finished) return;
    const keeper = Math.floor(Math.random() * 6);
    const sameColumn = keeper % 3 === zone % 3;
    const goal = !(keeper === zone || (sameColumn && Math.random() < 0.3));
    setBusy(true);
    setAim(zone);
    setDive(keeper);
    whistle();
    timers.current.push(
      window.setTimeout(() => {
        const next = [...shots, { zone, keeper, goal }];
        setShots(next);
        if (goal) unlock('goal');
        if (next.length === TOTAL && next.every((s) => s.goal)) unlock('king');
        if (goal) roar();
        else thud();
      }, 650),
      window.setTimeout(() => {
        setBusy(false);
        setAim(null);
        setDive(null);
      }, 1500),
    );
  };

  const reset = () => {
    setShots([]);
    setAim(null);
    setDive(null);
    setBusy(false);
  };

  const last = shots[shots.length - 1];

  return (
    <div className="penalty">
      <div className="penalty-info">
        <p className="mono section-tag">PENALTY SHOOTOUT</p>
        <h3>{finished ? 'FULL TIME' : 'PICK YOUR CORNER'}</h3>
        <p className="mono score">
          YOU <b>{goals}</b> - <b>{shots.length - goals}</b> KEEPER
        </p>
        <p className="mono" data-testid="shots">
          {shots.length}/{TOTAL}
        </p>
        <div className="pips" aria-hidden="true">
          {Array.from({ length: TOTAL }, (_, i) => (
            <i key={i} className={shots[i] ? (shots[i].goal ? 'goal' : 'save') : ''} />
          ))}
        </div>
        <p className="verdict" aria-live="polite">
          {busy ? '...' : last ? (last.goal ? 'GOAL!' : 'SAVED!') : 'Click a zone in the goal.'}
        </p>
        {finished && (
          <button className="btn btn-solid" onClick={reset}>
            {goals === TOTAL ? 'PERFECT. AGAIN?' : 'REPLAY'}
          </button>
        )}
      </div>

      <div className="goal" aria-label="Goal">
        <div className="net" />
        <motion.div
          className="keeper"
          initial={false}
          animate={dive === null ? { left: '50%', top: '62%', rotate: 0 } : { ...pos(dive), rotate: dive % 3 === 0 ? -50 : dive % 3 === 2 ? 50 : 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          GK
        </motion.div>
        <motion.div
          className="ball"
          initial={false}
          animate={aim === null ? { left: '50%', top: '118%', scale: 1.3 } : { ...pos(aim), scale: 0.7 }}
          transition={{ duration: 0.5, ease: 'easeIn' }}
        />
        <div className="zones">
          {NAMES.map((n, i) => (
            <button key={n} disabled={busy || finished} aria-label={`Shoot ${n}`} onClick={() => shoot(i)} />
          ))}
        </div>
      </div>
    </div>
  );
}
