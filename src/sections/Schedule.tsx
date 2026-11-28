import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { invite } from '../content/invite';
import { Reveal, EASE } from '../components/Reveal';
import { Img } from '../components/Img';
import { Flourish } from '../components/Scene';
import { toBnDigits } from '../lib/bn';
import { downloadIcsFile } from '../lib/ics';
import './Schedule.css';

type Lang = 'bn' | 'en';
const DAY = 86_400_000;

function useNow(): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

function Digit({ value }: { value: string }) {
  return (
    <span className="sc-digit">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: '-60%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '60%', opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Schedule() {
  const s = invite.schedule;
  const [lang, setLang] = useState<Lang>('bn');
  const t = s[lang];
  const now = useNow();
  const target = new Date(s.countdownTarget).getTime();
  const diff = target - now;
  const fmt = (n: number) => {
    const v = String(n).padStart(2, '0');
    return lang === 'bn' ? toBnDigits(v) : v;
  };

  const parts = [
    { label: t.countdownLabels.days, value: Math.floor(diff / DAY) },
    { label: t.countdownLabels.hours, value: Math.floor((diff % DAY) / 3_600_000) },
    { label: t.countdownLabels.minutes, value: Math.floor((diff % 3_600_000) / 60_000) },
    { label: t.countdownLabels.seconds, value: Math.floor((diff % 60_000) / 1000) },
  ];

  return (
    <section className="sc block" id="schedule">
      <div className="alpona-mark sc-mark" />
      <div className="wrap">
        <Reveal className="head">
          <div className="sc-switch" role="tablist" aria-label="Language">
            {(['bn', 'en'] as const).map((l) => (
              <button
                key={l}
                type="button"
                role="tab"
                aria-selected={lang === l}
                className={`sc-lang ${lang === l ? 'is-on' : ''}`}
                onClick={() => setLang(l)}
              >
                <span>{l === 'bn' ? 'বাংলা' : 'English'}</span>
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.h2
              key={lang}
              className={`h-title ${lang === 'en' ? 'sc-title-en' : ''}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {t.title}
            </motion.h2>
          </AnimatePresence>
          <Flourish inView className="sc-flourish" />
        </Reveal>

        <div className={`sc-events ${lang === 'en' ? 'is-en' : ''}`}>
          {t.events.map((e, i) => (
            <Reveal key={i} delay={i * 0.1} className="sc-item">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={lang}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  <h3>{e.title}</h3>
                  <Flourish className="sc-mini-flourish" />
                  <p className="sc-date">{e.date}</p>
                  <p className="sc-time">{e.time}</p>
                  <p className="sc-venue">
                    <span>{e.venueLabel}</span>
                    {e.venue}
                  </p>
                  {e.address && <p className="sc-address">{e.address}</p>}
                  {e.mapUrl && (
                    <a
                      className="sc-map"
                      href={e.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          d="M12 21s-6.5-6.2-6.5-11.5a6.5 6.5 0 1 1 13 0C18.5 14.8 12 21 12 21Z"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinejoin="round"
                        />
                        <circle cx="12" cy="9.5" r="2.3" fill="none" stroke="currentColor" strokeWidth="1.6" />
                      </svg>
                      {e.mapLabel}
                    </a>
                  )}
                </motion.div>
              </AnimatePresence>
            </Reveal>
          ))}
        </div>

        <Reveal className="sc-count" delay={0.1}>
          {diff > 0 ? (
            <div className="sc-nums">
              {parts.map((p) => (
                <div key={p.label} className="sc-num">
                  <Digit value={fmt(p.value)} />
                  <span className="sc-label">{p.label}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="sc-msg">{diff > -DAY ? t.countdownToday : t.countdownDone}</p>
          )}
          <button type="button" className="sc-cal" onClick={downloadIcsFile}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3.5" y="5" width="17" height="15" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            {t.calendarButton}
          </button>
        </Reveal>
      </div>
      <Img srcs={['props-left']} className="sc-prop sc-prop-l" />
      <Img srcs={['props-right']} className="sc-prop sc-prop-r" />
    </section>
  );
}

export default Schedule;
