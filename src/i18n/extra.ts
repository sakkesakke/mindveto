import type { Lang } from './routes';

// Names shown in the homepage stream. Only named to describe what is blocked.
export const AI_NAMES = ['ChatGPT', 'Gemini', 'Claude', 'Copilot', 'Perplexity', 'DeepSeek', 'Grok', 'Mistral Le Chat', 'Meta AI', 'Character.AI', 'Replika', 'Poe', 'Qwen', 'Kimi', 'Pi', 'You.com', 'Phind', 'QuillBot', 'Jasper', 'Writesonic', 'Gamma', 'Brainly AI', 'Photomath', 'Gauth', 'NotebookLM', 'Sora', 'Cursor', 'Windsurf', 'Lovable', 'v0', 'Bolt', 'Undetectable AI', 'Janitor AI', 'Talkie', 'Venice', 'OpenRouter', 'HuggingChat', 'Duck.ai', 'Monica', 'Merlin'];

type Plan = { name: string; price: string; per: string; who: string; items: string[]; free?: boolean; cta: string; sub?: string; to?: string; mail?: string; pick?: boolean };
export const PLANS: Record<Lang, { plans: Plan[]; note: string }> = {
  en: {
    note: 'Planned prices. During the launch every feature is free. Consumer prices include VAT.',
    plans: [
      { name: 'Free', price: '€0', per: 'always', who: 'Everyone', free: true, items: ['Blocks 150+ AI services', 'PIN lock and schedule', 'Exam button for every class', 'Your own block and allow lists', 'Browser, Android, Windows, Mac, Linux, network lists'], cta: 'Download free', to: 'download' },
      { name: 'Plus', price: '€14.99', per: 'per year, or €1.99 per month', who: 'Families and freelancers', items: ['Everything in Free', 'Paste guard with your own words', 'Approved AI', 'Tamper log and alerts on Android', 'School holidays in the schedule', '15 days free to try'], cta: 'Try Plus free', to: 'download', pick: true, sub: 'Coming later' },
      { name: 'School', price: '€1', per: 'per pupil per year, minimum €149, excl. VAT', who: 'Schools', items: ['First 25 schools that start: free until 30 June 2027, while places last', 'Everything in Free', 'Roll-out help for IT', 'Data processing agreement', 'Invoice', 'Free pilot for one term'], cta: 'Ask for a pilot', mail: 'School pilot' },
      { name: 'Business', price: '€2.50', per: 'per user per month, minimum 5, excl. VAT', who: 'Offices and companies', items: ['Paste guard for the whole team', 'Approved AI (set per computer)', 'Roll-out help and invoice', 'AI Act and GDPR report (coming)'], cta: 'Talk to us', mail: 'Mindveto for our office' },
    ],
  },
  nl: {
    note: 'Geplande prijzen. Tijdens de lancering is elke functie gratis. Prijzen voor consumenten zijn inclusief btw.',
    plans: [
      { name: 'Gratis', price: '€0', per: 'altijd', who: 'Iedereen', free: true, items: ['Blokkeert 150+ AI-diensten', 'Pincode en rooster', 'Examenknop voor elke klas', 'Eigen blokkeer- en toelaatlijsten', 'Browser, Android, Windows, Mac, Linux, netwerklijsten'], cta: 'Gratis downloaden', to: 'download' },
      { name: 'Plus', price: '€14,99', per: 'per jaar, of €1,99 per maand', who: 'Gezinnen en zelfstandigen', items: ['Alles uit Gratis', 'Plakbewaker met je eigen woorden', 'Goedgekeurde AI', 'Sabotagelog en meldingen op Android', 'Schoolvakanties in het rooster', '15 dagen gratis proberen'], cta: 'Probeer Plus gratis', to: 'download', pick: true, sub: 'Komt later' },
      { name: 'School', price: '€1', per: 'per leerling per jaar, minimum €149, excl. btw', who: 'Scholen', items: ['Eerste 25 scholen die starten: gratis tot 30 juni 2027, zolang er plaatsen zijn', 'Alles uit Gratis', 'Hulp bij de uitrol voor IT', 'Verwerkersovereenkomst', 'Factuur', 'Gratis proef van één trimester'], cta: 'Vraag een proef aan', mail: 'Proef voor onze school' },
      { name: 'Business', price: '€2,50', per: 'per gebruiker per maand, minimum 5, excl. btw', who: 'Kantoren en bedrijven', items: ['Plakbewaker voor het hele team', 'Goedgekeurde AI (per computer ingesteld)', 'Hulp bij de uitrol en factuur', 'Rapport AI-wet en AVG (komt)'], cta: 'Neem contact op', mail: 'Mindveto voor ons kantoor' },
    ],
  },
  fr: {
    note: 'Prix prévus. Pendant le lancement, toutes les fonctions sont gratuites. Les prix pour particuliers incluent la TVA.',
    plans: [
      { name: 'Gratuit', price: '0 €', per: 'toujours', who: 'Tout le monde', free: true, items: ['Bloque 150+ services d’IA', 'PIN et horaire', 'Bouton examen pour chaque classe', 'Vos listes de blocage et d’autorisation', 'Navigateur, Android, Windows, Mac, Linux, listes réseau'], cta: 'Télécharger gratuitement', to: 'download' },
      { name: 'Plus', price: '14,99 €', per: 'par an, ou 1,99 € par mois', who: 'Familles et indépendants', items: ['Tout le Gratuit', 'Garde-collage avec vos propres mots', 'IA approuvée', 'Journal et alertes anti-sabotage sur Android', 'Vacances scolaires dans l’horaire', '15 jours d’essai gratuit'], cta: 'Essayer Plus gratuitement', to: 'download', pick: true, sub: 'Arrive plus tard' },
      { name: 'École', price: '1 €', per: 'par élève et par an, minimum 149 €, HTVA', who: 'Écoles', items: ['25 premières écoles qui démarrent : gratuit jusqu’au 30 juin 2027, dans la limite des places', 'Tout le Gratuit', 'Aide au déploiement pour l’IT', 'Accord de traitement des données', 'Facture', 'Pilote gratuit d’un trimestre'], cta: 'Demander un pilote', mail: 'Pilote pour notre école' },
      { name: 'Business', price: '2,50 €', per: 'par utilisateur et par mois, minimum 5, HTVA', who: 'Bureaux et entreprises', items: ['Garde-collage pour toute l’équipe', 'IA approuvée (réglée par ordinateur)', 'Aide au déploiement et facture', 'Rapport AI Act et RGPD (bientôt)'], cta: 'Nous contacter', mail: 'Mindveto pour notre bureau' },
    ],
  },
  es: {
    note: 'Precios previstos. Durante el lanzamiento todas las funciones son gratis. Los precios para particulares incluyen el IVA.',
    plans: [
      { name: 'Gratis', price: '0 €', per: 'siempre', who: 'Todo el mundo', free: true, items: ['Bloquea más de 150 servicios de IA', 'PIN y horario', 'Botón de examen para cada clase', 'Tus propias listas de bloqueo y permiso', 'Navegador, Android, Windows, Mac, Linux, listas de red'], cta: 'Descargar gratis', to: 'download' },
      { name: 'Plus', price: '14,99 €', per: 'al año, o 1,99 € al mes', who: 'Familias y autónomos', items: ['Todo lo de Gratis', 'Guardia de pegado con tus propias palabras', 'IA aprobada', 'Registro de manipulación y alertas en Android', 'Vacaciones escolares en el horario', '15 días de prueba gratis'], cta: 'Prueba Plus gratis', to: 'download', pick: true, sub: 'Llegará más adelante' },
      { name: 'Escuela', price: '1 €', per: 'por alumno al año, mínimo 149 €, IVA no incluido', who: 'Escuelas', items: ['Primeras 25 escuelas que empiecen: gratis hasta el 30 de junio de 2027, mientras queden plazas', 'Todo lo de Gratis', 'Ayuda con la instalación para IT', 'Acuerdo de tratamiento de datos', 'Factura', 'Piloto gratis durante un trimestre'], cta: 'Pide un piloto', mail: 'Piloto para nuestra escuela' },
      { name: 'Business', price: '2,50 €', per: 'por usuario al mes, mínimo 5, IVA no incluido', who: 'Oficinas y empresas', items: ['Guardia de pegado para todo el equipo', 'IA aprobada (se ajusta en cada ordenador)', 'Ayuda con la instalación y factura', 'Informe AI Act y RGPD (próximamente)'], cta: 'Habla con nosotros', mail: 'Mindveto para nuestra oficina' },
    ],
  },
  de: {
    note: 'Geplante Preise. Während des Starts sind alle Funktionen kostenlos. Preise für Privatkunden inklusive MwSt.',
    plans: [
      { name: 'Kostenlos', price: '0 €', per: 'immer', who: 'Alle', free: true, items: ['Blockiert über 150 KI-Dienste', 'PIN und Zeitplan', 'Prüfungsknopf für jede Klasse', 'Eigene Sperr- und Erlaubt-Listen', 'Browser, Android, Windows, Mac, Linux, Netzwerklisten'], cta: 'Kostenlos herunterladen', to: 'download' },
      { name: 'Plus', price: '14,99 €', per: 'pro Jahr, oder 1,99 € pro Monat', who: 'Familien und Selbstständige', items: ['Alles aus Kostenlos', 'Einfüge-Schutz mit eigenen Wörtern', 'Freigegebene KI', 'Manipulationsprotokoll und Warnungen auf Android', 'Schulferien im Zeitplan', '15 Tage kostenlos testen'], cta: 'Plus kostenlos testen', to: 'download', pick: true, sub: 'Kommt später' },
      { name: 'Schule', price: '1 €', per: 'pro Schüler und Jahr, mindestens 149 €, zzgl. MwSt.', who: 'Schulen', items: ['Die ersten 25 Schulen, die starten: kostenlos bis 30. Juni 2027, solange Plätze frei sind', 'Alles aus Kostenlos', 'Hilfe beim Ausrollen für die IT', 'Auftragsverarbeitungsvertrag', 'Rechnung', 'Kostenloser Pilot für ein Halbjahr'], cta: 'Pilot anfragen', mail: 'Pilot für unsere Schule' },
      { name: 'Business', price: '2,50 €', per: 'pro Nutzer und Monat, mindestens 5, zzgl. MwSt.', who: 'Büros und Unternehmen', items: ['Einfüge-Schutz für das ganze Team', 'Freigegebene KI (pro Computer eingestellt)', 'Hilfe beim Ausrollen und Rechnung', 'Bericht zu AI Act und DSGVO (bald)'], cta: 'Sprechen Sie uns an', mail: 'Mindveto für unser Büro' },
    ],
  },
  pt: {
    note: 'Preços previstos. Durante o lançamento todas as funções são gratuitas. Os preços para consumidores incluem IVA.',
    plans: [
      { name: 'Grátis', price: '0 €', per: 'sempre', who: 'Todos', free: true, items: ['Bloqueia mais de 150 serviços de IA', 'PIN e horário', 'Botão de prova para cada turma', 'Suas próprias listas de bloqueio e permissão', 'Navegador, Android, Windows, Mac, Linux, listas de rede'], cta: 'Baixar grátis', to: 'download' },
      { name: 'Plus', price: '14,99 €', per: 'por ano, ou 1,99 € por mês', who: 'Famílias e autônomos', items: ['Tudo do Grátis', 'Guarda de colagem com suas próprias palavras', 'IA aprovada', 'Registro de violação e alertas no Android', 'Férias escolares no horário', '15 dias de teste grátis'], cta: 'Teste o Plus grátis', to: 'download', pick: true, sub: 'Chega mais tarde' },
      { name: 'Escola', price: '1 €', per: 'por aluno por ano, mínimo 149 €, sem IVA', who: 'Escolas', items: ['Primeiras 25 escolas que começarem: grátis até 30 de junho de 2027, enquanto houver vagas', 'Tudo do Grátis', 'Ajuda na instalação para a TI', 'Acordo de tratamento de dados', 'Fatura', 'Piloto grátis por um trimestre'], cta: 'Peça um piloto', mail: 'Piloto para a nossa escola' },
      { name: 'Business', price: '2,50 €', per: 'por usuário por mês, mínimo 5, sem IVA', who: 'Escritórios e empresas', items: ['Guarda de colagem para toda a equipe', 'IA aprovada (definida em cada computador)', 'Ajuda na instalação e fatura', 'Relatório AI Act e RGPD/LGPD (em breve)'], cta: 'Fale conosco', mail: 'Mindveto para o nosso escritório' },
    ],
  },
  it: {
    note: 'Prezzi previsti. Durante il lancio tutte le funzioni sono gratuite. I prezzi per i consumatori includono l’IVA.',
    plans: [
      { name: 'Gratis', price: '0 €', per: 'sempre', who: 'Tutti', free: true, items: ['Blocca oltre 150 servizi di IA', 'PIN e orario', 'Pulsante esame per ogni classe', 'Le tue liste di blocco e di permesso', 'Browser, Android, Windows, Mac, Linux, liste di rete'], cta: 'Scarica gratis', to: 'download' },
      { name: 'Plus', price: '14,99 €', per: 'all’anno, o 1,99 € al mese', who: 'Famiglie e liberi professionisti', items: ['Tutto di Gratis', 'Guardia incolla con le tue parole', 'IA approvata', 'Registro manomissioni e avvisi su Android', 'Vacanze scolastiche nell’orario', '15 giorni di prova gratis'], cta: 'Prova Plus gratis', to: 'download', pick: true, sub: 'Arriverà più avanti' },
      { name: 'Scuola', price: '1 €', per: 'per studente all’anno, minimo 149 €, IVA esclusa', who: 'Scuole', items: ['Prime 25 scuole che iniziano: gratis fino al 30 giugno 2027, finché ci sono posti', 'Tutto di Gratis', 'Aiuto all’installazione per l’IT', 'Accordo sul trattamento dei dati', 'Fattura', 'Pilota gratuito per un quadrimestre'], cta: 'Chiedi un pilota', mail: 'Pilota per la nostra scuola' },
      { name: 'Business', price: '2,50 €', per: 'per utente al mese, minimo 5, IVA esclusa', who: 'Uffici e aziende', items: ['Guardia incolla per tutto il team', 'IA approvata (impostata su ogni computer)', 'Aiuto all’installazione e fattura', 'Report AI Act e GDPR (in arrivo)'], cta: 'Parla con noi', mail: 'Mindveto per il nostro ufficio' },
    ],
  },
  ar: {
    note: 'أسعار مخطط لها. خلال فترة الإطلاق كل الميزات مجانية. أسعار الأفراد تشمل ضريبة القيمة المضافة.',
    plans: [
      { name: 'مجاني', price: '0 €', per: 'دائمًا', who: 'للجميع', free: true, items: ['يحظر أكثر من 150 خدمة ذكاء اصطناعي', 'رمز PIN وجدول زمني', 'زر امتحان لكل فصل', 'قوائم الحظر والسماح الخاصة بك', 'المتصفح وأندرويد وويندوز وماك ولينكس وقوائم الشبكة'], cta: 'نزّل مجانًا', to: 'download' },
      { name: 'Plus', price: '14.99 €', per: 'سنويًا، أو 1.99 € شهريًا', who: 'العائلات والمستقلون', items: ['كل ما في المجاني', 'حارس اللصق بكلماتك الخاصة', 'ذكاء اصطناعي معتمد', 'سجل العبث وتنبيهات على أندرويد', 'العطل المدرسية في الجدول', 'تجربة مجانية لمدة 15 يومًا'], cta: 'جرّب Plus مجانًا', to: 'download', pick: true, sub: 'يأتي لاحقًا' },
      { name: 'المدرسة', price: '1 €', per: 'لكل طالب سنويًا، بحد أدنى 149 €، دون ضريبة', who: 'المدارس', items: ['أول 25 مدرسة تبدأ: مجانًا حتى 30 يونيو 2027، ما دامت الأماكن متاحة', 'كل ما في المجاني', 'مساعدة فريق تقنية المعلومات في التثبيت', 'اتفاقية معالجة البيانات', 'فاتورة', 'تجربة مجانية لفصل دراسي'], cta: 'اطلب تجربة', mail: 'تجربة لمدرستنا' },
      { name: 'Business', price: '2.50 €', per: 'لكل مستخدم شهريًا، بحد أدنى 5، دون ضريبة', who: 'المكاتب والشركات', items: ['حارس اللصق للفريق كله', 'ذكاء اصطناعي معتمد (يُضبط على كل حاسوب)', 'مساعدة في التثبيت وفاتورة', 'تقرير قانون الذكاء الاصطناعي واللائحة العامة لحماية البيانات (قريبًا)'], cta: 'تواصل معنا', mail: 'Mindveto لمكتبنا' },
    ],
  },
};

