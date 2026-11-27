import { useEffect, useState, type RefObject } from 'react';

/** Split a title so the word holding `name` can wear a topor or a mukut. */
export function splitTitle(title: string, name: string) {
  const words = title.split(' ');
  let i = words.findIndex((w) => w.includes(name));
  if (i < 0) i = Math.min(1, words.length - 1);
  return {
    before: words.slice(0, i).join(' '),
    hat: words[i],
    after: words.slice(i + 1).join(' '),
  };
}

export interface Spot {
  /** centre of the word, relative to `root` */
  x: number;
  /** top of the word */
  y: number;
  w: number;
}

/**
 * Where a word sits inside `root`, from layout offsets rather than screen
 * rects, so a title that slides or scales in does not skew it. Re-measured
 * when fonts load and whenever the root changes size.
 */
export function useNameSpot(word: RefObject<HTMLElement | null>, root: RefObject<HTMLElement | null>) {
  const [spot, setSpot] = useState<Spot | null>(null);
  useEffect(() => {
    const measure = () => {
      const w = word.current;
      const r = root.current;
      if (!w || !r) return;
      let x = 0;
      let y = 0;
      let n: HTMLElement | null = w;
      while (n && n !== r) {
        x += n.offsetLeft;
        y += n.offsetTop;
        n = n.offsetParent as HTMLElement | null;
      }
      if (n !== r || !w.offsetWidth) return;
      setSpot({ x: x + w.offsetWidth / 2, y, w: w.offsetWidth });
    };
    measure();
    document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure);
    if (root.current) ro.observe(root.current);
    return () => ro.disconnect();
  }, [word, root]);
  return spot;
}
