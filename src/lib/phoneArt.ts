import names from './phone-art.json';

const PHONE = new Set<string>(names);

/** Path of a picture, the phone-sized copy when there is one. */
export function artUrl(name: string, phone: boolean): string {
  return phone && PHONE.has(name) ? `/img/m/${name}.webp` : `/img/${name}.webp`;
}

/** Page order, so a section's pictures are ready before the guest gets there. */
const ORDER = [
  'kone-hero', 'mukut',
  'bor-hero', 'phool-strand-1', 'phool-strand-2', 'phool-strand-3', 'phool-strand-4', 'phool-strand-5', 'topor',
  'gaatchhora', 'toran', 'family-bride', 'family-groom', 'mangal-ghat',
  'event-aiburobhat-soft', 'event-mehendi-soft', 'event-gayeholud-soft', 'event-biye-soft', 'event-bouvat-soft',
  'finale',
];

/** Fetch and decode the pictures further down, one at a time, once the cover is up. */
export function warmUp(): void {
  if (!window.matchMedia('(max-width: 1023px)').matches) return;
  const keep: HTMLImageElement[] = [];
  const next = (i: number) => {
    if (i >= ORDER.length) return;
    const img = new Image();
    img.src = artUrl(ORDER[i], true);
    keep.push(img);
    img.decode().catch(() => {}).finally(() => window.setTimeout(() => next(i + 1), 60));
  };
  const go = () => window.setTimeout(() => next(0), 900);
  if (document.readyState === 'complete') go();
  else window.addEventListener('load', go, { once: true });
}
