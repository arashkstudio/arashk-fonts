import { useSyncExternalStore } from 'react';
import { FONTS } from '../data/fonts';

/** Tiny persistent store on top of localStorage that survives blocked or corrupted storage. */
export function createStore<T>(key: string, initial: T, isValid: (v: unknown) => boolean) {
  let value = initial;
  const read = (raw: string | null) => {
    if (raw === null) return;
    try {
      const parsed: unknown = JSON.parse(raw);
      if (isValid(parsed)) value = parsed as T;
    } catch { /* keep the current value */ }
  };
  try { read(localStorage.getItem(key)); } catch { /* storage unavailable */ }

  const listeners = new Set<() => void>();
  const emit = () => listeners.forEach((l) => l());
  window.addEventListener('storage', (e) => { if (e.key === key) { read(e.newValue); emit(); } });

  const set = (next: T | ((prev: T) => T)) => {
    value = typeof next === 'function' ? (next as (p: T) => T)(value) : next;
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ }
    emit();
  };
  const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };
  const use = () => [useSyncExternalStore(subscribe, () => value), set] as const;
  return { use, set, get: () => value };
}

const isStringList = (v: unknown) => Array.isArray(v) && v.every((x) => typeof x === 'string');

/** Two to four different fonts that still exist in the library. */
const isComparison = (ids: string[]) =>
  ids.length >= 2 && ids.length <= 4 && new Set(ids).size === ids.length && ids.every((id) => FONTS.some((f) => f.id === id));

export const favoritesStore = createStore<string[]>('arashk:favorites', [], isStringList);
export const compareStore = createStore<string[]>('arashk:compare', ['vazirmatn', 'lalezar'], (v) =>
  isStringList(v) && isComparison(v as string[]));
export const themeStore = createStore<'dark' | 'light'>('arashk:theme', 'dark', (v) => v === 'dark' || v === 'light');
export const viewStore = createStore<'grid' | 'list'>('arashk:view', 'grid', (v) => v === 'grid' || v === 'list');

export const toggleFavorite = (id: string) =>
  favoritesStore.set((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));
