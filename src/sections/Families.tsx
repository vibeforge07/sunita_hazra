import { useEffect, useRef, useState } from 'react';
import { motion, useAnimationControls, useTransform, type MotionValue } from 'motion/react';
import { useLenis } from 'lenis/react';
import { glide } from '../lib/glide';
import { invite } from '../content/invite';
import { Img, useIsDesktop } from '../components/Img';
import { PinnedScene, useSceneProgress, useWindow, InkTitle, Flourish } from '../components/Scene';
import { TuniLights } from '../components/TuniLights';
import { visit } from '../components/Prajapati';
import { shower } from '../components/Petals';
import './Families.css';

type Side = 'bride' | 'groom';
type Pt = { x: number; y: number };

const CAPTION: Record<Side, string> = { bride: 'কনেপক্ষ', groom: 'বরপক্ষ' };
const THREAD: [number, number] = [0.46, 0.6];
const TIE: [number, number] = [0.58, 0.66];
const STEPS = 4;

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

/**
 * One family walks in from its side of the courtyard, a few happy hops,
 * and stops on an alpana that paints itself under their feet.
 */
function Family({
  side,
  p,
  onTap,
}: {
  side: Side;
  p: MotionValue<number>;
  onTap: (side: Side, el: HTMLElement | null) => void;
}) {
  const rows = invite.families[side];
  const fig = useRef<HTMLButtonElement>(null);
  const hop = useAnimationControls();
  const dir = side === 'bride' ? -1 : 1;
  const [a, b] = side === 'bride' ? [0.05, 0.3] : [0.11, 0.36];
  const walk = useWindow(p, a, b);
  const x = useTransform(walk, [0, 1], [`${dir * 64}vw`, '0vw']);
  const opacity = useTransform(walk, [0, 0.12], [0, 1]);
  const bob = useTransform(walk, (v) => -Math.abs(Math.sin(v * Math.PI * STEPS)) * 18 * (1 - v));
  const tilt = useTransform(walk, (v) => Math.sin(v * Math.PI * STEPS) * 4 * (1 - v));

  // the alpana under their feet, then turning slowly with the scroll
  const paint = useWindow(p, b - 0.06, b + 0.08);
  const ringScale = useTransform(paint, [0, 1], [0.35, 1]);
  const ringO = useTransform(paint, [0, 0.4], [0, 1]);
  const ringRotate = useTransform([paint, p], ([r, q]: number[]) => (1 - r) * -150 + q * 70 * -dir);
  const capO = useTransform(paint, [0.5, 1], [0, 1]);

  const jump = () => hop.start({ y: [0, -26, 0, -9, 0], transition: { duration: 0.75, ease: 'easeOut' } });

  return (
    <motion.div className={`fm-fam fm-fam-${side}`} style={{ x, opacity }}>
      <div className="fm-stand">
        <span className="fm-ground" aria-hidden="true">
          <motion.span className="fm-ring" style={{ scale: ringScale, rotate: ringRotate, opacity: ringO }}>
            <Img srcs={['alpona-ring']} className="fm-ring-img" />
          </motion.span>
        </span>
        <motion.div className="fm-walk" style={{ y: bob, rotate: tilt }}>
          <motion.button
            ref={fig}
            type="button"
            className="fm-figure"
            aria-label={rows[0].value}
            animate={hop}
            onPointerEnter={jump}
            onClick={() => {
              jump();
              onTap(side, fig.current);
            }}
          >
            <Img srcs={[`family-${side}`]} alt={rows[0].value} className="fm-img" />
          </motion.button>
        </motion.div>
        <span className="fm-hand" data-hand="" />
      </div>
      <motion.p className="fm-caption" style={{ opacity: capO }}>
        {CAPTION[side]}
      </motion.p>
    </motion.div>
  );
}

