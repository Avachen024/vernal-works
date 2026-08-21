import { useCallback, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import AwwwardsLoader from './components/AwwwardsLoader';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import SkillMethodPage from './pages/SkillMethodPage';

const introStorageKey = 'vernal_works_intro_seen';

function shouldPlayIntro() {
  if (typeof window === 'undefined') {
    return false;
  }

  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    return false;
  }

  const forceIntro = new URLSearchParams(window.location.search).get('intro') === '1';
  if (forceIntro) {
    return true;
  }

  return window.sessionStorage.getItem(introStorageKey) !== 'true';
}

export default function App() {
  const [showIntro, setShowIntro] = useState(shouldPlayIntro);
  const [contentActive, setContentActive] = useState(!showIntro);
  const [introLeaving, setIntroLeaving] = useState(false);

  const handleExitStart = useCallback(() => {
    setIntroLeaving(true);
    setContentActive(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    window.sessionStorage.setItem(introStorageKey, 'true');
    setShowIntro(false);
  }, []);

  return (
    <>
      {showIntro && <AwwwardsLoader onComplete={handleIntroComplete} onExitStart={handleExitStart} />}
      <div className={`intro-content ${contentActive ? 'intro-content--active' : ''} ${introLeaving ? 'intro-content--revealing' : ''}`}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/products/:slug/method" element={<SkillMethodPage />} />
        </Routes>
      </div>
    </>
  );
}