export const EXAM_UI: Record<Lang, Record<string, string>> = {
  en: {
    mkH: 'Make your class', mkP: 'You get a class code for the pupils and a private teacher link for you.', mkB: 'Make a class',
    clH: 'Your class code',
    s1: 'Pupils install the Mindveto extension in their browser (school computers: once).',
    s2: 'They open the extension, go to “Class · exam mode”, type this code and tap Join.',
    s3: 'The school or teacher sets the PIN in the extension, not the pupil, so a pupil cannot leave the class.',
    cp: 'Copy my private teacher link', fg: 'Forget this class on this device',
    keep: 'Keep the teacher link private: whoever has it can start and stop the exam. Save it as a bookmark to use the class on another device.',
    exH: 'Exam mode', dur: 'How long?', go: 'Start exam mode', st: 'Stop now',
    lim: 'Honest limits: it works in browsers where the extension joined your class, and it can take up to one minute before every browser follows. It does not block phones or other browsers. On school computers, install the extension with browser policy. During the exam every AI category is blocked, also AI your school normally approves.',
    on: 'Exam mode is on: {t} left', off: 'Exam mode is off. AI follows the normal settings.',
    slow: 'Too many requests right now. Try again in a minute.', net: 'Could not reach the server. Check your internet and try again.',
    bad: 'This teacher link is not valid (any more).', copied: 'Copied. Keep it private.',
    other: 'This link is for another class. This device already has a class: tap “Forget this class on this device” first, then open the link again.',
    yes: 'Tap again to forget',
  },
  nl: {
    mkH: 'Maak je klas', mkP: 'Je krijgt een klascode voor de leerlingen en een privé-lerarenlink voor jou.', mkB: 'Klas maken',
    clH: 'Je klascode',
    s1: 'Leerlingen installeren de Mindveto-extensie in hun browser (schoolcomputers: één keer).',
    s2: 'Ze openen de extensie, gaan naar “Klas · examenmodus”, typen deze code en tikken op Koppelen.',
    s3: 'De school of leraar stelt de pincode in de extensie in, niet de leerling, zodat een leerling de klas niet kan verlaten.',
    cp: 'Kopieer mijn privé-lerarenlink', fg: 'Vergeet deze klas op dit toestel',
    keep: 'Hou de lerarenlink privé: wie hem heeft, kan het examen starten en stoppen. Bewaar hem als bladwijzer om de klas op een ander toestel te gebruiken.',
    exH: 'Examenmodus', dur: 'Hoe lang?', go: 'Start examenmodus', st: 'Nu stoppen',
    lim: 'Eerlijke grenzen: het werkt in browsers waar de extensie aan je klas gekoppeld is, en het kan tot één minuut duren voor elke browser volgt. Het blokkeert geen telefoons of andere browsers. Installeer de extensie op schoolcomputers via browserbeleid. Tijdens het examen is elke AI-categorie geblokkeerd, ook AI die je school normaal goedkeurt.',
    on: 'Examenmodus staat aan: nog {t}', off: 'Examenmodus staat uit. AI volgt de gewone instellingen.',
    slow: 'Te veel aanvragen op dit moment. Probeer over een minuut opnieuw.', net: 'De server is niet bereikbaar. Controleer je internet en probeer opnieuw.',
    bad: 'Deze lerarenlink is niet (meer) geldig.', copied: 'Gekopieerd. Hou hem privé.',
    other: 'Deze link is voor een andere klas. Dit toestel heeft al een klas: tik eerst op “Vergeet deze klas op dit toestel” en open de link daarna opnieuw.',
    yes: 'Tik nog eens om te vergeten',
  },
  fr: {
    mkH: 'Créez votre classe', mkP: 'Vous recevez un code de classe pour les élèves et un lien enseignant privé pour vous.', mkB: 'Créer une classe',
    clH: 'Votre code de classe',
    s1: 'Les élèves installent l’extension Mindveto dans leur navigateur (ordinateurs de l’école : une seule fois).',
    s2: 'Ils ouvrent l’extension, vont dans « Classe · mode examen », tapent ce code et touchent Rejoindre.',
    s3: 'L’école ou l’enseignant définit le PIN dans l’extension, pas l’élève, pour qu’un élève ne puisse pas quitter la classe.',
    cp: 'Copier mon lien enseignant privé', fg: 'Oublier cette classe sur cet appareil',
    keep: 'Gardez le lien enseignant privé : celui qui l’a peut démarrer et arrêter l’examen. Enregistrez-le en favori pour utiliser la classe sur un autre appareil.',
    exH: 'Mode examen', dur: 'Combien de temps ?', go: 'Démarrer le mode examen', st: 'Arrêter maintenant',
    lim: 'Limites honnêtes : cela fonctionne dans les navigateurs où l’extension a rejoint votre classe, et il peut falloir jusqu’à une minute avant que chaque navigateur suive. Cela ne bloque pas les téléphones ni les autres navigateurs. Sur les ordinateurs de l’école, installez l’extension par stratégie de navigateur. Pendant l’examen, toutes les catégories d’IA sont bloquées, même les IA que votre école approuve d’habitude.',
    on: 'Mode examen activé : encore {t}', off: 'Le mode examen est désactivé. L’IA suit les réglages habituels.',
    slow: 'Trop de demandes pour le moment. Réessayez dans une minute.', net: 'Serveur injoignable. Vérifiez votre connexion et réessayez.',
    bad: 'Ce lien enseignant n’est pas (ou plus) valide.', copied: 'Copié. Gardez-le privé.',
    other: 'Ce lien concerne une autre classe. Cet appareil a déjà une classe : touchez d’abord « Oublier cette classe sur cet appareil », puis rouvrez le lien.',
    yes: 'Touchez encore pour oublier',
  },
  es: {
    mkH: 'Crea tu clase', mkP: 'Recibes un código de clase para los alumnos y un enlace privado de docente para ti.', mkB: 'Crear una clase',
    clH: 'Tu código de clase',
    s1: 'Los alumnos instalan la extensión Mindveto en su navegador (ordenadores del centro: una sola vez).',
    s2: 'Abren la extensión, van a “Class · exam mode”, escriben este código y pulsan Join. (La extensión está en inglés por ahora.)',
    s3: 'La escuela o el docente pone el PIN en la extensión, no el alumno, para que un alumno no pueda salir de la clase.',
    cp: 'Copiar mi enlace privado de docente', fg: 'Olvidar esta clase en este dispositivo',
    keep: 'Guarda el enlace de docente en privado: quien lo tenga puede iniciar y detener el examen. Guárdalo como marcador para usar la clase en otro dispositivo.',
    exH: 'Modo examen', dur: '¿Cuánto tiempo?', go: 'Iniciar modo examen', st: 'Detener ahora',
    lim: 'Límites honestos: funciona en los navegadores donde la extensión se unió a tu clase, y puede tardar hasta un minuto en que todos los navegadores lo sigan. No bloquea teléfonos ni otros navegadores. En los ordenadores del centro, instala la extensión mediante políticas del navegador. Durante el examen se bloquean todas las categorías de IA, también la IA que tu escuela aprueba normalmente.',
    on: 'Modo examen activado: quedan {t}', off: 'El modo examen está desactivado. La IA sigue los ajustes normales.',
    slow: 'Demasiadas solicitudes ahora mismo. Inténtalo de nuevo en un minuto.', net: 'No se pudo conectar con el servidor. Revisa tu internet e inténtalo de nuevo.',
    bad: 'Este enlace de docente no es válido (o ya no lo es).', copied: 'Copiado. Guárdalo en privado.',
    other: 'Este enlace es de otra clase. Este dispositivo ya tiene una clase: pulsa primero “Olvidar esta clase en este dispositivo” y vuelve a abrir el enlace.',
    yes: 'Pulsa otra vez para olvidar',
  },
  de: {
    mkH: 'Klasse anlegen', mkP: 'Sie erhalten einen Klassencode für die Schüler und einen privaten Lehrkraft-Link für sich.', mkB: 'Klasse anlegen',
    clH: 'Ihr Klassencode',
    s1: 'Die Schüler installieren die Mindveto-Erweiterung im Browser (Schulrechner: einmalig).',
    s2: 'Sie öffnen die Erweiterung, gehen zu „Class · exam mode“, geben diesen Code ein und tippen auf Join. (Die Erweiterung ist vorerst auf Englisch.)',
    s3: 'Die Schule oder Lehrkraft setzt die PIN in der Erweiterung, nicht der Schüler. So kann niemand die Klasse verlassen.',
    cp: 'Meinen privaten Lehrkraft-Link kopieren', fg: 'Diese Klasse auf diesem Gerät vergessen',
    keep: 'Halten Sie den Lehrkraft-Link privat: Wer ihn hat, kann die Prüfung starten und stoppen. Speichern Sie ihn als Lesezeichen, um die Klasse auf einem anderen Gerät zu nutzen.',
    exH: 'Prüfungsmodus', dur: 'Wie lange?', go: 'Prüfungsmodus starten', st: 'Jetzt stoppen',
    lim: 'Ehrliche Grenzen: Es wirkt in Browsern, in denen die Erweiterung Ihrer Klasse beigetreten ist, und es kann bis zu einer Minute dauern, bis jeder Browser folgt. Handys und andere Browser werden nicht blockiert. Installieren Sie die Erweiterung auf Schulrechnern per Browser-Richtlinie. Während der Prüfung ist jede KI-Kategorie blockiert, auch KI, die Ihre Schule sonst erlaubt.',
    on: 'Prüfungsmodus läuft: noch {t}', off: 'Prüfungsmodus ist aus. KI folgt den normalen Einstellungen.',
    slow: 'Gerade zu viele Anfragen. Versuchen Sie es in einer Minute erneut.', net: 'Server nicht erreichbar. Prüfen Sie Ihre Internetverbindung und versuchen Sie es erneut.',
    bad: 'Dieser Lehrkraft-Link ist nicht (mehr) gültig.', copied: 'Kopiert. Bitte privat halten.',
    other: 'Dieser Link gehört zu einer anderen Klasse. Dieses Gerät hat schon eine Klasse: Tippen Sie zuerst auf „Diese Klasse auf diesem Gerät vergessen“ und öffnen Sie den Link dann erneut.',
    yes: 'Noch einmal tippen zum Vergessen',
  },
  pt: {
    mkH: 'Crie sua turma', mkP: 'Você recebe um código de turma para os alunos e um link privado de professor para você.', mkB: 'Criar uma turma',
    clH: 'Seu código de turma',
    s1: 'Os alunos instalam a extensão Mindveto no navegador (computadores da escola: uma só vez).',
    s2: 'Eles abrem a extensão, vão em “Class · exam mode”, digitam este código e tocam em Join. (Por enquanto a extensão está em inglês.)',
    s3: 'A escola ou o professor define o PIN na extensão, não o aluno, para que o aluno não possa sair da turma.',
    cp: 'Copiar meu link privado de professor', fg: 'Esquecer esta turma neste dispositivo',
    keep: 'Mantenha o link de professor privado: quem o tiver pode iniciar e parar a prova. Salve-o como favorito para usar a turma em outro dispositivo.',
    exH: 'Modo prova', dur: 'Por quanto tempo?', go: 'Iniciar modo prova', st: 'Parar agora',
    lim: 'Limites honestos: funciona nos navegadores em que a extensão entrou na sua turma, e pode levar até um minuto até todos os navegadores seguirem. Não bloqueia celulares nem outros navegadores. Nos computadores da escola, instale a extensão por política do navegador. Durante a prova todas as categorias de IA ficam bloqueadas, até a IA que a escola normalmente aprova.',
    on: 'Modo prova ativo: faltam {t}', off: 'O modo prova está desligado. A IA segue as configurações normais.',
    slow: 'Muitas solicitações agora. Tente de novo em um minuto.', net: 'Não foi possível acessar o servidor. Verifique sua internet e tente de novo.',
    bad: 'Este link de professor não é (mais) válido.', copied: 'Copiado. Mantenha-o privado.',
    other: 'Este link é de outra turma. Este dispositivo já tem uma turma: toque primeiro em “Esquecer esta turma neste dispositivo” e abra o link de novo.',
    yes: 'Toque de novo para esquecer',
  },
  it: {
    mkH: 'Crea la tua classe', mkP: 'Ricevi un codice classe per gli studenti e un link privato da insegnante per te.', mkB: 'Crea una classe',
    clH: 'Il tuo codice classe',
    s1: 'Gli studenti installano l’estensione Mindveto nel browser (computer della scuola: una sola volta).',
    s2: 'Aprono l’estensione, vanno su “Class · exam mode”, digitano questo codice e toccano Join. (Per ora l’estensione è in inglese.)',
    s3: 'La scuola o l’insegnante imposta il PIN nell’estensione, non lo studente, così nessuno può uscire dalla classe.',
    cp: 'Copia il mio link privato da insegnante', fg: 'Dimentica questa classe su questo dispositivo',
    keep: 'Tieni privato il link da insegnante: chi lo ha può avviare e fermare l’esame. Salvalo nei preferiti per usare la classe su un altro dispositivo.',
    exH: 'Modalità esame', dur: 'Per quanto tempo?', go: 'Avvia modalità esame', st: 'Ferma ora',
    lim: 'Limiti onesti: funziona nei browser in cui l’estensione si è unita alla tua classe, e può servire fino a un minuto prima che ogni browser si adegui. Non blocca telefoni né altri browser. Sui computer della scuola, installa l’estensione tramite criteri del browser. Durante l’esame ogni categoria di IA è bloccata, anche l’IA che la scuola di solito approva.',
    on: 'Modalità esame attiva: mancano {t}', off: 'La modalità esame è spenta. L’IA segue le impostazioni normali.',
    slow: 'Troppe richieste in questo momento. Riprova tra un minuto.', net: 'Impossibile raggiungere il server. Controlla la connessione e riprova.',
    bad: 'Questo link da insegnante non è (più) valido.', copied: 'Copiato. Tienilo privato.',
    other: 'Questo link è di un’altra classe. Questo dispositivo ha già una classe: tocca prima “Dimentica questa classe su questo dispositivo”, poi riapri il link.',
    yes: 'Tocca di nuovo per dimenticare',
  },
  ar: {
    mkH: 'أنشئ فصلك', mkP: 'تحصل على رمز فصل للطلاب ورابط معلّم خاص بك.', mkB: 'أنشئ فصلًا',
    clH: 'رمز فصلك',
    s1: 'يثبّت الطلاب إضافة Mindveto في متصفحهم (أجهزة المدرسة: مرة واحدة).',
    s2: 'يفتحون الإضافة، ويذهبون إلى “Class · exam mode”، ويكتبون هذا الرمز ثم يضغطون Join. (الإضافة بالإنجليزية حاليًا.)',
    s3: 'تضبط المدرسة أو المعلّم رمز PIN في الإضافة، وليس الطالب، حتى لا يستطيع الطالب مغادرة الفصل.',
    cp: 'انسخ رابط المعلّم الخاص بي', fg: 'انسَ هذا الفصل على هذا الجهاز',
    keep: 'احتفظ برابط المعلّم سرًّا: من يملكه يستطيع بدء الامتحان وإيقافه. احفظه في المفضلة لاستخدام الفصل على جهاز آخر.',
    exH: 'وضع الامتحان', dur: 'كم المدة؟', go: 'ابدأ وضع الامتحان', st: 'أوقف الآن',
    lim: 'حدود صريحة: يعمل في المتصفحات التي انضمت فيها الإضافة إلى فصلك، وقد يستغرق الأمر دقيقة حتى تتبعه كل المتصفحات. لا يحظر الهواتف ولا المتصفحات الأخرى. على أجهزة المدرسة، ثبّت الإضافة عبر سياسة المتصفح. أثناء الامتحان تُحظر كل فئات الذكاء الاصطناعي، حتى التي تعتمدها مدرستك عادةً.',
    on: 'وضع الامتحان مفعّل: متبقٍّ {t}', off: 'وضع الامتحان متوقف. يتبع الذكاء الاصطناعي الإعدادات العادية.',
    slow: 'طلبات كثيرة الآن. حاول مرة أخرى بعد دقيقة.', net: 'تعذّر الوصول إلى الخادم. تحقّق من اتصالك وحاول مرة أخرى.',
    bad: 'رابط المعلّم هذا غير صالح (أو لم يعد صالحًا).', copied: 'تم النسخ. احتفظ به سرًّا.',
    other: 'هذا الرابط لفصل آخر. لدى هذا الجهاز فصل بالفعل: اضغط أولًا على “انسَ هذا الفصل على هذا الجهاز” ثم افتح الرابط مرة أخرى.',
    yes: 'اضغط مرة أخرى للنسيان',
  },
};

