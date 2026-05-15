import { useEffect, useMemo, useState } from 'react';
import { BreathingPhase } from '../types';

const phaseConfig: Array<{ phase: BreathingPhase; seconds: number }> = [
  { phase: 'Inhale', seconds: 4 },
  { phase: 'Hold', seconds: 4 },
  { phase: 'Exhale', seconds: 6 },
  { phase: 'Rest', seconds: 2 },
];

export function useBreathingSession(totalRounds = 6) {
  const [isRunning, setIsRunning] = useState(false);
  const [round, setRound] = useState(1);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(phaseConfig[0].seconds);

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) {
          return prev - 1;
        }

        const isLastPhase = phaseIndex === phaseConfig.length - 1;

        if (isLastPhase) {
          if (round >= totalRounds) {
            setIsRunning(false);
            setRound(1);
            setPhaseIndex(0);
            return phaseConfig[0].seconds;
          }

          setRound((current) => current + 1);
          setPhaseIndex(0);
          return phaseConfig[0].seconds;
        }

        const nextPhase = phaseIndex + 1;
        setPhaseIndex(nextPhase);
        return phaseConfig[nextPhase].seconds;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, phaseIndex, round, totalRounds]);

  const currentPhase = useMemo(() => phaseConfig[phaseIndex].phase, [phaseIndex]);

  const start = () => setIsRunning(true);
  const pause = () => setIsRunning(false);
  const reset = () => {
    setIsRunning(false);
    setRound(1);
    setPhaseIndex(0);
    setSecondsLeft(phaseConfig[0].seconds);
  };

  return {
    isRunning,
    round,
    totalRounds,
    currentPhase,
    secondsLeft,
    start,
    pause,
    reset,
  };
}
