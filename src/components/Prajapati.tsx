import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useAnimationControls,
  useAnimationFrame,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useVelocity,
} from 'motion/react';
import { shower } from './Petals';
import './Prajapati.css';

const VISIT = 'gaatchhora:visit';

/** Send the prajapati to bless a spot on screen (client coordinates). */
export function visit(x: number, y: number) {
  window.dispatchEvent(new CustomEvent(VISIT, { detail: { x, y } }));
}

/**
 * The prajapati, the old emblem of Bengali wedding cards, keeps the guest
 * company down the page. It flaps faster when you scroll, and a tap sends it
 * on a little loop that leaves gold behind.
 */
export function Prajapati() {
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const wingL = useMotionValue(0);
  const wingR = useMotionValue(0);
  const bob = useMotionValue(0);
  const phase = useRef(0);
  const speed = useRef(0.006);
  const [shown, setShown] = useState(false);
  const fly = useAnimationControls();
  const travel = useAnimationControls();
  const btn = useRef<HTMLButtonElement>(null);
  const home = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  // fly to a tapped person, circle once over them, drop gold, fly home
  useEffect(() => {
    const go = (e: Event) => {
      const { x, y } = (e as CustomEvent<{ x: number; y: number }>).detail;
      const r = home.current?.getBoundingClientRect();
      if (!r || busy.current) return;
      busy.current = true;
      setShown(true);
      const dx = x - (r.left + r.width / 2);
      const dy = y - (r.top + r.height / 2) - 30;
      speed.current = 0.05;
      window.setTimeout(() => shower(x, y - 20, 18, 0.7), 1500);
      travel
        .start({
          x: [0, dx * 0.45, dx + 34, dx, dx - 34, dx, 0],
          y: [0, dy * 0.45 - 110, dy - 24, dy - 52, dy - 24, dy, 0],
          rotate: [0, -18, 10, -6, 8, -4, 0],
          transition: { duration: 4.2, times: [0, 0.22, 0.36, 0.46, 0.56, 0.66, 1], ease: 'easeInOut' },
        })
        .then(() => {
          busy.current = false;
        });
    };
    window.addEventListener(VISIT, go);
    return () => window.removeEventListener(VISIT, go);
  }, [travel]);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const on = y > window.innerHeight * 1.2;
    if (on !== shown) setShown(on);
  });

  useAnimationFrame((_, delta) => {
    if (!shown) return;
    const v = Math.min(1, Math.abs(velocity.get()) / 2400);
    const target = 0.006 + v * 0.03;
    speed.current += (target - speed.current) * 0.08;
    phase.current += delta * speed.current;
    // wings mostly open, folding up quickly and opening slowly
    const s = Math.sin(phase.current);
    const angle = 8 + (s > 0 ? s * 62 : s * 18);
    wingL.set(angle);
    wingR.set(-angle);
    bob.set(Math.sin(phase.current * 0.18) * 6);
  });

  const loop = () => {
    const r = btn.current?.getBoundingClientRect();
    if (r) shower(r.left + r.width / 2, r.top + r.height / 2, 14, 0.6);
    speed.current = 0.05;
    fly.start({
      x: [0, -90, -150, -60, 0],
      y: [0, -140, -60, -190, 0],
      rotate: [0, -24, 12, -10, 0],
      transition: { duration: 2.4, ease: 'easeInOut' },
    });
  };

  return (
    <motion.div
      ref={home}
      className="pj"
      initial={false}
      animate={shown ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 60, scale: 0.6 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div animate={travel}>
      <motion.button
        ref={btn}
        type="button"
        className="pj-btn"
        aria-label="প্রজাপতি"
        onClick={loop}
        animate={fly}
        style={{ y: bob }}
      >
        <span className="pj-body">
          <motion.span className="pj-wing pj-wing-l" style={{ rotateY: wingL }} />
          <motion.span className="pj-wing pj-wing-r" style={{ rotateY: wingR }} />
        </span>
      </motion.button>
      </motion.div>
    </motion.div>
  );
}

export default Prajapati;
