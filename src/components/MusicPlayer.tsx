import { useEffect, useRef, useState, useCallback } from 'react';
import './MusicPlayer.css';

const AUDIO_SRC = '/audio/bgm.mp3';

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const userPausedRef = useRef(false);

  const startAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (userPausedRef.current) return;

    audio
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch(() => {
        // Autoplay may be restricted until further user interaction
      });
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      userPausedRef.current = true;
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {});
    }
  };

  useEffect(() => {
    // Attempt playback on first pointer/touch interaction anywhere on the card
    const handleFirstInteraction = () => {
      if (!userPausedRef.current) {
        startAudio();
      }
    };

    window.addEventListener('pointerdown', handleFirstInteraction, { passive: true });
    window.addEventListener('touchstart', handleFirstInteraction, { passive: true });
    window.addEventListener('click', handleFirstInteraction, { passive: true });
    window.addEventListener('gaatchhora:play-music', handleFirstInteraction);

    return () => {
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('gaatchhora:play-music', handleFirstInteraction);
    };
  }, [startAudio]);

  return (
    <>
      <audio
        ref={audioRef}
        src={AUDIO_SRC}
        loop
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <button
        type="button"
        className={`bgm-btn ${isPlaying ? 'is-playing' : 'is-paused'}`}
        onClick={toggleMusic}
        aria-label={isPlaying ? 'সঙ্গীত থামান' : 'সঙ্গীত বাজান'}
        title={isPlaying ? 'সঙ্গীত থামান (Pause music)' : 'সঙ্গীত বাজান (Play music)'}
      >
        <span className="bgm-ring" aria-hidden="true" />
        {isPlaying ? (
          <span className="bgm-equalizer" aria-hidden="true">
            <span className="bgm-bar" />
            <span className="bgm-bar" />
            <span className="bgm-bar" />
            <span className="bgm-bar" />
          </span>
        ) : (
          <svg
            className="bgm-muted-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M11 5L6 9H2v6h4l5 4V5z" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
          </svg>
        )}
      </button>
    </>
  );
}

export default MusicPlayer;