export const STREAM_LABEL: Record<Lang, string> = { en: 'On the list', nl: 'Op de lijst', fr: 'Sur la liste', es: 'En la lista', de: 'Auf der Liste', pt: 'Na lista', it: 'Nella lista', ar: 'على القائمة' };

// Paste guard mock shown on the offices and paste guard pages (static picture of the real dialog).
export const PASTE_MOCK: Partial<Record<Lang, { h: string; p: string; found: string[]; a: string; b: string; c: string }>> = {
  en: { h: 'Private data in your paste', p: 'You are pasting into an AI chat. We found:', found: ['Bank account number (IBAN)', 'Belgian national number', 'Your word: “Dossier Peeters”'], a: 'Don’t paste', b: 'Paste without private parts', c: 'Paste anyway' },
  nl: { h: 'Privégegevens in je plakwerk', p: 'Je plakt in een AI-chat. We vonden:', found: ['Rekeningnummer (IBAN)', 'Rijksregisternummer', 'Jouw woord: “Dossier Peeters”'], a: 'Niet plakken', b: 'Plakken zonder privédelen', c: 'Toch plakken' },
  fr: { h: 'Données privées dans votre collage', p: 'Vous collez dans un chat IA. Nous avons trouvé :', found: ['Numéro de compte (IBAN)', 'Numéro de registre national', 'Votre mot : « Dossier Peeters »'], a: 'Ne pas coller', b: 'Coller sans les parties privées', c: 'Coller quand même' },
};