function Names({ side, opacity }: { side: Side; opacity: MotionValue<number> }) {
  const rows = invite.families[side];
  const y = useTransform(opacity, [0, 1], [12, 0]);
  return (
    <motion.dl className={`fm-names fm-names-${side}`} style={{ opacity, y }}>
      {rows.map((r, i) => {
        // কল্যাণীয়া তিতলি: the blessing small, the name big
        const cut = i === 0 ? r.value.indexOf(' ') : -1;
        return (
          <div key={r.label} className={`fm-row ${i === 0 ? 'fm-row-main' : ''}`}>
            <dt>{r.label}</dt>
            <dd>
              {cut > 0 ? (
                <>
                  <span className="fm-honor">{r.value.slice(0, cut)}</span>{' '}
                  <span className="fm-given">{r.value.slice(cut + 1)}</span>
                </>
              ) : (
                r.value
              )}
            </dd>
          </div>
        );
      })}
    </motion.dl>
  );
}

/**
 * দুই বাড়ি: a wedding-house courtyard. Marigold toran overhead, টুনি lights
 * on the red wall, a red-oxide floor. The two families walk in from either
 * side, alpana blooms under their feet, the mangal ghot rises between them
 * and a red-and-gold thread ties one house to the other.
 */
export function Families() {
  const t = invite.families;
  const ref = useRef<HTMLElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const knotRef = useRef<HTMLSpanElement>(null);
  const ghatRef = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();
  const desktop = useIsDesktop();
  const p = useSceneProgress(ref);
  const [line, setLine] = useState<{ d: string; mid: Pt } | null>(null);
  const fired = useRef(false);

  const toranY = useTransform(p, [0, 0.12], ['-26%', '0%']);
  const markTurn = useTransform(p, [0, 1], [-20, 40]);
  const lightsO = useTransform(p, [0.08, 0.2], [0, 1]);
  const title = useWindow(p, 0.02, 0.14);
  const flourish = useWindow(p, 0.08, 0.18);
  const subO = useTransform(p, [0.12, 0.2], [0, 1]);
  const rise = useWindow(p, 0.36, 0.46);
  const ghatScale = useTransform(rise, [0, 0.7, 1], [0, 1.12, 1]);
  const ghatY = useTransform(rise, [0, 1], [30, 0]);
  const propsO = useTransform(p, [0.4, 0.5], [0, 1]);
  const propsY = useTransform(p, [0.4, 0.5], [40, 0]);
  const thread = useWindow(p, THREAD[0], THREAD[1]);
  const tie = useWindow(p, TIE[0], TIE[1]);
  const knotScale = useTransform(tie, [0, 0.7, 1], [0, 1.3, 1]);
  const knotRotate = useTransform(tie, [0, 1], [-140, 0]);

  // desktop: both families named at once; phone: one after the other
  const deskBride = useTransform(p, [0.28, 0.36], [0, 1]);
  const deskGroom = useTransform(p, [0.34, 0.42], [0, 1]);
  const soloBride = useTransform(p, [0.3, 0.36, 0.62, 0.66], [0, 1, 1, 0]);
  const soloGroom = useTransform(p, [0.66, 0.72], [0, 1]);

  useEffect(() => {
    const measure = () => {
      const root = world.current;
      if (!root) return;
      const hands = Array.from(root.querySelectorAll<HTMLElement>('[data-hand]'))
        .map((n) => offsetIn(n, root))
        .filter((q): q is Pt => !!q);
      if (hands.length < 2) return;
      const [a, b] = hands;
      const d = b.x - a.x;
      const sag = d * 0.16;
      setLine({
        d: `M${a.x} ${a.y} C${a.x + d / 3} ${a.y + sag}, ${b.x - d / 3} ${b.y + sag}, ${b.x} ${b.y}`,
        mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 + sag * 0.75 },
      });
    };
    measure();
    document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure);
    if (world.current) ro.observe(world.current);
    return () => ro.disconnect();
  }, []);

  // flowers fly when the two houses are tied
  useEffect(
    () =>
      tie.on('change', (v) => {
        if (v > 0.98 && !fired.current) {
          fired.current = true;
          const r = knotRef.current?.getBoundingClientRect();
          if (r) shower(r.left + r.width / 2, r.top + r.height / 2, 30, 1);
        }
        if (v < 0.4) fired.current = false;
      }),
    [tie],
  );

  const onTap = (side: Side, el: HTMLElement | null) => {
    const r = el?.getBoundingClientRect();
    if (r) visit(r.left + r.width / 2, r.top + r.height * 0.25);
    if (desktop) return;
    // on a phone, tapping a family brings up their names
    const sec = ref.current;
    if (!sec) return;
    const travel = sec.offsetHeight - window.innerHeight;
    const to = sec.offsetTop + travel * (side === 'bride' ? 0.46 : 0.8);
    glide(lenis, to, 1.4);
  };

  const blessGhat = () => {
    const r = ghatRef.current?.getBoundingClientRect();
    if (r) shower(r.left + r.width / 2, r.top + r.height * 0.15, 18, 0.7);
  };

  return (
    <PinnedScene id="families" className="fm" length={2.8} sceneRef={ref}>
      <motion.div className="alpona-mark fm-mark" style={{ rotate: markTurn }} aria-hidden="true" />
      <span className="fm-floor" aria-hidden="true" />

      <motion.div className="fm-lights-wrap" style={{ opacity: lightsO }} aria-hidden="true">
        <TuniLights className="fm-lights fm-lights-phone" rows={1} swags={2} count={9} sag={30} />
        <TuniLights className="fm-lights fm-lights-desk" rows={1} swags={4} count={11} sag={28} />
      </motion.div>

      <motion.div className="fm-toran" style={{ y: toranY }} aria-hidden="true">
        <Img srcs={['toran']} wide="toran-wide" className="fm-toran-img" eager />
      </motion.div>

      <div className="fm-world" ref={world}>
        <div className="fm-head">
          <InkTitle progress={title} className="fm-title">
            {t.title}
          </InkTitle>
          <Flourish progress={flourish} className="fm-flourish" />
          <motion.p className="fm-sub" style={{ opacity: subO }}>
            {t.line}
          </motion.p>
        </div>

        <div className="fm-court">
          <Names side="bride" opacity={desktop ? deskBride : soloBride} />
          <Family side="bride" p={p} onTap={onTap} />
          <motion.button
            ref={ghatRef}
            type="button"
            className="fm-ghat"
            style={{ scale: ghatScale, y: ghatY }}
            onClick={blessGhat}
            aria-label="মঙ্গলঘট"
          >
            <Img srcs={['mangal-ghat']} alt="" className="fm-ghat-img" />
          </motion.button>
          <Family side="groom" p={p} onTap={onTap} />
          <Names side="groom" opacity={desktop ? deskGroom : soloGroom} />
        </div>

        {line && (
          <>
            <svg className="fm-thread" aria-hidden="true">
              <defs>
                <mask id="fm-thread-mask" maskUnits="userSpaceOnUse">
                  <motion.path d={line.d} stroke="#fff" strokeWidth="14" fill="none" style={{ pathLength: thread }} />
                </mask>
              </defs>
              <g mask="url(#fm-thread-mask)">
                <path className="fm-cord" d={line.d} />
                <path className="fm-cord-twist" d={line.d} />
              </g>
            </svg>
            <motion.span
              ref={knotRef}
              className="fm-knot"
              style={{ left: line.mid.x, top: line.mid.y, scale: knotScale, rotate: knotRotate }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 40 30">
                <path d="M20 15 C 4 1, -1 27, 20 15 C 36 1, 41 27, 20 15" fill="#F2C14E" stroke="#B3121B" strokeWidth="1.6" />
                <path d="M20 15 L 12 28 M20 15 L 27 28" stroke="#F2C14E" strokeWidth="3" strokeLinecap="round" />
                <circle cx="20" cy="15" r="4.4" fill="#B3121B" />
              </svg>
            </motion.span>
          </>
        )}
      </div>

      <motion.div className="fm-props" style={{ opacity: propsO, y: propsY }} aria-hidden="true">
        <Img srcs={['props-left']} className="fm-prop fm-prop-l" />
        <Img srcs={['props-right']} className="fm-prop fm-prop-r" />
      </motion.div>
    </PinnedScene>
  );
}

export default Families;
