import { useRef, useState } from 'react';
import { animate, motion, useInView, useMotionValue } from 'motion/react';
import { useEffect } from 'react';
import { invite } from '../content/invite';
import { Img } from '../components/Img';
import { EASE } from '../components/Reveal';
import { InkTitle, Flourish } from '../components/Scene';
import { rain, shower } from '../components/Petals';
import './Footer.css';

/** The last screen: the two of them walking off together, and two things to do. */
export function Footer() {
  const t = invite.footer;
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.8, once: true });
  const ink = useMotionValue(0);
  const [art, setArt] = useState(false);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!inView) return;
    rain(48);
    const a = animate(ink, 1, { duration: 1.2, ease: EASE });
    return () => a.stop();
  }, [inView, ink]);

  const throwFlowers = (e: React.MouseEvent) => {
    shower(e.clientX, e.clientY, 30, 1.2);
    rain(40);
  };

  const share = async () => {
    const url = window.location.origin + window.location.pathname;
    try {
      if (navigator.share) {
        await navigator.share({ title: t.shareText, text: t.shareText, url });
        return;
      }
      await navigator.clipboard.writeText(`${t.shareText}\n${url}`);
      setNote(t.copied);
      window.setTimeout(() => setNote(''), 2400);
    } catch {
      // closing the share sheet is not an error
    }
  };

  return (
    <footer ref={ref} className={`ft ${art ? 'has-art' : ''}`}>
      <div className="ft-art">
        <Img srcs={['finale']} wide="finale-wide" className="ft-img" onPick={() => setArt(true)} />
      </div>
      {!art && <Img srcs={['alpona-ring']} className="ft-orn" />}
      <div className="ft-shade" aria-hidden="true" />

      <div className="ft-inner">
        <InkTitle progress={ink} className="ft-line">{t.line}</InkTitle>
        <Flourish progress={ink} className="ft-flourish" />
        <motion.p
          className="ft-names"
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
        >
          {t.names}
        </motion.p>
        <motion.div
          className="ft-actions"
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.9, ease: EASE, delay: 0.8 }}
        >
          <button type="button" className="ft-btn ft-btn-gold" onClick={throwFlowers}>
            {t.shower}
          </button>
          <button type="button" className="ft-btn" onClick={share}>
            {t.share}
          </button>
        </motion.div>
        <p className="ft-note" aria-live="polite">
          {note}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
