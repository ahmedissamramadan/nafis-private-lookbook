import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { LazyMotion, domAnimation } from 'motion/react';
import './index.css';
import { LanguageProvider } from './i18n/LanguageProvider';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <LazyMotion features={domAnimation} strict>
        <App />
      </LazyMotion>
    </LanguageProvider>
  </StrictMode>
);
