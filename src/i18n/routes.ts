export const LANGS = ['en', 'nl', 'fr', 'es', 'de', 'pt', 'it', 'ar'] as const;
export const RTL: Lang[] = ['ar'];
export type Lang = (typeof LANGS)[number];

// One entry per page. English lives at the root, Dutch under /nl/, French under /fr/.
export const ROUTES = {
  home:     { en: '',                  nl: 'nl/',                  fr: 'fr/' , es: 'es/', de: 'de/', pt: 'pt/', it: 'it/', ar: 'ar/' },
  parents:  { en: 'parents/',          nl: 'nl/ouders/',           fr: 'fr/parents/' , es: 'es/padres/', de: 'de/eltern/', pt: 'pt/pais/', it: 'it/genitori/', ar: 'ar/parents/' },
  schools:  { en: 'schools/',          nl: 'nl/scholen/',          fr: 'fr/ecoles/' , es: 'es/escuelas/', de: 'de/schulen/', pt: 'pt/escolas/', it: 'it/scuole/', ar: 'ar/schools/' },
  offices:  { en: 'offices/',          nl: 'nl/kantoren/',         fr: 'fr/bureaux/' , es: 'es/oficinas/', de: 'de/bueros/', pt: 'pt/escritorios/', it: 'it/uffici/', ar: 'ar/offices/' },
  browser:  { en: 'browser-extension/', nl: 'nl/browserextensie/', fr: 'fr/extension-navigateur/' , es: 'es/extension-navegador/', de: 'de/browser-erweiterung/', pt: 'pt/extensao-navegador/', it: 'it/estensione-browser/', ar: 'ar/browser-extension/' },
  android:  { en: 'android/',          nl: 'nl/android/',          fr: 'fr/android/' , es: 'es/android/', de: 'de/android/', pt: 'pt/android/', it: 'it/android/', ar: 'ar/android/' },
  windows:  { en: 'windows/',          nl: 'nl/windows/',          fr: 'fr/windows/' , es: 'es/windows/', de: 'de/windows/', pt: 'pt/windows/', it: 'it/windows/', ar: 'ar/windows/' },
  maclinux: { en: 'mac-linux/',        nl: 'nl/mac-linux/',        fr: 'fr/mac-linux/' , es: 'es/mac-linux/', de: 'de/mac-linux/', pt: 'pt/mac-linux/', it: 'it/mac-linux/', ar: 'ar/mac-linux/' },
  network:  { en: 'network/',          nl: 'nl/netwerk/',          fr: 'fr/reseau/' , es: 'es/red/', de: 'de/netzwerk/', pt: 'pt/rede/', it: 'it/rete/', ar: 'ar/network/' },
  exam:     { en: 'exam-button/',      nl: 'nl/examenknop/',       fr: 'fr/bouton-examen/' , es: 'es/boton-examen/', de: 'de/pruefungsknopf/', pt: 'pt/botao-exame/', it: 'it/pulsante-esame/', ar: 'ar/exam-button/' },
  paste:    { en: 'paste-guard/',      nl: 'nl/plakbewaker/',      fr: 'fr/garde-collage/' , es: 'es/guardia-pegado/', de: 'de/einfuege-schutz/', pt: 'pt/guarda-colagem/', it: 'it/guardia-incolla/', ar: 'ar/paste-guard/' },
  guide:    { en: 'block-chatgpt/',    nl: 'nl/chatgpt-blokkeren/', fr: 'fr/bloquer-chatgpt/' , es: 'es/bloquear-chatgpt/', de: 'de/chatgpt-blockieren/', pt: 'pt/bloquear-chatgpt/', it: 'it/bloccare-chatgpt/', ar: 'ar/block-chatgpt/' },
  family:   { en: 'block-porn/', nl: 'nl/porno-blokkeren/', fr: 'fr/bloquer-porno/', es: 'es/bloquear-porno/', de: 'de/pornos-blockieren/', pt: 'pt/bloquear-pornografia/', it: 'it/bloccare-porno/', ar: 'ar/block-porn/' },
  policy:   { en: 'ai-policy-template/', nl: 'nl/ai-beleid-sjabloon/', fr: 'fr/modele-politique-ia/' , es: 'es/plantilla-politica-ia/', de: 'de/ki-richtlinie-vorlage/', pt: 'pt/modelo-politica-ia/', it: 'it/modello-policy-ia/', ar: 'ar/ai-policy-template/' },
  download: { en: 'download/',         nl: 'nl/download/',         fr: 'fr/telecharger/' , es: 'es/descargar/', de: 'de/herunterladen/', pt: 'pt/baixar/', it: 'it/scarica/', ar: 'ar/download/' },
  pricing:  { en: 'pricing/',          nl: 'nl/prijzen/',          fr: 'fr/tarifs/' , es: 'es/precios/', de: 'de/preise/', pt: 'pt/precos/', it: 'it/prezzi/', ar: 'ar/pricing/' },
  help:     { en: 'help/',             nl: 'nl/hulp/',             fr: 'fr/aide/' , es: 'es/ayuda/', de: 'de/hilfe/', pt: 'pt/ajuda/', it: 'it/aiuto/', ar: 'ar/help/' },
  about:    { en: 'about/',            nl: 'nl/over/',             fr: 'fr/a-propos/' , es: 'es/acerca/', de: 'de/ueber-uns/', pt: 'pt/sobre/', it: 'it/chi-siamo/', ar: 'ar/about/' },
  privacy:  { en: 'privacy/',          nl: 'nl/privacy/',          fr: 'fr/confidentialite/' , es: 'es/privacidad/', de: 'de/datenschutz/', pt: 'pt/privacidade/', it: 'it/privacy/', ar: 'ar/privacy/' },
  terms:    { en: 'terms/',            nl: 'nl/voorwaarden/',      fr: 'fr/conditions/' , es: 'es/condiciones/', de: 'de/nutzungsbedingungen/', pt: 'pt/termos/', it: 'it/termini/', ar: 'ar/terms/' },
  legal:    { en: 'legal/',            nl: 'nl/wettelijk/',        fr: 'fr/mentions-legales/' , es: 'es/aviso-legal/', de: 'de/impressum/', pt: 'pt/aviso-legal/', it: 'it/note-legali/', ar: 'ar/legal/' },
  check: { en: "is-it-working/", nl: "nl/werkt-het/", fr: "fr/ca-marche/", es: "es/funciona/", de: "de/funktioniert-es/", pt: "pt/funciona/", it: "it/funziona/", ar: "ar/is-it-working/" },
  bypass: { en: "bypass-tricks/", nl: "nl/omzeiltrucs/", fr: "fr/contournements/", es: "es/trucos-evasion/", de: "de/umgehungstricks/", pt: "pt/truques-contorno/", it: "it/trucchi-aggiramento/", ar: "ar/bypass-tricks/" },
  blog: { en: 'blog/', nl: 'nl/blog/', fr: 'fr/blog/', es: 'es/blog/', de: 'de/blog/', pt: 'pt/blog/', it: 'it/blog/', ar: 'ar/blog/' },
  charai: { en: 'blog/is-character-ai-safe-for-kids/', nl: 'nl/blog/is-character-ai-veilig-voor-kinderen/', fr: 'fr/blog/character-ai-est-il-sur-pour-les-enfants/', es: 'es/blog/es-character-ai-seguro-para-ninos/', de: 'de/blog/ist-character-ai-sicher-fuer-kinder/', pt: 'pt/blog/character-ai-e-seguro-para-criancas/', it: 'it/blog/character-ai-e-sicuro-per-bambini/', ar: 'ar/blog/is-character-ai-safe-for-kids/' },
  aiact: { en: 'blog/ai-act-article-4-schools/', nl: 'nl/blog/ai-act-artikel-4-scholen/', fr: 'fr/blog/ai-act-article-4-ecoles/', es: 'es/blog/ley-ia-articulo-4-colegios/', de: 'de/blog/ki-verordnung-artikel-4-schulen/', pt: 'pt/blog/ai-act-artigo-4-escolas/', it: 'it/blog/ai-act-articolo-4-scuole/', ar: 'ar/blog/ai-act-article-4-schools/' },
  linkcheck: { en: 'link-check/', nl: 'nl/linkcheck/', fr: 'fr/verifier-un-lien/', es: 'es/comprobar-enlace/', de: 'de/link-pruefen/', pt: 'pt/verificar-link/', it: 'it/controlla-link/', ar: 'ar/link-check/' },
  quiz: { en: 'ai-phishing-quiz/', nl: 'nl/ai-phishing-quiz/', fr: 'fr/quiz-hameconnage-ia/', es: 'es/test-phishing-ia/', de: 'de/ki-phishing-quiz/', pt: 'pt/quiz-phishing-ia/', it: 'it/quiz-phishing-ia/', ar: 'ar/ai-phishing-quiz/' },
  stats: { en: 'ai-statistics/', nl: 'nl/ai-statistieken/', fr: 'fr/statistiques-ia/', es: 'es/estadisticas-ia/', de: 'de/ki-statistiken/', pt: 'pt/estatisticas-ia/', it: 'it/statistiche-ia/', ar: 'ar/ai-statistics/' },
  trace: { en: 'writing-trace/', nl: 'nl/schrijfspoor/', fr: 'fr/trace-ecriture/', es: 'es/rastro-escritura/', de: 'de/schreibspur/', pt: 'pt/rasto-escrita/', it: 'it/traccia-scrittura/', ar: 'ar/writing-trace/' },
  ask: { en: 'ask-the-student/', nl: 'nl/vraag-de-leerling/', fr: 'fr/questions-eleve/', es: 'es/pregunta-al-alumno/', de: 'de/fragen-an-schueler/', pt: 'pt/pergunte-ao-aluno/', it: 'it/chiedi-allo-studente/', ar: 'ar/ask-the-student/' },
  aibutton: { en: 'remove-ai-button/', nl: 'nl/ai-knop-verwijderen/', fr: 'fr/supprimer-bouton-ia/', es: 'es/quitar-boton-ia/', de: 'de/ki-button-entfernen/', pt: 'pt/remover-botao-ia/', it: 'it/rimuovere-pulsante-ia/', ar: 'ar/remove-ai-button/' },
  vision: { en: 'vision/', nl: 'nl/visie/', fr: 'fr/vision/', es: 'es/vision/', de: 'de/vision/', pt: 'pt/visao/', it: 'it/visione/', ar: 'ar/vision/' },
  gdpr: { en: 'blog/chatgpt-customer-data-gdpr/', nl: 'nl/blog/chatgpt-klantgegevens-avg/', fr: 'fr/blog/chatgpt-donnees-clients-rgpd/', es: 'es/blog/chatgpt-datos-clientes-rgpd/', de: 'de/blog/chatgpt-kundendaten-dsgvo/', pt: 'pt/blog/chatgpt-dados-clientes-rgpd/', it: 'it/blog/chatgpt-dati-clienti-gdpr/', ar: 'ar/blog/chatgpt-customer-data-gdpr/' },
  killswitch: { en: 'ai-kill-switch/', nl: 'nl/ai-kill-switch/', fr: 'fr/ai-kill-switch/', es: 'es/ai-kill-switch/', de: 'de/ai-kill-switch/', pt: 'pt/ai-kill-switch/', it: 'it/ai-kill-switch/', ar: 'ar/ai-kill-switch/' },
  compare: { en: 'ai-blockers-compared/', nl: 'nl/ai-blokkers-vergeleken/', fr: 'fr/bloqueurs-ia-compares/', es: 'es/bloqueadores-ia-comparados/', de: 'de/ki-blocker-vergleich/', pt: 'pt/bloqueadores-ia-comparados/', it: 'it/blocchi-ia-a-confronto/', ar: 'ar/ai-blockers-compared/' },
  chromebooks: { en: 'block-ai-on-chromebooks/', nl: 'nl/ai-blokkeren-chromebooks/', fr: 'fr/bloquer-ia-chromebook/', es: 'es/bloquear-ia-chromebooks/', de: 'de/ki-sperren-chromebooks/', pt: 'pt/bloquear-ia-chromebooks/', it: 'it/bloccare-ia-chromebook/', ar: 'ar/block-ai-on-chromebooks/' },
} as const;

export type PageKey = keyof typeof ROUTES;

export const href = (key: PageKey, lang: Lang) => '/' + ROUTES[key][lang];
export const SITE = 'https://mindveto.app';
export const DL = '/downloads/';
export const CONTACT = 'hello@mindveto.app';
