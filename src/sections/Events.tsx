import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useMotionValueEvent, useTransform } from 'motion/react';
import { invite } from '../content/invite';
import { Img } from '../components/Img';
import { PinnedScene, useSceneProgress, useWindow, InkTitle, Flourish } from '../components/Scene';
import { toBnDigits } from '../lib/bn';
import './Events.css';

const ROLL: [number, number] = [0.08, 0.2];
const SLIDE: [number, number] = [0.22, 0.91];

/**
 * Scroll position (0..1) to a panel position (0..n-1) that rests on each
 * ceremony for a while and eases between them, like turning a scroll by hand.
 */
function rest(s: number, n: number): number {
  if (n < 2) return 0;
  const v = Math.min(1, Math.max(0, s)) * (n - 1);
  const i = Math.min(n - 2, Math.floor(v));
  const f = Math.min(1, Math.max(0, (v - i - 0.28) / 0.44));
  return i + f * f * (3 - 2 * f);
}

/**
 * অনুষ্ঠান as a painted pata scroll: the two rollers start together, roll
 * apart, and the five ceremonies slide past as you scroll.
 */
export function Events() {
  const t = invite.events;
  const n = t.items.length;
  const ref = useRef<HTMLElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const p = useSceneProgress(ref);
  const dist = useMotionValue(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const measure = () => {
      const tr = trackRef.current;
      const first = tr?.firstElementChild as HTMLElement | null;
      if (!tr || !first) return;
      // centre of the first ceremony to centre of the last (scrollWidth drops the end padding)
      dist.set(first.offsetWidth * (n - 1));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (windowRef.current) ro.observe(windowRef.current);
    return () => ro.disconnect();
  }, [dist, n]);

  const title = useWindow(p, 0, 0.08);
  const flourish = useWindow(p, 0.03, 0.1);
  const roll = useWindow(p, ROLL[0], ROLL[1]);
  const slide = useWindow(p, SLIDE[0], SLIDE[1]);
  // rollers meet in the middle, then roll out to the edges (pure CSS lengths, no measuring)
  const rodInset = useTransform(roll, (r) => `calc((50cqw - var(--rod)) * ${(1 - r).toFixed(4)})`);
  const rodInsetR = useTransform(roll, (r) => `calc((50cqw - var(--rod)) * ${(r - 1).toFixed(4)})`);
  const clip = useTransform(roll, (r) => `inset(0 ${50 * (1 - r)}% 0 ${50 * (1 - r)}%)`);
  const trackX = useTransform([slide, dist], ([s, d]: number[]) => (-rest(s, n) / (n - 1)) * d);
  const countIn = useTransform(p, [0.18, 0.24], [0, 1]);
  const hint = useTransform(p, [0, 0.12, 0.2], [0, 1, 0]);

  useMotionValueEvent(slide, 'change', (v) => {
    const i = Math.round(rest(v, n));
    setActive((a) => (a === i ? a : i));
  });

  return (
    <PinnedScene id="events" className="ev" length={1.4 + n * 0.75} sceneRef={ref}>
      <div className="alpona-mark ev-mark ev-mark-a" />
      <div className="alpona-mark ev-mark ev-mark-b" />

      <div className="ev-head">
        <InkTitle progress={title}>{t.title}</InkTitle>
        <Flourish progress={flourish} className="ev-flourish" />
      </div>

      <div className="ev-scroll">
        <motion.div className="ev-cloth" style={{ clipPath: clip, WebkitClipPath: clip }}>
          <span className="ev-band ev-band-top" aria-hidden="true" />
          <div className="ev-window" ref={windowRef}>
            <motion.ol className="ev-track" ref={trackRef} style={{ x: trackX }}>
              {t.items.map((e, i) => (
                <li key={e.id} className={`ev-panel ev-${e.id} ${i === active ? 'is-on' : ''}`}>
                  <figure className="ev-pic">
                    <Img srcs={[`${e.image}-soft`, e.image]} alt={e.name} className="ev-img" />
                  </figure>
                  <div className="ev-meta">
                    <h3 className="ev-name">{e.name}</h3>
                    <p className="ev-day">{e.day}</p>
                    <p className="ev-time">{e.time}</p>
                  </div>
                </li>
              ))}
            </motion.ol>
          </div>
          <span className="ev-band ev-band-bottom" aria-hidden="true" />
        </motion.div>
        <motion.span className="ev-rod ev-rod-l" style={{ x: rodInset }} aria-hidden="true" />
        <motion.span className="ev-rod ev-rod-r" style={{ x: rodInsetR }} aria-hidden="true" />
      </div>

      <motion.p className="ev-hint" style={{ opacity: hint }}>
        {t.hint}
      </motion.p>
      <motion.p className="ev-count" aria-live="polite" style={{ opacity: countIn }}>
        <span>{toBnDigits(active + 1)}</span> / {toBnDigits(n)}
      </motion.p>
    </PinnedScene>
  );
}

export default Events;
