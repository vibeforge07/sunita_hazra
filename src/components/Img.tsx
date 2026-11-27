import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { artUrl } from '../lib/phoneArt';
import './Img.css';

const DESKTOP = '(min-width: 1024px)';

export function useIsDesktop(): boolean {
  const [desktop, setDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(DESKTOP).matches : false,
  );
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP);
    const on = () => setDesktop(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return desktop;
}

export interface ImgProps {
  /** Image names in public/img, tried in order until one loads. */
  srcs: string[];
  /** Used first on desktop when it exists. */
  wide?: string;
  alt?: string;
  className?: string;
  style?: CSSProperties;
  eager?: boolean;
  /** Shown when none of the images exist. Default: nothing. */
  fallback?: ReactNode;
  /** Called with the name of the image that actually loaded. */
  onPick?: (name: string) => void;
}

/**
 * Plain <img> that quietly falls back through a list of names, so a section
 * still looks finished while some art is not generated yet.
 */
export function Img({ srcs, wide, alt = '', className = '', style, eager, fallback = null, onPick }: ImgProps) {
  const desktop = useIsDesktop();
  const list = desktop && wide ? [wide, ...srcs] : srcs;
  const key = list.join('|');
  const [index, setIndex] = useState(0);

  useEffect(() => setIndex(0), [key]);

  if (index >= list.length) return <>{fallback}</>;

  return (
    <img
      key={list[index]}
      src={artUrl(list[index], !desktop)}
      alt={alt}
      className={`img ${className}`}
      style={style}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : 'auto'}
      onError={() => setIndex((i) => i + 1)}
      onLoad={onPick ? () => onPick(list[index]) : undefined}
      draggable={false}
    />
  );
}

export default Img;
