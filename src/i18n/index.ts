import { en } from './en';
import { es } from './es';
import type { Dictionary } from './en';

export type Lang = 'en' | 'es';

export const LANGUAGES: { code: Lang; label: string; name: string }[] = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'es', label: 'ES', name: 'Espa\u00f1ol' },
];

export const dictionaries: Record<Lang, Dictionary> = { en, es };

export type { Dictionary };
