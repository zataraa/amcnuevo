import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import type { Dictionary } from './en';

export type Lang = 'en' | 'es' | 'fr';

export const LANGUAGES: { code: Lang; label: string; name: string }[] = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'es', label: 'ES', name: 'Espa\u00f1ol' },
  { code: 'fr', label: 'FR', name: 'Fran\u00e7ais' },
];

export const dictionaries: Record<Lang, Dictionary> = { en, es, fr };

export type { Dictionary };
