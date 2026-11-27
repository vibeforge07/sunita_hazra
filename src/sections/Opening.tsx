import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useLenis } from 'lenis/react';
import { invite } from '../content/invite';
import { Img } from '../components/Img';
import { EASE } from '../components/Reveal';
import { PinnedScene, useSceneProgress } from '../components/Scene';
import { shower } from '../components/Petals';
import { glide } from '../lib/glide';
import { useGuestName } from '../lib/bn';
import './Opening.css';

/**
 * The cover. Scroll (or tap the seal) and the sindoor spreads out of the seal
 * until the whole screen is red, with the gold alpona still turning on top.
 */
export function Opening() {
  const ref = useRef<HTMLElement>(null);
  const sealRef = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();
  const guest = useGuestName();
  const t = invite.opening;
  const p = useSceneProgress(ref);

  // scroll story
  const bgScale = useTransform(p, [0, 0.6], [1, 1.12]);
  const hint = useTransform(p, [0, 0.08], [1, 0]);
  const leftX = useTransform(p, [0, 0.32], ['0%', '-60%']);
  const rightX = useTransform(p, [0, 0.32], ['0%', '60%']);
  const propY = useTransform(p, [0, 0.32], ['0%', '30%']);
  const propRotL = useTransform(p, [0, 0.32], [0, -14]);
  const propRotR = useTransform(p, [0, 0.32], [0, 14]);
  const flood = useTransform(p, [0.12, 0.58], [0.9, 11], { ease: (v) => v * v });
  const sealScale = useTransform(p, [0, 0.6], [1, 1.12]);
  const ringTurn = useTransform(p, [0, 1], [0, 140]);
  const blessingColor = useTransform(p, [0.28, 0.48], ['#8C0F17', '#F2D58F']);
  const blessingBg = useTransform(p, [0.2, 0.4], ['rgba(255, 248, 231, 0.78)', 'rgba(255, 248, 231, 0)']);
  const blessingBorder = useTransform(p, [0.2, 0.4], ['rgba(184, 138, 44, 0.35)', 'rgba(184, 138, 44, 0)']);
  const nameColor = useTransform(p, [0.3, 0.5], ['#6E0F14', '#E9C982']);
  const dateColor = useTransform(p, [0.3, 0.5], ['#5B3A2C', '#FFF1D6']);
  const guestColor = useTransform(p, [0.3, 0.5], ['#B3121B', '#FFF1D6']);
  const endHint = useTransform(p, [0.66, 0.78], [0, 1]);
  // the decorations leave as the sindoor spreads: toran and malas up, flowers down
  const hangY = useTransform(p, [0.04, 0.34], ['0%', '-115%'], { ease: (v) => v * v });
  const bedY = useTransform(p, [0.04, 0.3], ['0%', '115%'], { ease: (v) => v * v });
  const paisFade = useTransform(p, [0.08, 0.3], [1, 0]);

  // the seal leans towards the pointer on desktop
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const tiltX = useSpring(useTransform(my, [-1, 1], [9, -9]), { stiffness: 120, damping: 18 });
  const tiltY = useSpring(useTransform(mx, [-1, 1], [-11, 11]), { stiffness: 120, damping: 18 });
  const driftL = useSpring(useTransform(mx, [-1, 1], [14, -14]), { stiffness: 80, damping: 20 });
  const driftR = useSpring(useTransform(mx, [-1, 1], [-14, 14]), { stiffness: 80, damping: 20 });

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    mx.set((e.clientX / window.innerWidth) * 2 - 1);
    my.set((e.clientY / window.innerHeight) * 2 - 1);
  };

  const play = () => {
    window.dispatchEvent(new CustomEvent('gaatchhora:play-music'));
    const r = sealRef.current?.getBoundingClientRect();
    if (r) shower(r.left + r.width / 2, r.top + r.height / 2, 34, 1.1);
    const el = ref.current;
    if (!el) return;
    const to = el.offsetTop + (el.offsetHeight - window.innerHeight) * 0.72;
    glide(lenis, to, 2.6);
  };

  const goNext = () => {
    const next = document.getElementById('bride');
    if (!next) return;
    glide(lenis, next, 1.6);
  };

  return (
    <PinnedScene id="top" className="op" length={2.3} sceneRef={ref}>
      <div className="op-stage" onPointerMove={onMove}>
        <motion.div className="op-bgwrap" style={{ scale: bgScale }}>
          <Img srcs={['opening-paper']} wide="opening-paper-wide" className="op-bg" eager />
        </motion.div>

        {/* gold paisley in the top corners, drawn in slowly */}
        <motion.div className="op-decor" aria-hidden="true" style={{ opacity: paisFade }}>
          {(['l', 'r'] as const).map((s) => (
            <motion.div key={s} className={`op-pais op-pais-${s}`} style={{ x: s === 'l' ? driftL : driftR }}>
              <motion.img
                src="/img/gate-paisley.webp"
                alt=""
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.6, ease: EASE, delay: 0.4 }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* marigold strands and the toran drop in from the top and sway */}
        <motion.div className="op-decor op-hang" aria-hidden="true" style={{ y: hangY }}>
          {(['l', 'r'] as const).flatMap((s) =>
            [1, 2, 3, 4].map((n) => (
              <motion.div
                key={s + n}
                className={`op-mala op-mala-${s} op-m${n}`}
                initial={{ y: '-100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1.2, ease: EASE, delay: 0.3 + n * 0.1 + (s === 'r' ? 0.05 : 0) }}
              >
                <motion.img
                  src="/img/gate-mala.webp"
                  alt=""
                  animate={{ rotate: [0, 1.1, 0, -1.1, 0] }}
                  transition={{ duration: 5.6, ease: 'easeInOut', repeat: Infinity, delay: 1.6 + n * 0.7 }}
                />
              </motion.div>
            )),
          )}
          <motion.div
            className="op-toran"
            initial={{ y: '-100%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 1, ease: EASE, delay: 0.15 }}
          />
        </motion.div>

        {/* a bed of flowers grows up along the bottom */}
        <motion.div className="op-decor op-bed" aria-hidden="true" style={{ y: bedY }}>
          <motion.div
            className="op-flowers"
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 1, ease: EASE, delay: 1 }}
          />
        </motion.div>

        <div className="op-inner">
          <motion.p
            className="op-blessing"
            style={{ color: blessingColor, backgroundColor: blessingBg, borderColor: blessingBorder }}
          >
            <motion.span
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
            >
              {t.blessing}
            </motion.span>
          </motion.p>

          {guest && (
            <motion.p
              className="op-guest"
              style={{ color: guestColor }}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 1.9 }}
            >
              {t.guestLine.replace('{name}', guest)}
            </motion.p>
          )}

          <motion.div className="op-tilt" style={{ rotateX: tiltX, rotateY: tiltY }}>
            <motion.button
              ref={sealRef}
              type="button"
              className="op-seal"
              onClick={play}
              aria-label={`${t.titleTop} ${t.titleBottom}`}
              style={{ scale: sealScale }}
              whileTap={{ scale: 0.96 }}
            >
              <motion.span className="op-flood" aria-hidden="true" style={{ scale: flood }} />
              <motion.span className="op-ring-turn" aria-hidden="true" style={{ rotate: ringTurn }}>
                <motion.span
                  className="op-ring"
                  initial={{ opacity: 0, scale: 0.86 }}
                  animate={{ opacity: 1, scale: 1, rotate: 360 }}
                  transition={{
                    opacity: { duration: 1.2, ease: EASE, delay: 0.3 },
                    scale: { duration: 1.4, ease: EASE, delay: 0.3 },
                    rotate: { duration: 120, ease: 'linear', repeat: Infinity },
                  }}
                />
              </motion.span>
              <motion.span
                className="op-disc"
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.55 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.75 }}
              >
                <Img srcs={['sindoor-disc']} eager />
              </motion.span>
              <span className="op-title">
                <motion.span
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: EASE, delay: 1.15 }}
                >
                  {t.titleTop}
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: EASE, delay: 1.35 }}
                >
                  {t.titleBottom}
                </motion.span>
              </span>
              <motion.span className="op-pulse" aria-hidden="true" style={{ opacity: hint }} />
            </motion.button>
          </motion.div>

          <motion.div
            className="op-names"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 1.6 }}
          >
            <motion.h1 style={{ color: nameColor }}>{t.names}</motion.h1>
            <motion.p style={{ color: dateColor }}>{t.dateBn}</motion.p>
          </motion.div>
        </div>

        <motion.div className="op-prop op-prop-l" style={{ x: leftX, y: propY, rotate: propRotL }}>
          <motion.div style={{ x: driftL }}>
            <motion.div
              initial={{ x: '-115%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 1.3, ease: EASE, delay: 1.1 }}
            >
              <Img srcs={['props-left']} eager />
            </motion.div>
          </motion.div>
        </motion.div>
        <motion.div className="op-prop op-prop-r" style={{ x: rightX, y: propY, rotate: propRotR }}>
          <motion.div style={{ x: driftR }}>
            <motion.div
              initial={{ x: '115%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 1.3, ease: EASE, delay: 1.25 }}
            >
              <Img srcs={['props-right']} eager />
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.button type="button" className="op-hint op-hint-tap" onClick={play} style={{ opacity: hint }}>
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 2.1 }}>
            {t.tapHint}
          </motion.span>
        </motion.button>

        <motion.button type="button" className="op-hint op-hint-end" onClick={goNext} style={{ opacity: endHint }}>
          <span>{t.hint}</span>
          <motion.svg
            viewBox="0 0 20 28"
            aria-hidden="true"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path d="M10 2v22M3 17l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </motion.svg>
        </motion.button>
      </div>
    </PinnedScene>
  );
}

export default Opening;
