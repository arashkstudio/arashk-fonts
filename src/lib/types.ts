export type CategoryId = 'edu' | 'title' | 'fun' | 'hand' | 'modern' | 'formal';
export type StyleId = 'sans' | 'naskh' | 'kufi' | 'nastaliq' | 'ruqaa' | 'display' | 'hand' | 'mono';
export type TraitId = 'readable' | 'geometric' | 'calligraphic' | 'rounded' | 'bold' | 'thin' | 'color' | 'inline' | 'pixel';

export interface Font {
  id: string;
  name: string;
  /** Persian spellings, used by search only */
  aliases: string;
  category: CategoryId;
  style: StyleId;
  traits: string[];
  weights: number[];
  designer: string;
  license: string;
  added: string;
  description: string;
  /** Official source page, for families that have no public specimen page */
  source?: string;
}
