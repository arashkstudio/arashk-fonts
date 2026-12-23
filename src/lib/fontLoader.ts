import { useEffect, useRef, useState } from 'react';
import type { Font } from './types';

export type FontStatus = 'idle' | 'loading' | 'ready' | 'error';

const cache = new Map<string, Promise<void>>();

/** Loads only the requested weights of one family, once. */
export function loadFont(font: Font, weights: number[]): Promise<void> {
  const list = [...new Set(weights)].sort((a, b) => a - b);
  const key = `${font.id}:${list.join(';')}`;
  let job = cache.get(key);
  if (!job) {
    job = new Promise<void>((resolve, reject) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      const axis = list.length === 1 && list[0] === 400 ? '' : `:wght@${list.join(';')}`;
      link.href = `https://fonts.googleapis.com/css2?family=${font.name.replace(/ /g, '+')}${axis}&display=swap`;
      link.onload = () => {
        Promise.all(list.map((w) => document.fonts.load(`${w} 32px "${font.name}"`, 'گچپژ abc ۱۲۳'))).then(
          (faces) => (faces.every((f) => f.length) ? resolve() : reject(new Error('no face'))),
          reject,
        );
      };
      link.onerror = () => { link.remove(); reject(new Error('stylesheet failed')); };
      document.head.appendChild(link);
    });
    job.catch(() => cache.delete(key));
    cache.set(key, job);
  }
  return job;
}

/** Loads a family when the returned ref scrolls near the viewport. */
export function useFont<E extends HTMLElement = HTMLDivElement>(font: Font, weights: number[] = [400]) {
  const ref = useRef<E>(null);
  const [visible, setVisible] = useState(false);
  const [result, setResult] = useState<{ key: string; status: FontStatus }>({ key: '', status: 'idle' });
  const key = `${font.id}:${weights.join(';')}`;

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { setVisible(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect(); } }, { rootMargin: '300px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    let live = true;
    loadFont(font, weights).then(
      () => live && setResult({ key, status: 'ready' }),
      () => live && setResult({ key, status: 'error' }),
    );
    return () => { live = false; };
  }, [visible, key]);

  const status: FontStatus = result.key === key ? result.status : 'loading';
  return { ref, status, family: `"${font.name}", "Vazirmatn", sans-serif` };
}
