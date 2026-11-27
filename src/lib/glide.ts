import type Lenis from 'lenis';

/**
 * Scroll to a spot by code. Lenis does it on a computer. A phone has no Lenis:
 * the page snaps section by section there (see Scene.css), so snapping is off
 * while this runs, and a touch takes over at once.
 */
export function glide(lenis: Lenis | undefined, to: number | HTMLElement, duration: number): void {
  if (lenis) {
    lenis.scrollTo(to, { duration });
    return;
  }
  const root = document.documentElement;
  const from = window.scrollY;
  const target = typeof to === 'number' ? to : from + to.getBoundingClientRect().top;
  const end = Math.min(target, root.scrollHeight - window.innerHeight);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo(0, end);
    return;
  }
  root.classList.add('is-gliding');
  let raf = 0;
  const t0 = performance.now();
  const stop = () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('touchstart', stop);
    root.classList.remove('is-gliding');
  };
  const step = (now: number) => {
    const t = Math.min(1, (now - t0) / (duration * 1000));
    const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    window.scrollTo(0, from + (end - from) * e);
    if (t < 1) raf = requestAnimationFrame(step);
    else stop();
  };
  window.addEventListener('touchstart', stop, { passive: true });
  raf = requestAnimationFrame(step);
}
