import { useEffect, type ReactNode } from 'react';
import { MotionConfig } from 'motion/react';
import { ReactLenis } from 'lenis/react';
import { Opening } from './sections/Opening';
import { Bride } from './sections/Bride';
import { Groom } from './sections/Groom';
import { Story } from './sections/Story';
import { Families } from './sections/Families';
import { Events } from './sections/Events';
import { Letter } from './sections/Letter';
import { Schedule } from './sections/Schedule';
import { Footer } from './sections/Footer';
import { FootprintsProgress } from './components/FootprintsProgress';
import { Petals } from './components/Petals';
import { Prajapati } from './components/Prajapati';
import { PaintDefs } from './components/Scene';
import { MusicPlayer } from './components/MusicPlayer';
import { useIsDesktop } from './components/Img';
import { warmUp } from './lib/phoneArt';
import { settleSections } from './lib/settle';

/** Smooth wheel on a computer; a phone scrolls natively, with nothing in the way. */
function Scroller({ smooth, children }: { smooth: boolean; children: ReactNode }) {
  if (!smooth) return <>{children}</>;
  return (
    <ReactLenis root options={{ lerp: 0.09, smoothWheel: true }}>
      {children}
    </ReactLenis>
  );
}

export function App() {
  const desktop = useIsDesktop();
  useEffect(warmUp, []);
  useEffect(settleSections, []);
  return (
    <Scroller smooth={desktop}>
      <MotionConfig reducedMotion="user">
        <PaintDefs />
        <MusicPlayer />
        {desktop && <FootprintsProgress />}
        <Petals />
        <Prajapati />
        <div className="paper-grain" aria-hidden="true" />
        <main>
          <Opening />
          <Bride />
          <Groom />
          <Story />
          <Families />
          <Events />
          <Letter />
          <Schedule />
        </main>
        <Footer />
      </MotionConfig>
    </Scroller>
  );
}

export default App;