// Faithful previews of the real apps (texts copied from the extension and the Android app, numbers are an example day).
export const UI_PREVIEW: Partial<Record<Lang, { on: string; tapOff: string; st: string; cats: string; c: [string, number, boolean][]; pin: string; exam: string; aOn: string; aSub: string; aTap: string; aSt: string; aAlways: string; label: string }>> = {
  en: { on: 'AI BLOCKED', tapOff: 'Tap to allow AI again', st: '12 AI attempts blocked today · 348 in total', cats: 'What to block',
    c: [['AI chatbots', 70, true], ['AI search', 12, true], ['AI images', 22, true], ['AI writing & homework', 21, true], ['Social media (optional, not AI)', 20, false]],
    pin: 'PIN is set: turning off or changing anything needs the PIN.', exam: 'EXAM MODE: all AI is blocked for 42 more min.',
    aOn: 'AI BLOCKED', aSub: 'The AI kill switch', aTap: 'Tap to allow AI again', aSt: '37 AI lookups blocked today · 912 in total', aAlways: 'Make it always on',
    label: 'The real app, on an example day' },
  nl: { on: 'AI GEBLOKKEERD', tapOff: 'Tik om AI weer toe te laten', st: 'Vandaag 12 AI-pogingen geblokkeerd · 348 in totaal', cats: 'Wat blokkeren',
    c: [['AI-chatbots', 70, true], ['AI-zoekmachines', 12, true], ['AI-afbeeldingen', 22, true], ['AI-schrijven en huiswerk', 21, true], ['Sociale media (optioneel, geen AI)', 20, false]],
    pin: 'Pincode staat aan: uitzetten of iets wijzigen vraagt de pincode.', exam: 'EXAMENMODUS: alle AI is nog 42 min geblokkeerd.',
    aOn: 'AI GEBLOKKEERD', aSub: 'De AI kill switch', aTap: 'Tik om AI weer toe te laten', aSt: 'Vandaag 37 AI-opvragingen geblokkeerd · 912 in totaal', aAlways: 'Altijd aan',
    label: 'De echte app, op een voorbeelddag' },
  fr: { on: 'IA BLOQUÉE', tapOff: 'Touchez pour réautoriser l’IA', st: '12 tentatives d’IA bloquées aujourd’hui · 348 au total', cats: 'Quoi bloquer',
    c: [['Chatbots IA', 70, true], ['Recherche IA', 12, true], ['Images IA', 22, true], ['Rédaction et devoirs IA', 21, true], ['Réseaux sociaux (option, pas d’IA)', 20, false]],
    pin: 'PIN actif : désactiver ou modifier demande le PIN.', exam: 'MODE EXAMEN : toute l’IA est bloquée encore 42 min.',
    aOn: 'IA BLOQUÉE', aSub: 'Le kill switch de l’IA', aTap: 'Touchez pour réautoriser l’IA', aSt: '37 requêtes IA bloquées aujourd’hui · 912 au total', aAlways: 'Toujours actif',
    label: 'La vraie appli, un jour type' },
};

