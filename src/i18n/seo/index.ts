// Three search pages: "AI kill switch", AI blockers compared, AI on school Chromebooks.
// Links are written with the English paths in every language; relink() points them to the page in that language.
import type { Lang } from '../routes';
import { relink } from '../localize';
import type { Seo } from './shared';
import { SEO as en } from './en';
import { SEO as nl } from './nl';
import { SEO as fr } from './fr';
import { SEO as es } from './es';
import { SEO as de } from './de';
import { SEO as pt } from './pt';
import { SEO as it } from './it';
import { SEO as ar } from './ar';

export const SEO: Record<Lang, Seo> = {
  en, nl: relink(nl, 'nl'), fr: relink(fr, 'fr'), es: relink(es, 'es'), de: relink(de, 'de'), pt: relink(pt, 'pt'), it: relink(it, 'it'), ar: relink(ar, 'ar'),
};
