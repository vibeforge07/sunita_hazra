import { useEffect, useRef } from 'react';
import { artUrl } from '../lib/phoneArt';

/**
 * One full-screen canvas for everything that floats: slow gold dust all the
 * time, falling flowers when the `petal-*` sprites exist, and a burst of both
 * wherever the guest taps (or when a scene calls `shower()`).
 */

type P = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  vr: number;
  s: number;
  life: number;
  max: number;
  img: HTMLCanvasElement | null;
  foil: string | null;
  sway: number;
  ambient: boolean;
};

const EVENT = 'gaatchhora:shower';
const MAX_SPRITES = 12;
const FOIL = ['#F6DE9C', '#E2B653', '#C9A24A', '#FFF1C4', '#B3121B'];

/** Throw flowers and gold from a point (client coordinates). */
export function shower(x: number, y: number, count = 24, spread = 1) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: { x, y, count, spread } }));
}

/** A curtain of flowers falling from the top edge. */
export function rain(count = 60) {
  const w = window.innerWidth;
  for (let i = 0; i < 6; i++) shower((w * (i + 0.5)) / 6, -20, Math.round(count / 6), 0.35);
}

export function Petals() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const phone = window.matchMedia('(max-width: 1023px)').matches;

    let W = 0;
    let H = 0;
    let dpr = 1;
    const resize = () => {
      // a phone's address bar changes the height all the time: only a new
      // width (a turn of the phone) is worth a new canvas
      if (phone && window.innerWidth === W) return;
      dpr = phone ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = phone ? canvas.clientHeight : window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // flower sprites are optional; whatever loads joins in
    const sprites: HTMLCanvasElement[] = [];
    for (let i = 1; i <= MAX_SPRITES; i++) {
      const img = new Image();
      img.onload = () => {
        // drawn small once, so a frame never rescales the full picture
        const c = document.createElement('canvas');
        c.width = 64;
        c.height = Math.max(1, Math.round((64 * img.naturalHeight) / img.naturalWidth));
        c.getContext('2d')?.drawImage(img, 0, 0, c.width, c.height);
        sprites.push(c);
      };
      img.src = artUrl(`petal-${i}`, phone);
    }

    // one speck of gold dust, drawn once
    const dust = document.createElement('canvas');
    dust.width = dust.height = 32;
    const dc = dust.getContext('2d');
    if (dc) {
      const g = dc.createRadialGradient(16, 16, 0, 16, 16, 16);
      g.addColorStop(0, '#FFF1C4');
      g.addColorStop(0.35, '#E2B653');
      g.addColorStop(1, 'rgba(184,138,44,0)');
      dc.fillStyle = g;
      dc.fillRect(0, 0, 32, 32);
    }

    const parts: P[] = [];
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);

    const make = (x: number, y: number, burst: boolean, spread: number, ambient: boolean): P => {
      const flower = sprites.length > 0 && Math.random() < (ambient ? 0.85 : 0.6);
      const foil = !flower && !ambient && Math.random() < 0.6 ? FOIL[(Math.random() * FOIL.length) | 0] : null;
      const ang = burst ? rnd(-Math.PI * 0.95, -Math.PI * 0.05) : Math.PI / 2;
      const sp = burst ? rnd(3, 9) * spread : rnd(0.3, 0.8);
      return {
        x,
        y,
        vx: Math.cos(ang) * sp,
        vy: Math.sin(ang) * sp,
        r: rnd(0, Math.PI * 2),
        vr: rnd(-0.06, 0.06),
        s: flower ? rnd(16, 30) : foil ? rnd(5, 10) : rnd(1.4, 3.4),
        life: 0,
        max: ambient ? rnd(700, 1100) : foil ? rnd(170, 260) : rnd(110, 190),
        img: flower ? sprites[(Math.random() * sprites.length) | 0] : null,
        foil,
        sway: rnd(0, 100),
        ambient,
      };
    };

    const onShower = (e: Event) => {
      const { x, y, count, spread } = (e as CustomEvent).detail;
      const n = reduce ? Math.min(6, count) : count;
      for (let i = 0; i < n; i++) parts.push(make(x + rnd(-10, 10), y + rnd(-10, 10), true, spread, false));
    };
    window.addEventListener(EVENT, onShower);

    // a tap on empty page throws a small handful
    const onTap = (e: PointerEvent) => {
      const el = e.target as HTMLElement | null;
      if (el?.closest('button, a, input, textarea, [role="tab"]')) return;
      shower(e.clientX, e.clientY, 12, 0.8);
    };
    window.addEventListener('pointerdown', onTap);

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (document.hidden || (phone && now - last < 30)) return;
      const dt = Math.min(2.5, (now - last) / 16.67);
      last = now;
      ctx.clearRect(0, 0, W, H);

      if (!reduce && !document.hidden) {
        const want = phone ? 5 : sprites.length ? 9 : 16;
        const ambientCount = parts.reduce((n, p) => n + (p.ambient ? 1 : 0), 0);
        if (ambientCount < want && Math.random() < 0.05 * dt) {
          parts.push(make(rnd(0, W), rnd(-40, H * 0.2), false, 1, true));
        }
      }

      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.life += dt;
        if (p.ambient) {
          p.sway += 0.02 * dt;
          p.x += (Math.sin(p.sway) * 0.6 + p.vx * 0.2) * dt;
          p.y += p.vy * dt * (p.img ? 1.2 : 0.35);
        } else {
          p.vy += 0.16 * dt;
          p.vx *= 0.985;
          p.vy = Math.min(p.vy, p.img ? 2.6 : p.foil ? 1.3 : 1.6);
          p.x += (p.vx + Math.sin(p.life * 0.08) * 0.5) * dt;
          p.y += p.vy * dt;
        }
        p.r += p.vr * dt;
        const fadeIn = Math.min(1, p.life / 20);
        const fadeOut = Math.min(1, (p.max - p.life) / 40);
        const a = Math.max(0, Math.min(fadeIn, fadeOut));
        if (a <= 0 || p.y > H + 60) {
          parts.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        if (p.img) {
          ctx.globalAlpha = a;
          // a little turning in 3D: squash one axis
          ctx.scale(1, 0.55 + 0.45 * Math.abs(Math.sin(p.life * 0.05 + p.sway)));
          const ratio = p.img.height / p.img.width;
          ctx.drawImage(p.img, -p.s / 2, (-p.s * ratio) / 2, p.s, p.s * ratio);
        } else if (p.foil) {
          // a flake of foil flipping as it falls
          ctx.globalAlpha = a;
          ctx.scale(1, Math.cos(p.life * 0.12 + p.sway));
          ctx.fillStyle = p.foil;
          ctx.fillRect(-p.s / 2, -p.s * 0.32, p.s, p.s * 0.64);
        } else {
          ctx.globalAlpha = a * (p.ambient ? 0.55 : 0.95);
          ctx.drawImage(dust, -p.s * 2.2, -p.s * 2.2, p.s * 4.4, p.s * 4.4);
        }
        ctx.restore();
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener(EVENT, onShower);
      window.removeEventListener('pointerdown', onTap);
    };
  }, []);

  return <canvas ref={ref} className="petals-canvas" aria-hidden="true" />;
}

export default Petals;
