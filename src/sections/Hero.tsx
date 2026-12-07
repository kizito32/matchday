import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { MARQUEE } from '../data';

const ease = [0.16, 1, 0.3, 1] as const;

function Line({ text, outline, ready, delay }: { text: string; outline?: boolean; ready: boolean; delay: number }) {
  return (
    <span className={`hero-line${outline ? ' outline' : ''}`} aria-hidden="true">
      {Array.from(text).map((ch, i) => (
        <span className="mask" key={i}>
          <motion.span
            className="glyph"
            initial={{ y: '115%', rotate: 8 }}
            animate={ready ? { y: 0, rotate: 0 } : { y: '115%', rotate: 8 }}
            transition={{ duration: 1, ease, delay: delay + i * 0.06 }}
          >
            {ch}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Marquee({ reverse = false }: { reverse?: boolean }) {
  const items = [...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE];
  return (
    <div className={`marquee${reverse ? ' reverse' : ''}`} aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((n) => (
          <div className="marquee-set" key={n}>
            {items.map((m, i) => (
              <span key={i}>
                {m}
                <i>✦</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const numY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);

  return (
    <section id="top" ref={ref} className="hero" data-theme="hero">
      <motion.div className="hero-number" style={{ y: numY }} aria-hidden="true">
        10
      </motion.div>
      <div className="hero-copy">
        <motion.p
          className="mono hero-kicker"
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          MATCHDAY 01 / SOFTWARE, CLOUD, AI &amp; TEST AUTOMATION ENGINEER / JOHANNESBURG
        </motion.p>
        <motion.h1 aria-label="Kizito Kayizzi" style={{ y: textY }}>
          <Line text="KIZITO" ready={ready} delay={0.15} />
          <Line text="KAYIZZI" outline ready={ready} delay={0.45} />
        </motion.h1>
        <motion.p
          className="hero-sub"
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.1, duration: 0.9 }}
        >
          This is a playground, not a CV. Make a beat, take a penalty, level up. The sound is all synthesised in your browser. Scroll.
        </motion.p>
      </div>
      <Marquee />
      <div className="scroll-cue mono" aria-hidden="true">
        SCROLL <span />
      </div>
    </section>
  );
}
