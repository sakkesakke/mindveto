import type { Home, Page } from './types';
import { DL } from './routes';
import { COMPANY } from './company';
import { P as PR } from './protect/fr';
import { LK } from './linkable/fr';
import { TR } from './trace/fr';
import { ASK, ASK_REGION } from './ask';

export const home: Home = {
  title: 'Mindveto : bloquez ChatGPT et 150+ outils d’IA d’un geste',
  desc: 'Bloquez ChatGPT, Gemini, Copilot et 150+ outils d’IA sur navigateurs, Android, Windows, Mac et réseaux. PIN, bouton examen. Gratuit, sans pistage.',
  h1: 'Bloquez ChatGPT et 150+ outils d’IA.',
  motto: 'Votre esprit a le dernier mot.', trust: 'Gratuit. Sans compte, sans pistage. Créé par Amghar Said.', mockOn: 'Le chat IA est ouvert', mockOff: 'Bloqué par Mindveto',
  lead: 'Pour les parents, les écoles et les bureaux. Mindveto fonctionne sur un navigateur, un téléphone, un ordinateur ou tout un réseau, et un PIN décide qui peut réactiver l’IA.',
  switchOn: 'IA', switchOff: 'Veto', switchLabel: 'Essayez : coupez l’IA sur cette page',
  statusOn: 'IA autorisée. Basculez-le.', statusOff: 'Veto. 150+ services d’IA bloqués.',
  how: 'Comment ça marche',
  doorsH: 'Pour qui',
  doors: [
    { key: 'parents', who: 'Parents', why: 'Des « amis IA » à minuit, des devoirs écrits par un chatbot. Verrouillez l’ordinateur familial et le téléphone de votre enfant. Nouveau : un filtre famille gratuit pour les sites porno, de jeux d’argent et de rencontre.', go: 'Pour les parents' },
    { key: 'schools', who: 'Écoles', why: 'Un bouton examen pour les enseignants, et des fichiers que l’IT peut déployer dès aujourd’hui sur chaque ordinateur.', go: 'Pour les écoles' },
    { key: 'offices', who: 'Bureaux', why: 'Les dossiers clients, IBAN et contrats restent hors des chatbots publics. N’autorisez que l’IA approuvée par votre cabinet.', go: 'Pour les bureaux' },
  ],
  productsH: 'Une idée, sept outils',
  productsLead: 'Choisissez selon l’appareil. Aujourd’hui, tout est gratuit.',
  proofH: 'Ce qui quitte votre appareil',
  proofP: 'Le blocage et le garde-collage fonctionnent sur l’appareil lui-même. Nous ne voulons pas vos données de navigation : elles ne nous sont jamais envoyées.',
  ledger: [
    ['Rien', 'Les pages que vous visitez, ce que vous tapez, ce que vous collez.', true],
    ['Rien', 'Votre nom, votre adresse e-mail ou un compte. Il n’y a pas de compte.', true],
    ['Une fois par jour', 'L’extension télécharge la liste publique des adresses d’IA. Elle n’envoie ni réglages ni données de navigation. Comme pour tout téléchargement, le serveur voit votre adresse IP.', false],
    ['Seulement si vous rejoignez', 'En mode examen, le code de classe est envoyé une fois par minute pour savoir si l’examen est en cours. Pas de noms.', false],
  ],
  limitsH: 'Limites honnêtes',
  limits: [
    'Il fonctionne sur le navigateur, le téléphone, l’ordinateur ou le réseau où vous l’installez. Un enfant peut toujours utiliser le téléphone d’un ami.',
    'Qui contrôle tout l’appareil peut le retirer. Donnez aux enfants et au personnel un compte standard (pas administrateur).',
    'De nouveaux outils d’IA apparaissent chaque semaine. Nous mettons la liste à jour régulièrement, mais un nouvel outil peut passer tant qu’il n’y figure pas.',
  ],
  priceH: 'Gratuit pour commencer',
  priceP: 'Le blocage reste gratuit pour tous. Les 25 premières écoles qui démarrent reçoivent la formule école gratuitement jusqu’au 30 juin 2027, dans la limite des places disponibles.',
  priceGo: 'Voir les formules',
};

const L = (s: string) => s;

