import { useEffect, useState } from 'react';

type AwwwardsLoaderProps = {
  onComplete: () => void;
  onExitStart?: () => void;
};

type LoaderPhase = 'enter' | 'ready' | 'leaving';

const progressSteps = [0, 3, 8, 14, 22, 31, 43, 55, 66, 76, 84, 91, 96, 99, 100];
const introSettleDelay = 260;
const progressDuration = 1420;
const completeHold = 220;
const exitDuration = 760;

export default function AwwwardsLoader({ onComplete, onExitStart }: AwwwardsLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<LoaderPhase>('enter');

  useEffect(() => {
    const timers: number[] = [];

    timers.push(
      window.setTimeout(() => {
        setPhase('ready');
      }, introSettleDelay)
    );

    progressSteps.forEach((step, index) => {
      const delay = Math.round(introSettleDelay + (index / (progressSteps.length - 1)) ** 1.14 * progressDuration);
      timers.push(
        window.setTimeout(() => {
          setProgress(step);
        }, delay)
      );
    });

    timers.push(
      window.setTimeout(() => {
        setPhase('leaving');
        onExitStart?.();
      }, introSettleDelay + progressDuration + completeHold)
    );

    timers.push(
      window.setTimeout(() => {
        onComplete();
      }, introSettleDelay + progressDuration + completeHold + exitDuration)
    );

    return () => {
      timers.forEach(window.clearTimeout);
    };
  }, [onComplete, onExitStart]);

  return (
    <div
      className={`awwwards-loader awwwards-loader--${phase}`}
      aria-label="Vernal Works intro"
      aria-live="polite"
    >
      <div className="awwwards-loader__glow awwwards-loader__glow--mint" />
      <div className="awwwards-loader__glow awwwards-loader__glow--lavender" />

      <div className="awwwards-loader__meta">
        <span>Vernal Works</span>
        <span>Ava's Portfolio</span>
      </div>

      <main className="awwwards-loader__center">
        <div className="awwwards-loader__clip">
          <h1>Vernal Works</h1>
        </div>
        <div className="awwwards-loader__clip awwwards-loader__clip--subtitle">
          <p>Personal Product Index</p>
        </div>
      </main>

      <div className="awwwards-loader__progress" aria-hidden="true">
        {String(progress).padStart(2, '0')}%
      </div>
    </div>
  );
}
