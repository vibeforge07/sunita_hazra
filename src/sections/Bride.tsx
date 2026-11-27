import { useRef, useState } from 'react';
import { motion, useAnimationControls, useTransform } from 'motion/react';
import { useLenis } from 'lenis/react';
import { glide } from '../lib/glide';
import { invite } from '../content/invite';
import { Img } from '../components/Img';
import { PinnedScene, useSceneProgress, useWindow, InkTitle, Flourish } from '../components/Scene';
import { TuniLights } from '../components/TuniLights';
import { visit } from '../components/Prajapati';
import { shower } from '../components/Petals';
import { splitTitle, useNameSpot } from '../components/nameSpot';
import './Bride.css';

/** Old teal Kolkata door leaf, drawn until `door-left` / `door-right` art exists. */
function DoorLeaf({ side }: { side: 'l' | 'r' }) {
  return (
    <div className={`dl dl-${side}`}>
      <span className="dl-panel dl-panel-top" />
      <span className="dl-panel dl-panel-bottom" />
      <span className="dl-bolt" />
    </div>
  );
}

function Knocker({ onKnock }: { onKnock: () => void }) {
  const [hits, setHits] = useState(0);
  return (
    <motion.button
      type="button"
      className="br-knocker"
      aria-label="দরজায় কড়া নাড়ুন"
      onClick={() => {
        setHits((h) => h + 1);
        onKnock();
      }}
      key={hits}
      initial={{ rotate: hits ? -28 : 0 }}
      animate={{ rotate: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 9 }}
    >
      <svg viewBox="0 0 60 80" aria-hidden="true">
        <circle cx="30" cy="14" r="9" fill="#8A6420" />
        <circle cx="30" cy="14" r="5" fill="#C9A24A" />
        <circle cx="30" cy="46" r="22" fill="none" stroke="#5E4313" strokeWidth="9" />
        <circle cx="30" cy="46" r="22" fill="none" stroke="#D4AE55" strokeWidth="5" />
        <path d="M22 26 Q30 20 38 26" fill="none" stroke="#D4AE55" strokeWidth="4" strokeLinecap="round" />
      </svg>
    </motion.button>
  );
}

const easeInOut = (v: number) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);

/** Where her face is in each painting (fractions of the picture), for the camera and the butterfly. */
const FACE: Record<string, [number, number]> = {
  'bride-bg': [0.4, 0.47],
  'kone-hero': [0.35, 0.48],
  'kone-hero-desk': [0.38, 0.42],
};

/**
 * কনে: knock, the doors swing open on her face, and the camera pulls back to
 * the whole painting: the full screen on a phone, the left half on a computer.
 * The title is painted on the wall, and a shola mukut drops onto her name.
 */