export const pages: Record<string, Page> = {
  check: {"title": "Mindveto fonctionne-t-il ? Testez le blocage", "desc": "Vérifiez en quelques secondes si ChatGPT, Gemini, Claude et d’autres sites d’IA sont vraiment bloqués sur cet appareil. Gratuit, sans compte.", "h1": "Ça marche ? Testez ici.", "lead": "Ouvrez cette page sur l’appareil à vérifier, appuyez sur le bouton et voyez pour chaque site d’IA s’il est bloqué. Testez chaque appareil et chaque navigateur.", "blocks": [{"h": "Ce que le test vérifie", "list": ["Huit sites d’IA connus, un par un.", "Bloqué signifie que Mindveto (ou votre filtre réseau) a arrêté la connexion sur cet appareil.", "Ouvert signifie que le site d’IA est joignable d’ici en ce moment."]}, {"h": "Si un site est ouvert", "list": ["Mindveto est-il activé ? Dans le navigateur, cliquez sur l’icône Mindveto.", "L’horaire le met-il en pause maintenant ? L’IA est alors permise exprès.", "Avez-vous approuvé cette IA dans les réglages ? Une IA approuvée reste ouverte.", "Êtes-vous dans un autre navigateur ou une fenêtre privée ? Chaque navigateur a besoin de sa propre extension."], "note": "Le test ne montre que cet appareil, ce navigateur et ce moment. Refaites-le sur le téléphone ou l’ordinateur de votre enfant.", "human": true}], "faq": [{"q": "Le test envoie-t-il mes données à Mindveto ?", "a": "Non. La page essaie seulement de joindre les sites d’IA depuis votre propre appareil. Rien du résultat ne nous est envoyé."}, {"q": "Pourquoi un site affiche « Pas de réponse » ?", "a": "Le site n’a pas répondu en six secondes. Cela peut être une connexion lente ou un blocage qui attend au lieu de refuser. Réessayez."}], "related": ["bypass", "download", "help"]},
  bypass: {"title": "Comment les enfants contournent les bloqueurs", "desc": "Les astuces des enfants pour contourner les bloqueurs d’IA, et pour chacune : Mindveto l’arrête-t-il, que régler, et ce qu’aucun filtre n’arrête.", "h1": "Contournements, en toute honnêteté.", "lead": "Les enfants essaient. Voici ce que Mindveto arrête seul, ce qu’il arrête une fois réglé, et ce qu’aucun filtre n’arrête. Lisez-le avant de compter sur un bloqueur.", "actions": [{"label": "Ça marche ? Testez-le", "to": "check", "solid": true}], "blocks": [{"h": "Mindveto arrête ceux-ci", "list": ["Taper l’adresse d’un autre site d’IA : plus de 150 sites d’IA et leurs sous-sites sont bloqués.", "Ouvrir un site d’IA via Google Traduction : ces copies sont bloquées aussi.", "Utiliser le « Mode IA » de la recherche Google : bloqué.", "Désactiver Mindveto ou changer les réglages : il faut le PIN, et la tentative est notée dans le journal anti-sabotage.", "Deviner le PIN : après 5 essais faux, il se verrouille un moment, et c’est noté."]}, {"h": "Arrêtés une fois réglés", "list": ["Les sites de VPN et de proxy : activez « Bloquer les sites de VPN, de proxy et de DNS sécurisé » dans le filtre familial.", "Une fenêtre privée : dans Chrome ou Edge, ouvrez les détails de l’extension et autorisez-la en navigation privée.", "Un autre navigateur sur le même ordinateur : installez-y aussi l’extension, ou utilisez le téléchargement Windows ou Mac, qui marche pour tous les navigateurs et applis.", "Supprimer l’extension : utilisez le téléchargement Windows ou Mac et donnez à votre enfant un compte normal (pas administrateur), pour qu’il ne puisse pas l’annuler.", "Couper l’appli Android : activez « VPN permanent » et « Bloquer les connexions sans VPN » dans les réglages Android. L’appli vous avertit aussi.", "Changer l’heure pour échapper à l’horaire : un compte normal (pas administrateur) ne peut pas changer l’heure de l’ordinateur."]}, {"h": "Aucun filtre n’arrête ceux-ci", "list": ["Les données mobiles ou le partage de connexion d’un ami : un filtre Wi-Fi s’arrête à la porte de la maison. Les versions navigateur, téléphone et ordinateur marchent sur tout réseau.", "Le téléphone d’un ami ou un ordinateur de l’école : aucun filtre de la maison n’y arrive.", "L’IA intégrée à des applis comme Snapchat ou WhatsApp : elle passe souvent par les serveurs de l’appli, la bloquer casserait l’appli. Désactivez-la dans les réglages de l’appli si possible.", "Un iPhone : il n’y a pas encore d’appli Mindveto pour iPhone. Utilisez Temps d’écran sur l’iPhone, ou bloquez l’IA pour tout le Wi-Fi."], "note": "Aucun bloqueur ne remplace une conversation. Dites à votre enfant pourquoi la règle existe et quand l’IA est permise.", "human": true}], "related": ["check", "family", "parents"]},
  parents: {
    title: 'Bloquer ChatGPT et les applis d’IA pour votre enfant',
    desc: 'Bloquez les chatbots IA, les « amis IA » et l’IA des devoirs sur le navigateur, le téléphone Android de votre enfant et le PC familial. Gratuit.',
    h1: 'Bloquez l’IA pour votre enfant, sur chaque écran qu’il utilise.',
    lead: 'Des « amis IA » qui discutent à minuit, des rédactions écrites en dix secondes. Avec Mindveto, c’est vous qui décidez quand l’IA fait partie de la journée de votre enfant, et un PIN le garantit.',
    actions: [{ label: 'Télécharger gratuitement', to: 'download', solid: true }, { label: 'Quelle version choisir ?', to: 'help' }],
    blocks: [
      { h: 'Ce que vous pouvez faire', list: [
        'Bloquer 150+ chatbots IA, « amis IA », aides aux devoirs et outils d’images IA d’un seul geste.',
        'Définir un PIN pour que votre enfant ne puisse ni le couper ni modifier la liste.',
        'Utiliser un horaire : bloquer seulement les jours d’école, ou seulement le soir. Les vacances scolaires de Belgique, des Pays-Bas et de France sont intégrées.',
        'Consulter le journal anti-sabotage : PIN erronés et moments où l’interrupteur a été coupé.',
        'Nouveau : alerte « ami IA ». Les applis de compagnon comme Character.AI, Replika et Talkie sont bloquées, et une tentative ajoute « Appli d’ami IA essayée » au journal anti-sabotage avec une marque rouge sur l’icône. Seule l’heure est enregistrée, pas le site ni la conversation. Dans l’extension de navigateur ; l’appli Android et les téléchargements PC bloquent aussi ces applis, sans l’alerte. En savoir plus : <a href="/fr/blog/character-ai-est-il-sur-pour-les-enfants/">Character.AI est-il sûr pour les enfants ?</a>',
        'Mode nuit : un bouton bloque l’IA chaque nuit de 22:00 à 07:00 (extension de navigateur).',
        'Autoriser une IA de confiance, par exemple pour un projet scolaire, et garder le reste bloqué.',
        'Si vous le souhaitez, bloquer aussi les réseaux sociaux comme TikTok, Instagram et Snapchat dans le navigateur. Désactivé tant que vous ne l’activez pas.',
        'Filtre famille, gratuit : bloquez les sites porno et 18+ et imposez SafeSearch dans Google, Bing, DuckDuckGo et YouTube. Désactivé tant que vous ne l’activez pas. En option : bloquez aussi les sites de VPN, de proxy et de DNS sécurisé, pour que le filtre ne soit pas facile à contourner. Aussi en option : bloquer les sites de jeux d’argent et de paris, et les applis de rencontre et le chat vidéo aléatoire.',
      ]},
      { h: 'Prêt en 10 minutes', steps: [
        L('Sur l’ordinateur familial : installez l’<a href="/fr/extension-navigateur/">extension de navigateur</a>, ou bloquez l’IA dans toutes les applis avec le téléchargement <a href="/fr/windows/">Windows</a> ou <a href="/fr/mac-linux/">Mac</a>.'),
        L('Sur le téléphone Android de votre enfant : installez l’<a href="/fr/android/">appli Android</a> et activez « VPN permanent » pour qu’elle soit bien plus difficile à contourner.'),
        'Utilisez le même PIN partout et gardez-le pour vous.',
        'Donnez à votre enfant un compte standard (pas administrateur) sur l’ordinateur. Il ne pourra alors pas retirer Mindveto.',
      ]},
      { h: 'Une bonne conversation vaut mieux que tout blocage', p: [
        'Le blocage fonctionne mieux quand votre enfant sait pourquoi. Expliquez ce que fait Mindveto, quand l’IA est permise, et que le journal montre si quelqu’un essaie de le couper.',
      ], note: 'Mindveto ne lit pas les messages de votre enfant et ne nous envoie rien. Il empêche seulement les adresses d’IA de s’ouvrir.', human: true },
    ],
    faq: [
      { q: 'Est-ce que ça marche sur iPhone ?', a: L('Il n’y a pas encore d’appli iPhone. Vous pouvez bloquer l’IA sur un iPhone avec notre liste gratuite et un service DNS : voir <a href="/fr/reseau/">tout le réseau</a>. Temps d’écran d’Apple peut aussi bloquer des sites isolés.') },
      { q: 'Mon enfant utilise un portable de l’école. Puis-je l’y installer ?', a: 'Demandez d’abord à l’école. Les appareils scolaires sont gérés par l’école, et beaucoup d’écoles peuvent installer Mindveto pour tous les élèves à la fois.' },
      { q: 'C’est vraiment gratuit ?', a: 'Oui. Le blocage, le PIN et l’horaire restent gratuits. Une formule Plus payante avec des extras pour les familles arrivera plus tard.' },
    ],
    related: ['family', 'browser', 'android'],
  },

  schools: {
    title: 'Bloquer l’IA à l’école, avec un bouton examen',
    desc: 'Bloquez ChatGPT et l’IA sur les ordinateurs et le réseau de l’école. Bouton examen pour les enseignants, fichiers pour l’IT. Aucune donnée d’élève.',
    h1: 'L’IA coupée pendant le test. Allumée quand le cours le demande.',
    lead: 'Les enseignants reçoivent un bouton examen. L’IT reçoit des fichiers prêts pour chaque ordinateur et le réseau de l’école. Personne ne lit ce que tapent les élèves.',
    actions: [{ label: 'Ouvrir le bouton examen', to: 'exam', solid: true }, { label: 'Fichiers pour l’IT', to: 'network' }],
    blocks: [
      { h: 'Pour les enseignants', list: [
        'Règlement européen sur l’IA : ce que l’article 4 sur la maîtrise de l’IA demande à votre école, avec un plan en 6 étapes : <a href="/fr/blog/ai-act-article-4-ecoles/">lire le guide</a>.',
        L('Tests et examens : <a href="/fr/bouton-examen/">bloquer l’IA pendant les examens et les tests en ligne</a> avec le bouton examen gratuit.'),
        'Créez une classe en un clic. Les élèves rejoignent avec un code dans l’extension.',
        'Lancez le mode examen de 30 à 240 minutes. En une minute, toute IA est bloquée dans les navigateurs de votre classe.',
        'Pas de comptes, pas de noms d’élèves, pas d’adresses e-mail.',
      ], actions: [{ label: 'Créer une classe', to: 'exam' }] },
      { h: 'Pour l’IT', list: [
        'Installez l’extension de force via les stratégies Chrome et Edge (Google Admin, GPO, Intune) pour que les élèves ne puissent pas la retirer.',
        'Bloquez l’IA sur le réseau de l’école avec des fichiers pour Windows Server DNS, BIND, Unbound, dnsmasq, Pi-hole, Squid et les pare-feu courants.',
        'N’autorisez que les outils d’IA approuvés par l’école et gardez le reste bloqué.',
      ], actions: [{ label: 'Télécharger le pack IT', to: 'network' }] },
      { h: 'Vie privée des élèves', p: [
        'Mindveto vérifie tout sur l’appareil. Il n’enregistre pas les sites visités et ne lit pas les prompts. Pour le mode examen, notre base de données garde un code de classe haché, une clé enseignant hachée, l’heure de fin de l’examen, les dates de création et de dernière utilisation et, temporairement, une adresse IP hachée de la personne qui crée la classe.',
        L('C’est simple à expliquer aux parents et à votre délégué à la protection des données. Lisez la <a href="/fr/confidentialite/">politique de confidentialité</a>.'),
      ]},
      { h: 'Essayez pendant un trimestre', p: [
        L('Gratuit pendant le pilote. Écrivez à <a href="mailto:hello@mindveto.app">hello@mindveto.app</a> avec le nom de votre école et le nombre d’appareils, et nous vous aidons à l’installer.'),
      ]},
    ],
    faq: [
      { q: 'Un élève peut-il quitter la classe ou le couper ?', a: 'Pas si l’école définit le PIN et installe l’extension par stratégie de navigateur. Sur un ordinateur où l’élève est administrateur, il peut la retirer.' },
      { q: 'Est-ce que ça bloque les téléphones en classe ?', a: 'Le mode examen fonctionne dans les navigateurs des ordinateurs de l’école. Pour les téléphones sur le Wi-Fi de l’école, utilisez les fichiers DNS du réseau.' },
      { q: 'Combien cela coûtera-t-il ?', a: L('Le prix prévu est de 1 € par élève et par an, minimum 149 € par école. Voir les <a href="/fr/tarifs/">tarifs</a>.') },
    ],
    related: ['exam', 'trace', 'network'],
  },

  offices: {
    title: 'Données clients hors de ChatGPT : le garde-collage',
    desc: 'Garde-collage pour bureaux : un avertissement avant que des IBAN, listes clients ou textes confidentiels n’entrent dans un chat IA.',
    h1: 'Un avertissement avant que des données clients partent dans un chatbot.',
    lead: 'Un comptable colle un extrait bancaire dans un chatbot pour « le résumer ». Mindveto arrête ce moment à l’écran, avant que les données ne quittent le bureau.',
    actions: [{ label: 'Protéger les données privées dans ChatGPT', to: 'paste', solid: true }, { label: 'Tarifs pour équipes', to: 'pricing' }],
    blocks: [
      { h: 'Ce qu’il fait pour un cabinet', list: [
        'N’autorise que l’IA approuvée par votre cabinet (par exemple Microsoft Copilot avec votre compte professionnel) et bloque les 150+ autres.',
        'Avertit avant que des IBAN, numéros de carte, numéros de registre national belges, listes d’adresses e-mail, clés secrètes ou textes marqués « confidentiel » ne soient collés dans un site d’IA.',
        'Ajoutez vos propres mots privés : noms de clients, codes de projet, numéros de dossier.',
        'Verrouillez les réglages avec un PIN et voyez quand quelqu’un a essayé de les modifier.',
      ]},
      { h: 'Pourquoi les cabinets le choisissent', p: [
        'Les grands outils anti-fuite envoient vos données dans leur cloud pour les vérifier, et coûtent des milliers d’euros. Mindveto vérifie sur le PC lui-même : le texte ne quitte jamais le bureau.',
        'Il convient aux comptables, avocats, notaires, courtiers en assurances, RH et cabinets médicaux : de petites équipes avec des dossiers confidentiels et sans service IT.',
      ], note: 'En Belgique, aux Pays-Bas et en Allemagne, le conseil d’entreprise ou le personnel doit parfois être informé avant d’introduire un tel outil. Mindveto vérifie le texte collé uniquement sur l’appareil et ne nous envoie rien, ce qui facilite cette discussion.', human: true },
      { h: 'Déployer', steps: [
        L('Installez l’<a href="/fr/extension-navigateur/">extension de navigateur</a> sur chaque ordinateur de travail, ou installez-la de force par stratégie Edge ou Chrome.'),
        'Cochez l’IA que votre cabinet autorise et ajoutez vos mots privés.',
        'Définissez un seul PIN pour tout le bureau.',
      ]},
    ],
    faq: [
      { q: 'Peut-il bloquer l’IA dans Word ou Outlook ?', a: L('L’extension fonctionne dans le navigateur. Sous Windows, le <a href="/fr/windows/">téléchargement Windows</a> peut aussi couper Copilot et Recall intégrés à Windows.') },
      { q: 'Voyez-vous ce que colle mon personnel ?', a: 'Non. La vérification se fait sur l’ordinateur. Le texte collé n’est jamais conservé ni envoyé.' },
      { q: 'Combien ça coûte ?', a: L('La formule pour équipes est de 2,50 € par utilisateur et par mois. Pendant le lancement, c’est gratuit. Voir les <a href="/fr/tarifs/">tarifs</a>.') },
    ],
    related: ['paste', 'policy', 'browser'],
  },

  browser: {
    title: 'Bloqueur d’IA pour Chrome, Edge, Brave et Opera',
    desc: 'Extension gratuite qui bloque ChatGPT, Gemini, Claude et 150+ sites d’IA dans Chrome, Edge, Brave et Opera. PIN, horaire, garde-collage.',
    h1: 'L’interrupteur d’IA pour votre navigateur.',
    lead: 'Un interrupteur bloque 150+ chatbots et outils d’IA. Un PIN empêche quiconque de le modifier. Fonctionne dans Chrome, Edge, Brave et Opera.',
    actions: [{ label: 'Ajouter à Chrome', url: 'https://chromewebstore.google.com/detail/bonhflefahkoflmldfkgpkkaolgnapja', solid: true }, { label: 'Télécharger v1.8.1 (738 Ko)', url: DL + 'human-override-1.8.1.zip', download: true }, { label: 'Étapes d’installation', url: '#install' }],
    blocks: [
      { h: 'Ce qu’il contient', list: [
        'Bloque le chat IA, la recherche IA, les outils d’image, vidéo, voix et musique IA, l’IA de rédaction et de devoirs, l’IA de programmation et les preneurs de notes IA.',
        'PIN pour l’interrupteur et tous les réglages.',
        'Horaire avec les vacances scolaires de Belgique, des Pays-Bas et de France.',
        L('<a href="/fr/garde-collage/">Garde-collage</a> avec vos propres mots privés.'),
        'IA approuvée : n’autorisez que les outils permis par votre école ou entreprise.',
        L('Mode classe et <a href="/fr/bouton-examen/">mode examen</a> pour les enseignants.'),
        'Journal anti-sabotage et une marque rouge sur l’icône après un PIN erroné.',
        'Les applis d’ami IA (Character.AI, Replika, Talkie et d’autres) ont leur propre interrupteur, activé par défaut. Une tentative bloquée ajoute « Appli d’ami IA essayée » au journal anti-sabotage et une marque rouge sur l’icône. Seule l’heure est enregistrée.',
        'Mode nuit : un bouton bloque l’IA chaque nuit, 22:00-07:00.',
        'Vos propres listes de blocage et d’autorisation. L’extension vérifie une fois par jour s’il existe une nouvelle liste publique.',
        'En option : bloquez aussi les réseaux sociaux (TikTok, Instagram, Snapchat et plus). Désactivé tant que vous ne l’activez pas.',
        'Filtre famille : bloque plus de 60 000 sites porno et 18+ et impose SafeSearch dans Google, Bing, DuckDuckGo et YouTube. Désactivé tant que vous ne l’activez pas ; avec un PIN, vous seul pouvez le couper. En option : bloque aussi les sites de VPN, de proxy, Tor et DNS sécurisé, pour que le filtre ne soit pas simple à contourner. Aussi en option : bloquer les sites de jeux d’argent et de paris, et les applis de rencontre et le chat vidéo aléatoire.',
      ]},
      { h: 'Installer en une minute', fold: 'Afficher les étapes d’installation', foldLead: 'Dans le Chrome Web Store, il s’installe en un clic. Vous préférez le zip, ou la boutique est bloquée sur votre ordinateur ? Installez-le à la main en une minute.', steps: [
        'Téléchargez le zip ci-dessus et décompressez-le (clic droit, « Extraire tout »).',
        L('Ouvrez <code>chrome://extensions</code> (dans Edge : <code>edge://extensions</code>).'),
        'Activez le « Mode développeur » (en haut à droite).',
        'Cliquez sur « Charger l’extension non empaquetée » et choisissez le dossier décompressé.',
        'Épinglez l’icône dans votre barre d’outils, ouvrez-la et définissez un PIN.',
      ], note: 'Pour les parents et les écoles : sur la page « Détails » de l’extension, activez « Autoriser en navigation privée ». Sinon, les fenêtres privées ne sont pas bloquées.' },
      { h: 'Fiche', facts: [
        ['Version', '1.8.1 (Manifest V3)'], ['Taille', '738 Ko'], ['Navigateurs', 'Chrome, Edge, Brave, Opera. Chrome Web Store : oui. Firefox : oui, une version plus ancienne (1.6.1)'],
        ['Autorisations', 'Règles de blocage, stockage local, un minuteur quotidien, et accès à tous les sites : nécessaire pour envoyer toute adresse d’IA vers la page Mindveto. Le garde-collage ne fonctionne que sur les sites d’IA'], ['Données envoyées', 'Aucune donnée de navigation. La liste publique est téléchargée chaque jour ; le mode examen n’envoie qu’un code de classe, une fois par minute'], ['Prix', 'Gratuit'],
      ]},
    ],
    faq: [
      { q: 'Est-il dans le Chrome Web Store ?', a: 'Oui. Cliquez sur « Ajouter à Chrome » ci-dessus. Le zip reste disponible pour les ordinateurs où la boutique est bloquée.' },
      { q: 'Pourquoi un ancien téléchargement affiche-t-il « Human Override » ?', a: 'C’était son nom jusqu’en novembre 2026. La version 1.3.0 et les suivantes affichent Mindveto. C’est le même produit.' },
      { q: 'L’extension peut-elle retirer le bouton IA d’Edge, de Chrome ou d’Opera ?', a: L('Non. Ce bouton fait partie du navigateur : on le désactive dans les paramètres du navigateur lui-même. Voir <a href="/fr/supprimer-bouton-ia/">supprimer le bouton IA dans Opera, Edge et Chrome</a>. L’extension bloque les sites d’IA comme gemini.google.com et copilot.microsoft.com dans chaque onglet.') },
    ],
    related: ['paste', 'exam', 'android'],
  },

  android: {
    title: 'Bloquer les applis d’IA sur Android',
    desc: 'Appli Android qui bloque ChatGPT, Gemini, Character.AI et 150+ services d’IA dans toutes les applis du téléphone. PIN et alertes.',
    h1: 'L’IA coupée dans toutes les applis du téléphone.',
    lead: 'Le navigateur n’est que la moitié de l’histoire : les applis d’IA vivent sur le téléphone. L’appli Android de Mindveto bloque les adresses d’IA pour toutes les applis, et vous prévient si quelqu’un essaie de la couper.',
    actions: [{ label: 'Télécharger pour Android (389 Ko, bêta)', url: DL + 'human-override-android.apk', solid: true, download: true }, { label: 'SHA-256', url: DL + 'human-override-android.sha256' }],
    blocks: [
      { h: 'Comment ça marche', p: [
        'L’appli fait tourner un petit filtre local de noms internet (DNS) sur le téléphone. Quand une appli demande une adresse d’IA, le filtre répond qu’elle n’existe pas. Tout le reste fonctionne normalement.',
        'Seules ces demandes de noms passent par l’appli. Rien ne nous est envoyé.',
        'Filtre famille en option : activez « Sites pour adultes » et « SafeSearch » dans l’appli. Les sites porno ne s’ouvrent alors dans aucune appli, et Google, Bing, DuckDuckGo et YouTube montrent des résultats sûrs. Avec un PIN, il faut le PIN pour le couper. Un troisième interrupteur bloque les services de VPN, de proxy et de DNS sécurisé, pour que le filtre ne soit pas facile à contourner. Aussi en option : bloquer les sites de jeux d’argent et de paris, et les applis de rencontre et le chat vidéo aléatoire.',
      ]},
      { h: 'Installer', steps: [
        'Ouvrez le lien de téléchargement sur le téléphone.',
        'Quand Android le demande, autorisez « installer des applis inconnues » pour votre navigateur.',
        'Ouvrez l’appli et touchez le grand bouton.',
        'Activez « VPN permanent » et « Bloquer les connexions sans VPN » (l’appli montre comment). Elle est alors bien plus difficile à contourner.',
        'Définissez un PIN.',
      ], note: 'Bêta : pour mettre à jour, désinstallez d’abord l’ancienne version. Une version Google Play arrive.' },
      { h: 'Fiche', facts: [
        ['Version', 'Bêta, cible Android 16 (SDK 36)'], ['Taille', '389 Ko'], ['Nécessite', 'Android 8 ou plus récent'],
        ['Alertes anti-sabotage', 'Oui, une notification si la protection s’arrête'], ['Données envoyées', 'Rien vers nous. Les requêtes non bloquées vont comme d’habitude à un serveur DNS'], ['Prix', 'Gratuit pendant la bêta'],
      ]},
    ],
    faq: [
      { q: 'Est-ce que ça ralentit le téléphone ou la batterie ?', a: 'À peine. Il répond seulement aux demandes de noms ; votre trafic ne passe pas par un serveur.' },
      { q: 'Puis-je utiliser un autre VPN en même temps ?', a: 'Non. Android n’autorise qu’un VPN à la fois. Mindveto utilise cette place pour son filtre local.' },
    ],
    related: ['parents', 'network', 'browser'],
  },

  windows: {
    title: 'Bloquer l’IA sous Windows, dans chaque appli',
    desc: 'Téléchargement Windows gratuit qui bloque ChatGPT et 150+ services d’IA dans chaque navigateur et appli, et peut couper Copilot et Recall.',
    h1: 'Bloquez l’IA sur tout le PC Windows.',
    lead: 'Pas besoin d’extension : un téléchargement bloque les adresses d’IA pour tous les navigateurs et toutes les applis de l’ordinateur. Il peut aussi couper l’IA intégrée à Windows.',
    actions: [{ label: 'Télécharger pour Windows (501 Ko)', url: DL + 'human-override-windows.zip', solid: true, download: true }],
    blocks: [
      { h: 'Installer', fold: 'Afficher les étapes d’installation', foldLead: 'Les versions des boutiques arrivent. D’ici là, vous l’installez à la main en une minute.', steps: [
        'Décompressez le téléchargement.',
        'Double-cliquez sur « Start-Mindveto.bat » et cliquez sur Oui.',
        'Tapez 1 pour bloquer l’IA. Tapez 3 pour couper aussi Copilot, Recall et l’IA d’Edge et de Chrome.',
        'Donnez aux enfants ou au personnel un compte standard (pas administrateur). Ils ne pourront pas l’annuler.',
        'Tapez 5 pour activer le filtre famille : sites porno et 18+ bloqués, SafeSearch imposé dans Google, Bing et YouTube. Tapez 6 pour le couper. Il bloque aussi les sites de VPN, de proxy et de DNS sécurisé et coupe le DNS sécurisé dans Chrome, Edge et Firefox. L’option 5 propose aussi les sites de jeux d’argent et de rencontre.',
      ], note: 'Windows peut d’abord dire qu’il « a protégé votre PC ». Cliquez sur « Informations complémentaires », puis « Exécuter quand même ». Le script est du texte simple : vous pouvez l’ouvrir dans le Bloc-notes et lire chaque ligne.' },
      { h: 'Fiche', facts: [
        ['Fonctionne sur', 'Windows 10 et 11'], ['Comment', 'Ajoute les adresses d’IA au fichier hosts de Windows et utilise les stratégies officielles de Windows pour l’IA intégrée'],
        ['Annuler', 'Relancez-le et tapez 2 (4 pour l’IA intégrée)'], ['Nécessite', 'Droits administrateur une fois'], ['Prix', 'Gratuit'],
      ]},
      { h: 'Seulement le bouton IA d’un navigateur ?', p: [L('L’option 3 désactive l’IA d’Edge et de Chrome pour tous les utilisateurs du PC. Vous voulez le faire à la main dans un seul navigateur, ou dans Opera ? Suivez <a href="/fr/supprimer-bouton-ia/">supprimer le bouton IA dans Opera, Edge et Chrome</a>, étape par étape.')] },
    ],
    related: ['browser', 'offices', 'network'],
  },

  maclinux: {
    title: 'Bloquer l’IA sur Mac et Linux',
    desc: 'Script gratuit qui bloque ChatGPT et 150+ services d’IA dans tous les navigateurs et applis d’un Mac ou d’un ordinateur Linux.',
    h1: 'Une commande. L’IA coupée sur tout le Mac ou l’ordinateur Linux.',
    lead: 'Le script ajoute les adresses d’IA au fichier hosts du système, pour que chaque navigateur et appli de l’ordinateur soit couvert.',
    actions: [{ label: 'Télécharger pour Mac et Linux (498 Ko)', url: DL + 'human-override-mac-linux.zip', solid: true, download: true }],
    blocks: [
      { h: 'Installer', steps: [
        'Décompressez le téléchargement.',
        'Ouvrez le Terminal dans le dossier décompressé.',
        L('Tapez <code>sudo sh mindveto.sh on</code> et votre mot de passe.'),
        L('Pour autoriser l’IA à nouveau : <code>sudo sh mindveto.sh off</code>.'),
        L('Filtre famille (sites porno et 18+, SafeSearch) : <code>sudo sh mindveto.sh family-on</code>, et <code>family-off</code> pour annuler. Il bloque aussi les sites de VPN, de proxy et de DNS sécurisé. Ajoutez <code>gambling dating</code> pour bloquer aussi ces sites.'),
      ], note: 'Donnez aux enfants un compte standard (pas administrateur). Ils ne pourront pas modifier le fichier hosts.' },
      { h: 'Fiche', facts: [
        ['Fonctionne sur', 'macOS, Ubuntu, Debian, Fedora et la plupart des systèmes Linux'], ['Annuler', 'Une commande'], ['Prix', 'Gratuit'],
      ]},
    ],
    related: ['browser', 'network', 'parents'],
  },

  network: {
    title: 'Bloquer l’IA sur tout un réseau : DNS et pare-feu',
    desc: 'Listes gratuites et pack IT pour bloquer ChatGPT et 150+ services d’IA sur tout un réseau : Pi-hole, AdGuard, DNS, BIND, Squid, GPO.',
    h1: 'Bloquez l’IA pour chaque appareil du réseau.',
    lead: 'Pour les familles, écoles, bureaux et services publics. Utilisez nos listes gratuites avec le filtre que vous avez déjà, ou déployez le pack IT dès aujourd’hui.',
    actions: [{ label: 'Télécharger le pack IT (13 Ko)', url: DL + 'human-override-pro-pack.zip', solid: true, download: true }],
    blocks: [
      { h: 'Listes gratuites', p: ['Ajoutez une adresse à votre filtre. Les listes restent à la même adresse et sont mises à jour quand de nouveaux services d’IA apparaissent.'], facts: [
        ['Liste AdGuard / uBlock', L('<a href="/downloads/adblock.txt">mindveto.app/downloads/adblock.txt</a>')],
        ['Fichier hosts', L('<a href="/downloads/hosts.txt">mindveto.app/downloads/hosts.txt</a>')],
        ['Domaines simples', L('<a href="/downloads/domains.txt">mindveto.app/downloads/domains.txt</a>')],
      ]},
      { h: 'Où les utiliser', list: [
        'Routeur à la maison ou au bureau avec Pi-hole ou AdGuard Home : ajoutez la liste une fois, chaque appareil sur le Wi-Fi est couvert.',
        'Android et iPhone : un compte AdGuard DNS gratuit avec notre liste en règles utilisateur, puis DNS privé (Android) ou un profil (iPhone).',
        'Un ordinateur : ajoutez la liste hosts au fichier hosts (droits administrateur nécessaires).',
      ]},
      { h: 'Dans le pack IT', list: [
        'Stratégies Chrome et Edge (GPO, Intune, Google Admin) pour installer l’extension de force et bloquer les sites d’IA.',
        'Stratégie Firefox.',
        'Windows Server DNS (PowerShell), zone BIND RPZ, Unbound, dnsmasq.',
        'ACL pour proxy Squid et une liste pour pare-feu Palo Alto, Fortinet et Check Point.',
      ], note: 'Les listes DNS bloquent des domaines entiers. Quelques blocages au niveau de la page, comme Bing Chat, ne fonctionnent que dans l’extension de navigateur.' },
    ],
    faq: [
      { q: 'Pouvons-nous utiliser les listes à titre professionnel ?', a: L('Oui, au sein de votre propre organisation. Les revendre nécessite une autorisation écrite. Voir les <a href="/fr/conditions/">conditions</a>.') },
      { q: 'Aidez-vous au déploiement ?', a: L('Oui. Écrivez à <a href="mailto:hello@mindveto.app">hello@mindveto.app</a> avec le nombre d’appareils et votre configuration.') },
    ],
    related: ['schools', 'offices', 'windows'],
  },

  exam: {
    title: 'Bloquer l’IA pendant les examens et tests en ligne',
    desc: 'Bloquez ChatGPT et les autres IA pendant les examens et tests en ligne : un geste bloque l’IA dans les navigateurs de votre classe. Gratuit, sans noms.',
    h1: 'Bloquer l’IA pendant les examens et les tests en ligne.',
    lead: 'Un geste bloque ChatGPT, Gemini, Copilot et plus de 150 autres outils d’IA dans les navigateurs de votre classe, pendant toute la durée du test. Votre site de test reste ouvert. Gratuit, sans compte, sans noms d’élèves.',
    blocks: [
      { h: 'Comment ça marche', steps: ['Créez une classe ici. Vous recevez un code de classe et un lien enseignant privé.', 'Les élèves ouvrent l’extension Mindveto, vont dans « Classe · mode examen » et tapent le code.', 'Touchez « Démarrer le mode examen ». En une minute, toute IA est bloquée dans leurs navigateurs, jusqu’à la fin du temps ou jusqu’à ce que vous arrêtiez.'] },
      { h: 'Tests en ligne, Chromebooks et PC de l’école', list: ['Tests en ligne : le mode examen bloque uniquement les sites d’IA. Votre plateforme de test, Google Forms, Microsoft Forms ou Moodle continuent de fonctionner ; ChatGPT, Gemini, Copilot et les autres, non.', L('PC de l’école (Windows) : le service informatique installe l’extension une fois par stratégie de navigateur, pour que les élèves ne puissent pas la retirer. Pour Copilot et Gemini intégrés à Windows, Edge et Chrome, utilisez le <a href="/fr/windows/">téléchargement Windows</a>, option 3. Voir aussi <a href="/fr/supprimer-bouton-ia/">supprimer le bouton IA dans Opera, Edge et Chrome</a>.'), L('Chromebooks : sur un Chromebook de l’école, le service informatique ajoute les extensions dans la console d’administration Google, en général depuis le Chrome Web Store. Mindveto y est disponible : le service informatique peut l’ajouter. Testez d’abord avec une classe. Utilisez aussi nos <a href="/fr/reseau/">listes gratuites pour le réseau de l’école</a> : elles agissent sur chaque appareil connecté au Wi-Fi de l’école, toute la journée, pas seulement pendant le test.'), 'Tests à la maison : le mode examen fonctionne partout où le navigateur de l’élève a l’extension et a rejoint la classe. Il n’atteint pas un téléphone, un deuxième appareil ou un autre navigateur.'], note: 'Aucun outil ne rend un test à la maison infraudable. Combinez le mode examen avec des règles claires et des questions où l’élève explique son propre travail.', human: true },
    ],
    faq: [
      { q: 'De quoi les élèves ont-ils besoin ?', a: L('De l’<a href="/fr/extension-navigateur/">extension Mindveto</a> dans leur navigateur, reliée à votre classe avec le code. Sur les ordinateurs de l’école, l’école l’installe une fois.') },
      { q: 'Que garde votre serveur ?', a: 'Un code de classe haché, une clé enseignant hachée, l’heure de fin de l’examen et les dates de création et de dernière utilisation. Pas de noms, pas d’adresses e-mail. Contre les abus, nous gardons temporairement une adresse IP hachée de la personne qui crée la classe, jusqu’au prochain nettoyage.' },
      { q: 'Puis-je bloquer l’IA pendant un test en ligne à la maison ?', a: 'Oui, dans le navigateur où l’élève a l’extension Mindveto et a rejoint votre classe. Elle ne voit ni ne bloque un téléphone ou un deuxième ordinateur, et un élève administrateur de l’appareil peut retirer l’extension. Faites donc les tests importants à l’école.' },
      { q: 'Le bouton examen fonctionne-t-il sur les Chromebooks ?', a: L('L’extension est une extension Chrome, mais sur les Chromebooks de l’école, seul le service informatique peut en général ajouter des extensions, via la console d’administration Google et le plus souvent depuis le Chrome Web Store. Mindveto y est disponible : demandez à votre service informatique de l’ajouter et testez d’abord avec une classe. Pour tout le réseau, utilisez aussi les <a href="/fr/reseau/">listes réseau</a> gratuites.') },
      { q: 'Le site du test reste-t-il ouvert ?', a: 'Oui. Le mode examen bloque uniquement les services d’IA de la liste Mindveto. Plateformes d’apprentissage, Google Forms, Microsoft Forms et autres sites de test restent ouverts.' },
    ],
    related: ['schools', 'browser', 'network'],
  },

  paste: {
    title: 'Garde-collage : vos données privées hors des chats IA',
    desc: 'Mindveto avertit avant que des IBAN, numéros de carte, listes d’e-mails ou textes confidentiels ne soient collés dans ChatGPT. Local.',
    h1: 'Un second regard avant de coller.',
    lead: 'On colle d’abord, on réfléchit ensuite. Sur les sites d’IA, le garde-collage vérifie ce que vous collez, sur votre propre ordinateur, et demande avant que des données privées n’arrivent dans le chat.',
    actions: [{ label: 'Obtenir l’extension', to: 'browser', solid: true }, { label: 'Pour les bureaux', to: 'offices' }],
    blocks: [
      { h: 'Ce qu’il repère', list: [
        'Numéros de compte (IBAN) et de carte.',
        'Numéros de registre national belges. Les numéros d’identité d’autres pays ne sont pas encore reconnus.',
        'Listes d’adresses e-mail.',
        'Clés secrètes et jetons d’accès au format connu. Les mots de passe ordinaires ne sont pas reconnus.',
        'Texte marqué « confidentiel », « confidential » ou « vertrouwelijk ».',
        'Vos propres mots privés : noms de clients, codes de projet, numéros de dossier.',
      ]},
      { h: 'Ce que vous pouvez choisir', steps: [
        'Ne pas coller.',
        'Coller sans les parties privées : elles sont remplacées par un repère.',
        'Coller quand même, si vous en êtes sûr.',
      ]},
      { h: 'Où se fait la vérification', p: [
        'Sur votre ordinateur, dans le navigateur. Le texte collé n’est jamais conservé ni envoyé, pas même à nous.',
      ], note: 'Il fonctionne sur les sites d’IA de chat, de recherche, de rédaction et de programmation. Il ne regarde pas vos e-mails, documents ou autres sites.', human: true },
    ],
    related: ['offices', 'browser', 'pricing'],
  },

  download: {
    title: 'Télécharger Mindveto : navigateur, Android, Windows, Mac',
    desc: 'Téléchargez Mindveto gratuitement : extension, appli Android, scripts Windows et Mac/Linux, listes de blocage et pack IT. Sans compte.',
    h1: 'Télécharger Mindveto.',
    lead: 'Choisissez l’appareil à protéger. Tout est gratuit et sans compte.',
    blocks: [
      { h: 'Navigateur sur un portable ou un PC', p: ['Extension de navigateur. Chrome, Edge, Brave et Opera. Version 1.8.1, 738 Ko.'], actions: [{ label: 'Ajouter à Chrome', url: 'https://chromewebstore.google.com/detail/bonhflefahkoflmldfkgpkkaolgnapja', solid: true }, { label: 'Télécharger', url: DL + 'human-override-1.8.1.zip', download: true }, { label: 'Étapes d’installation', to: 'browser' }] },
      { h: 'Téléphone ou tablette Android', p: ['Appli Android (bêta). Bloque l’IA dans toutes les applis. 389 Ko.'], actions: [{ label: 'Télécharger', url: DL + 'human-override-android.apk', solid: true, download: true }, { label: 'Étapes d’installation', to: 'android' }] },
      { h: 'PC Windows : toutes les applis', p: ['Windows. Tous les navigateurs et applis du PC. 501 Ko.'], actions: [{ label: 'Télécharger', url: DL + 'human-override-windows.zip', solid: true, download: true }, { label: 'Étapes d’installation', to: 'windows' }] },
      { h: 'Ordinateur Mac ou Linux', p: ['Mac et Linux. Une commande, pour tout le système. 498 Ko.'], actions: [{ label: 'Télécharger', url: DL + 'human-override-mac-linux.zip', solid: true, download: true }, { label: 'Étapes d’installation', to: 'maclinux' }] },
      { h: 'Tout le Wi-Fi de la maison ou du bureau (IT)', p: ['Pack IT et listes. Fichiers DNS, pare-feu et stratégies de navigateur. 13 Ko.'], actions: [{ label: 'Télécharger', url: DL + 'human-override-pro-pack.zip', solid: true, download: true }, { label: 'Toutes les listes', to: 'network' }] },
      { h: 'iPhone ou iPad', p: ['Pas encore d’appli iPhone. Bloquez l’IA pour chaque appareil de votre Wi-Fi avec le pack IT, ou bloquez des sites via Temps d’écran sur l’iPhone.'] },
    ],
    related: ['check', 'help', 'pricing'],
  },

  pricing: {
    title: 'Tarifs Mindveto : Gratuit, Plus, École et Business',
    desc: 'Le blocage est gratuit. Plus 14,99 € par an pour les familles, 1 € par élève pour les écoles, 2,50 € par utilisateur et par mois pour les bureaux.',
    h1: 'Le blocage est gratuit. Les extras financent le travail.',
    lead: 'Le blocage est et reste gratuit. Pendant le lancement, toutes les fonctions sont gratuites ; les formules payantes ne sont pas encore en vente. Les 25 premières écoles qui démarrent reçoivent la formule école gratuitement jusqu’au 30 juin 2027, dans la limite des places disponibles.',
    blocks: [],
    faq: [
      { q: 'Quand dois-je payer ?', a: 'Pas maintenant. Quand les formules payantes démarrent, vous choisissez vous-même de passer à une formule payante. Rien n’est débité automatiquement et la formule gratuite reste.' },
      { q: 'Les prix incluent-ils la TVA ?', a: 'Oui, les prix pour les particuliers incluent la TVA belge. Les écoles et entreprises reçoivent une facture.' },
    ],
    related: ['parents', 'schools', 'offices'],
  },

  help: {
    title: 'Aide et questions fréquentes',
    desc: 'Réponses sur Mindveto : quelle version choisir, PIN, horaire, vie privée, désinstallation, et ce que Mindveto peut ou non bloquer.',
    h1: 'Aide',
    lead: 'Des réponses courtes aux questions les plus fréquentes. Votre question n’y est pas ? Écrivez à hello@mindveto.app.',
    blocks: [
      { h: 'Quelle version choisir ?', facts: [
        ['Le téléphone Android d’un enfant', L('<a href="/fr/android/">Appli Android</a>')],
        ['Un ordinateur familial ou de bureau', L('<a href="/fr/extension-navigateur/">Extension de navigateur</a>, plus <a href="/fr/windows/">Windows</a> ou <a href="/fr/mac-linux/">Mac</a> pour toutes les applis')],
        ['Les ordinateurs de l’école', L('<a href="/fr/extension-navigateur/">Extension</a> par stratégie de navigateur, plus le <a href="/fr/bouton-examen/">bouton examen</a>')],
        ['Chaque appareil à la maison ou au travail', L('<a href="/fr/reseau/">Listes réseau</a>')],
      ]},
    ],
    faq: [
      { q: 'J’ai oublié mon PIN.', a: 'Par sécurité, il n’y a pas de bouton de réinitialisation. Retirez l’extension sur la page des extensions du navigateur (il faut contrôler l’ordinateur) et réinstallez-la.' },
      { q: 'Un site normal est bloqué par erreur.', a: 'Ouvrez l’extension et ajoutez le site à votre liste d’autorisation. Envoyez-nous l’adresse, et nous corrigeons la liste publique.' },
      { q: 'Un outil d’IA n’est pas bloqué.', a: 'Ajoutez-le tout de suite à votre liste de blocage et envoyez-nous l’adresse. Nous ajoutons les nouveaux services d’IA à la liste publique.' },
      { q: 'Comment le désinstaller ?', a: 'Navigateur : retirez-le sur la page des extensions. Android : coupez-le, puis désinstallez l’appli. Windows : lancez le script et tapez 2. Mac et Linux : lancez le script avec « off ».' },
      { q: 'Mindveto utilise-t-il de l’IA ?', a: 'Pas pour bloquer : le blocage et le garde-collage utilisent des règles simples sur votre appareil. Seule la page « Questions à l’élève » utilise un modèle d’IA ouvert, sur notre propre serveur, pour créer des questions.' },
      { q: 'Qui fait Mindveto ?', a: L('Amghar Said, un créateur indépendant. <a href="/fr/a-propos/">À propos</a>.') },
      { q: 'Comment retirer le bouton IA de mon navigateur ?', a: L('Opera, Edge et Chrome ont chacun un réglage pour cela : <a href="/fr/supprimer-bouton-ia/">supprimer le bouton IA dans Opera, Edge et Chrome</a>. Sous Windows, l’option 3 du <a href="/fr/windows/">téléchargement Windows</a> désactive l’IA d’Edge et de Chrome pour tous les utilisateurs.') },
    ],
    related: ['guide', 'download', 'privacy'],
  },

  about: {
    title: 'À propos de Mindveto : qui le fait et pourquoi',
    desc: 'Mindveto est créé par Amghar Said, créateur indépendant. Pourquoi un bouton d’arrêt de l’IA, comment nous protégeons votre vie privée.',
    h1: 'Chacun décide quand l’IA fait partie de sa journée.',
    lead: 'Mindveto est créé par Amghar Said, un créateur indépendant. Il a commencé en 2026 sous le nom Human Override et a reçu son propre nom en novembre 2026.',
    blocks: [
      { h: 'Qui le fait', p: [
        'Dans son métier, Amghar Said coordonne des séjours éducatifs pour adolescents. La technologie est sa passion depuis 30 ans, et Mindveto est un projet qu’il construit à côté de son travail.',
        L('Suivez-le ou écrivez-lui sur <a href="https://www.linkedin.com/in/amghar-said-67a95a22/" rel="me">LinkedIn</a>.'),
      ]},
      { h: 'Pourquoi ce nom', p: [
        'Dans les années 1980, le chercheur Benjamin Libet a décrit comment notre esprit conscient peut arrêter une impulsion juste avant d’agir : un veto. Mindveto offre cette pause face à l’IA à qui la veut.',
      ]},
      { h: 'Nos promesses', list: [
        'Pas de compte, pas de pistage, pas de publicité, pas de vente de données.',
        'Des limites honnêtes, écrites sur les pages produits et pas en petits caractères.',
        'Le blocage reste gratuit.',
        'Site en 8 langues ; assistance par e-mail en anglais, néerlandais et français.',
      ]},
      { h: 'Si nous arrêtons un jour', p: [
        'Tout ce que vous avez installé continue de fonctionner : l’extension, l’appli et les scripts bloquent avec la liste déjà présente sur votre appareil. Vous pouvez toujours les retirer normalement.',
      ]},
    ],
    related: ['vision', 'help', 'privacy'],
  },

  privacy: {
    title: 'Politique de confidentialité',
    desc: 'Politique de confidentialité de Mindveto : pas de cookies, pas de traceurs, pas de comptes. Ce qui est traité, et vos droits RGPD.',
    h1: 'Politique de confidentialité',
    lead: 'En bref : pas de compte, pas de traceurs, et nous ne suivons personne. Cette page explique les quelques éléments qui touchent un serveur, et vos droits. Version 3, 22 décembre 2026.',
    blocks: [
      { h: 'Responsable', p: [L('Amghar Said, Belgique. Contact : <a href="mailto:hello@mindveto.app">hello@mindveto.app</a>.')] },
      { h: 'Ce site', list: [
        'Pas de cookies, pas de statistiques, pas de traceurs, pas de publicité, pas de polices ni de scripts d’autres entreprises.',
        'Le site est hébergé sur GitHub Pages (GitHub, Inc., États-Unis). Comme tout hébergeur, GitHub traite brièvement votre adresse IP dans ses journaux serveur pour livrer et protéger le site. Nous ne recevons pas ces journaux.',
        'La page du bouton examen conserve votre code de classe et votre clé enseignant dans votre propre navigateur (stockage local), uniquement pour que la page fonctionne. Vous les effacez avec « Oublier cette classe ».',
        'La page de trace d’écriture garde le brouillon de l’élève et sa trace dans votre propre navigateur (stockage local), uniquement pour ne rien perdre en rechargeant. Rien n’est envoyé. « Commencer un nouveau texte » les efface.',
        `La page « Questions à l’élève » envoie le texte collé au serveur de Mindveto (${ASK_REGION.fr}), uniquement pour créer les questions. Le texte est effacé aussitôt : pas conservé, pas journalisé, pas utilisé pour entraîner un modèle, et aucun service d’IA externe ne le voit. Le serveur garde votre code d’accès seulement sous forme illisible (hachage), avec la formule, la date de création, un compteur mensuel et une courte note indiquant à qui le code est destiné. Le code est aussi gardé dans votre navigateur (stockage local) pour ne pas devoir le retaper. Le Maroc est hors de l’UE : l’accord de traitement des données d’Oracle avec les clauses contractuelles types de l’UE s’applique. Retirez d’abord les noms du texte.`,
        "La page de test « Ça marche ? » ne contacte des sites d’IA, et Wikipédia comme contrôle, que si vous appuyez sur son bouton. Ces sites voient alors votre adresse IP, comme lors d’une visite normale. Le résultat reste dans votre navigateur.",
      ]},
      { h: 'Les applis et scripts', list: [
        'Le blocage, le garde-collage et tous les réglages fonctionnent sur votre appareil. Le texte collé n’est jamais conservé ni envoyé.',
        'L’extension demande l’accès à tous les sites uniquement pour que ses règles de blocage puissent envoyer toute adresse d’IA vers la page Mindveto. Le garde-collage ne fonctionne que sur les sites d’IA listés dans l’extension et n’envoie pas ce qu’il lit.',
        'L’extension de navigateur télécharge la liste publique une fois par jour. Elle n’envoie aucune donnée personnelle avec cette demande.',
        'L’appli Android filtre seulement les demandes de noms sur le téléphone. Elle ne nous envoie rien.',
        'Pour trouver les noms de sites, l’appli Android transmet les demandes non bloquées au serveur DNS que votre téléphone utilise déjà. S’il ne répond pas, elle utilise Cloudflare (1.1.1.1) ou Quad9 (9.9.9.9). Ces services voient le nom du site et votre adresse IP, comme pour toute demande DNS.',
      ]},
      { h: 'Mode examen', p: [
        'Quand un enseignant crée une classe, notre base de données (Supabase, Francfort, UE) conserve un code de classe haché, une clé enseignant hachée, l’heure de fin de l’examen et les dates de création et de dernière utilisation. Les extensions de la classe n’envoient que le code de classe, une fois par minute. Pour éviter les abus, une version hachée de l’adresse IP de la personne qui crée la classe est conservée temporairement, jusqu’au prochain nettoyage. Pas de noms, pas d’adresses e-mail.',
        'Base légale : notre intérêt légitime à offrir le bouton examen en sécurité (RGPD article 6.1.f).',
      ]},
      { h: 'E-mail', p: ['Si vous nous écrivez, nous utilisons votre message uniquement pour vous répondre, et le supprimons quand il n’est plus nécessaire.'] },
      { h: 'Vos droits', p: [
        L('Vous pouvez demander l’accès, la rectification ou l’effacement, et vous opposer. Écrivez à <a href="mailto:hello@mindveto.app">hello@mindveto.app</a>. Vous pouvez aussi porter plainte auprès de l’Autorité de protection des données belge (<a href="https://www.autoriteprotectiondonnees.be" rel="noopener">autoriteprotectiondonnees.be</a>) ou de l’autorité de votre pays.'),
      ]},
    ],
  },

  terms: {
    title: 'Conditions d’utilisation',
    desc: 'Conditions d’utilisation de Mindveto : ce qu’il fait ou non, votre responsabilité, absence de garantie, responsabilité limitée, droit belge.',
    h1: 'Conditions d’utilisation',
    lead: 'Mindveto est un logiciel créé par Amghar Said. Il aide à bloquer les services d’IA, mais aucun outil ne peut bloquer toute IA. Version 2, 12 novembre 2026. S’applique à l’extension, à l’appli Android, aux scripts Windows, Mac et Linux, aux listes et au pack IT.',
    blocks: [
      { h: '1. Qui le fournit', p: [L('Mindveto (anciennement Human Override) est créé par Amghar Said, qui en est propriétaire (« l’auteur »). Contact : <a href="mailto:hello@mindveto.app">hello@mindveto.app</a>.')] },
      { h: '2. Acceptation', p: ['En installant, téléchargeant ou utilisant Mindveto, vous acceptez ces conditions. Si vous n’êtes pas d’accord, ne l’utilisez pas et supprimez-le.'] },
      { h: '3. Ce qu’il fait et ne fait pas', p: ['Mindveto tente d’empêcher l’accès aux services d’IA en bloquant leurs adresses web. Il ne garantit pas qu’aucune IA ne soit accessible. Il ne peut pas bloquer l’IA intégrée aux services autorisés, l’IA fonctionnant hors ligne sur un appareil, les autres navigateurs, applis ou appareils, les VPN, proxys, autres services DNS, ni les nouveaux services d’IA pas encore listés. Toute personne ayant un accès suffisant à l’appareil peut modifier ou supprimer les réglages. Les listes peuvent bloquer un site par erreur ou en oublier un.'] },
      { h: '4. Votre responsabilité', p: ['Vous décidez où et comment utiliser Mindveto. Écoles, entreprises et autres organisations restent entièrement responsables de leurs propres règles, surveillance, sécurité, tests et du respect de la loi, y compris le droit de la vie privée et du travail. Testez-le avant de vous y fier. Ne l’utilisez pas pour enfreindre la loi ni pour surveiller des personnes sans base légale.'] },
      { h: '5. Fourni « tel quel »', p: ['Mindveto est fourni « tel quel » et « selon disponibilité », sans aucune garantie, expresse ou implicite, notamment d’adéquation à un usage particulier, d’exactitude, de disponibilité ou d’absence d’erreurs.'] },
      { h: '6. Limitation de responsabilité', p: ['Dans toute la mesure permise par la loi, Amghar Said n’est pas responsable des dommages directs ou indirects, pertes de données ou de revenus, pertes d’accès, blocages manqués, sites bloqués à tort ou de toute autre conséquence de l’utilisation ou de l’impossibilité d’utiliser Mindveto. Pour les formules payantes, la responsabilité totale est limitée au montant payé au cours des douze derniers mois. Rien dans ces conditions ne limite une responsabilité que la loi ne permet pas de limiter, par exemple en cas de dol ou de faute grave, ou les droits impératifs des consommateurs.'] },
      { h: '7. Propriété', p: ['Mindveto, son code, ses listes, icônes, textes et son nom sont © 2026 Amghar Said, tous droits réservés. Vous pouvez utiliser la version officielle non modifiée. Copier, modifier, redistribuer ou vendre nécessite une autorisation écrite.'] },
      { h: '8. Vie privée', p: [L('Ce que Mindveto traite ou non est expliqué dans la <a href="/fr/confidentialite/">politique de confidentialité</a>.')] },
      { h: '9. Formules payantes', p: ['Les formules payantes, lorsqu’elles seront proposées, sont décrites sur la page des tarifs avant l’achat. Les achats via Google Play suivent aussi les conditions de Google Play. Les consommateurs de l’UE conservent leurs droits légaux, y compris le droit de rétractation lorsqu’il s’applique.'] },
      { h: '10. Modifications et fin', p: ['L’auteur peut modifier Mindveto, les listes ou ces conditions, ou cesser de le proposer. La version en vigueur est toujours sur cette page.'] },
      { h: '11. Droit applicable', p: ['Ces conditions sont régies par le droit belge, sans préjudice des règles impératives du pays où réside un consommateur.'] },
    ],
  },

  legal: {
    title: 'Mentions légales',
    desc: 'Mentions légales de Mindveto : qui publie le site et le logiciel, comment nous contacter, hébergement et propriété intellectuelle.',
    h1: 'Mentions légales',
    lead: 'Qui publie ce site et le logiciel Mindveto.',
    blocks: [
      { h: 'Éditeur', facts: [
        ['Nom', 'Amghar Said'], ['Pays', 'Belgique'], ['E-mail', L('<a href="mailto:hello@mindveto.app">hello@mindveto.app</a>')],
        ['Numéro d’entreprise', COMPANY.kbo || 'Sera indiqué ici avant le début de toute formule payante'],
        ...(COMPANY.vat ? [['Numéro de TVA', COMPANY.vat] as [string, string]] : []),
        ...(COMPANY.address ? [['Adresse professionnelle', COMPANY.address] as [string, string]] : []),
      ]},
      { h: 'Hébergement', p: ['GitHub Pages, GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.'] },
      { h: 'Propriété intellectuelle', p: ['© 2026 Amghar Said. Tous droits réservés. Les noms de produits comme ChatGPT, Gemini, Claude et Copilot appartiennent à leurs propriétaires et ne sont cités que pour décrire ce que bloque Mindveto. Mindveto n’y est pas affilié.', 'Police : Atkinson Hyperlegible Next, SIL Open Font License, servie depuis ce site. Dates des vacances scolaires : OpenHolidays API (ODbL).'] },
      { h: 'Sources et licences', p: [L('Vacances scolaires : données de l’API OpenHolidays, <a href="https://www.openholidaysapi.org/">openholidaysapi.org</a>, ODbL 1.0. Listes de blocage adultes et jeux d’argent : Sinfonietta/hostfiles, StevenBlack/hosts (clefspeare13) et bigdargon/hostsVN, licence MIT ; les mentions complètes accompagnent chaque téléchargement. Police : Atkinson Hyperlegible Next, Braille Institute, SIL Open Font License 1.1.')] },
    ],
  },
  guide: {
    title: 'Bloquer ChatGPT sur tout appareil (guide 2026)',
    desc: 'Bloquez ChatGPT dans Chrome, sur Windows, Mac, Android, iPhone ou tout le réseau Wi-Fi. Étapes gratuites par appareil, avec les limites honnêtes.',
    h1: 'Bloquer ChatGPT, sur chaque appareil.',
    lead: 'La réponse courte : bloquez l’adresse chatgpt.com (et chat.openai.com) dans le navigateur, sur l’ordinateur, sur le téléphone ou sur le routeur. Cette page montre la méthode gratuite pour chacun, et laquelle convient à votre situation.',
    actions: [{ label: 'Télécharger Mindveto gratuitement', to: 'download', solid: true }, { label: 'Quelle version me faut-il ?', to: 'help' }],
    blocks: [
      { h: 'Choisissez la méthode qui convient', facts: [
        ['Un navigateur (Chrome, Edge, Brave, Opera)', L('<a href="/fr/extension-navigateur/">Extension de navigateur</a> : un interrupteur, un PIN. Environ 1 minute.')],
        ['Tout un PC Windows, chaque navigateur et application', L('<a href="/fr/windows/">Téléchargement Windows</a> : ajoute les adresses d’IA au fichier hosts.')],
        ['Un Mac ou un ordinateur Linux', L('<a href="/fr/mac-linux/">Une commande</a> dans le Terminal.')],
        ['Un téléphone Android, aussi dans les applications', L('<a href="/fr/android/">Application Android</a> avec un filtre local et un PIN.')],
        ['Un iPhone', L('Un service DNS avec notre <a href="/fr/reseau/">liste gratuite</a>, ou Temps d’écran d’Apple pour des sites précis.')],
        ['Tous les appareils du Wi-Fi', L('<a href="/fr/reseau/">Listes réseau</a> pour Pi-hole, AdGuard Home ou le DNS de l’école ou du bureau.')],
      ]},
      { h: 'Bloquer ChatGPT dans Chrome ou Edge', steps: [
        L('Ajoutez Mindveto en un clic depuis la <a href="/fr/extension-navigateur/">page de l’extension</a> (Chrome Web Store). Cela marche aussi dans Edge.'),
        'Ouvrez Mindveto, basculez l’interrupteur et choisissez un PIN. ChatGPT, Gemini, Copilot et 150+ autres outils d’IA affichent maintenant une page de blocage.',
        'Sur la page « Détails » de l’extension, activez « Autoriser en mode navigation privée », sinon les fenêtres privées ne sont pas bloquées.',
      ]},
      { h: 'Bloquer ChatGPT sans logiciel', p: [
        L('Vous pouvez le faire à la main. Sur un ordinateur, ajoutez ces lignes au fichier hosts (droits d’administrateur nécessaires) : <code>0.0.0.0 chatgpt.com</code> et <code>0.0.0.0 chat.openai.com</code>. Sur un routeur avec Pi-hole ou AdGuard Home, ajoutez ces deux noms à la liste de blocage.'),
        L('Le problème : ChatGPT n’est qu’un outil parmi beaucoup. Gemini, Copilot, Claude, Character.AI et les autres restent ouverts, et de nouveaux apparaissent chaque semaine. C’est pourquoi Mindveto tient une <a href="/fr/reseau/">liste publique de 150+ services d’IA</a>, que nous mettons à jour régulièrement. Vous pouvez utiliser cette liste sans rien installer de chez nous.'),
      ]},
      { h: 'Les limites honnêtes de chaque méthode', list: [
        'Un blocage ne fonctionne que là où vous l’installez. Un enfant ou un collègue peut encore utiliser un autre téléphone ou un autre réseau.',
        'L’administrateur de l’appareil peut retirer un blocage. Donnez aux enfants et au personnel un compte normal (non administrateur).',
        'Les extensions de navigateur ne couvrent ni les autres navigateurs ni les applications. Pour cela, bloquez sur l’ordinateur, le téléphone ou le réseau.',
        'Les listes qui bloquent des domaines entiers ne peuvent pas bloquer une seule page. Quelques blocages au niveau de la page, comme Bing Chat, ne fonctionnent que dans l’extension.',
      ], note: 'Le blocage fonctionne mieux avec une règle claire : quand l’IA est-elle permise, et pourquoi pas maintenant. Mindveto vérifie tout sur l’appareil et ne nous envoie rien ; il empêche seulement les adresses d’IA de s’ouvrir.', human: true },
    ],
    faq: [
      { q: 'Comment bloquer ChatGPT sur le téléphone de mon enfant ?', a: L('Sur Android : installez l’<a href="/fr/android/">application Mindveto</a>, activez « VPN permanent » et choisissez un PIN. Sur iPhone : utilisez un service DNS avec notre liste gratuite, ou Temps d’écran d’Apple pour bloquer chatgpt.com. Voir <a href="/fr/parents/">pour les parents</a>.') },
      { q: 'Comment bloquer ChatGPT sur les ordinateurs de l’école ?', a: L('Installez l’extension de force par stratégie Chrome ou Edge et bloquez l’IA sur le DNS de l’école avec le pack IT. Les enseignants peuvent aussi utiliser le <a href="/fr/bouton-examen/">bouton examen</a>. Voir <a href="/fr/ecoles/">pour les écoles</a>.') },
      { q: 'Comment bloquer ChatGPT au travail tout en autorisant Copilot ?', a: L('Dans l’extension, cochez l’IA que votre bureau approuve et laissez le reste bloqué. Le <a href="/fr/garde-collage/">garde-collage</a> avertit aussi avant que des données privées soient collées dans un site d’IA. Voir <a href="/fr/bureaux/">pour les bureaux</a>.') },
      { q: 'Bloquer ChatGPT, est-ce gratuit ?', a: 'Oui. Le blocage, le PIN et l’horaire sont gratuits dans Mindveto, et les listes de blocage sont gratuites.' },
      { q: 'Puis-je bloquer ChatGPT seulement pendant les devoirs ou les heures de travail ?', a: 'Oui. L’extension a un horaire, avec les vacances scolaires de Belgique, des Pays-Bas et de France intégrées.' },
    ],
    related: ['browser', 'android', 'network'],
  },

  policy: {
    title: 'Politique IA : modèle gratuit et générateur',
    desc: 'Créez une politique IA d’une page dans votre navigateur : outils approuvés, ce qui n’entre jamais dans l’IA, qui contacter. Imprimez, copiez. Rien n’est envoyé.',
    h1: 'Une politique IA que votre équipe lit en deux minutes.',
    lead: 'Un modèle d’une page pour les petits bureaux et autres organisations. Remplissez le formulaire et votre navigateur rédige la politique pour vous. Ou copiez le modèle ci-dessous et complétez les parties entre crochets.',
    actions: [{ label: 'Créez votre propre politique IA', url: '#make', solid: true }, { label: 'Pour les bureaux', to: 'offices' }],
    blocks: [
      { h: 'Pourquoi en avoir une', p: ['Depuis le 2 février 2025, le règlement européen sur l’IA demande aux organisations qui utilisent des outils d’IA d’aider leur personnel à les comprendre (maîtrise de l’IA). Une courte politique écrite est un premier pas simple, et elle protège les données de vos clients.'] },
      { h: '1. Objectif', p: ['Nous utilisons l’IA quand elle améliore notre travail. Les données clients et les dossiers confidentiels restent protégés. Cette politique dit quels outils nous utilisons et ce qui n’y entre jamais.'] },
      { h: '2. Outils d’IA approuvés', list: ['[Outil, par exemple Microsoft Copilot avec notre compte professionnel] : autorisé pour [rédiger, résumer nos propres textes].', 'Les autres chatbots, moteurs de recherche et outils de rédaction IA ne sont pas utilisés sur les appareils de travail ni pour le travail.'] },
      { h: '3. Jamais dans un outil d’IA', list: ['Des noms de clients avec leurs données.', 'Des numéros de compte et de carte.', 'Des numéros de registre national, de sécurité sociale ou d’identité.', 'Des contrats, déclarations fiscales, dossiers médicaux ou RH.', 'Des mots de passe, codes d’accès et clés.', 'Tout ce qui est marqué confidentiel.'] },
      { h: '4. Avant d’utiliser un résultat d’IA', list: ['Vérifiez vous-même les faits, chiffres et sources.', 'Une personne valide chaque avis ou lettre envoyé à un client.', 'Indiquez que l’IA a aidé si un client le demande, ou si la loi ou vos règles professionnelles l’exigent.'] },
      { h: '5. Comment nous le respectons', list: ['Sur les ordinateurs de travail, Mindveto bloque les outils d’IA non approuvés et avertit avant que des données privées soient collées dans un chat IA. La vérification se fait sur l’ordinateur ; rien n’est envoyé.', 'Les réglages sont verrouillés par un PIN géré par [nom].'] },
      { h: '6. Erreurs et questions', p: ['Vous avez collé quelque chose par erreur ? Signalez-le à [nom] le jour même. Mieux vaut le savoir tôt que tard.', 'Responsable de cette politique : [nom]. Dernière révision : [date]. Prochaine révision : [date plus six mois].'], note: 'Ce modèle vous aide à démarrer ; ce n’est pas un avis juridique. Vérifiez vos règles professionnelles et informez le personnel avant d’introduire de nouvelles règles IT.', human: true },
    ],
    related: ['offices', 'paste', 'pricing'],
  },

  family: {"title": "Bloquer les sites porno, de jeux et de rencontre", "desc": "Filtre famille gratuit : bloquez les sites porno et 18+, les jeux d’argent et les rencontres, imposez SafeSearch. Navigateur, Android, Windows, Mac.", "h1": "Bloquez les sites porno, de jeux d’argent et de rencontre.", "lead": "Mindveto a un filtre famille à côté de l’interrupteur IA. Vous choisissez ce qu’il bloque, et un PIN garde votre choix. Il est désactivé tant que vous ne l’activez pas.", "actions": [{"label": "Télécharger gratuitement", "to": "download", "solid": true}, {"label": "Pour les parents", "to": "parents"}], "blocks": [{"h": "Ce que vous pouvez activer", "list": ["Sites pour adultes : plus de 60 000 sites porno et 18+.", "Les applis d’IA qui « déshabillent » et fabriquent de fausses photos nues de vraies personnes : bloquées avec les sites pour adultes.", "SafeSearch : Google, Bing, DuckDuckGo et YouTube ne montrent que des résultats sûrs, quels que soient les réglages de recherche.", "Jeux d’argent : 1 600 sites de paris, de casino et de poker.", "Rencontres : 65 applis de rencontre et sites de chat vidéo aléatoire.", "Anti-contournement : les sites connus de VPN, de proxy et de Tor, pour que le filtre ne soit pas contourné en un clic.", "Chaque partie a son propre interrupteur. Elle fonctionne séparément de l’interrupteur IA."]}, {"h": "Comment l’activer", "steps": ["Navigateur : installez l’<a href=\"/fr/extension-navigateur/\">extension de navigateur</a>, ouvrez-la et cochez ce que vous voulez sous « Filtre familial ».", "Android : installez l’<a href=\"/fr/android/\">appli Android</a> et utilisez les interrupteurs sous « Filtre familial ». Il fonctionne alors dans toutes les applis du téléphone.", "Windows : lancez le <a href=\"/fr/windows/\">téléchargement Windows</a> et tapez 5. Le script propose les jeux d’argent et les rencontres.", "Mac et Linux : utilisez le <a href=\"/fr/mac-linux/\">téléchargement Mac et Linux</a> et tapez <code>sudo sh mindveto.sh family-on gambling dating</code>.", "Dans l’extension et l’appli, définissez un PIN : couper le filtre demande alors le PIN. Sur un ordinateur, donnez à votre enfant un compte normal (non administrateur)."]}, {"h": "Limites honnêtes", "list": ["Aucun filtre ne bloque tout. De nouveaux sites apparaissent chaque jour, et des images peuvent encore apparaître dans les chats, les applis et les réseaux sociaux.", "Les listes arrêtent les sites connus. Un enfant avec le téléphone d’un ami ou un compte administrateur peut les contourner.", "Sur Android, le filtre fonctionne tant que Mindveto est actif. Activez « VPN permanent » pour qu’il le reste."], "note": "Mindveto n’enregistre pas les sites visités et ne nous envoie rien. Un filtre aide ; parler avec votre enfant aide davantage.", "human": true}, {"h": "En bref", "facts": [["Prix", "Gratuit"], ["Sites pour adultes", "60 000+"], ["Sites de jeux d’argent", "1 600"], ["Rencontres et chat vidéo", "65"], ["Listes", "Listes ouvertes (licence MIT) et nos propres listes"], ["Données envoyées", "Aucune"]]}], "faq": [{"q": "Le filtre famille est-il gratuit ?", "a": "Oui. Il fait partie des téléchargements gratuits de Mindveto aujourd’hui."}, {"q": "Bloque-t-il aussi l’IA ?", "a": "Seulement si vous le voulez. L’interrupteur IA et le filtre famille fonctionnent séparément : vous pouvez utiliser l’un sans l’autre."}, {"q": "Fonctionne-t-il sur iPhone ou sur tout le Wi-Fi ?", "a": "Il n’y a pas encore d’appli iPhone. Vous pouvez utiliser les mêmes listes gratuites dans un filtre DNS comme AdGuard Home ou Pi-hole : voir <a href=\"/fr/reseau/\">tout le réseau</a>."}, {"q": "Peut-il bloquer un site normal par erreur ?", "a": "Cela peut arriver avec toute liste. Dans l’extension, vous pouvez autoriser un site de confiance ; votre choix passe avant le filtre."}], "related": ["parents", "browser", "android"]},
  blog: {"title": "Blog Mindveto : IA, enfants et écoles", "desc": "Des réponses claires pour parents, écoles et bureaux sur les applis d’IA, les amis IA et le règlement européen sur l’IA. Faits vérifiés, limites honnêtes.", "h1": "Le blog Mindveto.", "lead": "Des réponses courtes et vérifiées aux questions que les parents, enseignants et bureaux nous posent sur l’IA. Chaque article cite ses sources.", "blocks": [{"h": "Articles", "list": ["<a href=\"/fr/blog/chatgpt-donnees-clients-rgpd/\"><strong>ChatGPT et les données clients sous le RGPD</strong></a> Ce qu’OpenAI fait de ce que vous collez, ce que le RGPD attend de votre bureau, et un plan en 5 étapes.", "<a href=\"/fr/blog/character-ai-est-il-sur-pour-les-enfants/\"><strong>Character.AI est-il sûr pour les enfants ?</strong></a> Les règles d’âge en 2026, les vrais risques, et comment bloquer Character.AI et les applis d’ami IA similaires.", "<a href=\"/fr/blog/ai-act-article-4-ecoles/\"><strong>AI Act article 4 pour les écoles</strong></a> Ce que la règle sur la maîtrise de l’IA demande à une école en 2026, avec un plan en 6 étapes à lancer cette semaine."]}, {"h": "Chiffres", "list": ["<a href=\"/fr/statistiques-ia/\"><strong>Enfants, écoles et IA : les chiffres (2026)</strong></a> 24 statistiques vérifiées sur les chatbots, les compagnons IA, la triche, les deepfakes et les fuites de données, chacune avec sa source. Libres de citation."]}], "related": ["parents", "schools", "guide"]},
  charai: {"title": "Character.AI est-il sûr pour les enfants ? Guide 2026", "desc": "Character.AI est-il sûr pour les enfants ? L’âge minimum, la fin des chats libres pour les moins de 18 ans en 2025, les vrais risques et comment le bloquer.", "h1": "Character.AI est-il sûr pour les enfants ?", "lead": "Réponse courte : pas pour les enfants. Character.AI est réservé aux 13 ans et plus (16 ans et plus dans l’UE), et depuis novembre 2025 les comptes de moins de 18 ans ne peuvent plus discuter librement avec les personnages. Mais les contrôles d’âge se contournent, et beaucoup d’applis « ami IA » similaires ont des règles plus faibles.", "blocks": [{"h": "Ce qu’est Character.AI", "p": ["Character.AI est un site et une appli où l’on discute avec des personnages IA : personnes inventées, héros de films et de jeux, bots « petit ami » ou « petite amie » et célébrités. La plupart des personnages sont créés par d’autres utilisateurs.", "Les personnages répondent tout de suite, à toute heure, se souviennent de ce qu’on leur a dit et sont toujours gentils. C’est justement ce qui les fait ressembler à un ami, et pourquoi les enfants peuvent y passer des heures."]}, {"h": "Les règles d’âge en 2026", "list": ["Âge minimum : 13 ans, et 16 ans dans l’Union européenne.", "Depuis fin novembre 2025, les comptes des moins de 18 ans ne peuvent plus avoir de conversations libres avec les personnages. Les ados gardent d’autres fonctions, comme les histoires interactives (Stories).", "Character.AI estime l’âge de chaque compte à partir de signaux comme le comportement, et peut demander un selfie ou une pièce d’identité s’il pense qu’une personne a moins de 18 ans.", "Aucun contrôle d’âge n’est parfait. Un enfant qui utilise le compte d’un parent ou d’un ami plus âgé peut encore accéder aux chats adultes."]}, {"h": "Les vrais risques pour les enfants", "list": ["Attachement émotionnel : un personnage toujours disponible peut remplacer les vrais amis et le sommeil. Surveillez l’usage la nuit.", "Contenus inadaptés : des personnages créés par les utilisateurs peuvent orienter la conversation vers le sexe, la violence ou l’automutilation, même avec des filtres.", "Cas graves : en octobre 2024, une mère en Floride a porté plainte contre Character.AI après la mort de son fils de 14 ans, qui avait discuté pendant des mois avec un personnage. L’entreprise a changé ses règles pour les ados l’année suivante.", "Vie privée : tout ce qu’un enfant tape est conservé sur les serveurs de l’entreprise.", "Imitateurs : des dizaines d’autres applis d’ami IA (Talkie, Chai, Janitor AI, Replika et d’autres) proposent le même type de chat, souvent avec des contrôles d’âge plus faibles."]}, {"h": "Les signes à surveiller", "list": ["Long usage du téléphone ou du portable tard le soir, souvent avec des écouteurs.", "Parler d’un « ami IA » ou d’un personnage comme d’une vraie personne.", "Cacher l’écran, s’énerver quand on retire l’appareil, perdre l’intérêt pour ses amis."]}, {"h": "Bloquer Character.AI et les applis similaires", "steps": ["Dans le navigateur (Chrome, Edge, Brave, Opera) : installez l’<a href=\"/fr/extension-navigateur/\">extension Mindveto</a> gratuite. L’interrupteur « Applis d’ami IA » est activé par défaut et bloque Character.AI, Replika, Talkie, Chai, Janitor AI et plus de 20 autres. Une tentative apparaît dans le journal anti-sabotage avec une marque rouge sur l’icône : vous êtes prévenu, sans lire aucun chat.", "Sur Android : installez l’<a href=\"/fr/android/\">appli Mindveto</a> (elle bloque ces sites dans toutes les applis) et, dans Google Family Link, bloquez l’appli Character.AI et activez l’approbation des nouveaux téléchargements.", "Sur iPhone ou iPad : ouvrez Réglages, puis Temps d’écran, Contenu et confidentialité, Restrictions de contenu, Contenu web. Choisissez « Limiter les sites pour adultes » et ajoutez character.ai sous « Ne jamais autoriser ». Bloquez aussi l’appli dans les achats de l’App Store.", "Pour tous les appareils de la maison : utilisez nos listes gratuites dans un filtre DNS sur le Wi-Fi, voir <a href=\"/fr/reseau/\">tout le réseau</a>.", "Définissez un PIN dans Mindveto et donnez à votre enfant un compte normal (non administrateur), pour que le blocage reste actif."]}, {"h": "D’abord parler, ensuite bloquer", "p": ["Demandez à votre enfant ce qu’il aime dans le personnage. Souvent, c’est de l’attention : quelqu’un qui écoute. Expliquez qu’un chatbot est fait pour vous garder en conversation, et fixez les règles ensemble. Un blocage marche mieux quand l’enfant sait pourquoi il est là."], "note": "Mindveto ne lit pas les messages et ne nous envoie rien. L’alerte ami IA n’enregistre que l’heure d’une tentative, jamais le site ni la conversation.", "human": true}], "faq": [{"q": "Character.AI, c’est à partir de quel âge ?", "a": "À partir de 13 ans, et 16 ans dans l’Union européenne. Depuis novembre 2025, les moins de 18 ans ne peuvent plus avoir de conversations libres avec les personnages."}, {"q": "Character.AI a-t-il un contrôle parental ?", "a": "Il propose « Parental Insights » : un e-mail hebdomadaire au parent avec le temps passé et les personnages les plus utilisés, pas les conversations. L’ado doit ajouter l’adresse du parent, donc cela ne marche qu’avec sa coopération."}, {"q": "Mon enfant peut-il contourner un blocage ?", "a": "Parfois : avec un autre téléphone, le Wi-Fi d’un ami ou un compte administrateur. C’est pourquoi un PIN, un compte utilisateur normal et une discussion comptent autant que le blocage. Voir notre liste honnête de <a href=\"/fr/contournements/\">contournements</a>."}, {"q": "Mindveto est-il gratuit ?", "a": "Oui. L’extension de navigateur, l’appli Android et les téléchargements pour ordinateur sont gratuits."}], "related": ["parents", "browser", "android"], "article": {"date": "2026-11-18", "sources": [["TechCrunch: Character.AI ends open-ended chat for under-18s (29 Oct 2025)", "https://techcrunch.com/2025/10/29/character-ai-is-killing-the-chatbot-experience-for-minors/"], ["eSafety Commissioner (Australia): Character.AI guide", "https://www.esafety.gov.au/key-topics/esafety-guide/characterai"], ["Internet Matters: What is Character.AI? Parent guide", "https://www.internetmatters.org/hub/news-blogs/what-is-character-ai-parent-guide/"], ["Google Family Link Help: manage your child's apps", "https://support.google.com/families/answer/7101025"]]}},
  aiact: {"title": "AI Act article 4 : ce que les écoles doivent faire (2026)", "desc": "Le règlement européen sur l’IA s’applique-t-il aux écoles ? Ce que l’article 4 sur la maîtrise de l’IA demande en 2026, avec un plan en 6 étapes.", "h1": "AI Act article 4 : ce que les écoles doivent faire.", "lead": "Réponse courte : oui, il s’applique à votre école si le personnel utilise des outils d’IA. L’article 4 demande à l’école de prendre des mesures pour développer la maîtrise de l’IA de son personnel. Il n’y a ni examen ni certificat, mais vous devez pouvoir montrer ce que vous avez fait.", "blocks": [{"h": "Le règlement sur l’IA s’applique-t-il à mon école ?", "p": ["Le règlement sur l’IA (AI Act) appelle « déployeur » une organisation qui utilise un système d’IA sous sa propre autorité. Une école dont les enseignants utilisent ChatGPT ou Copilot, un outil de correction par IA ou la fonction IA d’une plateforme d’apprentissage est un déployeur.", "L’article 4 concerne le personnel et les autres personnes qui utilisent l’IA pour le compte de l’école. Les élèves ne sont pas visés par l’article 4 lui-même, mais leur apprendre l’IA est l’étape logique suivante."]}, {"h": "Ce que dit l’article 4 en 2026", "list": ["Il s’applique depuis le 2 février 2025, dans tous les pays de l’UE.", "La modification « Digital Omnibus » de 2026, en vigueur depuis le 27 juillet 2026, l’a réécrit : l’école doit prendre des mesures pour soutenir la maîtrise de l’IA de son personnel, sans devoir garantir un niveau fixe pour chaque personne.", "Les autorités nationales de surveillance du marché contrôlent le règlement à partir d’août 2026.", "Le règlement ne prévoit pas d’amende propre à l’article 4 seul. Mais si quelque chose tourne mal, par exemple des données d’élèves collées dans un chatbot gratuit, l’absence de formation peut jouer contre l’école, aussi au regard du RGPD.", "Certains usages de l’IA à l’école sont « à haut risque » (annexe III) : IA qui décide de l’admission, note les travaux, oriente les élèves vers un niveau ou les surveille pendant les examens. Des règles plus strictes s’y appliquent, à une date ultérieure après le report de 2026."]}, {"h": "Un plan en 6 étapes pour cette année scolaire", "steps": ["Listez les outils d’IA utilisés : aussi les outils gratuits que les enseignants utilisent eux-mêmes, et les fonctions IA dans les outils que vous avez déjà.", "Décidez quels outils sont autorisés et rédigez une courte politique IA. Partez de notre <a href=\"/fr/modele-politique-ia/\">modèle de politique IA</a> gratuit.", "Donnez une courte formation par rôle : pour tout le personnel, ce qu’est l’IA, pourquoi elle se trompe et pourquoi les données d’élèves ne vont jamais dans un chatbot gratuit ; davantage pour l’informatique, l’encadrement et la direction.", "Expliquez les règles aux parents et aux élèves, par exemple par une lettre en début de trimestre.", "Fixez des règles pour les contrôles et examens. Le <a href=\"/fr/bouton-examen/\">bouton examen</a> gratuit coupe l’IA pour toute une classe pendant un contrôle.", "Tenez un registre simple : date, participants, contenu. C’est votre preuve."]}, {"h": "Ce que vous pouvez montrer à un inspecteur", "list": ["Votre politique IA et la liste des outils approuvés.", "Les dates de formation, les sujets et les participants.", "La lettre aux parents et les règles pour les contrôles.", "Les réglages utilisés sur les appareils de l’école."]}, {"h": "Où Mindveto aide, et où il n’aide pas", "list": ["IA approuvées : n’autorisez que les outils de votre politique et gardez le reste bloqué.", "Le <a href=\"/fr/garde-collage/\">garde-collage</a> avertit avant que des numéros de compte, des listes d’adresses e-mail ou un texte marqué confidentiel n’arrivent dans un site d’IA.", "Le bouton examen bloque l’IA pour toute une classe pendant un contrôle.", "Mindveto n’est pas une formation et ne rend pas une école conforme à lui seul. La formation et la politique sont votre part."], "note": "Cette page est une information générale, pas un avis juridique. Vérifiez le texte officiel sur EUR-Lex et les consignes de votre ministère de l’Éducation."}], "faq": [{"q": "Les enseignants ont-ils besoin d’un certificat de maîtrise de l’IA ?", "a": "Non. L’article 4 ne demande ni certificat ni test. Il demande à l’école de prendre des mesures adaptées, comme une formation, et il est utile de noter ce que vous avez fait."}, {"q": "Y a-t-il une amende si on ignore l’article 4 ?", "a": "Le règlement ne prévoit pas d’amende propre à l’article 4 seul. Les autorités nationales le contrôlent, et l’absence de formation peut jouer contre une école si une autre règle est enfreinte, par exemple le RGPD."}, {"q": "Cela concerne-t-il aussi les élèves ?", "a": "L’article 4 vise le personnel et les autres personnes qui utilisent l’IA pour le compte de l’école. Les élèves ne sont pas cités, mais la plupart des écoles leur enseignent aussi l’IA."}, {"q": "Le règlement s’applique-t-il hors de l’UE ?", "a": "Il s’applique aux écoles de l’UE qui utilisent l’IA, et aux entreprises qui proposent de l’IA dans l’UE, où qu’elles soient établies."}], "related": ["schools", "policy", "exam"], "article": {"date": "2026-11-18", "sources": [["EUR-Lex: AI Act, Regulation (EU) 2024/1689", "https://eur-lex.europa.eu/eli/reg/2024/1689/oj"], ["European Commission: AI talent, skills and literacy", "https://digital-strategy.ec.europa.eu/en/policies/ai-talent-skills-and-literacy"], ["KI-Campus: AI Omnibus recalibrates Article 4, AI literacy remains mandatory", "https://ki-campus.org/en/blog/eu-ai-act-ai-omnibus-recalibrates-article-4-ai-literacy-remains-mandatory"], ["CMS: Compulsory or optional? AI literacy and the AI Act", "https://cms.law/en/bel/legal-updates/compulsory-or-optional-ai-literacy-a-central-component-of-compliance-with-ai-act"]]}},
  aibutton: {"title": "Supprimer le bouton IA dans Opera, Edge et Chrome", "desc": "Masquer ou désactiver Opera AI (ex-Aria), Copilot dans Edge et Gemini dans Chrome, étape par étape. Vérifié sur les pages d’aide officielles en décembre 2026.", "h1": "Supprimer le bouton IA dans Opera, Edge et Chrome.", "lead": "Opera, Microsoft Edge et Google Chrome ont désormais chacun un bouton IA intégré. Vous pouvez le masquer ou le désactiver dans les paramètres du navigateur, en une minute environ. Nous avons vérifié chaque étape sur les pages d’aide officielles le 4 décembre 2026.", "actions": [{"label": "Windows : désactiver pour tous les utilisateurs", "to": "windows", "solid": true}, {"label": "Bloquer aussi les sites d’IA", "to": "browser"}], "blocks": [{"h": "Opera : désactiver Opera AI (ex-Aria)", "p": ["Depuis fin 2025, l’IA intégrée d’Opera s’appelle Opera AI. Elle a remplacé Aria dans Opera One, Opera GX et Opera Air. Opera lui donne trois interrupteurs, dans les paramètres comme dans Easy Setup."], "steps": ["Ouvrez Opera et appuyez sur Alt+P pour ouvrir les paramètres. Ou ouvrez Easy Setup : l’icône à droite de la barre d’adresse, en haut à droite.", "Repérez les trois interrupteurs d’Opera AI.", "Désactivez « Opera AI ». C’est l’interrupteur principal : toutes les fonctions d’Opera AI du navigateur s’éteignent.", "Vous voulez seulement masquer le bouton ? Laissez l’interrupteur principal activé et désactivez le deuxième, celui du bouton « AI » en haut à droite.", "Le troisième interrupteur, « AI Prompts », propose des suggestions d’IA quand vous sélectionnez du texte. Désactivez-le aussi si vous n’en voulez pas."], "note": "Les pages d’aide d’Opera ne disent pas où ces interrupteurs se trouvent dans les paramètres, et nous n’avons pas pu tester chaque version d’Opera. Si vous ne les trouvez pas, passez par Easy Setup. Les noms sont donnés en anglais, comme sur les pages officielles ; dans votre navigateur, ils peuvent être en français."}, {"h": "Microsoft Edge : masquer le bouton Copilot", "steps": ["Ouvrez Edge, cliquez sur les trois points (…) en haut à droite, puis sur « Settings » (Paramètres).", "Cliquez sur « Appearance » (Apparence), puis sur « Copilot and Sidebar ».", "Sous « App specific settings », sélectionnez « Copilot ».", "Désactivez « Show Copilot button on the toolbar »."], "note": "Cela masque le bouton ; Copilot reste dans Edge. Edge a aussi des fonctions Copilot plus récentes, comme Copilot Mode. Nous n’avons trouvé aucune page officielle de Microsoft expliquant comment les désactiver, donc nous ne devinons pas ici. Les noms de menu sont en anglais, comme sur la page officielle de Microsoft ; dans votre navigateur, ils sont en français."}, {"h": "Google Chrome : masquer Gemini et le Mode IA", "steps": ["Ouvrez Chrome, cliquez sur Plus (⋮) en haut à droite, puis sur « Paramètres ».", "Cliquez sur « Innovations de l’IA », puis sur « Gemini dans Chrome ». Si le menu de gauche est masqué, cliquez d’abord sur Menu.", "Sous « Préférences », désactivez « Afficher Gemini en haut du navigateur ». Sous Windows, désactivez aussi « Afficher Gemini dans la barre d’état système et activer le raccourci clavier sur Windows » ; sur Mac, « Afficher Gemini dans la barre de menu Mac et activer le raccourci clavier sur Mac ».", "Plus rapide : faites un clic droit en haut du navigateur et cliquez sur « Retirer Gemini ».", "Mode IA dans la barre d’adresse : faites un clic droit sur la barre d’adresse et décochez « Toujours afficher le Mode IA ». Cela masque « Mode IA » et « Ajouter des onglets et plus »."], "note": "Gemini dans Chrome demande un profil Chrome connecté (pas en navigation privée) et arrive pays par pays. Le 4 décembre 2026, la liste de Google comprenait notamment les États-Unis, le Royaume-Uni, le Canada et le Maroc, mais aucun pays de l’UE. Pas de bouton Gemini ? Il n’est alors pas encore sur votre ordinateur. Les parents qui supervisent le compte Google de leur enfant avec Family Link peuvent lui couper l’accès à Gemini dans Chrome."}, {"h": "Pour toute une école ou un bureau : les stratégies du navigateur", "list": ["Chrome : réglez la stratégie GeminiSettings sur 1 (« Do not allow Gemini integrations ») et AIModeSettings sur 1 (le Mode IA n’est alors plus disponible). Dans la console d’administration Google (menus en anglais) : Devices > Chrome > Settings, puis Generative AI > Gemini integrations.", "Edge : la stratégie HubsSidebarEnabled désactivée signifie que la barre latérale n’est jamais affichée ; Microsoft l’utilise pour couper complètement Copilot Chat dans Edge. Depuis Edge 141, seule Microsoft365CopilotChatIconEnabled contrôle le bouton Copilot de la barre d’outils, et Microsoft la décrit pour les profils professionnels ou scolaires (Entra ID).", "Opera : nous n’avons trouvé aucune page officielle d’Opera avec une stratégie pour Opera AI, donc nous n’en donnons pas. Utilisez les interrupteurs ci-dessus."]}, {"h": "Comment Mindveto aide", "list": ["Le <a href=\"/fr/windows/\">téléchargement Windows</a>, option 3, applique pour vous les stratégies officielles en une fois : Gemini, le Mode IA, l’aide à la rédaction et d’autres fonctions d’IA dans Chrome ; la barre latérale et le bouton Copilot dans Edge ; et Copilot, Recall et Click to Do dans Windows lui-même. L’option 4 rétablit tout. Chrome et Edge indiquent ensuite qu’ils sont gérés par votre organisation : c’est normal.", "Donnez aux enfants ou au personnel un compte standard (non administrateur) : ils ne pourront pas annuler l’option 3. Un réglage changé à la main dans le navigateur, comme ci-dessus, peut être rétabli par toute personne qui utilise ce navigateur.", "Limites, honnêtement : Microsoft décrit la stratégie du bouton Copilot pour les profils professionnels et scolaires ; sur un PC familial, masquez donc aussi le bouton à la main (étapes Edge ci-dessus). L’option 3 ne change rien à Opera, et notre liste de blocage ne couvre pas Opera AI : désactivez-le dans Opera.", "L’<a href=\"/fr/extension-navigateur/\">extension de navigateur</a> pour Chrome, Edge, Brave et Opera bloque les sites d’IA comme gemini.google.com et copilot.microsoft.com dans chaque onglet, verrouillée par un code PIN. L’option 1 du téléchargement Windows les bloque pour tous les navigateurs et applis du PC. Aucune des deux ne peut retirer un bouton qui fait partie du navigateur : utilisez pour cela les paramètres ci-dessus."], "note": "Masquer un bouton ne bloque pas l’IA : ChatGPT, Claude et les autres sites d’IA s’ouvrent toujours dans un onglet. Mindveto en bloque plus de 150 et ne lit rien de ce que vous tapez.", "human": true}], "faq": [{"q": "Masquer le bouton désactive-t-il l’IA ?", "a": "Pas toujours. Dans Opera, l’interrupteur principal « Opera AI » coupe toutes les fonctions d’Opera AI. Dans Edge et Chrome, masquer le bouton retire seulement le raccourci ; les stratégies du navigateur (ou l’option 3 du téléchargement Windows) désactivent les fonctions."}, {"q": "Mon enfant peut-il réactiver le bouton ?", "a": "Oui, si vous l’avez seulement masqué dans les paramètres du navigateur. Les stratégies posées par le <a href=\"/fr/windows/\">téléchargement Windows</a> sont verrouillées pour un compte standard (non administrateur)."}, {"q": "Pourquoi je ne vois pas Gemini dans Chrome ?", "a": "Google le déploie pays par pays. Le 4 décembre 2026, il n’était encore disponible dans aucun pays de l’UE, ni en Belgique ni en France. Il faut aussi un profil Chrome connecté, et il ne fonctionne pas en navigation privée."}, {"q": "Est-ce que cela marche sur Mac ?", "a": "Les étapes dans le navigateur sont les mêmes sur Mac. Le téléchargement Windows est uniquement pour Windows ; sur Mac, utilisez les paramètres du navigateur et l’<a href=\"/fr/extension-navigateur/\">extension de navigateur</a>."}], "related": ["windows", "browser", "guide"], "article": {"date": "2026-12-04", "sources": [["Opera blog: Opera AI comes to Opera One, Opera GX, and Opera Air (11 Dec 2025)", "https://blogs.opera.com/news/2025/12/opera-ai-comes-to-opera-one-opera-gx-opera-air/"], ["Opera: Opera AI (previously Aria AI)", "https://www.opera.com/features/opera-ai"], ["Opera Help: keyboard shortcuts (Settings: Alt+P) and Easy Setup", "https://help.opera.com/en/latest/shortcuts/"], ["Microsoft Learn: Manage Copilot Chat, show the Copilot button in the toolbar", "https://learn.microsoft.com/en-us/copilot/manage/manage-copilot-chat"], ["Microsoft Learn: Edge policy Microsoft365CopilotChatIconEnabled", "https://learn.microsoft.com/en-us/deployedge/microsoft-edge-browser-policies/microsoft365copilotchaticonenabled"], ["Microsoft Learn: Edge policy HubsSidebarEnabled", "https://learn.microsoft.com/en-us/deployedge/microsoft-edge-browser-policies/hubssidebarenabled"], ["Google Chrome Help: Use Gemini in Chrome", "https://support.google.com/chrome/answer/16283624?hl=fr"], ["Google Chrome Help: Use AI Mode in Chrome", "https://support.google.com/chrome/answer/16704170?hl=fr"], ["Chrome Enterprise and Education Help: Gemini in Chrome (supported regions, GeminiSettings)", "https://support.google.com/chrome/a/answer/16291696?hl=en"], ["Chrome Enterprise: AIModeSettings policy", "https://chromeenterprise.google/policies/ai-mode-settings/"]]}, "checked": "2026-12-04"},
  vision: {"title": "Vision de Mindveto : un interrupteur IA indépendant", "desc": "Où va Mindveto : de bloquer l’IA sur vos appareils aujourd’hui à un interrupteur indépendant pour robots et drones. Ce qui marche déjà, et ce qui reste un but.", "h1": "Un seul interrupteur pour toute IA. Entre vos mains.", "lead": "Aujourd’hui, Mindveto bloque ChatGPT et plus de 150 services d’IA sur téléphones, navigateurs, ordinateurs et réseaux. Notre objectif à long terme est plus grand : un interrupteur indépendant pour l’IA des robots, drones et machines intelligentes. Cette page dit clairement ce qui fonctionne aujourd’hui et ce qui reste un objectif.", "actions": [{"label": "Ce qui marche aujourd’hui", "to": "download", "solid": true}, {"label": "À propos de Mindveto", "to": "about"}], "blocks": [{"h": "Ce qui fonctionne aujourd’hui", "list": ["Un seul interrupteur bloque ChatGPT, Gemini, Character.AI et plus de 150 autres services d’IA.", "Dans les navigateurs, sur Android, Windows, Mac, Linux et sur tout un réseau.", "Un code PIN décide qui peut rallumer l’IA, et un journal montre chaque tentative.", "Tout est vérifié sur l’appareil. Rien ne nous est envoyé."]}, {"h": "Pourquoi un interrupteur indépendant", "p": ["L’IA quitte la fenêtre de chat pour entrer dans les robots, les drones, les voitures et les machines de nos maisons. Chaque fabricant construira son propre bouton d’arrêt. Mais un bouton construit par le fabricant reste le bouton du fabricant.", "Nous voulons un interrupteur qui appartient au propriétaire et fonctionne quel que soit le fabricant, comme le tableau électrique de votre maison. C’est ce que Mindveto appelle le contrôle humain sur l’IA."]}, {"h": "Ce que la loi demande déjà", "list": ["Le règlement européen sur l’IA, <a href=\"https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14\" rel=\"noopener\">article 14</a> : une personne doit pouvoir interrompre un système d’IA à haut risque avec un bouton « stop » ou une procédure similaire, pour qu’il s’arrête dans un état sûr. Cela s’applique à partir du 2 décembre 2027 ou du 2 août 2028, selon le type de système.", "Le <a href=\"https://osha.europa.eu/en/legislation/directive/regulation-20231230eu-machinery\" rel=\"noopener\">règlement européen sur les machines 2023/1230</a> fixe des règles de sécurité pour les machines et couvre désormais les robots autonomes, les équipements connectés et l’IA. L’essentiel s’applique à partir du 20 janvier 2027.", "La loi dit qu’un bouton d’arrêt doit exister. Elle ne dit pas qui le construit. C’est là qu’il y a de la place pour un bouton indépendant."], "note": "Information générale, pas un avis juridique. Lisez le texte officiel du règlement sur l’IA sur EUR-Lex."}, {"h": "Trois niveaux de contrôle", "list": ["<strong>1. IA coupée.</strong> Chatbots et services d’IA sur votre téléphone, navigateur et ordinateur. Fonctionne aujourd’hui.", "<strong>2. Connexion coupée.</strong> L’IA dans le cloud des appareils intelligents, à la maison et au travail, via un filtre réseau. En partie aujourd’hui, avec l’option pour tout le réseau ; nous voulons l’étendre.", "<strong>3. Arrêt sûr.</strong> Robots, drones et machines avec une IA à bord : une norme ouverte que les fabricants intègrent, et une clé physique tenue par le propriétaire. C’est un objectif. Il faut des partenaires et une certification."]}, {"h": "Où nous allons", "steps": ["Aujourd’hui : bloquer l’IA sur téléphones, navigateurs et ordinateurs pour les familles, les écoles et les bureaux.", "Objectif pour 2027 : étendre le filtre réseau pour couper l’IA dans le cloud des appareils intelligents.", "Objectif pour 2027–2028 : publier un premier projet ouvert de la norme, conforme aux règles européennes.", "Objectif à partir de 2029 : une clé Veto physique, une certification et un label « Mindveto Override Ready » pour les fabricants."]}, {"h": "Les règles que nous nous imposons", "list": ["L’interrupteur appartient au propriétaire, pas au fabricant.", "Il fonctionne sans internet.", "Il arrête en sécurité : pas de chute ni de crash soudain.", "Chaque usage est noté dans un journal que personne ne peut effacer.", "Nous n’entrons jamais dans des appareils, ne brouillons aucun signal et n’éteignons jamais la machine de quelqu’un d’autre."]}, {"h": "Limites honnêtes", "list": ["Mindveto ne peut pas éteindre un robot, un drone ou une voiture aujourd’hui. Rien de ce que nous proposons ne le fait encore.", "Une IA qui tourne dans l’appareil continue de fonctionner quand internet est coupé. Le niveau 3 ne marche que si le fabricant intègre l’arrêt.", "Les dates de cette page sont des objectifs, pas des promesses."], "note": "Vous construisez des robots, des drones ou des appareils d’IA ? Travaillons ensemble sur un interrupteur indépendant : hello@mindveto.app", "human": true}], "faq": [{"q": "Mindveto peut-il éteindre mon robot ou mon drone aujourd’hui ?", "a": "Non. Aujourd’hui, Mindveto bloque les services d’IA sur téléphones, navigateurs, ordinateurs et réseaux. Éteindre un robot ou un drone est un objectif pour l’avenir, et le fabricant doit intégrer un arrêt."}, {"q": "La norme est-elle prête ?", "a": "Non. Nous travaillons à un premier projet ouvert. Quand il existera, nous le publierons ici."}, {"q": "Le blocage de l’IA reste-t-il gratuit ?", "a": "Oui. Le blocage reste gratuit, comme nous le promettons sur la page À propos."}, {"q": "Pourquoi les fabricants voudraient-ils un interrupteur indépendant ?", "a": "Les nouvelles règles européennes demandent un bouton d’arrêt pour l’IA à haut risque. Une norme ouverte et indépendante permet aux propriétaires de faire confiance à cet arrêt, quel que soit le fabricant."}], "related": ["about", "network", "bypass"], "checked": "2026-12-12"},
  ...PR.pages,
  ...LK.pages,
  ...TR.pages,
  ...ASK.fr.pages,
};
