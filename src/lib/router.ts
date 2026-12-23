import { useSyncExternalStore } from 'react';

/** Single-segment hash routes (#library, #font-cairo) work on any static host. */
const subscribe = (cb: () => void) => {
  window.addEventListener('hashchange', cb);
  return () => window.removeEventListener('hashchange', cb);
};
export const useRoute = () => useSyncExternalStore(subscribe, () => window.location.hash.slice(1) || 'home');
export const navigate = (route: string) => { window.location.hash = route; };
