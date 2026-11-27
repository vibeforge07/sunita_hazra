import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionGlobalConfig } from 'motion/react';
import './styles/global.css';
import { App } from './App';

// Dev only: `?still` jumps every animation to its end state (for screenshots).
if (import.meta.env.DEV && new URLSearchParams(location.search).has('still')) {
  MotionGlobalConfig.skipAnimations = true;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
