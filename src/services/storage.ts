import { JournalEntry } from '../types';

let journalStore: JournalEntry[] = [];

export async function getJournalEntries(): Promise<JournalEntry[]> {
  return [...journalStore].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function saveJournalEntry(text: string): Promise<JournalEntry> {
  const entry: JournalEntry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    text,
    createdAt: new Date().toISOString(),
  };

  journalStore = [entry, ...journalStore];
  return entry;
}

export async function clearJournalEntries(): Promise<void> {
  journalStore = [];
}
