import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { GameProvider, useGame } from './state';
import { useKonami, useSmoothScroll, useThemeObserver } from './hooks';
import { Loader } from './components/Loader';
import { Cursor } from './components/Cursor';
import { Hud, Toast } from './components/Hud';
import { Hero } from './sections/Hero';
import { Sound } from './sections/Sound';
import { Tactics } from './sections/Tactics';
import { PlayerOne } from './sections/PlayerOne';
import { FullTime } from './sections/FullTime';

function Shell() {
  const { unlock } = useGame();
  const [ready, setReady] = useState(false);

  useSmoothScroll();
  useThemeObserver();

  const onCode = useCallback(() => {
    unlock('konami');
    document.body.classList.add('glitch');
    window.setTimeout(() => document.body.classList.remove('glitch'), 1800);
  }, [unlock]);
  useKonami(onCode);

  return (
    <>
      <Loader onStart={() => setReady(true)} />
      <Cursor />
      <Hud />
      <main>
        <Hero ready={ready} />
        <Sound />
        <Tactics />
        <PlayerOne />
      </main>
      <FullTime />
      <Toast />
      <div className="grain" aria-hidden="true" />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <GameProvider>
        <Shell />
      </GameProvider>
    </MotionConfig>
  );
}
