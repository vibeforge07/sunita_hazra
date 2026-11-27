import { useRef, useState } from 'react';
import { motion, useAnimationControls, useTransform, type MotionValue } from 'motion/react';
import { useLenis } from 'lenis/react';
import { glide } from '../lib/glide';
import { invite } from '../content/invite';
import { Img, useIsDesktop } from '../components/Img';
import { PinnedScene, useSceneProgress, useWindow, InkTitle, Flourish } from '../components/Scene';
import { TuniLights } from '../components/TuniLights';
import { visit } from '../components/Prajapati';
import { splitTitle, useNameSpot } from '../components/nameSpot';
import './Groom.css';

const wait = (ms: number) => new Promise((r) => window.setTimeout(r, ms));

// strand lengths (share of the stage height), repeated across the curtain
const LENGTHS = [0.97, 0.8, 0.9, 0.74, 1, 0.84, 0.93, 0.78];

/**
 * One string of marigolds. The curtain opens from the middle: the middle
 * strings go first, each one is pulled to its side and swings as it goes,
 * and they gather at the edges like a tied-back curtain.
 */
function Strand({ i, n, p, swing }: { i: number; n: number; p: MotionValue<number>; swing: MotionValue<number> }) {
  const half = n / 2;
  const left = i < half;
  const side = left ? -1 : 1;
  const from = ((i + 0.5) / n) * 100;
  // gathered into the outer 14% on each side
  const k = left ? i : n - 1 - i;
  const edge = ((k + 0.6) / half) * 14;
  const to = left ? edge : 100 - edge;
  // middle strings first
  const mid = Math.abs(i + 0.5 - half) / half;
  const start = 0.03 + mid * 0.12;
  const go = useWindow(p, start, start + 0.3);
  const x = useTransform(go, (v) => `${from + (to - from) * (1 - Math.pow(1 - v, 3))}cqw`);
  const rotate = useTransform(go, [0, 0.3, 0.65, 1], [0, side * 9, side * -4, 0]);
  const shake = useTransform(swing, (v) => v * (i % 2 ? 1 : -1) * (0.6 + mid));
  const len = LENGTHS[i % LENGTHS.length];
  return (
    <motion.div className="gr-strand" style={{ x, height: `${len * 100}%`, rotate }}>
      <motion.span className="gr-strand-swing" style={{ rotate: shake }}>
        <Img srcs={[`phool-strand-${(i % 5) + 1}`, `phool-strand-${(i % 2) + 1}`]} alt="" className="gr-strand-img" eager />
      </motion.span>
    </motion.div>
  );
}

/**
 * বর: a curtain of marigold strings parts from the middle, the camera settles
 * on him, and a real topor drops onto his name and lands crooked. Tap it and it
 * straightens, for a second. The painting fills the phone and the right half
 * of a computer screen.
 */
