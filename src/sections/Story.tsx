import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { motion, useTransform, type MotionValue } from 'motion/react';
import { invite } from '../content/invite';
import { Img } from '../components/Img';
import { PinnedScene, useSceneProgress, useWindow, InkTitle, Flourish } from '../components/Scene';
import './Story.css';

type Pt = { x: number; y: number };

/** Where the saree and the uttariyo are tied in the গাঁটছড়া painting. */
const ART_KNOT = { x: 0.465, y: 0.655 };
const START = 0.46;
const END = 0.94;

/** Centre of an element inside `root`, from layout offsets (transforms ignored). */
function offsetIn(el: HTMLElement, root: HTMLElement): Pt | null {
  let x = el.offsetWidth / 2;
  let y = el.offsetHeight / 2;
  let n: HTMLElement | null = el;
  while (n && n !== root) {
    x += n.offsetLeft;
    y += n.offsetTop;
    n = n.offsetParent as HTMLElement | null;
  }
  return n === root ? { x, y } : null;
}

/** The thread from the couple's knot to each story knot, as three pieces. */
function threadPaths(a: Pt, k: Pt[]): string[] {
  if (k.length < 3) return [];
  const vertical = Math.abs(k[1].y - k[0].y) > Math.abs(k[1].x - k[0].x);
  const first = vertical
    ? `M${a.x} ${a.y} C${a.x} ${a.y + 140}, ${k[0].x - 160} ${k[0].y + 10}, ${k[0].x} ${k[0].y}`
    : `M${a.x} ${a.y} C${a.x} ${a.y + 70}, ${k[0].x} ${k[0].y - 60}, ${k[0].x} ${k[0].y}`;
  const link = (p: Pt, q: Pt) => {
    if (vertical) {
      const h = (q.y - p.y) / 3;
      return `M${p.x} ${p.y} C${p.x - 30} ${p.y + h}, ${q.x - 30} ${q.y - h}, ${q.x} ${q.y}`;
    }
    const w = (q.x - p.x) / 3;
    return `M${p.x} ${p.y} C${p.x + w} ${p.y + 22}, ${q.x - w} ${q.y + 22}, ${q.x} ${q.y}`;
  };
  return [first, link(k[0], k[1]), link(k[1], k[2])];
}

function Knot({ tie }: { tie: MotionValue<number> }) {
  const scale = useTransform(tie, [0, 0.7, 1], [0.2, 1.25, 1]);
  const rotate = useTransform(tie, [0, 1], [-120, 0]);
  return (
    <span className="st-knot" data-knot="">
      <motion.svg viewBox="0 0 40 30" style={{ scale, rotate }} aria-hidden="true">
        <path d="M20 15 C 4 1, -1 27, 20 15 C 36 1, 41 27, 20 15" fill="var(--sindoor)" />
        <path d="M20 15 L 12 28 M20 15 L 27 28" stroke="var(--sindoor)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="20" cy="15" r="4.2" fill="#6E0F14" />
      </motion.svg>
    </span>
  );
}

/** One line of the story, lit while the scroll is on it. */
function Beat({
  p,
  i,
  n,
  label,
  text,
}: {
  p: MotionValue<number>;
  i: number;
  n: number;
  label: string;
  text: string;
}) {
  const step = (END - START) / n;
  const from = START + i * step;
  const to = from + step;
  const last = i === n - 1;
  const tie = useWindow(p, from - 0.03, from + 0.02);
  // phone: one at a time; desktop: all three, the current one lit
  const solo = useTransform(
    p,
    last ? [from, from + 0.04] : [from, from + 0.04, to - 0.03, to],
    last ? [0, 1] : [0, 1, 1, 0],
  );
  const lit = useTransform(
    p,
    last ? [0.3, from - 0.02, from + 0.02] : [0.3, from - 0.02, from + 0.02, to - 0.02, to + 0.02],
    last ? [0, 0.3, 1] : [0, 0.3, 1, 1, 0.55],
  );
  const y = useTransform(p, [from - 0.02, from + 0.04], [14, 0]);
  return (
    <li className="st-beat" style={{ '--i': i } as CSSProperties}>
      <Knot tie={tie} />
      <motion.div className="st-beat-say st-beat-solo" style={{ opacity: solo, y }}>
        <h3>{label}</h3>
        <p>{text}</p>
      </motion.div>
      <motion.div className="st-beat-say st-beat-list" style={{ opacity: lit }}>
        <h3>{label}</h3>
        <p>{text}</p>
      </motion.div>
    </li>
  );
}

/** Until `gaatchhora` exists: the two of them in arches that slide together. */
function Pair({ p }: { p: MotionValue<number> }) {
  const close = useWindow(p, 0.2, 0.55);
  const lx = useTransform(close, [0, 1], ['-34%', '0%']);
  const rx = useTransform(close, [0, 1], ['34%', '0%']);
  return (
    <div className="st-pair">
      <motion.div className="st-mini" style={{ x: lx, rotate: -3 }}>
        <Img srcs={['bride-portrait']} alt={invite.couple.bride} />
      </motion.div>
      <motion.div className="st-mini" style={{ x: rx, rotate: 3 }}>
        <Img srcs={['groom-portrait']} alt={invite.couple.groom} />
      </motion.div>
    </div>
  );
}