export function Bride() {
  const t = invite.bride;
  const ref = useRef<HTMLElement>(null);
  const art = useRef<HTMLButtonElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const hatRef = useRef<HTMLSpanElement>(null);
  const mukutRef = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();
  const p = useSceneProgress(ref);
  const crown = useAnimationControls();
  const [pick, setPick] = useState('bride-bg');
  const words = splitTitle(t.title, invite.couple.bride);
  const spot = useNameSpot(hatRef, textRef);
  const face = FACE[pick] ?? [0.5, 0.45];
  // the cute painting has her behind a door, the old one behind a window
  const line = pick.startsWith('kone-hero') ? t.lineDoor : t.line;

  const open = useWindow(p, 0.04, 0.4);
  const leftY = useTransform(open, [0, 1], [0, -112]);
  const rightY = useTransform(open, [0, 1], [0, 112]);
  const doorShade = useTransform(open, [0, 0.6], [0, 0.55]);
  const cam = useTransform(p, [0.04, 0.58], [1.95, 1], { ease: easeInOut });
  const lights = useTransform(p, [0.5, 0.64], [0, 1]);
  const lightsY = useTransform(p, [0.5, 0.64], [-14, 0]);
  const title = useWindow(p, 0.46, 0.64);
  const flourish = useWindow(p, 0.58, 0.72);
  const drop = useWindow(p, 0.64, 0.8);
  const mukutY = useTransform(drop, [0, 0.7, 0.85, 1], ['-1400%', '4%', '-6%', '0%']);
  const mukutRotate = useTransform(drop, [0, 0.7, 0.85, 1], [-26, 7, -3, 0]);
  const mukutOpacity = useTransform(drop, [0, 0.06], [0, 1]);
  const lineOpacity = useTransform(p, [0.72, 0.82], [0, 1]);
  const lineY = useTransform(p, [0.72, 0.82], [16, 0]);
  const cueOpacity = useTransform(p, [0, 0.06], [1, 0]);

  const knock = () => {
    const el = ref.current;
    if (!el) return;
    const travel = el.offsetHeight - window.innerHeight;
    const to = el.offsetTop + travel * 0.9;
    glide(lenis, to, 3.4);
  };

  // the prajapati comes to bless her
  const bless = () => {
    const r = art.current?.getBoundingClientRect();
    if (r) visit(r.left + r.width * face[0], r.top + r.height * (face[1] - 0.08));
  };

  // tap the mukut: it sparkles and throws a handful of flowers
  const twinkle = () => {
    crown.start({ rotate: [0, -6, 5, -2, 0], scale: [1, 1.12, 1], transition: { duration: 0.7 } });
    const r = mukutRef.current?.getBoundingClientRect();
    if (r) shower(r.left + r.width / 2, r.top + r.height * 0.3, 18, 0.7);
  };

  return (
    <PinnedScene id="bride" className="br" length={3} sceneRef={ref}>
      <button ref={art} type="button" className="br-art" onClick={bless} aria-label={t.title}>
        <motion.span
          className="br-cam"
          style={{ scale: cam, transformOrigin: `${face[0] * 100}% ${face[1] * 100}%` }}
        >
          <Img srcs={['kone-hero', 'bride-bg']} wide="kone-hero-desk" alt="" className="br-img" eager onPick={setPick} />
        </motion.span>
      </button>

      <motion.div className="br-lights-wrap" style={{ opacity: lights, y: lightsY }}>
        <TuniLights className="br-lights br-lights-top" swags={2} count={8} sag={20} />
      </motion.div>

      <div className="br-text" ref={textRef}>
        <InkTitle progress={title} className="br-title">
          {words.before && <>{words.before} </>}
          <span ref={hatRef} className="br-hat">
            {words.hat}
          </span>
          {words.after && (
            <>
              <br />
              {words.after}
            </>
          )}
        </InkTitle>
        <Flourish progress={flourish} className="br-flourish" />
        <motion.p className="br-line" style={{ opacity: lineOpacity, y: lineY }}>
          {line}
        </motion.p>

        {spot && (
          <motion.button
            ref={mukutRef}
            type="button"
            className="br-mukut"
            aria-label="মুকুট"
            style={{
              left: spot.x,
              top: spot.y,
              width: spot.w * 0.66,
              y: mukutY,
              rotate: mukutRotate,
              opacity: mukutOpacity,
            }}
            onClick={twinkle}
          >
            <motion.span className="br-mukut-in" animate={crown}>
              <Img srcs={['mukut']} alt="" className="br-mukut-img" />
            </motion.span>
          </motion.button>
        )}
      </div>

      <div className="br-doors" aria-hidden="true">
        <motion.div className="br-door br-door-l" style={{ rotateY: leftY }}>
          <Img srcs={['door-left']} className="br-door-img" fallback={<DoorLeaf side="l" />} />
          <motion.span className="br-door-shade" style={{ opacity: doorShade }} />
        </motion.div>
        <motion.div className="br-door br-door-r" style={{ rotateY: rightY }}>
          <Img srcs={['door-right']} className="br-door-img" fallback={<DoorLeaf side="r" />} />
          <motion.span className="br-door-shade" style={{ opacity: doorShade }} />
        </motion.div>
      </div>

      <motion.div className="br-knock" style={{ opacity: cueOpacity }}>
        <Knocker onKnock={knock} />
        <span>কড়া নাড়ুন</span>
      </motion.div>
    </PinnedScene>
  );
}

export default Bride;
