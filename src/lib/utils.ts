import { FONTS } from '../data/fonts';
import { CATEGORIES, STYLES, TRAITS } from '../data/meta';
import type { Font, TraitId } from './types';

export const fa = (n: number) => n.toLocaleString('fa-IR', { useGrouping: false });

export const byId = (id: string): Font | undefined => FONTS.find((f) => f.id === id);

export const categoryTitle = (f: Font) => CATEGORIES.find((c) => c.id === f.category)!.title;

/** Official individual download page of a family. */
export const downloadUrl = (f: Font) => f.source ?? `https://fonts.google.com/specimen/${f.name.replace(/ /g, '+')}`;

export const closestWeight = (f: Font, wanted: number) =>
  f.weights.reduce((a, b) => (Math.abs(b - wanted) < Math.abs(a - wanted) ? b : a));

/** Treat Arabic and Persian code points alike and ignore half-spaces. */
export const normalize = (s: string) =>
  s.toLowerCase().replace(/[يى]/g, 'ی').replace(/ك/g, 'ک').replace(/[\u200c\u064B-\u065F]/g, '').replace(/\s+/g, ' ').trim();

const INDEX = new Map(
  FONTS.map((f) => [
    f.id,
    normalize([f.name, f.aliases, categoryTitle(f), STYLES[f.style], f.description, ...f.traits.map((t) => TRAITS[t as TraitId])].join(' ')),
  ]),
);

export const matches = (f: Font, query: string) => {
  const hay = INDEX.get(f.id)!;
  return normalize(query).split(' ').every((word) => hay.includes(word));
};

export const similar = (f: Font, count = 3) =>
  FONTS.filter((o) => o.id !== f.id)
    .map((o) => ({
      o,
      score: (o.style === f.style ? 3 : 0) + (o.category === f.category ? 2 : 0) + o.traits.filter((t) => f.traits.includes(t)).length,
    }))
    .sort((a, b) => b.score - a.score || a.o.name.localeCompare(b.o.name))
    .slice(0, count)
    .map((x) => x.o);
