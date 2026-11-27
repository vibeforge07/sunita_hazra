import { glide } from './glide';

/**
 * For phones whose browser is too old for the CSS section snap (Scene.css):
 * when the page comes to rest with two sections sharing the screen, carry on
 * the way the finger was going until one of them fills it.
 */
export function settleSections(): (() => void) | undefined {
  if (!window.matchMedia('(pointer: coarse)').matches) return;
  if (CSS.supports('animation-timeline: scroll()')) return;
  let touching = false;
  let timer = 0;
  let last = window.scrollY;
  let dir = 1;

  const settle = () => {
    if (touching || document.documentElement.classList.contains('is-gliding')) return;
    const vh = window.innerHeight;
    for (const el of document.querySelectorAll<HTMLElement>('.pin, .block, .ft')) {
      const top = el.getBoundingClientRect().top;
      if (top < 8 || top > vh - 8) continue;
      // a small peek goes back; otherwise follow the finger
      const forward = dir > 0 ? top < vh * 0.88 : top < vh * 0.12;
      const y = window.scrollY + top - (forward ? 0 : vh);
      glide(undefined, y, 0.45);
      return;
    }
  };
  const wait = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(settle, 150);
  };
  const onScroll = () => {
    const y = window.scrollY;
    if (y !== last) dir = y > last ? 1 : -1;
    last = y;
    wait();
  };
  const down = () => {
    touching = true;
  };
  const up = (e: TouchEvent) => {
    touching = e.touches.length > 0;
    wait();
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('touchstart', down, { passive: true });
  window.addEventListener('touchend', up, { passive: true });
  window.addEventListener('touchcancel', up, { passive: true });
  return () => {
    window.clearTimeout(timer);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('touchstart', down);
    window.removeEventListener('touchend', up);
    window.removeEventListener('touchcancel', up);
  };
}
