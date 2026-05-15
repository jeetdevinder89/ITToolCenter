export type TabKey = 'home' | 'breathe' | 'journal' | 'sleep' | 'sos';

export type BreathingPhase = 'Inhale' | 'Hold' | 'Exhale' | 'Rest';

export interface JournalEntry {
  id: string;
  text: string;
  createdAt: string;
}

export interface SleepTip {
  id: string;
  title: string;
  detail: string;
}
