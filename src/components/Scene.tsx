import { useEffect, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useIsDesktop } from './Img';
import { EASE } from './Reveal';
import './Scene.css';

/**
 * Progress 0..1 of a pinned scene: 0 when its top reaches the top of the
 * screen, 1 when its bottom reaches the bottom.
 */
export function useSceneProgress(ref: RefObject<HTMLElement | null>): MotionValue<number> {
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return scrollYProgress;
}

/** Map a progress window [a, b] to 0..1, clamped. */
export function useWindow(p: MotionValue<number>, a: number, b: number): MotionValue<number> {
  return useTransform(p, [a, b], [0, 1], { clamp: true });
}

/** A tall wrapper with a sticky, full-screen stage inside. */
export function PinnedScene({
  id,
  className = '',
  length,
  sceneRef,
  children,
  stageClassName = '',
}: {
  id: string;
  className?: string;
  /** Total height in screens, e.g. 2.6 */
  length: number;
  sceneRef: RefObject<HTMLElement | null>;
  children: ReactNode;
  stageClassName?: string;
}) {
  // scenes far from the screen are not painted and their lamps stop
  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.toggleAttribute('data-near', e.isIntersecting), {
      rootMargin: '70% 0px',
    });
    io.observe(el);
    return () => io.disconnect();
  }, [sceneRef]);

  return (
    <section
      ref={sceneRef}
      id={id}
      className={`pin ${className}`}
      style={{ '--len': length } as CSSProperties}
    >
      <div className={`pin-stage ${stageClassName}`}>{children}</div>
    </section>
  );
}

/** Thin ornamental rule under titles, drawn in with the title. */
export function Flourish({
  progress,
  className = '',
  inView,
}: {
  progress?: MotionValue<number>;
  className?: string;
  inView?: boolean;
}) {
  const draw = progress ?? undefined;
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  const anim = draw
    ? { style: { pathLength: draw } }
    : inView
      ? {
          initial: { pathLength: 0 },
          whileInView: { pathLength: 1 },
          viewport: { once: true, amount: 0.8 },
          transition: { duration: 1.2, ease: EASE },
        }
      : {};
  return (
    <svg className={`flourish ${className}`} viewBox="0 0 260 28" aria-hidden="true">
      {/* left arm */}
      <motion.path {...common} {...anim} strokeWidth="1.4" d="M118 14 C 108 14, 104 6, 96 8 C 89 10, 91 19, 98 18 C 103 17, 102 11, 97 12" />
      <motion.path {...common} {...anim} strokeWidth="1.2" d="M92 14 L 14 14" />
      <motion.path {...common} {...anim} strokeWidth="1.2" d="M60 14 C 52 6, 42 6, 36 12" />
      {/* right arm */}
      <motion.path {...common} {...anim} strokeWidth="1.4" d="M142 14 C 152 14, 156 6, 164 8 C 171 10, 169 19, 162 18 C 157 17, 158 11, 163 12" />
      <motion.path {...common} {...anim} strokeWidth="1.2" d="M168 14 L 246 14" />
      <motion.path {...common} {...anim} strokeWidth="1.2" d="M200 14 C 208 6, 218 6, 224 12" />
      {/* centre */}
      <motion.g style={draw ? { opacity: draw } : undefined}>
        <path d="M130 5 L 136 14 L 130 23 L 124 14 Z" fill="currentColor" />
        <circle cx="10" cy="14" r="2" fill="currentColor" />
        <circle cx="250" cy="14" r="2" fill="currentColor" />
      </motion.g>
    </svg>
  );
}

/**
 * Big Galada title that is "written" left to right by a progress value. A
 * phone gets a plain clip instead of the soft mask: far cheaper to paint.
 */
export function InkTitle({
  children,
  progress: p,
  className = '',
  as = 'h2',
}: {
  children: ReactNode;
  progress: MotionValue<number>;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
}) {
  const desktop = useIsDesktop();
  const edge = useTransform(p, [0, 1], [-20, 120]);
  const mask = useTransform(
    edge,
    (e) => `linear-gradient(90deg, #000 ${e}%, transparent ${e + 18}%)`,
  );
  const clip = useTransform(p, (v) => (v >= 1 ? 'none' : `inset(-30% ${(1 - v) * 112 - 10}% -30% -10%)`));
  const y = useTransform(p, [0, 1], [14, 0]);
  const Tag = motion[as];
  return (
    <Tag
      className={`ink-title ${className}`}
      style={desktop ? { WebkitMaskImage: mask, maskImage: mask, y } : { WebkitClipPath: clip, clipPath: clip, y }}
    >
      {children}
    </Tag>
  );
}

/**
 * Shared SVG filters. `#paint` makes live text look brushed onto plaster: a
 * slight wobble in the strokes. (No dry-brush holes: they read as broken text.)
 */
export function PaintDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <filter id="paint" x="-6%" y="-20%" width="112%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="7" result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  );
}
