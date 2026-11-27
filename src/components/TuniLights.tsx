import type { CSSProperties } from 'react';
import './TuniLights.css';

/**
 * টুনি বাল্ব: strings of tiny bulbs swagged across a wall, the way every
 * Bengali wedding house is lit. Wires are one stretched SVG; bulbs are
 * positioned along the curves so they stay round at any width.
 */

// [delay, duration] of each group of bulbs
const GROUPS = [
  ['0s', '2.1s'],
  ['-0.9s', '2.9s'],
  ['-1.7s', '2.5s'],
] as const;

const WARM = ['#FFD36B', '#FFF1C2', '#FFB347', '#FFF1C2', '#FF6F5E'];

type Props = {
  /** swags across the width, per row */
  swags?: number;
  /** bulbs per swag */
  count?: number;
  rows?: number;
  /** how far each swag dips, in % of the box height */
  sag?: number;
  palette?: string[];
  className?: string;
  style?: CSSProperties;
};

function point(t: number, x0: number, x1: number, y0: number, sag: number) {
  const cx = (x0 + x1) / 2;
  const cy = y0 + sag * 2;
  const u = 1 - t;
  return {
    x: u * u * x0 + 2 * u * t * cx + t * t * x1,
    y: u * u * y0 + 2 * u * t * cy + t * t * y0,
  };
}

export function TuniLights({
  swags = 3,
  count = 9,
  rows = 1,
  sag = 22,
  palette = WARM,
  className = '',
  style,
}: Props) {
  const wires: string[] = [];
  const bulbs: { x: number; y: number; c: string }[] = [];
  let k = 0;
  for (let r = 0; r < rows; r++) {
    const y0 = 4 + r * (rows > 1 ? (92 - sag * 1.1) / (rows - 1) : 0);
    // later rows start half a swag over, so the dips interleave
    const shift = r % 2 ? 0.5 : 0;
    const w = 100 / swags;
    for (let s = -1; s < swags + 1; s++) {
      const x0 = (s + shift) * w;
      const x1 = x0 + w;
      if (x1 < 0 || x0 > 100) continue;
      wires.push(`M${x0} ${y0} Q${(x0 + x1) / 2} ${y0 + sag * 2} ${x1} ${y0}`);
      for (let i = 0; i < count; i++) {
        const p = point((i + 0.5) / count, x0, x1, y0, sag);
        if (p.x < 0.5 || p.x > 99.5) continue;
        bulbs.push({
          x: p.x,
          y: p.y,
          c: palette[k % palette.length],
        });
        k++;
      }
    }
  }

  return (
    <div className={`tuni ${className}`} style={style} aria-hidden="true">
      <svg className="tuni-wires" viewBox="0 0 100 100" preserveAspectRatio="none">
        {wires.map((d, i) => (
          <path key={i} d={d} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      {GROUPS.map(([delay, dur], g) => (
        <span key={g} className="tuni-group" style={{ animationDelay: delay, animationDuration: dur }}>
          {bulbs.map((b, i) =>
            i % GROUPS.length === g ? (
              <span
                key={i}
                className="tuni-bulb"
                style={{ left: `${b.x}%`, top: `${b.y}%`, '--c': b.c } as CSSProperties}
              />
            ) : null,
          )}
        </span>
      ))}
    </div>
  );
}

export default TuniLights;
