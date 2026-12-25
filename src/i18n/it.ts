import type { Home, Page } from './types';
import { DL } from './routes';
import { COMPANY } from './company';
import { P as PR } from './protect/it';
import { LK } from './linkable/it';
import { TR } from './trace/it';
import { ASK, ASK_REGION } from './ask';

// Internal links use the English paths; localize.ts rewrites them to /it/ paths at build time.
export const home: Home = {
  title: 'Mindveto: blocca ChatGPT e oltre 150 IA con un interruttore',
  desc: 'Blocca ChatGPT, Gemini, Copilot e oltre 150 strumenti di IA su browser, Android, Windows, Mac e reti. PIN, pulsante esame. Gratis, senza tracciamento.',
  h1: 'Blocca ChatGPT e oltre 150 strumenti di IA.',
  motto: 'La tua mente ha l’ultima parola.', trust: 'Gratis. Nessun account, nessun tracciamento. Creato da Amghar Said.', mockOn: 'La chat IA è aperta', mockOff: 'Bloccato da Mindveto',
  lead: 'Per genitori, scuole e uffici. Mindveto funziona su un browser, un telefono, un computer o un’intera rete, e un PIN decide chi può riaccendere l’IA.',
  switchOn: 'IA', switchOff: 'Veto', switchLabel: 'Prova: spegni l’IA su questa pagina',
  statusOn: 'IA consentita. Gira l’interruttore.', statusOff: 'Veto. Oltre 150 servizi di IA bloccati.',
  how: 'Come funziona',
  doorsH: 'Per chi è',
  doors: [
    { key: 'parents', who: 'Genitori', why: 'Compagni IA a mezzanotte, compiti scritti da un chatbot. Bloccalo sul PC di famiglia e sul telefono di tuo figlio. Nuovo: un filtro famiglia gratuito per siti porno, di scommesse e di incontri.', go: 'Per i genitori' },
    { key: 'schools', who: 'Scuole', why: 'Un pulsante esame per gli insegnanti, e file che l’IT può installare oggi su ogni computer della scuola.', go: 'Per le scuole' },
    { key: 'offices', who: 'Uffici', why: 'Pratiche dei clienti, IBAN e contratti restano fuori dai chatbot pubblici. Solo l’IA che il tuo studio approva.', go: 'Per gli uffici' },
  ],
  productsH: 'Un’idea, sette strumenti',
  productsLead: 'Scegli ciò che va bene per il dispositivo. Oggi è tutto gratis.',
  proofH: 'Cosa esce dal tuo dispositivo',
  proofP: 'Il blocco e la guardia incolla funzionano sul dispositivo stesso. Non vogliamo i tuoi dati di navigazione, quindi non ci vengono mai inviati.',
  ledger: [
    ['Niente', 'Le pagine che visiti, ciò che scrivi, ciò che incolli.', true],
    ['Niente', 'Il tuo nome, la tua e-mail o un account. Non esiste un account.', true],
    ['Una volta al giorno', 'L’estensione scarica la lista pubblica degli indirizzi di IA. Non invia impostazioni né dati di navigazione. Come per ogni download, il server vede il tuo indirizzo IP.', false],
    ['Solo se ti unisci', 'In modalità esame, il codice classe viene inviato una volta al minuto per sapere se l’esame è attivo. Nessun nome.', false],
  ],
  limitsH: 'Limiti onesti',
  limits: [
    'Funziona sul browser, telefono, computer o rete dove lo installi. Un bambino può ancora usare il telefono di un amico.',
    'Chi controlla tutto il dispositivo può rimuoverlo. Usa un account normale (non amministratore) per bambini e personale.',
    'Ogni settimana compaiono nuove IA. Aggiorniamo la lista regolarmente, ma una nuova può sfuggire finché non viene aggiunta.',
  ],
  priceH: 'Gratis per iniziare',
  priceP: 'Bloccare resta gratis per tutti. Le prime 25 scuole che iniziano hanno il piano scuola gratis fino al 30 giugno 2027, finché ci sono posti.',
  priceGo: 'Vedi i piani',
};

const L = (s: string) => s;

