import { pt } from './pt';
import { en } from './en';
import type { Dictionary, Locale } from '../types/content';

export const dictionaries: Record<Locale, Dictionary> = { pt, en };