export const VETO_CAP: Record<Lang, string> = { en: 'Veto on. Only your PIN flips it.', nl: 'Veto aan. Alleen jouw pincode zet hem om.', fr: 'Veto activé. Seul votre PIN le rebascule.', es: 'Veto activado. Solo tu PIN lo cambia.', de: 'Veto an. Nur Ihre PIN schaltet es um.', pt: 'Veto ligado. Só o seu PIN o muda.', it: 'Veto attivo. Solo il tuo PIN lo cambia.', ar: 'الفيتو مفعّل. رمز PIN الخاص بك وحده يغيّره.' };

// "Is it working?" test page: the services it probes and its strings
export const CHECK_SVC: [string, string][] = [["ChatGPT", "chatgpt.com"], ["Gemini", "gemini.google.com"], ["Claude", "claude.ai"], ["Copilot", "copilot.microsoft.com"], ["Perplexity", "perplexity.ai"], ["Character.AI", "character.ai"], ["DeepSeek", "chat.deepseek.com"], ["Meta AI", "meta.ai"]];
export const CHECK_UI: Record<Lang, Record<string, string>> = {"en": {"btn": "Start the test", "run": "Testing…", "blocked": "Not reachable", "open": "Open", "none": "Timed out", "offline": "This device seems to be offline. Connect to the internet and try again.", "all": "None of the tested AI sites could be reached, while a normal site could. That is what Mindveto does when it is on.", "some": "{n} of {t} AI sites are open here.", "zero": "No AI site is blocked here.", "hint": "Check that Mindveto is on, that the schedule is not pausing it, and that you test in the browser where you installed it.", "pv": "When you press the button, this page tries to reach the AI sites below, and Wikipedia as a control, from your device. Those sites then see your IP address, as with a normal visit. Nothing is sent to us. “Not reachable” can also mean the site is down or another filter blocks it.", "svc": "Service", "res": "Result", "part": "{b} of {t} AI sites could not be reached, {x} timed out. The result is not complete: try again.", "unk": "No AI site answered in time. We cannot tell if they are blocked: try again.", "ctl": "A normal site (Wikipedia) could not be reached either. Your network or browser may block more than AI, so this test cannot tell if Mindveto works."}, "nl": {"btn": "Start de test", "run": "Bezig met testen…", "blocked": "Niet bereikbaar", "open": "Open", "none": "Te traag", "offline": "Dit toestel lijkt offline. Maak verbinding met internet en probeer opnieuw.", "all": "Geen enkele geteste AI-site was bereikbaar, een gewone site wel. Dat is wat Mindveto doet als het aan staat.", "some": "{n} van de {t} AI-sites zijn hier open.", "zero": "Hier is geen enkele AI-site geblokkeerd.", "hint": "Kijk of Mindveto aan staat, of het schema het niet pauzeert, en of je test in de browser waarin je het installeerde.", "pv": "Als je op de knop drukt, probeert deze pagina de AI-sites hieronder te bereiken vanaf je toestel, en Wikipedia als controle. Die sites zien dan je IP-adres, zoals bij een gewoon bezoek. Er gaat niets naar ons. “Niet bereikbaar” kan ook betekenen dat de site plat ligt of dat een andere filter hem blokkeert.", "svc": "Dienst", "res": "Resultaat", "part": "{b} van de {t} AI-sites waren niet bereikbaar, {x} waren te traag. Het resultaat is niet volledig: probeer opnieuw.", "unk": "Geen enkele AI-site antwoordde op tijd. We kunnen niet zeggen of ze geblokkeerd zijn: probeer opnieuw.", "ctl": "Ook een gewone site (Wikipedia) was niet bereikbaar. Je netwerk of browser blokkeert misschien meer dan AI, dus deze test kan niet zeggen of Mindveto werkt."}, "fr": {"btn": "Lancer le test", "run": "Test en cours…", "blocked": "Injoignable", "open": "Ouvert", "none": "Trop lent", "offline": "Cet appareil semble hors ligne. Connectez-vous à internet et réessayez.", "all": "Aucun des sites d’IA testés n’a pu être joint, alors qu’un site normal l’a été. C’est ce que fait Mindveto quand il est activé.", "some": "{n} sites d’IA sur {t} sont ouverts ici.", "zero": "Aucun site d’IA n’est bloqué ici.", "hint": "Vérifiez que Mindveto est activé, que l’horaire ne le met pas en pause, et que vous testez dans le navigateur où vous l’avez installé.", "pv": "Quand vous appuyez sur le bouton, cette page essaie de joindre les sites d’IA ci-dessous depuis votre appareil, ainsi que Wikipédia comme contrôle. Ces sites voient alors votre adresse IP, comme lors d’une visite normale. Rien ne nous est envoyé. « Injoignable » peut aussi vouloir dire que le site est en panne ou qu’un autre filtre le bloque.", "svc": "Service", "res": "Résultat", "part": "{b} sites d’IA sur {t} étaient injoignables, {x} trop lents. Le résultat est incomplet : réessayez.", "unk": "Aucun site d’IA n’a répondu à temps. Impossible de savoir s’ils sont bloqués : réessayez.", "ctl": "Un site normal (Wikipédia) était injoignable lui aussi. Votre réseau ou navigateur bloque peut-être plus que l’IA : ce test ne peut pas dire si Mindveto fonctionne."}, "es": {"btn": "Empezar la prueba", "run": "Probando…", "blocked": "Inaccesible", "open": "Abierto", "none": "Demasiado lento", "offline": "Este dispositivo parece estar sin conexión. Conéctate a internet y vuelve a intentarlo.", "all": "No se pudo llegar a ninguno de los sitios de IA probados, pero sí a un sitio normal. Eso es lo que hace Mindveto cuando está activado.", "some": "{n} de {t} sitios de IA están abiertos aquí.", "zero": "Aquí no hay ningún sitio de IA bloqueado.", "hint": "Comprueba que Mindveto está activado, que el horario no lo pausa y que pruebas en el navegador donde lo instalaste.", "pv": "Al pulsar el botón, esta página intenta llegar a los sitios de IA de abajo desde tu dispositivo, y a Wikipedia como control. Esos sitios ven entonces tu dirección IP, como en una visita normal. No se nos envía nada. «Inaccesible» también puede significar que el sitio está caído o que otro filtro lo bloquea.", "svc": "Servicio", "res": "Resultado", "part": "{b} de {t} sitios de IA no fueron accesibles y {x} tardaron demasiado. El resultado no está completo: vuelve a intentarlo.", "unk": "Ningún sitio de IA respondió a tiempo. No podemos saber si están bloqueados: vuelve a intentarlo.", "ctl": "Tampoco se pudo llegar a un sitio normal (Wikipedia). Tu red o navegador quizá bloquea más que la IA, así que esta prueba no puede decir si Mindveto funciona."}, "de": {"btn": "Test starten", "run": "Wird getestet…", "blocked": "Nicht erreichbar", "open": "Offen", "none": "Zu langsam", "offline": "Dieses Gerät scheint offline zu sein. Verbinde dich mit dem Internet und versuche es erneut.", "all": "Keine der getesteten KI-Seiten war erreichbar, eine normale Seite aber schon. Genau das macht Mindveto, wenn es eingeschaltet ist.", "some": "{n} von {t} KI-Seiten sind hier offen.", "zero": "Hier ist keine KI-Seite gesperrt.", "hint": "Prüfe, ob Mindveto eingeschaltet ist, ob der Zeitplan es nicht pausiert und ob du im Browser testest, in dem du es installiert hast.", "pv": "Wenn du auf den Knopf drückst, versucht diese Seite, die KI-Seiten unten von deinem Gerät aus zu erreichen, dazu Wikipedia als Kontrolle. Diese Seiten sehen dann deine IP-Adresse, wie bei einem normalen Besuch. An uns wird nichts gesendet. „Nicht erreichbar“ kann auch heißen, dass die Seite gestört ist oder ein anderer Filter sie sperrt.", "svc": "Dienst", "res": "Ergebnis", "part": "{b} von {t} KI-Seiten waren nicht erreichbar, {x} zu langsam. Das Ergebnis ist unvollständig: versuche es erneut.", "unk": "Keine KI-Seite hat rechtzeitig geantwortet. Wir können nicht sagen, ob sie gesperrt sind: versuche es erneut.", "ctl": "Auch eine normale Seite (Wikipedia) war nicht erreichbar. Dein Netzwerk oder Browser sperrt vielleicht mehr als KI, daher kann dieser Test nicht sagen, ob Mindveto funktioniert."}, "pt": {"btn": "Começar o teste", "run": "A testar…", "blocked": "Inacessível", "open": "Aberto", "none": "Demasiado lento", "offline": "Este aparelho parece estar offline. Ligue-se à internet e tente de novo.", "all": "Nenhum dos sites de IA testados foi alcançado, mas um site normal foi. É isso que o Mindveto faz quando está ligado.", "some": "{n} de {t} sites de IA estão abertos aqui.", "zero": "Aqui nenhum site de IA está bloqueado.", "hint": "Verifique se o Mindveto está ligado, se o horário não o pausa e se testa no navegador onde o instalou.", "pv": "Ao carregar no botão, esta página tenta chegar aos sites de IA abaixo a partir do seu aparelho, e à Wikipédia como controlo. Esses sites veem então o seu endereço IP, como numa visita normal. Nada nos é enviado. «Inacessível» também pode significar que o site está em baixo ou que outro filtro o bloqueia.", "svc": "Serviço", "res": "Resultado", "part": "{b} de {t} sites de IA estavam inacessíveis e {x} demoraram demasiado. O resultado está incompleto: tente de novo.", "unk": "Nenhum site de IA respondeu a tempo. Não sabemos se estão bloqueados: tente de novo.", "ctl": "Um site normal (Wikipédia) também estava inacessível. A sua rede ou navegador talvez bloqueie mais do que IA, por isso este teste não consegue dizer se o Mindveto funciona."}, "it": {"btn": "Avvia il test", "run": "Test in corso…", "blocked": "Non raggiungibile", "open": "Aperto", "none": "Troppo lento", "offline": "Questo dispositivo sembra offline. Collegati a internet e riprova.", "all": "Nessuno dei siti di IA testati è stato raggiunto, mentre un sito normale sì. È ciò che fa Mindveto quando è attivo.", "some": "{n} siti di IA su {t} sono aperti qui.", "zero": "Qui nessun sito di IA è bloccato.", "hint": "Controlla che Mindveto sia attivo, che la pianificazione non lo metta in pausa e che il test avvenga nel browser in cui l’hai installato.", "pv": "Quando premi il pulsante, questa pagina prova a raggiungere i siti di IA qui sotto dal tuo dispositivo, e Wikipedia come controllo. Quei siti vedono allora il tuo indirizzo IP, come in una visita normale. A noi non arriva nulla. «Non raggiungibile» può anche voler dire che il sito non funziona o che un altro filtro lo blocca.", "svc": "Servizio", "res": "Risultato", "part": "{b} siti di IA su {t} non erano raggiungibili, {x} troppo lenti. Il risultato è incompleto: riprova.", "unk": "Nessun sito di IA ha risposto in tempo. Non possiamo dire se sono bloccati: riprova.", "ctl": "Anche un sito normale (Wikipedia) non era raggiungibile. La tua rete o il browser forse bloccano più dell’IA, quindi questo test non può dire se Mindveto funziona."}, "ar": {"btn": "ابدأ الاختبار", "run": "جارٍ الاختبار…", "blocked": "تعذّر الوصول", "open": "مفتوح", "none": "بطيء جدًا", "offline": "يبدو أن هذا الجهاز غير متصل. اتصل بالإنترنت وحاول مرة أخرى.", "all": "تعذّر الوصول إلى كل مواقع الذكاء الاصطناعي المختبرة، بينما أمكن الوصول إلى موقع عادي. هذا ما يفعله Mindveto عندما يكون مفعّلًا.", "some": "{n} من {t} مواقع ذكاء اصطناعي مفتوحة هنا.", "zero": "لا يوجد أي موقع ذكاء اصطناعي محجوب هنا.", "hint": "تحقق من أن Mindveto مفعّل، وأن الجدول الزمني لا يوقفه مؤقتًا، وأنك تختبر في المتصفح الذي ثبّته فيه.", "pv": "عند الضغط على الزر، تحاول هذه الصفحة الوصول من جهازك إلى مواقع الذكاء الاصطناعي أدناه، وإلى ويكيبيديا للمقارنة. ترى تلك المواقع عندها عنوان IP الخاص بك، كما في زيارة عادية. لا يُرسل إلينا أي شيء. قد تعني عبارة «تعذّر الوصول» أيضًا أن الموقع معطّل أو أن فلترًا آخر يحجبه.", "svc": "الخدمة", "res": "النتيجة", "part": "تعذّر الوصول إلى {b} من {t} مواقع ذكاء اصطناعي، و{x} كانت بطيئة جدًا. النتيجة غير مكتملة: حاول مرة أخرى.", "unk": "لم يردّ أي موقع ذكاء اصطناعي في الوقت المحدد. لا يمكننا معرفة ما إذا كانت محجوبة: حاول مرة أخرى.", "ctl": "تعذّر الوصول أيضًا إلى موقع عادي (ويكيبيديا). ربما تحجب شبكتك أو متصفحك أكثر من الذكاء الاصطناعي، لذا لا يستطيع هذا الاختبار معرفة ما إذا كان Mindveto يعمل."}};