const LAMPS = 9;

/**
 * গাঁটছড়া as a jatra stage: curtains part, a spotlight finds the two of them,
 * footlamps flicker, and the red cloth that ties them runs out of the
 * picture and knots itself at each line of their story.
 */
export function Story() {
  const t = invite.story;
  const ref = useRef<HTMLElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const couple = useRef<HTMLDivElement>(null);
  const beatsRef = useRef<HTMLOListElement>(null);
  const p = useSceneProgress(ref);
  const [hasArt, setHasArt] = useState(false);
  const [paths, setPaths] = useState<string[]>([]);

  const open = useWindow(p, 0.03, 0.36);
  const curtain = useTransform(open, [0, 1], [1, 0.14]);
  const sway = useTransform(open, [0, 0.5, 1], [0, 2.5, 0]);
  const swayR = useTransform(sway, (v) => -v);
  const artScale = useTransform(p, [0, 0.45], [1.12, 1]);
  const spot = useTransform(open, [0.4, 1], [0, 1]);
  const title = useWindow(p, 0.26, 0.44);
  const flourish = useWindow(p, 0.34, 0.48);
  const lineO = useTransform(p, [0.4, 0.5], [0, 1]);

  const n = t.beats.length;
  const step = (END - START) / n;
  const seg0 = useWindow(p, 0.38, START);
  const seg1 = useWindow(p, START + step - 0.07, START + step - 0.01);
  const seg2 = useWindow(p, START + 2 * step - 0.07, START + 2 * step - 0.01);
  const segs = [seg0, seg1, seg2];

  useEffect(() => {
    const measure = () => {
      const root = world.current;
      const c = couple.current;
      if (!root || !c) return;
      const knots = Array.from(root.querySelectorAll<HTMLElement>('[data-knot]')).filter((k) => k.offsetParent);
      const pts = knots.map((k) => offsetIn(k, root)).filter((q): q is Pt => !!q);
      const a = { x: c.offsetLeft + c.offsetWidth * ART_KNOT.x, y: c.offsetTop + c.offsetHeight * ART_KNOT.y };
      setPaths(threadPaths(a, pts));
    };
    measure();
    document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure);
    if (world.current) ro.observe(world.current);
    if (beatsRef.current) ro.observe(beatsRef.current);
    return () => ro.disconnect();
  }, [hasArt]);

  return (
    <PinnedScene id="story" className="st" length={3.8} sceneRef={ref}>
      <div className="st-world" ref={world}>
        <motion.span className="st-spot" style={{ opacity: spot }} aria-hidden="true" />

        <div className="st-head">
          <InkTitle progress={title}>{t.title}</InkTitle>
          <Flourish progress={flourish} className="st-flourish" />
          <motion.p className="st-sub" style={{ opacity: lineO }}>
            {t.line}
          </motion.p>
        </div>

        <motion.div ref={couple} className={`st-couple ${hasArt ? 'has-art' : ''}`} style={{ scale: artScale }}>
          <Img
            srcs={['gaatchhora']}
            alt={t.title}
            className="st-img"
            onPick={() => setHasArt(true)}
            fallback={<Pair p={p} />}
          />
        </motion.div>

        {hasArt && (
          <svg className="st-thread" aria-hidden="true">
            {paths.map((d, i) => (
              <motion.path key={i} d={d} style={{ pathLength: segs[i] }} />
            ))}
          </svg>
        )}

        <ol className="st-beats" ref={beatsRef}>
          {t.beats.map((b, i) => (
            <Beat key={b.label} p={p} i={i} n={n} label={b.label} text={b.text} />
          ))}
        </ol>
      </div>

      <div className="st-foot" aria-hidden="true">
        {Array.from({ length: LAMPS }, (_, i) => (
          <span key={i} className="st-lamp" style={{ '--d': `${(i * 0.37) % 1.3}s` } as CSSProperties}>
            <span className="st-flame" />
          </span>
        ))}
      </div>

      <div className="st-curtains" aria-hidden="true">
        <motion.div className="st-curtain st-curtain-l" style={{ scaleX: curtain, skewY: sway }}>
          <span className="st-cloth" />
        </motion.div>
        <motion.div className="st-curtain st-curtain-r" style={{ scaleX: curtain, skewY: swayR }}>
          <span className="st-cloth" />
        </motion.div>
      </div>
      <div className="st-valance-wrap" aria-hidden="true">
        <Img srcs={['valance']} className="st-valance-img" fallback={<div className="st-valance" />} />
      </div>
    </PinnedScene>
  );
}

export default Story;
