import type { Page } from '../types';

export type SeoPages = { killswitch: Page; compare: Page; chromebooks: Page };
export type Seo = { nav: Record<keyof SeoPages, string>; pages: SeoPages };

export const STORE = 'https://chromewebstore.google.com/detail/bonhflefahkoflmldfkgpkkaolgnapja';
export const EXT_ID = 'bonhflefahkoflmldfkgpkkaolgnapja';
export const SITES = '<code>chatgpt.com</code>, <code>chat.openai.com</code>, <code>gemini.google.com</code>, <code>claude.ai</code>, <code>copilot.microsoft.com</code>, <code>perplexity.ai</code>, <code>chat.deepseek.com</code>, <code>character.ai</code>';
export const U = {
  bill: 'https://www.govinfo.gov/content/pkg/BILLS-119hr9917ih/html/BILLS-119hr9917ih.htm',
  itif: 'https://itif.org/publications/2026/09/18/ai-kill-switches-won-t-solve-the-rogue-ai-problem/',
  firefox: 'https://www.firefox.com/en-US/blog/how-to-use-ai-controls/',
  url: 'https://support.google.com/chrome/a/answer/7532419',
  force: 'https://support.google.com/chrome/a/answer/6306504',
  incognito: 'https://support.google.com/chrome/a/answer/13130396',
  nullgen: 'https://nullgen.ai/pricing',
  aiblock: 'https://chromewebstore.google.com/detail/kcniceoielmooojoebnlomdcccimbfgd',
  noai: 'https://chromewebstore.google.com/detail/gbfhceceennmlhiookakjobbmkhligia',
  qustodio: 'https://www.qustodio.com/en/blog/what-is-chatgpt-is-it-safe/',
  openai: 'https://help.openai.com/en/articles/12315553',
  apple: 'https://support.apple.com/en-us/105121',
};

// Every page here was checked against these sources on this day. Check the comparison again every quarter.
export const CHECKED = '2026-12-25';
const S: Record<keyof typeof U, [string, string]> = {
  bill: ['US Government Publishing Office: H.R. 9917, AI Kill Switch Act (introduced 23 July 2026)', U.bill],
  itif: ['ITIF: AI Kill Switches Won’t Solve the Rogue AI Problem (18 Sept 2026)', U.itif],
  firefox: ['Firefox: how to use AI controls (24 Feb 2026)', U.firefox],
  url: ['Google Chrome Enterprise and Education Help: allow or block access to websites', U.url],
  force: ['Google Chrome Enterprise and Education Help: automatically install apps and extensions', U.force],
  incognito: ['Google Chrome Enterprise and Education Help: extensions in Incognito mode', U.incognito],
  nullgen: ['Nullgen: pricing', U.nullgen],
  aiblock: ['Chrome Web Store: AI Block', U.aiblock],
  noai: ['Chrome Web Store: No AI', U.noai],
  qustodio: ['Qustodio: What is ChatGPT? Is it safe?', U.qustodio],
  openai: ['OpenAI Help: managing parental controls in ChatGPT', U.openai],
  apple: ['Apple Support: Screen Time and parental controls', U.apple],
};
const art = (...k: (keyof typeof U)[]) => ({ article: { date: CHECKED, sources: k.map((x) => S[x]) }, checked: CHECKED });
export const ART = {
  killswitch: { ...art('bill', 'itif', 'firefox'), related: ['browser', 'compare', 'guide'] } as Pick<Page, 'article' | 'checked' | 'related'>,
  compare: { ...art('firefox', 'url', 'nullgen', 'aiblock', 'noai', 'qustodio', 'openai', 'apple'), related: ['killswitch', 'browser', 'chromebooks'] } as Pick<Page, 'article' | 'checked' | 'related'>,
  chromebooks: { ...art('url', 'force', 'incognito'), related: ['schools', 'exam', 'network'] } as Pick<Page, 'article' | 'checked' | 'related'>,
};
export const a = (u: string, t: string) => `<a href="${u}" rel="noopener">${t}</a>`;