export const pages: Record<string, Page> = {
  check: {"title": "Mindveto funziona? Prova il blocco dell’IA", "desc": "Verifica in pochi secondi se ChatGPT, Gemini, Claude e altri siti di IA sono davvero bloccati su questo dispositivo. Gratis, senza account, nulla a noi.", "h1": "Funziona? Provalo qui.", "lead": "Apri questa pagina sul dispositivo da controllare, premi il pulsante e guarda per ogni sito di IA se è bloccato. Prova ogni dispositivo e ogni browser.", "blocks": [{"h": "Cosa controlla il test", "list": ["Otto siti di IA noti, uno alla volta.", "Bloccato significa che Mindveto (o il tuo filtro di rete) ha fermato la connessione su questo dispositivo.", "Aperto significa che il sito di IA è raggiungibile da qui in questo momento."]}, {"h": "Se un sito è aperto", "list": ["Mindveto è attivo? Nel browser, clicca sull’icona di Mindveto.", "La pianificazione lo mette in pausa ora? Allora l’IA è permessa di proposito.", "Hai approvato quell’IA nelle impostazioni? L’IA approvata resta aperta.", "Sei in un altro browser o in una finestra privata? Ogni browser ha bisogno della propria estensione."], "note": "Il test mostra solo questo dispositivo, questo browser e questo momento. Ripetilo sul telefono o sul portatile di tuo figlio.", "human": true}], "faq": [{"q": "Il test invia i miei dati a Mindveto?", "a": "No. La pagina prova solo a raggiungere i siti di IA dal tuo dispositivo. Nulla del risultato viene inviato a noi."}, {"q": "Perché un sito dice «Nessuna risposta»?", "a": "Il sito non ha risposto entro sei secondi. Può essere una connessione lenta o un blocco che aspetta invece di rifiutare. Riprova."}], "related": ["bypass", "download", "help"]},
  bypass: {"title": "Come i ragazzi aggirano i blocchi dell’IA", "desc": "I trucchi dei ragazzi per aggirare i blocchi dell’IA e, per ognuno: Mindveto lo ferma, cosa impostare e cosa nessun filtro ferma.", "h1": "Trucchi per aggirarlo, onestamente.", "lead": "I ragazzi ci provano. Ecco cosa Mindveto ferma da solo, cosa ferma una volta impostato e cosa nessun filtro ferma. Leggilo prima di fidarti di un blocco.", "actions": [{"label": "Funziona? Provalo", "to": "check", "solid": true}], "blocks": [{"h": "Mindveto ferma questi", "list": ["Digitare l’indirizzo di un altro sito di IA: oltre 150 siti di IA e i loro sottositi sono bloccati.", "Aprire un sito di IA tramite Google Traduttore: anche quelle copie sono bloccate.", "Usare la «Modalità IA» della ricerca Google: bloccata.", "Spegnere Mindveto o cambiare le impostazioni: serve il PIN, e il tentativo finisce nel registro antimanomissione.", "Indovinare il PIN: dopo 5 tentativi errati si blocca per un po’, e viene registrato."]}, {"h": "Fermati una volta impostato", "list": ["Siti di VPN e proxy: attiva «Blocca siti di VPN, proxy e DNS sicuro» nel filtro famiglia.", "Una finestra privata (in incognito): in Chrome o Edge apri i dettagli dell’estensione e consentila nelle finestre private.", "Un altro browser sullo stesso computer: installa lì l’estensione, oppure usa il download per Windows o Mac, che vale per ogni browser e app.", "Rimuovere l’estensione: usa il download per Windows o Mac e dai a tuo figlio un account normale (non amministratore), così non può annullarlo.", "Spegnere l’app Android: attiva «VPN sempre attiva» e «Blocca connessioni senza VPN» nelle impostazioni di Android. L’app ti avvisa anche.", "Spostare l’orologio per sfuggire alla pianificazione: un account normale (non amministratore) non può cambiare l’ora del computer."]}, {"h": "Nessun filtro ferma questi", "list": ["Dati mobili o l’hotspot di un amico: un filtro Wi-Fi si ferma alla porta di casa. Le versioni per browser, telefono e computer funzionano su ogni rete.", "Il telefono di un amico o un computer della scuola: nessun filtro di casa arriva lì.", "L’IA dentro app come Snapchat o WhatsApp: spesso usa i server dell’app stessa, quindi bloccarla romperebbe l’app. Disattivala nelle impostazioni dell’app, se possibile.", "Un iPhone: non c’è ancora un’app Mindveto per iPhone. Usa Tempo di utilizzo sull’iPhone o blocca l’IA per tutto il Wi-Fi."], "note": "Nessun blocco sostituisce una conversazione. Spiega a tuo figlio perché esiste la regola e quando l’IA va bene.", "human": true}], "related": ["check", "family", "parents"]},
  parents: {
    title: 'Bloccare ChatGPT e le app di IA per tuo figlio',
    desc: 'Blocca chatbot di IA, compagni IA e IA per i compiti sul browser, sul telefono Android e sul PC di famiglia di tuo figlio. PIN e orario. Gratis.',
    h1: 'Blocca l’IA per tuo figlio, su ogni schermo che usa.',
    lead: 'Compagni IA che chattano a mezzanotte, temi scritti in dieci secondi. Mindveto ti lascia decidere quando l’IA fa parte della giornata di tuo figlio, e un PIN fa sì che resti così.',
    actions: [{ label: 'Scarica gratis', to: 'download', solid: true }, { label: 'Quale versione mi serve?', to: 'help' }],
    blocks: [
      { h: 'Cosa puoi fare', list: [
        'Bloccare oltre 150 chatbot, compagni IA, aiuti per i compiti e strumenti di immagini con IA con un solo interruttore.',
        'Impostare un PIN perché tuo figlio non possa spegnerlo o cambiare la lista.',
        'Usare un orario: bloccare solo nei giorni di scuola, o solo la sera. Le vacanze scolastiche di Belgio, Paesi Bassi e Francia sono già incluse.',
        'Vedere un registro manomissioni: tentativi di PIN sbagliati e quando l’interruttore è stato spento.',
        'Novità: avviso “amico IA”. Le app di compagnia come Character.AI, Replika e Talkie vengono bloccate, e un tentativo aggiunge “App amico IA tentata” al registro manomissioni con un segno rosso sull’icona. Viene salvata solo l’ora, non il sito né la chat. Nell’estensione per browser; l’app Android e i download per PC bloccano anche queste app, senza l’avviso. Per saperne di più: <a href="/it/blog/character-ai-e-sicuro-per-bambini/">Character.AI è sicuro per i bambini?</a>',
        'Modalità notte: un pulsante blocca l’IA ogni notte dalle 22:00 alle 07:00 (estensione per browser).',
        'Consentire una IA di fiducia, per esempio per un progetto scolastico, e tenere bloccato il resto.',
        'Se vuoi, bloccare anche i social come TikTok, Instagram e Snapchat nel browser. È spento finché non lo attivi.',
        'Filtro famiglia, gratis: blocca i siti porno e 18+ e imponi SafeSearch in Google, Bing, DuckDuckGo e YouTube. Spento finché non lo accendi. Opzionale: blocca anche i siti di VPN, proxy e DNS sicuro, così il filtro non si aggira facilmente. Anche opzionale: bloccare i siti di gioco d’azzardo e scommesse, e le app di incontri e la videochat casuale.',
      ]},
      { h: 'Pronto in 10 minuti', steps: [
        L('Sul computer di famiglia: installa l’<a href="/browser-extension/">estensione per browser</a>, oppure blocca l’IA in ogni app con il download per <a href="/windows/">Windows</a> o <a href="/mac-linux/">Mac</a>.'),
        L('Sul telefono Android di tuo figlio: installa l’<a href="/android/">app Android</a> e attiva “VPN sempre attiva” perché sia molto più difficile da aggirare.'),
        'Usa lo stesso PIN ovunque e tienilo per te.',
        'Dai a tuo figlio un account normale (non amministratore) sul computer. Così non può rimuoverlo.',
      ]},
      { h: 'Una buona conversazione vale più di ogni blocco', p: [
        'Il blocco funziona meglio quando tuo figlio sa perché. Spiegagli cosa fa Mindveto, quando l’IA è permessa e che il registro mostra se qualcuno prova a spegnerlo.',
      ], note: 'Mindveto non legge i messaggi di tuo figlio e non ci invia nulla. Impedisce solo che si aprano indirizzi di IA.', human: true },
    ],
    faq: [
      { q: 'Funziona su iPhone?', a: L('Non c’è ancora un’app per iPhone. Puoi bloccare l’IA su un iPhone con la nostra lista gratuita e un servizio DNS: vedi <a href="/network/">intera rete</a>. Anche Tempo di utilizzo di Apple può bloccare singoli siti.') },
      { q: 'Mio figlio usa un portatile della scuola. Posso installarlo lì?', a: 'Chiedi prima alla scuola. I dispositivi scolastici sono gestiti dalla scuola, e molte scuole possono installare Mindveto per tutti gli studenti in una volta.' },
      { q: 'È davvero gratis?', a: 'Sì. Blocco, PIN e orario restano gratis. Un piano Plus a pagamento con extra per le famiglie arriverà più avanti.' },
    ],
    related: ['family', 'browser', 'android'],
  },

  schools: {
    title: 'Bloccare l’IA sui computer della scuola, con pulsante esame',
    desc: 'Blocca ChatGPT e strumenti di IA sui computer e sulla rete della scuola. Pulsante esame per insegnanti e file per l’IT. Nessun dato degli studenti.',
    h1: 'IA spenta durante la verifica. Accesa quando la lezione la richiede.',
    lead: 'Gli insegnanti hanno un pulsante esame. L’IT riceve file pronti per ogni computer e per la rete della scuola. Nessuno legge ciò che scrivono gli studenti.',
    actions: [{ label: 'Apri il pulsante esame', to: 'exam', solid: true }, { label: 'File per l’IT', to: 'network' }],
    blocks: [
      { h: 'Per gli insegnanti', list: [
        'Regolamento europeo sull’IA: cosa chiede alla tua scuola l’articolo 4 sull’alfabetizzazione all’IA, con un piano in 6 passi: <a href="/it/blog/ai-act-articolo-4-scuole/">leggi la guida</a>.',
        L('Verifiche ed esami: <a href="/exam-button/">bloccare l’IA durante esami e verifiche online</a> con il pulsante esame gratuito.'),
        'Crea una classe con un clic. Gli studenti entrano con un codice nell’estensione.',
        'Avvia la modalità esame da 30 a 240 minuti. In meno di un minuto ogni IA è bloccata nei browser della tua classe.',
        'Niente account, niente nomi degli studenti, niente e-mail.',
      ], actions: [{ label: 'Crea una classe', to: 'exam' }] },
      { h: 'Per l’IT', list: [
        'Installa l’estensione in modo forzato con i criteri di Chrome ed Edge (Google Admin, GPO, Intune) perché gli studenti non possano rimuoverla.',
        'Blocca l’IA sulla rete della scuola con file per Windows Server DNS, BIND, Unbound, dnsmasq, Pi-hole, Squid e i firewall più comuni.',
        'Consenti solo gli strumenti di IA che la scuola approva e tieni bloccato tutto il resto.',
      ], actions: [{ label: 'Scarica il pacchetto IT', to: 'network' }] },
      { h: 'Privacy degli studenti', p: [
        'Mindveto controlla tutto sul dispositivo. Non registra quali siti visitano gli studenti e non legge ciò che scrivono. Per la modalità esame il nostro database conserva un codice classe cifrato (hash), una chiave insegnante cifrata, l’ora di fine dell’esame, le date di creazione e di ultimo uso e, temporaneamente, un IP cifrato (hash) di chi crea la classe.',
        L('Così è facile spiegarlo alle famiglie e al responsabile della protezione dei dati. Leggi l’<a href="/privacy/">informativa sulla privacy</a>.'),
      ]},
      { h: 'Provalo per un quadrimestre', p: [
        L('Gratis durante il pilota. Scrivi a <a href="mailto:hello@mindveto.app">hello@mindveto.app</a> con il nome della scuola e il numero di dispositivi, e ti aiutiamo a configurarlo.'),
      ]},
    ],
    faq: [
      { q: 'Uno studente può uscire dalla classe o spegnerlo?', a: 'No, se la scuola imposta il PIN e installa l’estensione con i criteri del browser. Su un computer dove lo studente è amministratore, può rimuoverla.' },
      { q: 'Blocca i telefoni in classe?', a: 'La modalità esame funziona nei browser dei computer della scuola. Per i telefoni sul Wi-Fi della scuola, usa i file DNS per la rete scolastica.' },
      { q: 'Quanto costerà dopo?', a: L('Il piano è 1 € per studente all’anno, minimo 149 € per scuola. Vedi i <a href="/pricing/">prezzi</a>.') },
    ],
    related: ['exam', 'trace', 'network'],
  },

  offices: {
    title: 'Evita che il personale incolli dati dei clienti in ChatGPT',
    desc: 'Guardia incolla per uffici: un avviso prima che IBAN, numeri di carta, liste di clienti o testi riservati finiscano nelle chat di IA. Solo IA approvata.',
    h1: 'Un avviso prima che i dati dei clienti finiscano in un chatbot.',
    lead: 'Un commercialista incolla un estratto conto in un chatbot per “riassumerlo”. Mindveto ferma quel momento sullo schermo, prima che i dati escano dallo studio.',
    actions: [{ label: 'Proteggere i dati privati in ChatGPT', to: 'paste', solid: true }, { label: 'Prezzi per i team', to: 'pricing' }],
    blocks: [
      { h: 'Cosa fa per uno studio', list: [
        'Consente solo l’IA che il tuo studio approva (per esempio Microsoft Copilot con l’account aziendale) e blocca le altre 150+.',
        'Avvisa prima di incollare in un sito di IA IBAN, numeri di carta, numeri di registro nazionale belgi, liste di e-mail, chiavi segrete o testi marcati come “riservato”.',
        'Aggiungi le tue parole private: nomi dei clienti, codici di progetto, numeri di pratica.',
        'Blocca le impostazioni con un PIN e vedi quando qualcuno ha provato a cambiarle.',
      ]},
      { h: 'Perché gli studi lo scelgono', p: [
        'I grandi strumenti contro la fuga di dati inviano i tuoi dati al loro cloud per controllarli, e costano migliaia di euro. Mindveto controlla sul PC stesso, così il testo non esce mai dallo studio.',
        'È adatto a commercialisti, avvocati, notai, broker assicurativi, risorse umane e studi medici: piccoli team con pratiche riservate e senza reparto IT.',
      ], note: 'In molti paesi bisogna informare il personale o i suoi rappresentanti prima di introdurre uno strumento del genere. Mindveto controlla il testo incollato solo sul dispositivo e non ci invia nulla, e questo rende la conversazione più facile.', human: true },
      { h: 'Distribuiscilo', steps: [
        L('Installa l’<a href="/browser-extension/">estensione per browser</a> su ogni computer di lavoro, o installala in modo forzato con i criteri di Edge o Chrome.'),
        'Spunta l’IA che il tuo studio consente e aggiungi le tue parole private.',
        'Imposta un unico PIN per tutto lo studio.',
      ]},
    ],
    faq: [
      { q: 'Può bloccare l’IA dentro Word o Outlook?', a: L('L’estensione funziona nel browser. Su Windows, il <a href="/windows/">download per Windows</a> può anche spegnere Copilot e Recall integrati in Windows.') },
      { q: 'Vedete cosa incolla il mio personale?', a: 'No. Il controllo avviene sul computer. Il testo incollato non viene mai salvato né inviato.' },
      { q: 'Quanto costa?', a: L('Il piano per i team costa 2,50 € per utente al mese. Durante il lancio è gratis. Vedi i <a href="/pricing/">prezzi</a>.') },
    ],
    related: ['paste', 'policy', 'browser'],
  },

  browser: {
    title: 'Estensione per bloccare l’IA in Chrome, Edge, Brave e Opera',
    desc: 'Estensione gratuita che blocca ChatGPT, Gemini, Claude e oltre 150 siti di IA in Chrome, Edge, Brave e Opera. PIN, orario, guardia incolla. Nessun tracciamento.',
    h1: 'L’interruttore dell’IA per il tuo browser.',
    lead: 'Un interruttore blocca oltre 150 chatbot e strumenti di IA. Un PIN impedisce ad altri di cambiarlo. Funziona in Chrome, Edge, Brave e Opera.',
    actions: [{ label: 'Aggiungi a Chrome', url: 'https://chromewebstore.google.com/detail/bonhflefahkoflmldfkgpkkaolgnapja', solid: true }, { label: 'Scarica v1.8.1 (738 KB)', url: DL + 'human-override-1.8.1.zip', download: true }, { label: 'Passi di installazione', url: '#install' }],
    blocks: [
      { h: 'Cosa contiene', list: [
        'Blocca chat IA, ricerca IA, strumenti IA per immagini, video, voce e musica, strumenti IA per scrittura e compiti, per programmazione e per prendere appunti.',
        'Blocco con PIN dell’interruttore e di tutte le impostazioni.',
        'Orario con le vacanze scolastiche di Belgio, Paesi Bassi e Francia.',
        L('<a href="/paste-guard/">Guardia incolla</a> con le tue parole private.'),
        'IA approvata: consenti solo gli strumenti che la tua scuola o azienda permette.',
        L('Modalità classe e <a href="/exam-button/">modalità esame</a> per gli insegnanti.'),
        'Registro manomissioni e un segno rosso sull’icona dopo un PIN sbagliato.',
        'Le app amico IA (Character.AI, Replika, Talkie e altre) hanno un proprio interruttore, attivo di default. Un tentativo bloccato aggiunge “App amico IA tentata” al registro manomissioni e un segno rosso sull’icona. Viene salvata solo l’ora.',
        'Modalità notte: un pulsante blocca l’IA ogni notte, 22:00-07:00.',
        'Le tue liste di blocco e di permesso. L’estensione controlla una volta al giorno se c’è una nuova lista pubblica.',
        'Opzionale: bloccare anche i social (TikTok, Instagram, Snapchat e altri). Spento finché non lo attivi.',
        'Per ora l’estensione è in inglese, olandese e francese.',
        'Filtro famiglia: blocca oltre 60.000 siti porno e 18+ e impone SafeSearch in Google, Bing, DuckDuckGo e YouTube. Spento finché non lo accendi; con un PIN, solo tu puoi spegnerlo. Opzionale: blocca anche i siti di VPN, proxy, Tor e DNS sicuro, così il filtro non si aggira facilmente. Anche opzionale: bloccare i siti di gioco d’azzardo e scommesse, e le app di incontri e la videochat casuale.',
      ]},
      { h: 'Installala in un minuto', fold: 'Mostra i passi di installazione', foldLead: 'Nel Chrome Web Store si installa con un clic. Preferisci lo zip, o lo store è bloccato sul tuo computer? Installala a mano in un minuto.', steps: [
        'Scarica lo zip qui sopra ed estrailo (tasto destro, “Estrai tutto”).',
        L('Apri <code>chrome://extensions</code> (in Edge: <code>edge://extensions</code>).'),
        'Attiva la “Modalità sviluppatore” (in alto a destra).',
        'Clicca su “Carica estensione non pacchettizzata” e scegli la cartella estratta.',
        'Fissa l’icona nella barra, aprila e imposta un PIN.',
      ], note: 'Per genitori e scuole: nella pagina “Dettagli” dell’estensione, attiva “Consenti in modalità in incognito”. Altrimenti le finestre private non vengono bloccate.' },
      { h: 'Dati', facts: [
        ['Versione', '1.8.1 (Manifest V3)'], ['Dimensione', '738 KB'], ['Browser', 'Chrome, Edge, Brave, Opera. Chrome Web Store: sì. Firefox: sì, una versione precedente (1.6.1)'],
        ['Permessi', 'Regole di blocco, archiviazione locale, un timer giornaliero e accesso a tutti i siti: serve per mandare ogni indirizzo di IA alla pagina di Mindveto. La guardia incolla funziona solo sui siti di IA'], ['Dati inviati', 'Nessun dato di navigazione. La lista pubblica si scarica una volta al giorno; la modalità esame invia solo un codice classe, una volta al minuto'], ['Prezzo', 'Gratis'],
      ]},
    ],
    faq: [
      { q: 'È nel Chrome Web Store?', a: 'Sì. Clicca su “Aggiungi a Chrome” qui sopra. Lo zip resta disponibile per i computer dove lo store è bloccato.' },
      { q: 'Perché un download vecchio dice “Human Override”?', a: 'Era il suo nome fino a novembre 2026. Dalla versione 1.3.0 si chiama Mindveto. È lo stesso prodotto.' },
      { q: 'Può rimuovere il pulsante IA di Edge, Chrome o Opera?', a: L('No. Quel pulsante fa parte del browser, quindi si disattiva nelle impostazioni del browser stesso: <a href="/remove-ai-button/">rimuovere il pulsante IA in Opera, Edge e Chrome</a>. L’estensione blocca siti di IA come gemini.google.com e copilot.microsoft.com in ogni scheda.') },
    ],
    related: ['paste', 'exam', 'android'],
  },

  android: {
    title: 'Bloccare le app di IA su Android',
    desc: 'App Android che blocca ChatGPT, Gemini, Character.AI e oltre 150 servizi di IA in ogni app del telefono. PIN e avvisi di manomissione. Non invia nulla.',
    h1: 'IA spenta in ogni app del telefono.',
    lead: 'I browser sono solo metà della storia: le app di IA vivono sul telefono. L’app Mindveto per Android blocca gli indirizzi di IA per ogni app, e ti avvisa se qualcuno prova a spegnerla.',
    actions: [{ label: 'Scarica per Android (389 KB, beta)', url: DL + 'human-override-android.apk', solid: true, download: true }, { label: 'SHA-256', url: DL + 'human-override-android.sha256' }],
    blocks: [
      { h: 'Come funziona', p: [
        'L’app esegue sul telefono un piccolo filtro locale per i nomi di internet (DNS). Quando un’app chiede un indirizzo di IA, il filtro risponde che non esiste. Tutto il resto funziona normalmente.',
        'Solo queste richieste di nomi passano dall’app. Non ci viene inviato nulla.',
        'Filtro famiglia opzionale: attiva “Siti per adulti” e “SafeSearch” nell’app. I siti porno non si aprono in nessuna app, e Google, Bing, DuckDuckGo e YouTube mostrano risultati sicuri. Con un PIN, per spegnerlo serve il PIN. Un terzo interruttore blocca i servizi di VPN, proxy e DNS sicuro, così il filtro non si aggira facilmente. Anche opzionale: bloccare i siti di gioco d’azzardo e scommesse, e le app di incontri e la videochat casuale.',
      ]},
      { h: 'Installare', steps: [
        'Apri il link di download sul telefono.',
        'Quando Android lo chiede, consenti “installa app sconosciute” per il tuo browser.',
        'Apri l’app e tocca il pulsante grande.',
        'Attiva “VPN sempre attiva” e “Blocca connessioni senza VPN” (l’app mostra come). Così è molto più difficile da aggirare.',
        'Imposta un PIN.',
      ], note: 'Beta: per aggiornare, disinstalla prima la versione vecchia. Una versione su Google Play è in arrivo. Per ora l’app è in inglese, olandese e francese.' },
      { h: 'Dati', facts: [
        ['Versione', 'Beta, Android 16 (SDK 36)'], ['Dimensione', '389 KB'], ['Requisiti', 'Android 8 o successivo'],
        ['Avvisi di manomissione', 'Sì, una notifica se la protezione si ferma'], ['Dati inviati', 'Niente a noi. Le richieste non bloccate vanno a un server DNS, come sempre'], ['Prezzo', 'Gratis durante la beta'],
      ]},
    ],
    faq: [
      { q: 'Rallenta il telefono o consuma batteria?', a: 'Pochissimo. Risponde solo alle richieste di nomi; non fa passare il tuo traffico da un server.' },
      { q: 'Posso usare un’altra VPN insieme?', a: 'No. Android consente una VPN alla volta. Mindveto usa quello spazio per il suo filtro locale.' },
    ],
    related: ['parents', 'network', 'browser'],
  },

  windows: {
    title: 'Bloccare l’IA su Windows, in ogni browser e app',
    desc: 'Download gratuito per Windows che blocca ChatGPT e oltre 150 servizi di IA in ogni browser e app, e può spegnere Copilot e Recall.',
    h1: 'Blocca l’IA su tutto il PC Windows.',
    lead: 'Nessuna estensione: un download blocca gli indirizzi di IA per ogni browser e app del computer. Può anche spegnere l’IA integrata in Windows.',
    actions: [{ label: 'Scarica per Windows (501 KB)', url: DL + 'human-override-windows.zip', solid: true, download: true }],
    blocks: [
      { h: 'Installare', fold: 'Mostra i passi di installazione', foldLead: 'Le versioni degli store sono in arrivo. Nel frattempo lo installi a mano in un minuto.', steps: [
        'Estrai il download.',
        'Fai doppio clic su “Start-Mindveto.bat” e clicca Sì.',
        'Scrivi 1 per bloccare l’IA. Scrivi 3 per spegnere anche Copilot, Recall e l’IA di Edge e Chrome.',
        'Dai a bambini o personale un account normale (non amministratore). Così non possono annullarlo.',
        'Digita 5 per accendere il filtro famiglia: siti porno e 18+ bloccati, SafeSearch imposto in Google, Bing e YouTube. Digita 6 per spegnerlo. Blocca anche i siti di VPN, proxy e DNS sicuro e spegne il DNS sicuro in Chrome, Edge e Firefox. L’opzione 5 chiede anche dei siti di gioco d’azzardo e di incontri.',
      ], note: 'Windows può dire prima che “ha protetto il PC”. Clicca su “Ulteriori informazioni” e poi su “Esegui comunque”. Lo script è testo semplice: puoi aprirlo con il Blocco note e leggere ogni riga. Lo script è in inglese.' },
      { h: 'Dati', facts: [
        ['Funziona su', 'Windows 10 e 11'], ['Come', 'Aggiunge indirizzi di IA al file hosts di Windows e imposta i criteri ufficiali di Windows per l’IA integrata'],
        ['Annullare', 'Eseguilo di nuovo e scrivi 2 (4 per l’IA integrata)'], ['Requisiti', 'Diritti di amministratore una volta'], ['Prezzo', 'Gratis'],
      ]},
      { h: 'Solo il pulsante IA di un browser?', p: [L('L’opzione 3 disattiva l’IA di Edge e Chrome per tutti gli utenti del PC. Vuoi farlo a mano in un solo browser, o in Opera? Segui <a href="/remove-ai-button/">rimuovere il pulsante IA in Opera, Edge e Chrome</a>, passo per passo.')] },
    ],
    related: ['browser', 'offices', 'network'],
  },

  maclinux: {
    title: 'Bloccare l’IA su Mac e Linux',
    desc: 'Script gratuito che blocca ChatGPT e oltre 150 servizi di IA in ogni browser e app di un Mac o di un computer Linux. Un comando per attivare, uno per togliere.',
    h1: 'Un comando. IA spenta su tutto il Mac o Linux.',
    lead: 'Lo script aggiunge gli indirizzi di IA al file hosts del sistema, così ogni browser e app del computer è coperto.',
    actions: [{ label: 'Scarica per Mac e Linux (498 KB)', url: DL + 'human-override-mac-linux.zip', solid: true, download: true }],
    blocks: [
      { h: 'Installare', steps: [
        'Estrai il download.',
        'Apri il Terminale nella cartella estratta.',
        L('Scrivi <code>sudo sh mindveto.sh on</code> e la tua password.'),
        L('Per consentire di nuovo l’IA: <code>sudo sh mindveto.sh off</code>.'),
        L('Filtro famiglia (siti porno e 18+, SafeSearch): <code>sudo sh mindveto.sh family-on</code>, e <code>family-off</code> per annullare. Blocca anche i siti di VPN, proxy e DNS sicuro. Aggiungi <code>gambling dating</code> per bloccare anche quei siti.'),
      ], note: 'Usa un account normale (non amministratore) per i bambini. Così non possono cambiare il file hosts.' },
      { h: 'Dati', facts: [
        ['Funziona su', 'macOS, Ubuntu, Debian, Fedora e la maggior parte dei sistemi Linux'], ['Annullare', 'Un comando'], ['Prezzo', 'Gratis'],
      ]},
    ],
    related: ['browser', 'network', 'parents'],
  },

  network: {
    title: 'Bloccare l’IA su un’intera rete: DNS, firewall, criteri',
    desc: 'Liste gratuite e un pacchetto IT per bloccare ChatGPT e oltre 150 servizi di IA su un’intera rete: Pi-hole, AdGuard, Windows DNS, BIND, Squid, GPO, Intune.',
    h1: 'Blocca l’IA per ogni dispositivo della rete.',
    lead: 'Per case, scuole, uffici e servizi pubblici. Usa le nostre liste gratuite con il filtro che hai già, o distribuisci oggi il pacchetto IT.',
    actions: [{ label: 'Scarica il pacchetto IT (13 KB)', url: DL + 'human-override-pro-pack.zip', solid: true, download: true }],
    blocks: [
      { h: 'Liste gratuite', p: ['Aggiungi un indirizzo al tuo filtro. Le liste restano allo stesso indirizzo e si aggiornano quando compaiono nuovi servizi di IA.'], facts: [
        ['Lista AdGuard / uBlock', L('<a href="/downloads/adblock.txt">mindveto.app/downloads/adblock.txt</a>')],
        ['File hosts', L('<a href="/downloads/hosts.txt">mindveto.app/downloads/hosts.txt</a>')],
        ['Domini semplici', L('<a href="/downloads/domains.txt">mindveto.app/downloads/domains.txt</a>')],
      ]},
      { h: 'Dove usarle', list: [
        'Router di casa o dell’ufficio con Pi-hole o AdGuard Home: aggiungi la lista una volta e ogni dispositivo sul Wi-Fi è coperto.',
        'Android e iPhone: un account gratuito AdGuard DNS con la nostra lista come regole personali, poi DNS privato (Android) o un profilo (iPhone).',
        'Un computer: aggiungi la lista hosts al file hosts (servono i diritti di amministratore).',
      ]},
      { h: 'Nel pacchetto IT', list: [
        'Criteri di Chrome ed Edge (GPO, Intune, Google Admin) per installare l’estensione in modo forzato e bloccare i siti di IA.',
        'Criteri di Firefox.',
        'Windows Server DNS (PowerShell), zona RPZ di BIND, Unbound, dnsmasq.',
        'ACL per il proxy Squid e una lista per i firewall Palo Alto, Fortinet e Check Point.',
      ], note: 'Le liste DNS bloccano domini interi. Alcuni blocchi a livello di pagina, come Bing Chat, funzionano solo nell’estensione per browser.' },
    ],
    faq: [
      { q: 'Possiamo usare le liste a scopo commerciale?', a: L('Sì, all’interno della tua organizzazione. Rivenderle richiede un permesso scritto. Vedi i <a href="/terms/">termini</a>.') },
      { q: 'Aiutate con la distribuzione?', a: L('Sì. Scrivi a <a href="mailto:hello@mindveto.app">hello@mindveto.app</a> con il numero di dispositivi e la tua configurazione.') },
    ],
    related: ['schools', 'offices', 'windows'],
  },

  exam: {
    title: 'Bloccare l’IA durante esami e verifiche online',
    desc: 'Blocca ChatGPT e le altre IA durante esami e verifiche online: un tocco blocca l’IA nei browser della tua classe, sui PC della scuola. Gratis, senza nomi.',
    h1: 'Bloccare l’IA durante esami e verifiche online.',
    lead: 'Un tocco blocca ChatGPT, Gemini, Copilot e oltre 150 strumenti di IA nei browser della tua classe, per tutta la durata della verifica. Il sito della verifica resta aperto. Gratis, senza account, senza nomi degli studenti.',
    blocks: [
      { h: 'Come funziona', steps: ['Crea qui una classe. Ricevi un codice classe e un link privato da insegnante.', 'Gli studenti aprono l’estensione Mindveto, vanno su “Class · exam mode” e digitano il codice.', 'Tocca “Avvia modalità esame”. In meno di un minuto ogni IA è bloccata nei loro browser, finché il tempo scade o la fermi.'] },
      { h: 'Verifiche online, Chromebook e PC della scuola', list: ['Verifiche online: la modalità esame blocca solo i siti di IA. La tua piattaforma di verifica, Google Moduli, Microsoft Forms o Moodle continuano a funzionare; ChatGPT, Gemini, Copilot e gli altri no.', L('PC della scuola (Windows): l’IT installa l’estensione una volta con i criteri del browser, così gli studenti non possono rimuoverla. Per Copilot e Gemini integrati in Windows, Edge e Chrome, usa il <a href="/windows/">download per Windows</a>, opzione 3. Vedi anche <a href="/remove-ai-button/">come rimuovere il pulsante IA in Opera, Edge e Chrome</a>.'), L('Chromebook: su un Chromebook della scuola, l’IT aggiunge le estensioni nella Console di amministrazione Google, di solito dal Chrome Web Store. Mindveto è disponibile lì, quindi l’IT può aggiungerlo. Provalo prima con una classe. Usa anche i nostri <a href="/network/">elenchi gratuiti per la rete della scuola</a>: funzionano su ogni dispositivo collegato al Wi-Fi della scuola, tutto il giorno, non solo durante la verifica.'), 'Verifiche a casa: la modalità esame funziona ovunque il browser dello studente abbia l’estensione e sia unito alla classe. Non raggiunge un telefono, un secondo dispositivo o un altro browser.'], note: 'Nessuno strumento rende una verifica a casa a prova di copiatura. Combina la modalità esame con regole chiare e domande in cui lo studente spiega il proprio lavoro.', human: true },
    ],
    faq: [
      { q: 'Di cosa hanno bisogno gli studenti?', a: L('Dell’<a href="/browser-extension/">estensione Mindveto</a> nel browser, unita alla tua classe con il codice. Sui computer della scuola, la scuola la installa una volta.') },
      { q: 'Cosa conserva il vostro server?', a: 'Un codice classe cifrato (hash), una chiave insegnante cifrata, l’ora di fine dell’esame e le date di creazione e di ultimo uso. Niente nomi, niente e-mail. Contro gli abusi conserviamo temporaneamente un IP cifrato (hash) di chi crea la classe, fino alla pulizia successiva.' },
      { q: 'Posso bloccare l’IA durante una verifica online a casa?', a: 'Sì, nel browser in cui lo studente ha l’estensione Mindveto ed è unito alla tua classe. Non vede né blocca un telefono o un secondo computer, e uno studente amministratore del dispositivo può rimuovere l’estensione. Per questo, fai le verifiche importanti a scuola.' },
      { q: 'Il pulsante esame funziona sui Chromebook?', a: L('L’estensione è un’estensione di Chrome, ma sui Chromebook della scuola di solito solo l’IT può aggiungere estensioni, dalla Console di amministrazione Google e quasi sempre dal Chrome Web Store. Mindveto è disponibile lì: chiedi al tuo IT di aggiungerlo e provalo prima con una classe. Per tutta la rete, usa anche gli <a href="/network/">elenchi di rete</a> gratuiti.') },
      { q: 'Il sito della verifica resta aperto?', a: 'Sì. La modalità esame blocca solo i servizi di IA dell’elenco Mindveto. Piattaforme didattiche, Google Moduli, Microsoft Forms e altri siti di verifica restano aperti.' },
    ],
    related: ['schools', 'browser', 'network'],
  },

  paste: {
    title: 'Guardia incolla: dati privati fuori dalle chat di IA',
    desc: 'Mindveto avvisa prima che IBAN, numeri di carta, liste di e-mail, chiavi segrete o testi riservati vengano incollati in ChatGPT e in altri siti di IA.',
    h1: 'Un secondo sguardo prima di incollare.',
    lead: 'Le persone incollano prima e pensano dopo. Sui siti di IA, la guardia incolla controlla ciò che incolli, sul tuo computer, e chiede prima che dati privati entrino nella chat.',
    actions: [{ label: 'Prendi l’estensione', to: 'browser', solid: true }, { label: 'Per gli uffici', to: 'offices' }],
    blocks: [
      { h: 'Cosa riconosce', list: [
        'Numeri di conto (IBAN) e di carta.',
        'Numeri di registro nazionale belgi. I numeri d’identità di altri paesi non sono ancora riconosciuti.',
        'Liste di indirizzi e-mail.',
        'Chiavi segrete e token di accesso in un formato noto. Le password normali non vengono riconosciute.',
        'Testi marcati “confidential”, “vertrouwelijk” o “confidentiel”.',
        'Le tue parole private: nomi dei clienti, codici di progetto, numeri di pratica.',
      ]},
      { h: 'Cosa puoi scegliere', steps: [
        'Non incollare.',
        'Incollare senza le parti private: vengono sostituite da un segnaposto.',
        'Incollare comunque, se sei sicuro.',
      ]},
      { h: 'Dove avviene il controllo', p: [
        'Sul tuo computer, nel browser. Il testo incollato non viene mai salvato né inviato, nemmeno a noi.',
      ], note: 'Funziona sui siti di IA per chat, ricerca, scrittura e programmazione. Non osserva la tua e-mail, i documenti o altri siti.', human: true },
    ],
    related: ['offices', 'browser', 'pricing'],
  },

  download: {
    title: 'Scarica Mindveto: browser, Android, Windows, Mac',
    desc: 'Scarica Mindveto gratis: estensione per browser, app Android, script per Windows e Mac/Linux, liste di blocco e pacchetto IT. Senza account né tracciamento.',
    h1: 'Scarica Mindveto.',
    lead: 'Scegli il dispositivo che vuoi proteggere. Tutto è gratis e non serve un account. Per ora le app sono in inglese, olandese e francese.',
    blocks: [
      { h: 'Browser su portatile o PC', p: ['Estensione per browser. Chrome, Edge, Brave e Opera. Versione 1.8.1, 738 KB.'], actions: [{ label: 'Aggiungi a Chrome', url: 'https://chromewebstore.google.com/detail/bonhflefahkoflmldfkgpkkaolgnapja', solid: true }, { label: 'Scarica', url: DL + 'human-override-1.8.1.zip', download: true }, { label: 'Passi di installazione', to: 'browser' }] },
      { h: 'Telefono o tablet Android', p: ['App Android (beta). Blocca l’IA in ogni app. 389 KB.'], actions: [{ label: 'Scarica', url: DL + 'human-override-android.apk', solid: true, download: true }, { label: 'Passi di installazione', to: 'android' }] },
      { h: 'PC Windows: tutte le app', p: ['Windows. Ogni browser e app del PC. 501 KB.'], actions: [{ label: 'Scarica', url: DL + 'human-override-windows.zip', solid: true, download: true }, { label: 'Passi di installazione', to: 'windows' }] },
      { h: 'Computer Mac o Linux', p: ['Mac e Linux. Un comando, in tutto il sistema. 498 KB.'], actions: [{ label: 'Scarica', url: DL + 'human-override-mac-linux.zip', solid: true, download: true }, { label: 'Passi di installazione', to: 'maclinux' }] },
      { h: 'Tutto il Wi-Fi di casa o ufficio (IT)', p: ['Pacchetto IT e liste. File per DNS, firewall e criteri del browser. 13 KB.'], actions: [{ label: 'Scarica', url: DL + 'human-override-pro-pack.zip', solid: true, download: true }, { label: 'Tutte le liste', to: 'network' }] },
      { h: 'iPhone o iPad', p: ['Non c’è ancora un’app per iPhone. Blocca l’IA su ogni dispositivo del tuo Wi-Fi con il pacchetto IT, o blocca i siti con Tempo di utilizzo sull’iPhone.'] },
    ],
    related: ['check', 'help', 'pricing'],
  },

  pricing: {
    title: 'Prezzi di Mindveto: Gratis, Plus, Scuola e Business',
    desc: 'Bloccare è gratis. Plus 14,99 € all’anno per le famiglie, 1 € per studente per le scuole, 2,50 € per utente al mese per gli uffici. Gratis durante il lancio.',
    h1: 'Bloccare è gratis. Gli extra pagano il lavoro.',
    lead: 'Bloccare è gratis e resta gratis. Durante il lancio ogni funzione è gratis; i piani a pagamento non si possono ancora acquistare. Le prime 25 scuole che iniziano hanno il piano scuola gratis fino al 30 giugno 2027, finché ci sono posti.',
    blocks: [],
    faq: [
      { q: 'Quando devo pagare?', a: 'Non ora. Quando partiranno i piani a pagamento, deciderai tu se passare. Nulla viene addebitato in automatico e il piano gratuito resta.' },
      { q: 'I prezzi includono l’IVA?', a: 'Sì, i prezzi per i consumatori includono l’IVA belga. Scuole e aziende ricevono una fattura.' },
    ],
    related: ['parents', 'schools', 'offices'],
  },

  help: {
    title: 'Aiuto e domande frequenti',
    desc: 'Risposte su Mindveto: quale versione ti serve, PIN, orario, privacy, disinstallazione, e cosa Mindveto può e non può bloccare.',
    h1: 'Aiuto',
    lead: 'Risposte brevi alle domande più frequenti. Non trovi la tua? Scrivi a hello@mindveto.app (rispondiamo in inglese, olandese o francese).',
    blocks: [
      { h: 'Quale versione mi serve?', facts: [
        ['Il telefono Android di un bambino', L('<a href="/android/">App Android</a>')],
        ['Un computer di famiglia o d’ufficio', L('<a href="/browser-extension/">Estensione per browser</a>, più <a href="/windows/">Windows</a> o <a href="/mac-linux/">Mac</a> per ogni app')],
        ['Computer della scuola', L('<a href="/browser-extension/">Estensione</a> tramite criteri del browser, più il <a href="/exam-button/">pulsante esame</a>')],
        ['Ogni dispositivo a casa o al lavoro', L('<a href="/network/">Liste di rete</a>')],
      ]},
    ],
    faq: [
      { q: 'Ho dimenticato il PIN.', a: 'Per sicurezza non c’è un pulsante di ripristino. Rimuovi l’estensione dalla pagina delle estensioni del browser (serve il controllo del computer) e installala di nuovo.' },
      { q: 'Un sito normale è bloccato per errore.', a: 'Apri l’estensione e aggiungi il sito alla tua lista dei permessi. Mandaci l’indirizzo e correggiamo la lista pubblica.' },
      { q: 'Uno strumento di IA non è bloccato.', a: 'Aggiungilo subito alla tua lista di blocco e mandaci l’indirizzo. Aggiungiamo i nuovi servizi di IA alla lista pubblica.' },
      { q: 'Come lo disinstallo?', a: 'Browser: rimuovilo dalla pagina delle estensioni. Android: spegnilo, poi disinstallalo. Windows: esegui lo script e scrivi 2. Mac e Linux: esegui lo script con “off”.' },
      { q: 'Mindveto usa l’IA?', a: 'Per bloccare no: il blocco e la guardia incolla usano regole semplici sul tuo dispositivo. Solo «Chiedi allo studente» usa un modello di IA aperto, sul nostro server, per creare le domande.' },
      { q: 'Chi fa Mindveto?', a: L('Amghar Said, un creatore indipendente. <a href="/about/">Chi siamo</a>.') },
      { q: 'Come tolgo il pulsante IA dal mio browser?', a: L('Opera, Edge e Chrome hanno ciascuno un’impostazione per questo: <a href="/remove-ai-button/">rimuovere il pulsante IA in Opera, Edge e Chrome</a>. Su Windows, l’opzione 3 del <a href="/windows/">download per Windows</a> disattiva l’IA di Edge e Chrome per tutti gli utenti.') },
    ],
    related: ['guide', 'download', 'privacy'],
  },

  about: {
    title: 'Chi siamo: chi fa Mindveto e perché',
    desc: 'Mindveto è creato da Amghar Said, un creatore indipendente. Perché costruiamo un interruttore per l’IA, come lo teniamo privato e cosa succede se ci fermiamo.',
    h1: 'Le persone dovrebbero decidere quando l’IA fa parte della loro giornata.',
    lead: 'Mindveto è creato da Amghar Said, un creatore indipendente. È nato come Human Override nel 2026 e ha preso il suo nome a novembre 2026.',
    blocks: [
      { h: 'Chi lo fa', p: [
        'Nel suo lavoro, Amghar Said coordina soggiorni educativi per adolescenti. La tecnologia è la sua passione da 30 anni, e Mindveto è un progetto che costruisce accanto al lavoro.',
        L('Seguilo o scrivigli su <a href="https://www.linkedin.com/in/amghar-said-67a95a22/" rel="me">LinkedIn</a>.'),
      ]},
      { h: 'Perché il nome', p: [
        'Negli anni Ottanta il neuroscienziato Benjamin Libet descrisse come la mente cosciente possa fermare un impulso poco prima di agire: un veto. Mindveto dà questa pausa a chi la vuole di fronte all’IA.',
      ]},
      { h: 'Cosa promettiamo', list: [
        'Niente account, niente tracciamento, niente pubblicità, niente vendita di dati.',
        'Limiti onesti, scritti nelle pagine dei prodotti, non nascosti in piccolo.',
        'Bloccare resta gratis.',
        'Sito in 8 lingue; assistenza via e-mail in inglese, olandese e francese.',
      ]},
      { h: 'Se un giorno ci fermiamo', p: [
        'Tutto ciò che hai installato continua a funzionare: estensione, app e script bloccano con la lista già presente sul tuo dispositivo. Puoi sempre rimuoverli nel modo normale.',
      ]},
    ],
    related: ['vision', 'help', 'privacy'],
  },

  privacy: {
    title: 'Informativa sulla privacy',
    desc: 'Niente cookie, niente tracker, niente account. Cosa trattano il sito, le app e la modalità esame, e i tuoi diritti GDPR.',
    h1: 'Informativa sulla privacy',
    lead: 'In breve: nessun account, nessun tracker, e non seguiamo nessuno. Questa pagina spiega le poche cose che passano da un server, e i tuoi diritti. Versione 3, 22 dicembre 2026. Fa fede la versione inglese.',
    blocks: [
      { h: 'Titolare', p: [L('Amghar Said, Belgio. Contatto: <a href="mailto:hello@mindveto.app">hello@mindveto.app</a>.')] },
      { h: 'Questo sito', list: [
        'Niente cookie, niente analisi, niente tracker, niente pubblicità, niente font o script di altre aziende.',
        'Il sito è ospitato su GitHub Pages (GitHub, Inc., USA). Come ogni hosting, GitHub tratta brevemente il tuo indirizzo IP nei log del server per servire e proteggere il sito. Noi non riceviamo questi log.',
        'La pagina del pulsante esame salva il codice classe e la chiave insegnante nel tuo browser (archiviazione locale), solo perché la pagina funzioni. Puoi cancellarli con “Dimentica questa classe”.',
        'La pagina della traccia di scrittura conserva la bozza dello studente e la sua traccia nel tuo browser (archiviazione locale), solo per non perdere lavoro ricaricando. Non viene inviato nulla. «Inizia un nuovo testo» la cancella.',
        `La pagina «Chiedi allo studente» invia il testo incollato al server di Mindveto (${ASK_REGION.it}), solo per creare le domande. Il testo viene cancellato subito dopo: non conservato, non registrato, non usato per addestrare un modello, e nessun servizio di IA esterno lo vede. Il server conserva il tuo codice di accesso solo in forma illeggibile (hash), con il piano, la data di creazione, un contatore mensile e una breve nota per sapere a chi è destinato il codice. Il codice resta anche nel tuo browser (archiviazione locale), così non devi riscriverlo. Il Marocco è fuori dall’UE: si applica l’accordo sul trattamento dei dati di Oracle con le clausole contrattuali tipo dell’UE. Togli prima i nomi dal testo.`,
        "La pagina di test «Funziona?» contatta i siti di IA, e Wikipedia come controllo, solo quando premi il pulsante. Quei siti vedono allora il tuo indirizzo IP, come in una visita normale. Il risultato resta nel tuo browser.",
      ]},
      { h: 'App e script', list: [
        'Il blocco, la guardia incolla e tutte le impostazioni funzionano sul tuo dispositivo. Il testo incollato non viene mai salvato né inviato.',
        'L’estensione chiede l’accesso a tutti i siti solo perché le regole di blocco possano mandare ogni indirizzo di IA alla pagina di Mindveto. La guardia incolla funziona solo sui siti di IA elencati nell’estensione e non invia ciò che legge.',
        'L’estensione scarica la lista pubblica di blocco una volta al giorno. Non invia dati personali con questa richiesta.',
        'L’app Android filtra solo le richieste di nomi internet sul telefono. Non ci invia nulla.',
        'Per cercare i nomi dei siti, l’app Android passa le richieste non bloccate al server DNS che il telefono usa già. Se non risponde, usa Cloudflare (1.1.1.1) o Quad9 (9.9.9.9). Questi servizi vedono il nome del sito e il tuo indirizzo IP, come in ogni richiesta DNS.',
      ]},
      { h: 'Modalità esame', p: [
        'Quando un insegnante crea una classe, il nostro database (Supabase, Francoforte, UE) conserva un codice classe cifrato (hash), una chiave insegnante cifrata, l’ora di fine dell’esame e le date di creazione e di ultimo uso. Le estensioni della classe inviano solo il codice classe, una volta al minuto. Per evitare abusi, una versione cifrata dell’indirizzo IP di chi crea la classe viene conservata temporaneamente, fino alla pulizia successiva. Niente nomi, niente e-mail.',
        'Base giuridica: il nostro legittimo interesse a offrire il pulsante esame in modo sicuro (articolo 6.1.f del GDPR).',
      ]},
      { h: 'E-mail', p: ['Se ci scrivi, usiamo il tuo messaggio solo per risponderti e lo cancelliamo quando non serve più.'] },
      { h: 'I tuoi diritti', p: [
        L('Puoi chiedere accesso, rettifica o cancellazione, e opporti. Scrivi a <a href="mailto:hello@mindveto.app">hello@mindveto.app</a>. Puoi anche presentare reclamo all’autorità belga per la protezione dei dati (<a href="https://www.dataprotectionauthority.be" rel="noopener">dataprotectionauthority.be</a>) o all’autorità del tuo paese.'),
      ]},
    ],
  },

  terms: {
    title: 'Termini di utilizzo',
    desc: 'Termini di utilizzo di Mindveto: cosa fa e cosa non fa, la tua responsabilità, nessuna garanzia, responsabilità limitata, proprietà e legge applicabile.',
    h1: 'Termini di utilizzo',
    lead: 'Mindveto è un software creato da Amghar Said. Aiuta a bloccare i servizi di IA, ma nessuno strumento può bloccare tutta l’IA. Versione 2, 12 novembre 2026. Vale per l’estensione, l’app Android, gli script per Windows, Mac e Linux, le liste e il pacchetto IT. Questa è una traduzione; in caso di differenze prevale la versione inglese.',
    blocks: [
      { h: '1. Chi lo fornisce', p: [L('Mindveto (prima Human Override) è stato creato da Amghar Said (“l’autore”), che ne è il proprietario. Contatto: <a href="mailto:hello@mindveto.app">hello@mindveto.app</a>.')] },
      { h: '2. Accettazione', p: ['Installando, scaricando o usando Mindveto accetti questi termini. Se non sei d’accordo, non usarlo e rimuovilo.'] },
      { h: '3. Cosa fa e cosa non fa', p: ['Mindveto cerca di impedire l’accesso ai servizi di IA bloccandone gli indirizzi web. Non garantisce che nessuna IA sia raggiungibile. Non può bloccare l’IA integrata in servizi che consenti, l’IA che funziona offline su un dispositivo, altri browser, app o dispositivi, VPN, proxy, altri servizi DNS, né nuovi servizi di IA non ancora in lista. Chiunque abbia abbastanza accesso al dispositivo può cambiare o rimuovere le impostazioni. Le liste possono bloccare un sito per errore o non includerne uno.'] },
      { h: '4. La tua responsabilità', p: ['Sei tu a decidere dove e come usare Mindveto. Scuole, aziende e altre organizzazioni restano pienamente responsabili delle proprie regole, vigilanza, sicurezza, test e rispetto della legge, compresa quella sulla privacy e sul lavoro. Provalo prima di farci affidamento. Non usarlo per violare la legge o per sorvegliare persone senza base giuridica.'] },
      { h: '5. Fornito “così com’è”', p: ['Mindveto è fornito “così com’è” e “come disponibile”, senza alcuna garanzia, espressa o implicita, compresa l’idoneità a uno scopo particolare, l’accuratezza, la disponibilità o l’assenza di errori.'] },
      { h: '6. Limitazione di responsabilità', p: ['Nella misura massima consentita dalla legge, Amghar Said non risponde di danni diretti o indiretti, perdita di dati, perdita di reddito, perdita di accesso, blocchi mancati, siti bloccati per errore o altre conseguenze dell’uso o dell’impossibilità di usare Mindveto. Per i piani a pagamento, la responsabilità totale è limitata a quanto hai pagato negli ultimi dodici mesi. Nulla di ciò limita la responsabilità che la legge non permette di limitare, come per dolo o colpa grave, né i diritti inderogabili dei consumatori.'] },
      { h: '7. Proprietà', p: ['Mindveto, il suo codice, le liste di blocco, le icone, i testi e il nome sono © 2026 Amghar Said, tutti i diritti riservati. Puoi usare la versione ufficiale non modificata. Copiarlo, modificarlo, ridistribuirlo o venderlo richiede un permesso scritto.'] },
      { h: '8. Privacy', p: [L('Ciò che Mindveto tratta e non tratta è spiegato nell’<a href="/privacy/">informativa sulla privacy</a>.')] },
      { h: '9. Piani a pagamento', p: ['I piani a pagamento, quando ci saranno, sono descritti nella pagina dei prezzi prima dell’acquisto. Gli acquisti tramite Google Play seguono anche i termini di Google Play. I consumatori conservano i loro diritti di legge, compreso il diritto di recesso quando si applica.'] },
      { h: '10. Modifiche e fine', p: ['L’autore può modificare Mindveto, le liste o questi termini, o smettere di offrirlo. La versione attuale di questi termini è sempre su questa pagina.'] },
      { h: '11. Legge applicabile', p: ['Questi termini sono regolati dalla legge belga, fatte salve le norme inderogabili del paese in cui vive il consumatore.'] },
    ],
  },

  legal: {
    title: 'Note legali',
    desc: 'Note legali di Mindveto: chi pubblica il sito e il software, come contattarci, hosting e proprietà intellettuale. Informazioni sull’editore.',
    h1: 'Note legali',
    lead: 'Chi pubblica questo sito e il software Mindveto.',
    blocks: [
      { h: 'Editore', facts: [
        ['Nome', 'Amghar Said'], ['Paese', 'Belgio'], ['E-mail', L('<a href="mailto:hello@mindveto.app">hello@mindveto.app</a>')],
        ['Numero d’impresa', COMPANY.kbo || 'Sarà indicato qui prima dell’avvio di qualsiasi piano a pagamento'],
        ...(COMPANY.vat ? [['Partita IVA', COMPANY.vat] as [string, string]] : []),
        ...(COMPANY.address ? [['Indirizzo commerciale', COMPANY.address] as [string, string]] : []),
      ]},
      { h: 'Hosting', p: ['GitHub Pages, GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA.'] },
      { h: 'Proprietà intellettuale', p: ['© 2026 Amghar Said. Tutti i diritti riservati. I nomi di prodotti come ChatGPT, Gemini, Claude e Copilot appartengono ai rispettivi titolari e sono citati solo per descrivere ciò che Mindveto blocca. Mindveto non è affiliato a loro.', 'Font: Atkinson Hyperlegible Next, SIL Open Font License, servito da questo sito. Date delle vacanze scolastiche: OpenHolidays API (ODbL).'] },
      { h: 'Fonti e licenze', p: [L('Vacanze scolastiche: dati della OpenHolidays API, <a href="https://www.openholidaysapi.org/">openholidaysapi.org</a>, ODbL 1.0. Liste di blocco per adulti e gioco d’azzardo: Sinfonietta/hostfiles, StevenBlack/hosts (clefspeare13) e bigdargon/hostsVN, licenza MIT; gli avvisi completi sono in ogni download. Carattere: Atkinson Hyperlegible Next, Braille Institute, SIL Open Font License 1.1.')] },
    ],
  },

  guide: {
    title: 'Come bloccare ChatGPT su ogni dispositivo (guida 2026)',
    desc: 'Blocca ChatGPT su Chrome, Windows, Mac, Android, iPhone o su un’intera rete Wi-Fi. Metodi gratuiti passo passo, con i limiti onesti di ciascuno.',
    h1: 'Come bloccare ChatGPT, su ogni dispositivo.',
    lead: 'La risposta breve: blocca l’indirizzo chatgpt.com (e chat.openai.com) nel browser, sul computer, sul telefono o sul router. Questa pagina mostra il modo gratuito per ciascuno, e quale fa al caso tuo.',
    actions: [{ label: 'Scarica Mindveto gratis', to: 'download', solid: true }, { label: 'Quale versione mi serve?', to: 'help' }],
    blocks: [
      { h: 'Scegli il metodo giusto', facts: [
        ['Un browser (Chrome, Edge, Brave, Opera)', L('<a href="/browser-extension/">Estensione per browser</a>: un interruttore, PIN. Circa 1 minuto.')],
        ['Un intero PC Windows, ogni browser e app', L('<a href="/windows/">Download per Windows</a>: aggiunge gli indirizzi di IA al file hosts.')],
        ['Un Mac o un computer Linux', L('<a href="/mac-linux/">Un comando</a> nel Terminale.')],
        ['Un telefono Android, anche nelle app', L('<a href="/android/">App Android</a> con filtro locale e PIN.')],
        ['Un iPhone', L('Un servizio DNS con la nostra <a href="/network/">lista gratuita</a>, o Tempo di utilizzo di Apple per singoli siti.')],
        ['Ogni dispositivo sul Wi-Fi', L('<a href="/network/">Liste di rete</a> per Pi-hole, AdGuard Home o il DNS della scuola o dell’ufficio.')],
      ]},
      { h: 'Bloccare ChatGPT in Chrome o Edge', steps: [
        L('Aggiungi Mindveto con un clic dalla <a href="/browser-extension/">pagina dell’estensione</a> (Chrome Web Store). Funziona anche in Edge.'),
        'Apri Mindveto, gira l’interruttore e imposta un PIN. ChatGPT, Gemini, Copilot e oltre 150 strumenti di IA ora mostrano una pagina di blocco.',
        'Nella pagina “Dettagli” dell’estensione, attiva “Consenti in modalità in incognito”, altrimenti le finestre private non vengono bloccate.',
      ]},
      { h: 'Bloccare ChatGPT senza software', p: [
        L('Puoi farlo a mano. Su un computer, aggiungi queste righe al file hosts (servono i diritti di amministratore): <code>0.0.0.0 chatgpt.com</code> e <code>0.0.0.0 chat.openai.com</code>. Su un router con Pi-hole o AdGuard Home, aggiungi gli stessi due nomi alla lista di blocco.'),
        L('Il problema: ChatGPT è solo uno dei tanti. Gemini, Copilot, Claude, Character.AI e gli altri restano aperti, e ogni settimana ne arrivano di nuovi. Per questo Mindveto tiene una <a href="/network/">lista pubblica di oltre 150 servizi di IA</a>, che aggiorniamo regolarmente. Puoi usare quella lista senza installare nulla di nostro.'),
      ]},
      { h: 'I limiti onesti di ogni metodo', list: [
        'Un blocco funziona solo dove lo installi. Un bambino o un collega può ancora usare un altro telefono o un’altra rete.',
        'Chi è amministratore del dispositivo può rimuovere un blocco. Dai a bambini e personale un account normale (non amministratore).',
        'Le estensioni per browser non coprono altri browser né le app. Per quello, blocca sul computer, sul telefono o sulla rete.',
        'Le liste che bloccano domini interi non possono bloccare una singola pagina. Alcuni blocchi a livello di pagina, come Bing Chat, funzionano solo nell’estensione.',
      ], note: 'Il blocco funziona meglio insieme a una regola chiara: quando l’IA è permessa, e perché ora no. Mindveto controlla tutto sul dispositivo e non ci invia nulla; impedisce solo che si aprano indirizzi di IA.', human: true },
    ],
    faq: [
      { q: 'Come blocco ChatGPT sul telefono di mio figlio?', a: L('Su Android, installa l’<a href="/android/">app Mindveto</a>, attiva “VPN sempre attiva” e imposta un PIN. Su iPhone, usa un servizio DNS con la nostra lista gratuita, o Tempo di utilizzo di Apple per bloccare chatgpt.com. Vedi <a href="/parents/">per i genitori</a>.') },
      { q: 'Come blocco ChatGPT sui computer della scuola?', a: L('Installa l’estensione in modo forzato con i criteri di Chrome o Edge e blocca l’IA sul DNS della scuola con il pacchetto IT. Gli insegnanti possono anche usare il <a href="/exam-button/">pulsante esame</a>. Vedi <a href="/schools/">per le scuole</a>.') },
      { q: 'Come blocco ChatGPT al lavoro ma consento Copilot?', a: L('Nell’estensione, spunta l’IA che il tuo studio approva e lascia bloccato il resto. La <a href="/paste-guard/">guardia incolla</a> avvisa anche prima di incollare dati privati in un sito di IA. Vedi <a href="/offices/">per gli uffici</a>.') },
      { q: 'Bloccare ChatGPT è gratis?', a: 'Sì. Blocco, PIN e orario sono gratis in Mindveto, e le liste di blocco sono di libero utilizzo.' },
      { q: 'Posso bloccare ChatGPT solo durante i compiti o l’orario di lavoro?', a: 'Sì. L’estensione ha un orario, con le vacanze scolastiche di Belgio, Paesi Bassi e Francia incluse.' },
    ],
    related: ['browser', 'android', 'network'],
  },

  policy: {
    title: 'Policy IA: modello gratuito e generatore',
    desc: 'Crea nel browser una policy IA di una pagina: strumenti approvati, cosa non va mai nell’IA e a chi chiedere. Stampa, PDF o copia. Non viene inviato nulla.',
    h1: 'Una policy IA che il tuo team legge in due minuti.',
    lead: 'Un modello di una pagina per piccoli uffici e altre organizzazioni. Compila il modulo e il tuo browser scrive la policy per te. Oppure copia il modello qui sotto e compila le parti tra parentesi.',
    actions: [{ label: 'Crea la tua policy IA', url: '#make', solid: true }, { label: 'Per gli uffici', to: 'offices' }],
    blocks: [
      { h: 'Perché averne una', p: ['Dal 2 febbraio 2025 il Regolamento europeo sull’IA chiede alle organizzazioni che usano strumenti di IA di aiutare il personale a capirli (alfabetizzazione in materia di IA). Una breve policy scritta è un primo passo semplice, e protegge i dati dei tuoi clienti.'] },
      { h: '1. Scopo', p: ['Usiamo l’IA dove ci aiuta a lavorare meglio. I dati dei clienti e le pratiche riservate restano protetti. Questa policy dice quali strumenti usiamo e cosa non ci entra mai.'] },
      { h: '2. Strumenti di IA approvati', list: ['[Strumento, per esempio Microsoft Copilot con il nostro account aziendale]: consentito per [bozze, riassunti dei nostri testi].', 'Tutti gli altri chatbot, motori di ricerca IA e strumenti di scrittura IA non si usano sui dispositivi di lavoro né per il lavoro.'] },
      { h: '3. Mai in uno strumento di IA', list: ['Nomi dei clienti insieme ai loro dati.', 'Numeri di conto e di carta.', 'Codici fiscali, numeri di previdenza o altri identificativi.', 'Contratti, dichiarazioni dei redditi, cartelle mediche o del personale.', 'Password, codici di accesso e chiavi.', 'Tutto ciò che è marcato come riservato.'] },
      { h: '4. Prima di usare un risultato dell’IA', list: ['Verifica tu stesso fatti, cifre e fonti.', 'Una persona approva ogni parere o lettera che va a un cliente.', 'Di’ che l’IA ha aiutato quando un cliente lo chiede, o quando la legge o le regole professionali lo richiedono.'] },
      { h: '5. Come lo rispettiamo', list: ['Sui computer di lavoro, Mindveto blocca gli strumenti di IA che non abbiamo approvato e avvisa prima di incollare dati privati in una chat IA. Il controllo avviene sul computer; nulla viene inviato.', 'Le impostazioni sono bloccate con un PIN custodito da [nome].'] },
      { h: '6. Errori e domande', p: ['Hai incollato qualcosa per errore? Dillo a [nome] lo stesso giorno. Preferiamo saperlo presto che tardi.', 'Responsabile di questa policy: [nome]. Ultima revisione: [data]. Prossima revisione: [data più sei mesi].'], note: 'Questo modello ti aiuta a iniziare; non è una consulenza legale. Verifica le tue regole professionali e informa il personale prima di introdurre nuove regole IT.', human: true },
    ],
    related: ['offices', 'paste', 'pricing'],
  },

  family: {"title": "Bloccare siti porno, di scommesse e di incontri", "desc": "Filtro famiglia gratuito: blocca siti porno e 18+, scommesse e incontri, imponi SafeSearch e ferma i trucchi con le VPN. Browser, Android, Windows, Mac.", "h1": "Blocca i siti porno, di scommesse e di incontri.", "lead": "Mindveto ha un filtro famiglia accanto all’interruttore dell’IA. Scegli tu cosa blocca, e un PIN mantiene la tua scelta. È spento finché non lo accendi.", "actions": [{"label": "Scarica gratis", "to": "download", "solid": true}, {"label": "Per i genitori", "to": "parents"}], "blocks": [{"h": "Cosa puoi attivare", "list": ["Siti per adulti: oltre 60.000 siti porno e 18+.", "App di IA che «spogliano» e creano false foto di nudo di persone reali: bloccate insieme ai siti per adulti.", "SafeSearch: Google, Bing, DuckDuckGo e YouTube mostrano solo risultati sicuri, qualunque cosa dicano le impostazioni di ricerca.", "Gioco d’azzardo: 1.600 siti di scommesse, casinò e poker.", "Incontri: 65 app di incontri e siti di videochat casuale.", "Anti-aggiramento: i siti noti di VPN, proxy e Tor, così il filtro non si salta con un clic.", "Ogni parte ha il suo interruttore. Funziona separata dall’interruttore dell’IA."]}, {"h": "Come attivarlo", "steps": ["Browser: installa l’<a href=\"/browser-extension/\">estensione per browser</a>, aprila e spunta ciò che vuoi nel filtro famiglia (“Family filter”).", "Android: installa l’<a href=\"/android/\">app Android</a> e usa gli interruttori del filtro famiglia. Così funziona in ogni app del telefono.", "Windows: avvia il <a href=\"/windows/\">download per Windows</a> e digita 5. Chiede di scommesse e incontri.", "Mac e Linux: usa il <a href=\"/mac-linux/\">download per Mac e Linux</a> e digita <code>sudo sh mindveto.sh family-on gambling dating</code>.", "Nell’estensione e nell’app imposta un PIN: per spegnere il filtro servirà il PIN. Sul computer, dai a tuo figlio un account normale (non amministratore)."]}, {"h": "Limiti onesti", "list": ["Nessun filtro prende tutto. Ogni giorno nascono siti nuovi, e le immagini possono ancora comparire in chat, app e social.", "Le liste fermano i siti conosciuti. Un bambino con il telefono di un amico o un account amministratore può aggirarle.", "Su Android il filtro funziona finché Mindveto è acceso. Attiva “VPN sempre attiva” perché resti acceso."], "note": "Mindveto non registra quali siti vengono visitati e non ci invia nulla. Un filtro aiuta; parlare con tuo figlio aiuta di più.", "human": true}, {"h": "In breve", "facts": [["Prezzo", "Gratis"], ["Siti per adulti", "60.000+"], ["Siti di gioco d’azzardo", "1.600"], ["Incontri e videochat", "65"], ["Liste", "Liste aperte (licenza MIT) e le nostre liste"], ["Dati inviati", "Nessuno"]]}], "faq": [{"q": "Il filtro famiglia è gratis?", "a": "Sì. Oggi fa parte dei download gratuiti di Mindveto."}, {"q": "Blocca anche l’IA?", "a": "Solo se lo vuoi. L’interruttore dell’IA e il filtro famiglia funzionano separati: puoi usare l’uno senza l’altro."}, {"q": "Funziona su iPhone o su tutto il Wi-Fi?", "a": "Non c’è ancora un’app per iPhone. Puoi usare le stesse liste gratuite in un filtro DNS come AdGuard Home o Pi-hole: vedi <a href=\"/network/\">intera rete</a>."}, {"q": "Può bloccare per errore un sito normale?", "a": "Può succedere con qualsiasi lista. Nell’estensione puoi consentire un sito di cui ti fidi; la tua scelta vince sul filtro."}], "related": ["parents", "browser", "android"]},
  blog: {"title": "Blog Mindveto: IA, bambini e scuole", "desc": "Risposte chiare per genitori, scuole e uffici su app di IA, amici IA e il regolamento europeo sull’IA. Fatti verificati e limiti onesti, di Amghar Said.", "h1": "Il blog di Mindveto.", "lead": "Risposte brevi e verificate alle domande che genitori, insegnanti e uffici ci fanno sull’IA. Ogni articolo cita le sue fonti.", "blocks": [{"h": "Articoli", "list": ["<a href=\"/blog/chatgpt-customer-data-gdpr/\"><strong>ChatGPT e i dati dei clienti secondo il GDPR</strong></a> Cosa fa OpenAI con ciò che incolli, cosa si aspetta il GDPR dal tuo ufficio, e un piano in 5 passi.", "<a href=\"/it/blog/character-ai-e-sicuro-per-bambini/\"><strong>Character.AI è sicuro per i bambini?</strong></a> Le regole sull’età nel 2026, i rischi reali e come bloccare Character.AI e app di amico IA simili.", "<a href=\"/it/blog/ai-act-articolo-4-scuole/\"><strong>AI Act articolo 4 per le scuole</strong></a> Cosa chiede a una scuola nel 2026 la regola sull’alfabetizzazione all’IA, con un piano in 6 passi da iniziare questa settimana."]}, {"h": "Numeri", "list": ["<a href=\"/ai-statistics/\"><strong>Bambini, scuole e IA: i numeri (2026)</strong></a> 24 statistiche verificate su chatbot, compagni IA, copiature, deepfake e fughe di dati, ognuna con la sua fonte. Liberi da citare."]}], "related": ["parents", "schools", "guide"]},
  charai: {"title": "Character.AI è sicuro per i bambini? Guida per genitori", "desc": "Character.AI è sicuro per i bambini? L’età minima, lo stop alle chat libere per i minori di 18 anni dal 2025, i rischi reali e come bloccare Character.AI.", "h1": "Character.AI è sicuro per i bambini?", "lead": "Risposta breve: non per i bambini. Character.AI è per chi ha almeno 13 anni (16 nell’UE) e da novembre 2025 gli account dei minori di 18 anni non possono più chattare liberamente con i personaggi. Ma i controlli sull’età si aggirano, e molte app di «amico IA» simili hanno regole più deboli.", "blocks": [{"h": "Cos’è Character.AI", "p": ["Character.AI è un sito e un’app dove si chatta con personaggi IA: persone inventate, eroi di film e videogiochi, bot «fidanzato» o «fidanzata» e personaggi famosi. La maggior parte dei personaggi è creata da altri utenti.", "I personaggi rispondono subito, a qualsiasi ora, ricordano ciò che hai detto e sono sempre gentili. È proprio questo che li fa sembrare un amico, e per questo i bambini possono passarci ore."]}, {"h": "Le regole sull’età nel 2026", "list": ["Età minima: 13 anni, e 16 nell’Unione europea.", "Da fine novembre 2025 gli account dei minori di 18 anni non possono più avere conversazioni libere con i personaggi. Gli adolescenti mantengono altre funzioni, come le storie interattive (Stories).", "Character.AI stima l’età di ogni account con segnali come il comportamento e può chiedere un selfie o un documento se pensa che qualcuno abbia meno di 18 anni.", "Nessun controllo sull’età è perfetto. Un bambino che usa l’account di un genitore o di un amico più grande può ancora arrivare alle chat per adulti."]}, {"h": "I rischi reali per i bambini", "list": ["Attaccamento emotivo: un personaggio sempre presente può sostituire amici veri e sonno. Attenzione all’uso notturno.", "Contenuti inadatti: i personaggi creati dagli utenti possono portare la chat verso sesso, violenza o autolesionismo, anche con i filtri.", "Casi gravi: nell’ottobre 2024 una madre in Florida ha fatto causa a Character.AI dopo la morte del figlio di 14 anni, che chattava da mesi con un personaggio. L’azienda ha cambiato le regole per gli adolescenti l’anno successivo.", "Privacy: tutto ciò che un bambino scrive resta sui server dell’azienda.", "Imitatori: decine di altre app di amico IA (Talkie, Chai, Janitor AI, Replika e altre) offrono lo stesso tipo di chat, spesso con controlli sull’età più deboli."]}, {"h": "Segnali da osservare", "list": ["Uso lungo del telefono o del portatile a tarda sera, spesso con le cuffie.", "Parlare di un «amico IA» o di un personaggio come se fosse una persona vera.", "Nascondere lo schermo, arrabbiarsi quando gli si toglie il dispositivo, perdere interesse per gli amici."]}, {"h": "Come bloccare Character.AI e app simili", "steps": ["Nel browser (Chrome, Edge, Brave, Opera): installa l’<a href=\"/it/estensione-browser/\">estensione Mindveto</a> gratuita. L’interruttore «App amico IA» è attivo di default e blocca Character.AI, Replika, Talkie, Chai, Janitor AI e oltre 20 altre. Un tentativo compare nel registro manomissioni con un segno rosso sull’icona: lo sai senza leggere nessuna chat.", "Su Android: installa l’<a href=\"/it/android/\">app Mindveto</a> (blocca questi siti in tutte le app) e in Google Family Link blocca l’app Character.AI e attiva l’approvazione dei nuovi download.", "Su iPhone o iPad: apri Impostazioni, poi Tempo di utilizzo, Restrizioni contenuti e privacy, Restrizioni contenuti, Contenuti web. Scegli «Limita siti per adulti» e aggiungi character.ai in «Non consentire mai». Blocca anche l’app negli acquisti dell’App Store.", "Per tutti i dispositivi di casa: usa le nostre liste gratuite in un filtro DNS sul Wi-Fi, vedi <a href=\"/it/rete/\">tutta la rete</a>.", "Imposta un PIN in Mindveto e dai a tuo figlio un account normale (non amministratore), così il blocco resta attivo."]}, {"h": "Prima parlare, poi bloccare", "p": ["Chiedi a tuo figlio cosa gli piace del personaggio. Spesso è attenzione: qualcuno che ascolta. Spiega che un chatbot è fatto per farti continuare a parlare e decidete le regole insieme. Un blocco funziona meglio quando il bambino sa perché c’è."], "note": "Mindveto non legge i messaggi e non ci invia nulla. L’avviso amico IA salva solo l’ora di un tentativo, mai il sito né la conversazione.", "human": true}], "faq": [{"q": "Character.AI è per quale età?", "a": "Dai 13 anni, e dai 16 nell’Unione europea. Da novembre 2025 i minori di 18 anni non possono avere conversazioni libere con i personaggi."}, {"q": "Character.AI ha il parental control?", "a": "Offre «Parental Insights»: un’e-mail settimanale a un genitore con il tempo di utilizzo e i personaggi più usati, non le conversazioni. L’adolescente deve aggiungere l’e-mail del genitore, quindi funziona solo con la sua collaborazione."}, {"q": "Mio figlio può aggirare un blocco?", "a": "A volte: con un altro telefono, il Wi-Fi di un amico o un account amministratore. Per questo un PIN, un account normale e una conversazione contano quanto il blocco. Vedi la nostra lista onesta dei <a href=\"/it/trucchi-aggiramento/\">trucchi di aggiramento</a>."}, {"q": "Mindveto è gratuito?", "a": "Sì. L’estensione per browser, l’app Android e i download per computer sono gratuiti."}], "related": ["parents", "browser", "android"], "article": {"date": "2026-11-18", "sources": [["TechCrunch: Character.AI ends open-ended chat for under-18s (29 Oct 2025)", "https://techcrunch.com/2025/10/29/character-ai-is-killing-the-chatbot-experience-for-minors/"], ["eSafety Commissioner (Australia): Character.AI guide", "https://www.esafety.gov.au/key-topics/esafety-guide/characterai"], ["Internet Matters: What is Character.AI? Parent guide", "https://www.internetmatters.org/hub/news-blogs/what-is-character-ai-parent-guide/"], ["Google Family Link Help: manage your child's apps", "https://support.google.com/families/answer/7101025"]]}},
  aiact: {"title": "AI Act articolo 4: cosa devono fare le scuole (2026)", "desc": "Il regolamento europeo sull’IA vale per le scuole? Cosa chiede nel 2026 l’articolo 4 sull’alfabetizzazione all’IA, dopo il Digital Omnibus, in 6 passi.", "h1": "AI Act articolo 4: cosa devono fare le scuole.", "lead": "Risposta breve: sì, vale per la tua scuola se il personale usa strumenti di IA. L’articolo 4 chiede alla scuola di adottare misure per sviluppare l’alfabetizzazione all’IA del personale. Non c’è esame né certificato, ma devi poter mostrare cosa hai fatto.", "blocks": [{"h": "Il regolamento sull’IA vale per la mia scuola?", "p": ["Il regolamento sull’IA (AI Act) chiama «deployer» l’organizzazione che usa un sistema di IA sotto la propria autorità. Una scuola i cui insegnanti usano ChatGPT o Copilot, uno strumento di correzione con IA o la funzione IA di una piattaforma didattica è un deployer.", "L’articolo 4 riguarda il personale e le altre persone che usano l’IA per conto della scuola. Gli studenti non rientrano nell’articolo 4 in sé, ma insegnare loro l’IA è il passo logico successivo."]}, {"h": "Cosa dice l’articolo 4 nel 2026", "list": ["Si applica dal 2 febbraio 2025, in tutti i paesi dell’UE.", "La modifica «Digital Omnibus» del 2026, in vigore dal 27 luglio 2026, lo ha riscritto: la scuola deve adottare misure per sostenere l’alfabetizzazione all’IA del personale, senza dover garantire un livello fisso per ogni persona.", "Le autorità nazionali di vigilanza del mercato controllano il regolamento da agosto 2026.", "Il regolamento non prevede una sanzione propria solo per l’articolo 4. Ma se qualcosa va storto, per esempio dati degli studenti incollati in un chatbot gratuito, la mancata formazione può pesare contro la scuola, anche ai sensi del GDPR.", "Alcuni usi dell’IA a scuola sono «ad alto rischio» (allegato III): IA che decide l’ammissione, valuta i compiti, assegna un livello o sorveglia gli studenti durante le verifiche. Per questi valgono regole più severe, a una data successiva dopo il rinvio del 2026."]}, {"h": "Un piano in 6 passi per quest’anno scolastico", "steps": ["Elenca gli strumenti di IA in uso: anche quelli gratuiti che gli insegnanti usano da soli e le funzioni IA negli strumenti che avete già.", "Decidi quali strumenti sono ammessi e scrivi una breve policy sull’IA. Parti dal nostro <a href=\"/it/modello-policy-ia/\">modello di policy IA</a> gratuito.", "Fai una breve formazione per ruolo: per tutti, cos’è l’IA, perché sbaglia e perché i dati degli studenti non vanno mai in un chatbot gratuito; di più per informatica, sostegno e dirigenza.", "Spiega le regole a genitori e studenti, per esempio con una lettera a inizio quadrimestre.", "Fissa regole per verifiche ed esami. Il <a href=\"/it/pulsante-esame/\">pulsante esame</a> gratuito spegne l’IA per un’intera classe durante una verifica.", "Tieni un registro semplice: data, partecipanti, contenuti. È la tua prova."]}, {"h": "Cosa puoi mostrare a un’ispezione", "list": ["La tua policy sull’IA e l’elenco degli strumenti approvati.", "Date della formazione, argomenti e partecipanti.", "La lettera ai genitori e le regole per le verifiche.", "Le impostazioni usate sui dispositivi della scuola."]}, {"h": "Dove Mindveto aiuta, e dove no", "list": ["IA approvata: consenti solo gli strumenti della tua policy e tieni bloccato il resto.", "La <a href=\"/it/guardia-incolla/\">guardia incolla</a> avvisa prima che numeri di conto, liste di e-mail o testi marcati come riservati finiscano in un sito di IA.", "Il pulsante esame blocca l’IA per un’intera classe durante una verifica.", "Mindveto non è un corso di formazione e da solo non rende una scuola conforme. Formazione e policy sono la tua parte."], "note": "Questa pagina è un’informazione generale, non una consulenza legale. Verifica il testo ufficiale su EUR-Lex e le indicazioni del tuo ministero dell’istruzione."}], "faq": [{"q": "Gli insegnanti hanno bisogno di un certificato di alfabetizzazione all’IA?", "a": "No. L’articolo 4 non chiede un certificato né un test. Chiede alla scuola di adottare misure adeguate, come la formazione, ed è utile annotare cosa hai fatto."}, {"q": "C’è una sanzione se si ignora l’articolo 4?", "a": "Il regolamento non prevede una sanzione propria solo per l’articolo 4. Le autorità nazionali lo controllano, e la mancata formazione può pesare contro una scuola se viene violata un’altra regola, per esempio il GDPR."}, {"q": "Riguarda anche gli studenti?", "a": "L’articolo 4 riguarda il personale e le altre persone che usano l’IA per conto della scuola. Gli studenti non sono citati, ma la maggior parte delle scuole insegna anche a loro l’IA."}, {"q": "Il regolamento sull’IA vale fuori dall’UE?", "a": "Vale per le scuole dell’UE che usano l’IA e per le aziende che offrono IA nell’UE, ovunque abbiano sede."}], "related": ["schools", "policy", "exam"], "article": {"date": "2026-11-18", "sources": [["EUR-Lex: AI Act, Regulation (EU) 2024/1689", "https://eur-lex.europa.eu/eli/reg/2024/1689/oj"], ["European Commission: AI talent, skills and literacy", "https://digital-strategy.ec.europa.eu/en/policies/ai-talent-skills-and-literacy"], ["KI-Campus: AI Omnibus recalibrates Article 4, AI literacy remains mandatory", "https://ki-campus.org/en/blog/eu-ai-act-ai-omnibus-recalibrates-article-4-ai-literacy-remains-mandatory"], ["CMS: Compulsory or optional? AI literacy and the AI Act", "https://cms.law/en/bel/legal-updates/compulsory-or-optional-ai-literacy-a-central-component-of-compliance-with-ai-act"]]}},
  aibutton: {"title": "Rimuovere il pulsante IA in Opera, Edge e Chrome", "desc": "Nascondi o disattiva Opera AI (ex Aria), Copilot in Edge e Gemini in Chrome, passo per passo. Verificato sulle pagine di assistenza ufficiali a dicembre 2026.", "h1": "Rimuovere il pulsante IA in Opera, Edge e Chrome.", "lead": "Opera, Microsoft Edge e Google Chrome hanno ora ciascuno un pulsante IA integrato. Puoi nasconderlo o disattivarlo nelle impostazioni del browser in circa un minuto. Abbiamo verificato ogni passaggio sulle pagine di assistenza ufficiali il 4 dicembre 2026.", "actions": [{"label": "Windows: disattivalo per tutti gli utenti", "to": "windows", "solid": true}, {"label": "Blocca anche i siti di IA", "to": "browser"}], "blocks": [{"h": "Opera: disattivare Opera AI (ex Aria)", "p": ["Da fine 2025 l’IA integrata di Opera si chiama Opera AI. Ha preso il posto di Aria in Opera One, Opera GX e Opera Air. Opera le dà tre interruttori, sia nelle impostazioni sia in Easy Setup."], "steps": ["Apri Opera e premi Alt+P per aprire le impostazioni. Oppure apri Easy Setup: l’icona a destra della barra degli indirizzi, in alto a destra.", "Trova i tre interruttori di Opera AI.", "Disattiva “Opera AI”. È l’interruttore principale: tutte le funzioni di Opera AI nel browser si spengono.", "Vuoi solo nascondere il pulsante? Lascia attivo l’interruttore principale e disattiva il secondo, quello del pulsante “AI” in alto a destra.", "Il terzo interruttore, “AI Prompts”, mostra suggerimenti dell’IA quando selezioni del testo in una pagina. Disattiva anche questo se non li vuoi."], "note": "Le pagine di assistenza di Opera non dicono dove si trovano questi interruttori nelle impostazioni, e non abbiamo potuto provare ogni versione di Opera. Se non li trovi, usa Easy Setup. I nomi sono in inglese, come nelle pagine ufficiali; nel tuo browser possono essere in italiano."}, {"h": "Microsoft Edge: nascondere il pulsante Copilot", "steps": ["Apri Edge, fai clic sui tre puntini (…) in alto a destra e poi su “Settings” (Impostazioni).", "Fai clic su “Appearance” (Aspetto) e poi su “Copilot and Sidebar”.", "In “App specific settings”, seleziona “Copilot”.", "Disattiva “Show Copilot button on the toolbar”."], "note": "Così nascondi il pulsante; Copilot resta in Edge. Edge ha anche funzioni Copilot più recenti, come Copilot Mode. Non abbiamo trovato nessuna pagina ufficiale di Microsoft con i passaggi per disattivarle, quindi qui non tiriamo a indovinare. I nomi dei menu sono in inglese, come nella pagina ufficiale di Microsoft; nel tuo browser compaiono in italiano."}, {"h": "Google Chrome: nascondere Gemini e AI Mode", "steps": ["Apri Chrome, fai clic su Altro (⋮) in alto a destra e poi su “Impostazioni”.", "Fai clic su “Innovazioni dell’AI” e poi su “Gemini in Chrome”. Se il menu a sinistra è nascosto, fai prima clic su Menu.", "Nella sezione “Preferenze”, disattiva “Mostra Gemini nella parte superiore del browser”. Su Windows disattiva anche “Mostra Gemini nella barra delle applicazioni e attiva la scorciatoia da tastiera su Windows”; su Mac “Mostra Gemini nella barra dei menu del Mac e attiva la scorciatoia da tastiera su Mac”.", "Più veloce: fai clic con il tasto destro sulla parte superiore del browser e scegli “Stacca Gemini”.", "AI Mode nella barra degli indirizzi: fai clic con il tasto destro sulla barra degli indirizzi e deseleziona “Mostra sempre AI Mode”. Così spariscono “AI Mode” e “Aggiungi schede e altro”."], "note": "Gemini in Chrome richiede un profilo Chrome con accesso effettuato (non in incognito) e arriva paese per paese. Il 4 dicembre 2026 l’elenco di Google comprendeva tra gli altri Stati Uniti, Regno Unito, Canada e Marocco, ma nessun paese dell’UE. Non vedi il pulsante Gemini? Allora non è ancora sul tuo computer. I genitori che supervisionano l’Account Google del figlio con Family Link possono disattivargli l’accesso a Gemini in Chrome."}, {"h": "Per un’intera scuola o ufficio: i criteri del browser", "list": ["Chrome: imposta il criterio GeminiSettings su 1 (“Do not allow Gemini integrations”) e AIModeSettings su 1 (AI Mode non è più disponibile). Nella Console di amministrazione Google (menu in inglese): Devices > Chrome > Settings, poi Generative AI > Gemini integrations.", "Edge: il criterio HubsSidebarEnabled disattivato significa che la barra laterale non viene mai mostrata; Microsoft lo usa per spegnere del tutto Copilot Chat in Edge. Da Edge 141 solo Microsoft365CopilotChatIconEnabled controlla il pulsante Copilot nella barra degli strumenti, e Microsoft lo descrive per i profili di lavoro o scuola (Entra ID).", "Opera: non abbiamo trovato nessuna pagina ufficiale di Opera con un criterio per Opera AI, quindi non ne indichiamo. Usa gli interruttori qui sopra."]}, {"h": "Come aiuta Mindveto", "list": ["Il <a href=\"/windows/\">download per Windows</a>, opzione 3, imposta per te i criteri ufficiali in un solo passaggio: Gemini, AI Mode, Aiutami a scrivere e altre funzioni di IA in Chrome; la barra laterale e il pulsante Copilot in Edge; e Copilot, Recall e Click to Do in Windows stesso. L’opzione 4 riattiva tutto. Poi Chrome ed Edge indicano che sono gestiti dalla tua organizzazione: è normale.", "Dai a figli o personale un account standard (non amministratore): così non possono annullare l’opzione 3. Un’impostazione cambiata a mano nel browser, come sopra, può essere ripristinata da chiunque usi quel browser.", "Limiti, onestamente: Microsoft descrive il criterio del pulsante Copilot per i profili di lavoro e scuola, quindi su un PC di casa nascondi il pulsante anche a mano (passaggi di Edge sopra). L’opzione 3 non cambia nulla in Opera, e il nostro elenco di blocco non copre Opera AI: disattivalo in Opera.", "L’<a href=\"/browser-extension/\">estensione per browser</a> per Chrome, Edge, Brave e Opera blocca i siti di IA come gemini.google.com e copilot.microsoft.com in ogni scheda, protetta da PIN. L’opzione 1 del download per Windows li blocca per ogni browser e app del PC. Nessuna delle due può togliere un pulsante che fa parte del browser stesso: per quello usa le impostazioni qui sopra."], "note": "Nascondere un pulsante non equivale a bloccare l’IA: ChatGPT, Claude e altri siti di IA si aprono ancora in una scheda. Mindveto ne blocca oltre 150 e non legge nulla di ciò che scrivi.", "human": true}], "faq": [{"q": "Nascondere il pulsante spegne l’IA?", "a": "Non sempre. In Opera, l’interruttore principale “Opera AI” spegne tutte le funzioni di Opera AI. In Edge e Chrome, nascondere il pulsante toglie solo la scorciatoia; i criteri del browser (o l’opzione 3 del download per Windows) disattivano le funzioni."}, {"q": "Mio figlio può riattivare il pulsante?", "a": "Sì, se lo hai solo nascosto nelle impostazioni del browser. I criteri impostati dal <a href=\"/windows/\">download per Windows</a> sono bloccati per un account standard (non amministratore)."}, {"q": "Perché non vedo Gemini in Chrome?", "a": "Google lo distribuisce paese per paese. Il 4 dicembre 2026 non era ancora disponibile in nessun paese dell’UE, Italia compresa. Serve anche un profilo Chrome con accesso effettuato e non funziona in incognito."}, {"q": "Funziona su Mac?", "a": "I passaggi nel browser sono gli stessi su Mac. Il download per Windows è solo per Windows; su Mac usa le impostazioni del browser e l’<a href=\"/browser-extension/\">estensione per browser</a>."}], "related": ["windows", "browser", "guide"], "article": {"date": "2026-12-04", "sources": [["Opera blog: Opera AI comes to Opera One, Opera GX, and Opera Air (11 Dec 2025)", "https://blogs.opera.com/news/2025/12/opera-ai-comes-to-opera-one-opera-gx-opera-air/"], ["Opera: Opera AI (previously Aria AI)", "https://www.opera.com/features/opera-ai"], ["Opera Help: keyboard shortcuts (Settings: Alt+P) and Easy Setup", "https://help.opera.com/en/latest/shortcuts/"], ["Microsoft Learn: Manage Copilot Chat, show the Copilot button in the toolbar", "https://learn.microsoft.com/en-us/copilot/manage/manage-copilot-chat"], ["Microsoft Learn: Edge policy Microsoft365CopilotChatIconEnabled", "https://learn.microsoft.com/en-us/deployedge/microsoft-edge-browser-policies/microsoft365copilotchaticonenabled"], ["Microsoft Learn: Edge policy HubsSidebarEnabled", "https://learn.microsoft.com/en-us/deployedge/microsoft-edge-browser-policies/hubssidebarenabled"], ["Google Chrome Help: Use Gemini in Chrome", "https://support.google.com/chrome/answer/16283624?hl=it"], ["Google Chrome Help: Use AI Mode in Chrome", "https://support.google.com/chrome/answer/16704170?hl=it"], ["Chrome Enterprise and Education Help: Gemini in Chrome (supported regions, GeminiSettings)", "https://support.google.com/chrome/a/answer/16291696?hl=en"], ["Chrome Enterprise: AIModeSettings policy", "https://chromeenterprise.google/policies/ai-mode-settings/"]]}, "checked": "2026-12-04"},
  vision: {"title": "La visione di Mindveto: un interruttore IA indipendente", "desc": "Dove va Mindveto: dal bloccare l’IA sui tuoi dispositivi oggi a un interruttore indipendente per robot e droni. Cosa funziona già e cosa è ancora un obiettivo.", "h1": "Un solo interruttore per ogni IA. In mano tua.", "lead": "Oggi Mindveto blocca ChatGPT e oltre 150 servizi di IA su telefoni, browser, computer e reti. Il nostro obiettivo a lungo termine è più grande: un interruttore indipendente per l’IA di robot, droni e macchine intelligenti. Questa pagina dice chiaramente cosa funziona oggi e cosa è ancora un obiettivo.", "actions": [{"label": "Cosa funziona oggi", "to": "download", "solid": true}, {"label": "Chi è Mindveto", "to": "about"}], "blocks": [{"h": "Cosa funziona oggi", "list": ["Un solo interruttore blocca ChatGPT, Gemini, Character.AI e oltre 150 altri servizi di IA.", "Nei browser, su Android, Windows, Mac, Linux e su un’intera rete.", "Un PIN decide chi può riaccendere l’IA, e un registro mostra ogni tentativo.", "Tutto viene controllato sul dispositivo. Non ci viene inviato nulla."]}, {"h": "Perché un interruttore indipendente", "p": ["L’IA esce dalla finestra della chat ed entra in robot, droni, auto e nelle macchine delle nostre case. Ogni produttore costruirà il proprio pulsante di arresto. Ma un pulsante fatto dal produttore resta il pulsante del produttore.", "Vogliamo un interruttore che appartenga al proprietario e funzioni chiunque abbia costruito il dispositivo, come il quadro elettrico di casa. È questo che Mindveto chiama il controllo umano sull’IA."]}, {"h": "Cosa chiede già la legge", "list": ["Il Regolamento europeo sull’IA, <a href=\"https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14\" rel=\"noopener\">articolo 14</a>: una persona deve poter interrompere un sistema di IA ad alto rischio con un pulsante di «arresto» o una procedura simile, in modo che si fermi in sicurezza. Si applica dal 2 dicembre 2027 o dal 2 agosto 2028, a seconda del tipo di sistema.", "Il <a href=\"https://osha.europa.eu/en/legislation/directive/regulation-20231230eu-machinery\" rel=\"noopener\">Regolamento europeo sulle macchine 2023/1230</a> fissa regole di sicurezza per le macchine e ora copre anche robot autonomi, apparecchi connessi e IA. La maggior parte si applica dal 20 gennaio 2027.", "La legge dice che deve esistere un pulsante di arresto. Non dice chi lo costruisce. Lì c’è spazio per uno indipendente."], "note": "Informazione generale, non consulenza legale. Leggi il testo ufficiale del Regolamento sull’IA su EUR-Lex."}, {"h": "Tre livelli di controllo", "list": ["<strong>1. IA spenta.</strong> Chatbot e servizi di IA su telefono, browser e computer. Funziona oggi.", "<strong>2. Connessione spenta.</strong> L’IA nel cloud dei dispositivi intelligenti a casa e al lavoro, tramite un filtro di rete. In parte oggi, con l’opzione per tutta la rete; vogliamo estenderla.", "<strong>3. Arresto sicuro.</strong> Robot, droni e macchine con IA a bordo: uno standard aperto che i produttori integrano, e una chiave fisica in mano al proprietario. È un obiettivo. Servono partner e certificazione."]}, {"h": "Dove stiamo andando", "steps": ["Ora: bloccare l’IA su telefoni, browser e computer per famiglie, scuole e uffici.", "Obiettivo per il 2027: estendere il filtro di rete per spegnere l’IA nel cloud dei dispositivi intelligenti.", "Obiettivo per il 2027–2028: pubblicare una prima bozza aperta dello standard, in linea con le regole europee.", "Obiettivo dal 2029: una chiave Veto fisica, una certificazione e un marchio «Mindveto Override Ready» per i produttori."]}, {"h": "Le regole che ci diamo", "list": ["L’interruttore appartiene al proprietario, non al produttore.", "Funziona senza internet.", "Si ferma in sicurezza: nessuna caduta o schianto improvviso.", "Ogni uso finisce in un registro che nessuno può cancellare.", "Non entriamo mai nei dispositivi, non disturbiamo segnali e non spegniamo mai la macchina di qualcun altro."]}, {"h": "Limiti onesti", "list": ["Oggi Mindveto non può spegnere un robot, un drone o un’auto. Niente di ciò che offriamo lo fa ancora.", "L’IA che gira dentro un dispositivo continua a funzionare se internet viene staccato. Il livello 3 funziona solo se il produttore integra l’arresto.", "Le date di questa pagina sono obiettivi, non promesse."], "note": "Costruisci robot, droni o dispositivi di IA? Vogliamo lavorare con te a un interruttore indipendente: hello@mindveto.app", "human": true}], "faq": [{"q": "Mindveto può spegnere oggi il mio robot o il mio drone?", "a": "No. Oggi Mindveto blocca i servizi di IA su telefoni, browser, computer e reti. Spegnere un robot o un drone è un obiettivo per il futuro, e il produttore deve integrare un arresto."}, {"q": "Lo standard è pronto?", "a": "No. Stiamo lavorando a una prima bozza aperta. Quando esisterà, la pubblicheremo qui."}, {"q": "Bloccare l’IA resterà gratuito?", "a": "Sì. Il blocco resta gratuito, come promettiamo nella pagina Chi siamo."}, {"q": "Perché i produttori dovrebbero volere un interruttore indipendente?", "a": "Le nuove regole europee chiedono un pulsante di arresto per l’IA ad alto rischio. Uno standard aperto e indipendente permette ai proprietari di fidarsi di quell’arresto, chiunque abbia costruito il dispositivo."}], "related": ["about", "network", "bypass"], "checked": "2026-12-12"},
  ...PR.pages,
  ...LK.pages,
  ...TR.pages,
  ...ASK.it.pages,
};