export function Groom() {
  const t = invite.groom;
  const ref = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const hatRef = useRef<HTMLSpanElement>(null);
  const artRef = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();
  const desktop = useIsDesktop();
  const p = useSceneProgress(ref);
  const hat = useAnimationControls();
  const fixing = useRef(false);
  const [pick, setPick] = useState('groom-bg');
  const words = splitTitle(t.title, invite.couple.groomShort);
  const spot = useNameSpot(hatRef, textRef);
  // the old painting is an arch on cream; the cute one fills its frame
  const arch = pick === 'groom-bg';
  const n = desktop ? 12 : 9;

  const zoom = useTransform(p, [0.02, 0.5], [1.25, 1]);
  const swing = useTransform(p, [0, 0.03, 0.06], [0, 3, 0]);
  const title = useWindow(p, 0.36, 0.54);
  const flourish = useWindow(p, 0.46, 0.6);
  const drop = useWindow(p, 0.56, 0.7);
  const toporY = useTransform(drop, [0, 0.62, 0.8, 0.92, 1], ['-1600%', '5%', '-8%', '2%', '0%']);
  const toporRotate = useTransform(drop, [0, 0.62, 0.8, 0.92, 1], [-40, 26, 9, 18, 15]);
  const toporOpacity = useTransform(drop, [0, 0.08], [0, 1]);
  const lineOpacity = useTransform(p, [0.7, 0.8], [0, 1]);
  const lineY = useTransform(p, [0.7, 0.8], [14, 0]);
  const cueOpacity = useTransform(p, [0, 0.05], [1, 0]);

  const part = () => {
    const el = ref.current;
    if (!el) return;
    const to = el.offsetTop + (el.offsetHeight - window.innerHeight) * 0.86;
    glide(lenis, to, 3.2);
  };

  const nudge = () => {
    if (!fixing.current) hat.start({ rotate: [0, -7, 5, -2, 0], transition: { duration: 0.8 } });
  };

  // he straightens it... and it slips back
  const straighten = async () => {
    if (fixing.current) return;
    fixing.current = true;
    await hat.start({ rotate: -15, y: -6, transition: { type: 'spring', stiffness: 260, damping: 14 } });
    await wait(1100);
    await hat.start({ rotate: [-15, 5, -2, 0], y: 0, transition: { duration: 0.9, ease: 'easeOut' } });
    fixing.current = false;
  };

  const bless = () => {
    const r = artRef.current?.getBoundingClientRect();
    if (r) visit(r.left + r.width * 0.55, r.top + r.height * (arch ? 0.2 : 0.4));
  };

  return (
    <PinnedScene id="groom" className={`gr ${arch ? 'gr-is-arch' : 'gr-is-full'}`} length={2.8} sceneRef={ref}>
      <TuniLights className="gr-lights" rows={2} swags={desktop ? 4 : 2} count={desktop ? 10 : 7} sag={13} />

      <div className="gr-area">
        <div className="gr-frame">
          <button ref={artRef} type="button" className="gr-art" onClick={bless} aria-label={t.title}>
            <motion.span className="gr-zoom" style={{ scale: zoom }}>
              <Img srcs={['bor-hero', 'groom-bg']} wide="bor-hero-desk" alt="" className="gr-img" onPick={setPick} />
            </motion.span>
          </button>
          {arch && <span className="gr-arch-line" aria-hidden="true" />}
        </div>

        <div className="gr-curtain" aria-hidden="true">
          <span className="gr-cord" />
          {Array.from({ length: n }, (_, i) => (
            <Strand key={`${n}-${i}`} i={i} n={n} p={p} swing={swing} />
          ))}
        </div>

        <motion.button type="button" className="gr-cue" style={{ opacity: cueOpacity }} onClick={part}>
          পর্দা সরান
        </motion.button>
      </div>

      <div className="gr-text" ref={textRef}>
        <InkTitle progress={title} className="gr-title">
          {words.before && <>{words.before} </>}
          <span ref={hatRef} className="gr-hat">
            {words.hat}
          </span>
          {words.after && (
            <>
              <br />
              {words.after}
            </>
          )}
        </InkTitle>
        <Flourish progress={flourish} className="gr-flourish" />
        <motion.p className="gr-line" style={{ opacity: lineOpacity, y: lineY }}>
          {t.line}
        </motion.p>

        {spot && (
          <motion.button
            type="button"
            className="gr-topor"
            aria-label="টোপর সোজা করুন"
            style={{
              left: spot.x,
              top: spot.y,
              width: spot.w * 0.48,
              y: toporY,
              rotate: toporRotate,
              opacity: toporOpacity,
            }}
            onPointerEnter={nudge}
            onClick={straighten}
          >
            <motion.span className="gr-topor-hat" animate={hat}>
              <Img srcs={['topor']} alt="" className="gr-topor-img" />
            </motion.span>
          </motion.button>
        )}
      </div>
    </PinnedScene>
  );
}

export default Groom;
