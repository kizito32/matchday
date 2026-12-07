import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { PRESETS, TRACKS, type Preset } from '../data';
import { Sequencer, blip } from '../audio';
import { useGame } from '../state';

type Grid = boolean[][];

const parse = (p: Preset): Grid => p.grid.map((row) => Array.from(row).map((ch) => ch === 'x'));
const clearGrid = (): Grid => Array.from({ length: 4 }, () => Array<boolean>(16).fill(false));

export function Sound() {
  const { setSound, unlock } = useGame();
  const [grid, setGrid] = useState<Grid>(() => parse(PRESETS[0]));
  const [bpm, setBpm] = useState(PRESETS[0].bpm);
  const [preset, setPreset] = useState<string>(PRESETS[0].name);
  const [playing, setPlaying] = useState(false);
  const [step, setStep] = useState(-1);
  const gridRef = useRef(grid);
  const bpmRef = useRef(bpm);
  const seq = useRef<Sequencer | null>(null);

  useEffect(() => {
    gridRef.current = grid;
    bpmRef.current = bpm;
  }, [grid, bpm]);

  useEffect(() => {
    const s = new Sequencer(
      () => gridRef.current,
      () => bpmRef.current,
      setStep,
    );
    seq.current = s;
    return () => s.stop();
  }, []);

  const bars = useMemo(
    () => Array.from({ length: 28 }, (_, i) => ({ d: ((i * 37) % 11) / 10, t: 0.5 + ((i * 53) % 9) / 10 })),
    [],
  );

  const toggle = () => {
    if (playing) {
      seq.current?.stop();
      setPlaying(false);
      return;
    }
    setSound(true);
    if (seq.current?.start()) {
      setPlaying(true);
      unlock('loop');
    }
  };

  const flip = (r: number, c: number) => {
    setGrid((g) => g.map((row, ri) => (ri === r ? row.map((v, ci) => (ci === c ? !v : v)) : row)));
    setPreset('CUSTOM');
    blip(300 + r * 120, 0.04, 'square', 0.08);
  };

  const load = (p: Preset) => {
    setGrid(parse(p));
    setBpm(p.bpm);
    setPreset(p.name);
  };

  return (
    <section id="sound" className="sound" data-theme="music">
      <div className="sound-head">
        <p className="mono section-tag">01 / THE SOUND BOOTH</p>
        <div className="head-row">
          <h2>
            MAKE SOME
            <br />
            <em>NOISE</em>
          </h2>
          <p className="lede">
            A 16-step drum machine built from raw oscillators and noise. Click the squares, hit play, change the tempo. Start from a groove you know.
          </p>
        </div>
      </div>

      <div className="sound-stage">
        <div className="deck">
          <div className={`vinyl${playing ? ' spin' : ''}`} aria-hidden="true">
            <div className="vinyl-label">
              <span>KK</span>
              <small>{bpm} BPM</small>
            </div>
          </div>
          <div className={`eq${playing ? ' on' : ''}`} aria-hidden="true">
            {bars.map((b, i) => (
              <i key={i} style={{ animationDelay: `${b.d}s`, animationDuration: `${b.t}s` }} />
            ))}
          </div>
        </div>

        <div className="machine">
          <div className="machine-top">
            <button className="btn btn-solid play" onClick={toggle} aria-label={playing ? 'Stop' : 'Play'}>
              {playing ? 'STOP' : 'PLAY'}
            </button>
            <label className="bpm mono">
              TEMPO
              <input type="range" min={70} max={160} value={bpm} onChange={(e) => { setBpm(Number(e.target.value)); setPreset('CUSTOM'); }} aria-label="Tempo in beats per minute" />
              <b>{bpm}</b>
            </label>
          </div>

          <div className="seq" role="group" aria-label="Drum sequencer">
            {TRACKS.map((name, r) => (
              <div className="seq-row" key={name}>
                <span className="seq-name mono">{name}</span>
                <div className="seq-steps">
                  {grid[r].map((on, c) => (
                    <button
                      key={c}
                      className={`step${on ? ' on' : ''}${step === c ? ' now' : ''}${c % 4 === 0 ? ' beat' : ''}`}
                      aria-pressed={on}
                      aria-label={`${name} step ${c + 1}`}
                      onClick={() => flip(r, c)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="presets">
            <span className="mono">GROOVES</span>
            {PRESETS.map((p) => (
              <button key={p.name} className={`chip${preset === p.name ? ' active' : ''}`} onClick={() => load(p)}>
                {p.name}
              </button>
            ))}
            <button className="chip" onClick={() => { setGrid(clearGrid()); setPreset('CUSTOM'); }}>
              CLEAR
            </button>
          </div>
        </div>
      </div>

      <motion.p className="aside mono" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        Built with the Web Audio API. Zero audio files.
      </motion.p>
    </section>
  );
}
