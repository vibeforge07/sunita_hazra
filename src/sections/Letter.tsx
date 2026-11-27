import { useState } from 'react';
import { motion } from 'motion/react';
import { invite } from '../content/invite';
import { Img } from '../components/Img';
import { EASE } from '../components/Reveal';
import { useGuestName } from '../lib/bn';
import './Letter.css';

export function Letter() {
  const t = invite.letter;
  const guest = useGuestName();
  const [open, setOpen] = useState(false);

  const line = (delay: number) => ({
    initial: { opacity: 0, y: 10 },
    animate: open ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 },
    transition: { duration: 0.7, ease: EASE, delay: 0.9 + delay },
  });

  return (
    <section className="lt block" id="letter">
      <Img srcs={['alpona-ring']} className="lt-orn lt-orn-a" />
      <Img srcs={['alpona-ring']} className="lt-orn lt-orn-b" />

      <div className="wrap lt-stage">
        <motion.div
          className="lt-card"
          onViewportEnter={() => setOpen(true)}
          viewport={{ once: true, margin: '0px 0px -62% 0px' }}
          onClick={() => setOpen(true)}
        >
          <article className="lt-paper">
            <motion.p className="lt-blessing" {...line(0)}>{t.blessing}</motion.p>
            <motion.h2 className="lt-heading" {...line(0.1)}>{t.heading}</motion.h2>
            <motion.p className="lt-salute" {...line(0.2)}>
              {guest ? `প্রিয় ${guest},` : t.salutation}
            </motion.p>
            {t.paragraphs.map((p, i) => (
              <motion.p key={i} className={i === t.paragraphs.length - 1 ? 'lt-note' : 'lt-para'} {...line(0.3 + i * 0.12)}>
                {p}
              </motion.p>
            ))}
            <motion.div className="lt-sign" {...line(0.75)}>
              <span>{t.closing}</span>
              {t.signers.map((s) => (
                <strong key={s}>{s}</strong>
              ))}
            </motion.div>
          </article>

          <motion.div
            className="lt-flap lt-flap-l"
            aria-hidden="true"
            initial={false}
            animate={{ rotateY: open ? -112 : 0 }}
            transition={{ duration: 1.5, ease: EASE, delay: 0.2 }}
          />
          <motion.div
            className="lt-flap lt-flap-r"
            aria-hidden="true"
            initial={false}
            animate={{ rotateY: open ? 112 : 0 }}
            transition={{ duration: 1.5, ease: EASE, delay: 0.2 }}
          />
        </motion.div>

        <Img srcs={['mangal-ghat']} className="lt-prop lt-prop-l" />
        <Img srcs={['topor-mukut']} className="lt-prop lt-prop-r" />
      </div>
    </section>
  );
}

export default Letter;
