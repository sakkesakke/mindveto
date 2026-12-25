import type { Home, Page } from './types';
import { DL } from './routes';
import { COMPANY } from './company';
import { P as PR } from './protect/es';
import { LK } from './linkable/es';
import { TR } from './trace/es';
import { ASK, ASK_REGION } from './ask';

// Internal links are written with the English paths; localize.ts rewrites them to /es/ paths at build time.
export const home: Home = {
  title: 'Mindveto: bloquea ChatGPT y más de 150 IA con un interruptor',
  desc: 'Bloquea ChatGPT, Gemini, Copilot y más de 150 herramientas de IA en navegadores, Android, Windows, Mac y redes. PIN, botón de examen. Gratis, sin rastreo.',
  h1: 'Bloquea ChatGPT y más de 150 herramientas de IA.',
  motto: 'Tu mente tiene la última palabra.', trust: 'Gratis. Sin cuenta, sin rastreo. Hecho por Amghar Said.', mockOn: 'El chat de IA está abierto', mockOff: 'Bloqueado por Mindveto',
  lead: 'Para padres, escuelas y oficinas. Mindveto funciona en un navegador, un teléfono, un ordenador o toda una red, y un PIN decide quién puede volver a encender la IA.',
  switchOn: 'IA', switchOff: 'Veto', switchLabel: 'Pruébalo: apaga la IA en esta página',
  statusOn: 'IA permitida. Pulsa el interruptor.', statusOff: 'Veto. Más de 150 servicios de IA bloqueados.',
  how: 'Cómo funciona',
  doorsH: 'Para quién es',
  doors: [
    { key: 'parents', who: 'Padres', why: 'Compañeros de IA a medianoche, deberes escritos por un chatbot. Bloquéalo en el PC familiar y en el móvil de tu hijo. Nuevo: un filtro familiar gratis para sitios porno, de apuestas y de citas.', go: 'Para padres' },
    { key: 'schools', who: 'Escuelas', why: 'Un botón de examen para docentes, y archivos que IT puede instalar hoy en cada ordenador del centro.', go: 'Para escuelas' },
    { key: 'offices', who: 'Oficinas', why: 'Mantén expedientes, IBAN y contratos fuera de los chatbots públicos. Permite solo la IA que tu empresa aprueba.', go: 'Para oficinas' },
  ],
  productsH: 'Una idea, siete herramientas',
  productsLead: 'Elige lo que encaja con el dispositivo. Hoy todo es gratis.',
  proofH: 'Qué sale de tu dispositivo',
  proofP: 'El bloqueo y la guardia de pegado funcionan en el propio dispositivo. No queremos tus datos de navegación, así que nunca se nos envían.',
  ledger: [
    ['Nada', 'Las páginas que visitas, lo que escribes, lo que pegas.', true],
    ['Nada', 'Tu nombre, tu correo o una cuenta. No hay cuenta.', true],
    ['Una vez al día', 'La extensión descarga la lista pública de direcciones de IA. No envía ajustes ni datos de navegación. Como en cualquier descarga, el servidor ve tu dirección IP.', false],
    ['Solo si te unes', 'En modo examen, el código de clase se envía una vez por minuto para saber si el examen está activo. Sin nombres.', false],
  ],
  limitsH: 'Límites honestos',
  limits: [
    'Funciona en el navegador, teléfono, ordenador o red donde lo instalas. Un niño aún puede usar el móvil de un amigo.',
    'Quien controla todo el dispositivo puede quitarlo. Usa una cuenta normal (sin administrador) para niños y personal.',
    'Cada semana aparecen nuevas IA. Actualizamos la lista con regularidad, pero una nueva puede colarse hasta que se añada.',
  ],
  priceH: 'Gratis para empezar',
  priceP: 'Bloquear sigue siendo gratis para todos. Las primeras 25 escuelas que empiecen tienen el plan escolar gratis hasta el 30 de junio de 2027, mientras queden plazas.',
  priceGo: 'Ver los planes',
};

const L = (s: string) => s;

export const pages: Record<string, Page> = {
  check: {"title": "¿Funciona Mindveto? Prueba el bloqueo de IA", "desc": "Comprueba en segundos si ChatGPT, Gemini, Claude y otros sitios de IA están de verdad bloqueados en este dispositivo. Gratis, sin cuenta, sin enviarnos nada.", "h1": "¿Funciona? Pruébalo aquí.", "lead": "Abre esta página en el dispositivo que quieres comprobar, pulsa el botón y mira para cada sitio de IA si está bloqueado. Prueba en cada dispositivo y navegador.", "blocks": [{"h": "Qué comprueba la prueba", "list": ["Ocho sitios de IA conocidos, uno por uno.", "Bloqueado significa que Mindveto (o tu filtro de red) detuvo la conexión en este dispositivo.", "Abierto significa que ahora se puede llegar al sitio de IA desde aquí."]}, {"h": "Si un sitio está abierto", "list": ["¿Está Mindveto activado? En el navegador, haz clic en el icono de Mindveto.", "¿Lo pausa ahora el horario? Entonces la IA está permitida a propósito.", "¿Aprobaste esa IA en los ajustes? La IA aprobada sigue abierta.", "¿Estás en otro navegador o en una ventana privada? Cada navegador necesita su propia extensión."], "note": "La prueba solo muestra este dispositivo, este navegador y este momento. Repítela en el móvil o portátil de tu hijo.", "human": true}], "faq": [{"q": "¿La prueba envía mis datos a Mindveto?", "a": "No. La página solo intenta llegar a los sitios de IA desde tu propio dispositivo. No se nos envía nada del resultado."}, {"q": "¿Por qué un sitio dice «Sin respuesta»?", "a": "El sitio no respondió en seis segundos. Puede ser una conexión lenta o un bloqueo que espera en lugar de rechazar. Vuelve a intentarlo."}], "related": ["bypass", "download", "help"]},
  bypass: {"title": "Cómo se saltan los niños los bloqueadores de IA", "desc": "Los trucos de los niños para saltarse los bloqueadores de IA y, para cada uno: si Mindveto lo para, qué ajustar y qué no para ningún filtro.", "h1": "Trucos para saltarlo, con honestidad.", "lead": "Los niños lo intentan. Aquí está lo que Mindveto para solo, lo que para cuando lo ajustas y lo que ningún filtro para. Léelo antes de confiar en un bloqueador.", "actions": [{"label": "¿Funciona? Pruébalo", "to": "check", "solid": true}], "blocks": [{"h": "Mindveto para estos", "list": ["Escribir la dirección de otro sitio de IA: más de 150 sitios de IA y sus subsitios están bloqueados.", "Abrir un sitio de IA a través de Google Translate: esas copias también están bloqueadas.", "Usar el «Modo IA» de la búsqueda de Google: bloqueado.", "Apagar Mindveto o cambiar ajustes: hace falta el PIN, y el intento queda en el registro de manipulación.", "Adivinar el PIN: tras 5 intentos fallidos se bloquea un rato, y queda registrado."]}, {"h": "Parados cuando lo ajustas", "list": ["Sitios de VPN y proxy: activa «Bloquear sitios de VPN, proxy y DNS seguro» en el filtro familiar.", "Una ventana privada (incógnito): en Chrome o Edge, abre los detalles de la extensión y permítela en ventanas privadas.", "Otro navegador en el mismo ordenador: instala también allí la extensión, o usa la descarga para Windows o Mac, que funciona en todos los navegadores y apps.", "Quitar la extensión: usa la descarga para Windows o Mac y da a tu hijo una cuenta normal (no administrador), para que no pueda deshacerlo.", "Apagar la app de Android: activa «VPN siempre activa» y «Bloquear conexiones sin VPN» en los ajustes de Android. La app también te avisa.", "Cambiar la hora para escapar del horario: una cuenta normal (no administrador) no puede cambiar la hora del ordenador."]}, {"h": "Ningún filtro para estos", "list": ["Datos móviles o el punto de acceso de un amigo: un filtro wifi se queda en la puerta de casa. Las versiones de navegador, móvil y ordenador funcionan en cualquier red.", "El móvil de un amigo o un ordenador del colegio: ningún filtro de casa llega allí.", "La IA integrada en apps como Snapchat o WhatsApp: suele funcionar en los servidores de la propia app, así que bloquearla rompería la app. Desactívala en los ajustes de la app si se puede.", "Un iPhone: aún no hay app de Mindveto para iPhone. Usa Tiempo de uso en el iPhone o bloquea la IA en todo el wifi."], "note": "Ningún bloqueador sustituye una conversación. Explica a tu hijo por qué existe la regla y cuándo la IA está bien.", "human": true}], "related": ["check", "family", "parents"]},
  parents: {
    title: 'Bloquear ChatGPT y apps de IA para tu hijo',
    desc: 'Bloquea chatbots de IA, compañeros de IA y la IA para deberes en el navegador, el móvil Android y el PC familiar de tu hijo. PIN y horario. Gratis.',
    h1: 'Bloquea la IA para tu hijo, en cada pantalla que usa.',
    lead: 'Compañeros de IA que chatean a medianoche, redacciones escritas en diez segundos. Mindveto te deja decidir cuándo la IA forma parte del día de tu hijo, y un PIN lo mantiene así.',
    actions: [{ label: 'Descargar gratis', to: 'download', solid: true }, { label: '¿Qué versión necesito?', to: 'help' }],
    blocks: [
      { h: 'Qué puedes hacer', list: [
        'Bloquear más de 150 chatbots, compañeros de IA, ayudantes de deberes y herramientas de imagen con IA con un solo interruptor.',
        'Poner un PIN para que tu hijo no pueda apagarlo ni cambiar la lista.',
        'Usar un horario: bloquear solo en días de clase, o solo por la noche. Las vacaciones escolares de Bélgica, Países Bajos y Francia ya vienen incluidas.',
        'Ver un registro de manipulación: intentos de PIN erróneos y cuándo se apagó el interruptor.',
        'Nuevo: aviso de «amigo IA». Las apps de compañía como Character.AI, Replika y Talkie se bloquean, y un intento añade «App de amigo IA intentada» al registro de manipulación con una marca roja en el icono. Solo se guarda la hora, no el sitio ni la conversación. En la extensión de navegador; la app de Android y las descargas para PC también bloquean estas apps, sin el aviso. Más información: <a href="/es/blog/es-character-ai-seguro-para-ninos/">¿Es Character.AI seguro para niños?</a>',
        'Modo noche: un botón bloquea la IA cada noche de 22:00 a 07:00 (extensión de navegador).',
        'Permitir una IA de confianza, por ejemplo para un trabajo escolar, y mantener bloqueado el resto.',
        'Si quieres, bloquear también redes sociales como TikTok, Instagram y Snapchat en el navegador. Está apagado hasta que lo actives.',
        'Filtro familiar, gratis: bloquea sitios porno y +18 y fuerza SafeSearch en Google, Bing, DuckDuckGo y YouTube. Apagado hasta que tú lo enciendas. Opcional: bloquea también sitios de VPN, proxy y DNS seguro, para que el filtro no sea fácil de saltar. También opcional: bloquear sitios de apuestas y juego, y apps de citas y videochat aleatorio.',
      ]},
      { h: 'Configúralo en 10 minutos', steps: [
        L('En el ordenador familiar: instala la <a href="/browser-extension/">extensión de navegador</a>, o bloquea la IA en todas las apps con la descarga para <a href="/windows/">Windows</a> o <a href="/mac-linux/">Mac</a>.'),
        L('En el móvil Android de tu hijo: instala la <a href="/android/">app para Android</a> y activa “VPN siempre activada” para que sea mucho más difícil de saltar.'),
        'Pon el mismo PIN en todas partes y guárdalo para ti.',
        'Da a tu hijo una cuenta normal (sin administrador) en el ordenador. Así no puede quitarlo.',
      ]},
      { h: 'Una buena conversación vale más que cualquier bloqueo', p: [
        'El bloqueo funciona mejor cuando tu hijo sabe por qué. Cuéntale qué hace Mindveto, cuándo se permite la IA y que el registro muestra si alguien intenta apagarlo.',
      ], note: 'Mindveto no lee los mensajes de tu hijo y no nos envía nada. Solo impide que se abran direcciones de IA.', human: true },
    ],
    faq: [
      { q: '¿Funciona en iPhone?', a: L('Todavía no hay app para iPhone. Puedes bloquear la IA en un iPhone con nuestra lista gratuita y un servicio DNS: mira <a href="/network/">toda la red</a>. Tiempo de uso de Apple también puede bloquear sitios concretos.') },
      { q: 'Mi hijo usa un portátil del colegio. ¿Puedo instalarlo ahí?', a: 'Pregunta antes al colegio. Los dispositivos escolares los gestiona el centro, y muchos centros pueden instalar Mindveto para todos los alumnos a la vez.' },
      { q: '¿De verdad es gratis?', a: 'Sí. El bloqueo, el PIN y el horario siguen siendo gratis. Un plan Plus de pago con extras para familias llegará más adelante.' },
    ],
    related: ['family', 'browser', 'android'],
  },

  schools: {
    title: 'Bloquear la IA en ordenadores escolares, con botón de examen',
    desc: 'Bloquea ChatGPT y herramientas de IA en los ordenadores y la red del centro. Botón de examen para docentes y archivos para IT. Sin datos de alumnos.',
    h1: 'IA apagada durante el examen. Encendida cuando la clase la necesita.',
    lead: 'Los docentes tienen un botón de examen. IT recibe archivos listos para cada ordenador y para la red del centro. Nadie lee lo que escriben los alumnos.',
    actions: [{ label: 'Abrir el botón de examen', to: 'exam', solid: true }, { label: 'Archivos para IT', to: 'network' }],
    blocks: [
      { h: 'Para docentes', list: [
        'Ley europea de IA: lo que el artículo 4 sobre alfabetización en IA pide a tu colegio, con un plan de 6 pasos: <a href="/es/blog/ley-ia-articulo-4-colegios/">leer la guía</a>.',
        L('Pruebas y exámenes: <a href="/exam-button/">bloquear la IA durante exámenes y pruebas en línea</a> con el botón de examen gratuito.'),
        'Crea una clase con un clic. Los alumnos se unen con un código en la extensión.',
        'Inicia el modo examen de 30 a 240 minutos. Toda la IA queda bloqueada en los navegadores de tu clase en menos de un minuto.',
        'Sin cuentas, sin nombres de alumnos, sin correos.',
      ], actions: [{ label: 'Crear una clase', to: 'exam' }] },
      { h: 'Para IT', list: [
        'Instala la extensión de forma obligatoria con políticas de Chrome y Edge (Google Admin, GPO, Intune) para que los alumnos no puedan quitarla.',
        'Bloquea la IA en la red del centro con archivos para Windows Server DNS, BIND, Unbound, dnsmasq, Pi-hole, Squid y cortafuegos habituales.',
        'Permite solo las herramientas de IA que aprueba tu centro y mantén bloqueado todo lo demás.',
      ], actions: [{ label: 'Descargar el paquete IT', to: 'network' }] },
      { h: 'Privacidad de los alumnos', p: [
        'Mindveto lo comprueba todo en el dispositivo. No registra qué sitios visitan los alumnos ni lee sus mensajes. Para el modo examen, nuestra base de datos guarda un código de clase cifrado (hash), una clave de docente cifrada, la hora de fin del examen, las fechas de creación y de último uso y, temporalmente, una IP cifrada (hash) de quien crea la clase.',
        L('Así es fácil explicarlo a las familias y a tu delegado de protección de datos. Lee la <a href="/privacy/">política de privacidad</a>.'),
      ]},
      { h: 'Pruébalo un trimestre', p: [
        L('Gratis durante el piloto. Escribe a <a href="mailto:hello@mindveto.app">hello@mindveto.app</a> con el nombre del centro y el número de dispositivos, y te ayudamos a configurarlo.'),
      ]},
    ],
    faq: [
      { q: '¿Puede un alumno salir de la clase o apagarlo?', a: 'No, si el centro pone el PIN e instala la extensión con políticas del navegador. En un ordenador donde el alumno es administrador, puede quitarla.' },
      { q: '¿Bloquea los móviles en el aula?', a: 'El modo examen funciona en los navegadores de los ordenadores del centro. Para los móviles en el wifi del centro, usa los archivos DNS para la red escolar.' },
      { q: '¿Cuánto costará después?', a: L('El plan es 1 € por alumno al año, mínimo 149 € por centro. Mira los <a href="/pricing/">precios</a>.') },
    ],
    related: ['exam', 'trace', 'network'],
  },

  offices: {
    title: 'Evita que tu equipo pegue datos de clientes en ChatGPT',
    desc: 'Guardia de pegado para oficinas: un aviso antes de que IBAN, números de tarjeta, listas de clientes o textos confidenciales lleguen a chats de IA.',
    h1: 'Un aviso antes de que los datos de clientes acaben en un chatbot.',
    lead: 'Un contable pega un extracto bancario en un chatbot para “resumirlo”. Mindveto detiene ese momento en la pantalla, antes de que los datos salgan de la oficina.',
    actions: [{ label: 'Proteger datos privados en ChatGPT', to: 'paste', solid: true }, { label: 'Precios para equipos', to: 'pricing' }],
    blocks: [
      { h: 'Qué hace por una empresa', list: [
        'Permite solo la IA que aprueba tu empresa (por ejemplo Microsoft Copilot con tu cuenta de empresa) y bloquea las otras 150+.',
        'Avisa antes de pegar en un sitio de IA IBAN, números de tarjeta, números de registro nacional belgas, listas de correos, claves secretas o textos marcados como “confidencial”.',
        'Añade tus propias palabras privadas: nombres de clientes, códigos de proyecto, números de expediente.',
        'Bloquea los ajustes con un PIN y ve cuándo alguien intentó cambiarlos.',
      ]},
      { h: 'Por qué lo eligen las empresas', p: [
        'Las grandes herramientas contra fugas de datos envían tus datos a su nube para revisarlos, y cuestan miles. Mindveto comprueba en el propio PC, así que el texto nunca sale de la oficina.',
        'Encaja en gestorías, despachos de abogados, notarías, corredurías de seguros, RR. HH. y consultas médicas: equipos pequeños con expedientes confidenciales y sin departamento de IT.',
      ], note: 'En muchos países hay que informar al comité de empresa o a la plantilla antes de introducir una herramienta así. Mindveto revisa el texto pegado solo en el dispositivo y no nos envía nada, y eso facilita esa conversación.', human: true },
      { h: 'Despliégalo', steps: [
        L('Instala la <a href="/browser-extension/">extensión de navegador</a> en cada ordenador de trabajo, o instálala de forma obligatoria con políticas de Edge o Chrome.'),
        'Marca la IA que permite tu empresa y añade tus palabras privadas.',
        'Pon un único PIN para toda la oficina.',
      ]},
    ],
    faq: [
      { q: '¿Puede bloquear la IA dentro de Word u Outlook?', a: L('La extensión funciona en el navegador. En Windows, la <a href="/windows/">descarga para Windows</a> también puede apagar Copilot y Recall integrados en Windows.') },
      { q: '¿Veis lo que pega mi equipo?', a: 'No. La comprobación se hace en el ordenador. El texto pegado nunca se guarda ni se envía.' },
      { q: '¿Cuánto cuesta?', a: L('El plan para equipos es 2,50 € por usuario al mes. Durante el lanzamiento es gratis. Mira los <a href="/pricing/">precios</a>.') },
    ],
    related: ['paste', 'policy', 'browser'],
  },

  browser: {
    title: 'Extensión bloqueadora de IA para Chrome, Edge, Brave y Opera',
    desc: 'Extensión gratuita que bloquea ChatGPT, Gemini, Claude y más de 150 sitios de IA en Chrome, Edge, Brave y Opera. PIN, horario, guardia de pegado. Sin rastreo.',
    h1: 'El interruptor de IA para tu navegador.',
    lead: 'Un interruptor bloquea más de 150 chatbots y herramientas de IA. Un PIN impide que otra persona lo cambie. Funciona en Chrome, Edge, Brave y Opera.',
    actions: [{ label: 'Añadir a Chrome', url: 'https://chromewebstore.google.com/detail/bonhflefahkoflmldfkgpkkaolgnapja', solid: true }, { label: 'Descargar v1.8.1 (738 KB)', url: DL + 'human-override-1.8.1.zip', download: true }, { label: 'Pasos de instalación', url: '#install' }],
    blocks: [
      { h: 'Qué incluye', list: [
        'Bloquea chat de IA, búsqueda con IA, herramientas de imagen, vídeo, voz y música con IA, herramientas de escritura y deberes, de programación y tomadores de notas con IA.',
        'Bloqueo con PIN del interruptor y de todos los ajustes.',
        'Horario con vacaciones escolares de Bélgica, Países Bajos y Francia.',
        L('<a href="/paste-guard/">Guardia de pegado</a> con tus propias palabras privadas.'),
        'IA aprobada: permite solo las herramientas que permite tu escuela o empresa.',
        L('Modo clase y <a href="/exam-button/">modo examen</a> para docentes.'),
        'Registro de manipulación y una marca roja en el icono tras un PIN erróneo.',
        'Las apps de amigo IA (Character.AI, Replika, Talkie y más) tienen su propio interruptor, activado por defecto. Un intento bloqueado añade «App de amigo IA intentada» al registro de manipulación y una marca roja en el icono. Solo se guarda la hora.',
        'Modo noche: un botón bloquea la IA cada noche, 22:00-07:00.',
        'Tus propias listas de bloqueo y permiso. La extensión comprueba una vez al día si hay una lista pública nueva.',
        'Opcional: bloquear también redes sociales (TikTok, Instagram, Snapchat y más). Apagado hasta que lo actives.',
        'La extensión está en inglés, neerlandés y francés por ahora.',
        'Filtro familiar: bloquea más de 60.000 sitios porno y +18 y fuerza SafeSearch en Google, Bing, DuckDuckGo y YouTube. Apagado hasta que tú lo enciendas; con un PIN, solo tú puedes apagarlo. Opcional: bloquea también sitios de VPN, proxy, Tor y DNS seguro, para que el filtro no se pueda saltar sin más. También opcional: bloquear sitios de apuestas y juego, y apps de citas y videochat aleatorio.',
      ]},
      { h: 'Instálala en un minuto', fold: 'Mostrar los pasos de instalación', foldLead: 'En Chrome Web Store se instala con un clic. ¿Prefieres el zip o la tienda está bloqueada en tu ordenador? Instálala a mano en un minuto.', steps: [
        'Descarga el zip de arriba y descomprímelo (clic derecho, “Extraer todo”).',
        L('Abre <code>chrome://extensions</code> (en Edge: <code>edge://extensions</code>).'),
        'Activa el “Modo de desarrollador” (arriba a la derecha).',
        'Haz clic en “Cargar descomprimida” y elige la carpeta descomprimida.',
        'Fija el icono en la barra, ábrelo y pon un PIN.',
      ], note: 'Para padres y escuelas: en la página “Detalles” de la extensión, activa “Permitir en modo incógnito”. Si no, las ventanas privadas no se bloquean.' },
      { h: 'Datos', facts: [
        ['Versión', '1.8.1 (Manifest V3)'], ['Tamaño', '738 KB'], ['Navegadores', 'Chrome, Edge, Brave, Opera. Chrome Web Store: sí. Firefox: sí, una versión anterior (1.6.1)'],
        ['Permisos', 'Reglas de bloqueo, almacenamiento local, un temporizador diario y acceso a todos los sitios: necesario para enviar cualquier dirección de IA a la página de Mindveto. La guardia de pegado solo funciona en sitios de IA'], ['Datos enviados', 'Ningún dato de navegación. La lista pública se descarga una vez al día; el modo examen solo envía un código de clase, una vez por minuto'], ['Precio', 'Gratis'],
      ]},
    ],
    faq: [
      { q: '¿Está en Chrome Web Store?', a: 'Sí. Haz clic en “Añadir a Chrome” arriba. El zip sigue disponible para ordenadores donde la tienda está bloqueada.' },
      { q: '¿Por qué una descarga antigua dice “Human Override”?', a: 'Ese era su nombre hasta noviembre de 2026. La versión 1.3.0 y posteriores muestran el nombre Mindveto. Es el mismo producto.' },
      { q: '¿Puede quitar el botón de IA de Edge, Chrome u Opera?', a: L('No. Ese botón es parte del navegador, así que se desactiva en la configuración del propio navegador: <a href="/remove-ai-button/">quitar el botón de IA en Opera, Edge y Chrome</a>. La extensión bloquea sitios de IA como gemini.google.com y copilot.microsoft.com en todas las pestañas.') },
    ],
    related: ['paste', 'exam', 'android'],
  },

  android: {
    title: 'Bloquear apps de IA en Android',
    desc: 'App para Android que bloquea ChatGPT, Gemini, Character.AI y más de 150 servicios de IA en todas las apps del móvil. PIN y alertas. No envía nada.',
    h1: 'IA apagada en todas las apps del móvil.',
    lead: 'Los navegadores son solo la mitad: las apps de IA viven en el móvil. La app de Mindveto para Android bloquea direcciones de IA para todas las apps, y te avisa si alguien intenta apagarla.',
    actions: [{ label: 'Descargar para Android (389 KB, beta)', url: DL + 'human-override-android.apk', solid: true, download: true }, { label: 'SHA-256', url: DL + 'human-override-android.sha256' }],
    blocks: [
      { h: 'Cómo funciona', p: [
        'La app ejecuta en el móvil un pequeño filtro local de nombres de internet (DNS). Cuando una app pide una dirección de IA, el filtro responde que no existe. Todo lo demás funciona con normalidad.',
        'Solo esas consultas de nombres pasan por la app. No se nos envía nada.',
        'Filtro familiar opcional: activa “Sitios para adultos” y “SafeSearch” en la app. Los sitios porno no se abren en ninguna app, y Google, Bing, DuckDuckGo y YouTube muestran resultados seguros. Con un PIN, apagarlo pide el PIN. Un tercer interruptor bloquea servicios de VPN, proxy y DNS seguro, para que el filtro no sea fácil de saltar. También opcional: bloquear sitios de apuestas y juego, y apps de citas y videochat aleatorio.',
      ]},
      { h: 'Instalar', steps: [
        'Abre el enlace de descarga en el móvil.',
        'Cuando Android pregunte, permite “instalar apps desconocidas” para tu navegador.',
        'Abre la app y toca el botón grande.',
        'Activa “VPN siempre activada” y “Bloquear conexiones sin VPN” (la app te muestra cómo). Así es mucho más difícil de saltar.',
        'Pon un PIN.',
      ], note: 'Beta: para actualizar, desinstala primero la versión antigua. Pronto habrá una versión en Google Play. La app está en inglés, neerlandés y francés por ahora.' },
      { h: 'Datos', facts: [
        ['Versión', 'Beta, Android 16 (SDK 36)'], ['Tamaño', '389 KB'], ['Requiere', 'Android 8 o posterior'],
        ['Alertas de manipulación', 'Sí, un aviso si la protección se detiene'], ['Datos enviados', 'Nada a nosotros. Las consultas no bloqueadas van a un servidor DNS, como siempre'], ['Precio', 'Gratis durante la beta'],
      ]},
    ],
    faq: [
      { q: '¿Ralentiza el móvil o gasta batería?', a: 'Apenas. Solo responde consultas de nombres; no envía tu tráfico a un servidor.' },
      { q: '¿Puedo usar otra VPN a la vez?', a: 'No. Android permite una VPN cada vez. Mindveto usa ese espacio para su filtro local.' },
    ],
    related: ['parents', 'network', 'browser'],
  },

  windows: {
    title: 'Bloquear la IA en Windows, en todos los navegadores y apps',
    desc: 'Descarga gratuita para Windows que bloquea ChatGPT y más de 150 servicios de IA en todos los navegadores y apps, y puede apagar Copilot y Recall.',
    h1: 'Bloquea la IA en todo el PC con Windows.',
    lead: 'Sin extensión: una descarga bloquea direcciones de IA para todos los navegadores y apps del ordenador. También puede apagar la IA integrada en Windows.',
    actions: [{ label: 'Descargar para Windows (501 KB)', url: DL + 'human-override-windows.zip', solid: true, download: true }],
    blocks: [
      { h: 'Instalar', fold: 'Mostrar los pasos de instalación', foldLead: 'Las versiones de las tiendas están en camino. Mientras tanto lo instalas a mano en un minuto.', steps: [
        'Descomprime la descarga.',
        'Haz doble clic en “Start-Mindveto.bat” y pulsa Sí.',
        'Escribe 1 para bloquear la IA. Escribe 3 para apagar también Copilot, Recall y la IA de Edge y Chrome.',
        'Da a niños o personal una cuenta normal (sin administrador). Así no pueden deshacerlo.',
        'Escribe 5 para activar el filtro familiar: sitios porno y +18 bloqueados, SafeSearch forzado en Google, Bing y YouTube. Escribe 6 para apagarlo. También bloquea sitios de VPN, proxy y DNS seguro y apaga el DNS seguro en Chrome, Edge y Firefox. La opción 5 también pregunta por sitios de apuestas y de citas.',
      ], note: 'Puede que Windows diga primero que “protegió tu PC”. Haz clic en “Más información” y luego en “Ejecutar de todas formas”. El script es texto plano: puedes abrirlo con el Bloc de notas y leer cada línea. El script está en inglés.' },
      { h: 'Datos', facts: [
        ['Funciona en', 'Windows 10 y 11'], ['Cómo', 'Añade direcciones de IA al archivo hosts de Windows y fija políticas oficiales de Windows para la IA integrada'],
        ['Deshacer', 'Ejecútalo otra vez y escribe 2 (4 para la IA integrada)'], ['Requiere', 'Derechos de administrador una vez'], ['Precio', 'Gratis'],
      ]},
      { h: '¿Solo el botón de IA de un navegador?', p: [L('La opción 3 desactiva la IA de Edge y Chrome para todos los usuarios del PC. ¿Quieres hacerlo a mano en un solo navegador, o en Opera? Sigue <a href="/remove-ai-button/">quitar el botón de IA en Opera, Edge y Chrome</a>, paso a paso.')] },
    ],
    related: ['browser', 'offices', 'network'],
  },

  maclinux: {
    title: 'Bloquear la IA en Mac y Linux',
    desc: 'Script gratuito que bloquea ChatGPT y más de 150 servicios de IA en todos los navegadores y apps de un Mac o Linux. Un comando para activar, otro para quitar.',
    h1: 'Un comando. IA apagada en todo el Mac o Linux.',
    lead: 'El script añade direcciones de IA al archivo hosts del sistema, así que cubre todos los navegadores y apps del ordenador.',
    actions: [{ label: 'Descargar para Mac y Linux (498 KB)', url: DL + 'human-override-mac-linux.zip', solid: true, download: true }],
    blocks: [
      { h: 'Instalar', steps: [
        'Descomprime la descarga.',
        'Abre Terminal en la carpeta descomprimida.',
        L('Escribe <code>sudo sh mindveto.sh on</code> y tu contraseña.'),
        L('Para volver a permitir la IA: <code>sudo sh mindveto.sh off</code>.'),
        L('Filtro familiar (sitios porno y +18, SafeSearch): <code>sudo sh mindveto.sh family-on</code>, y <code>family-off</code> para deshacerlo. También bloquea sitios de VPN, proxy y DNS seguro. Añade <code>gambling dating</code> para bloquear también esos sitios.'),
      ], note: 'Usa una cuenta normal (sin administrador) para los niños. Así no pueden cambiar el archivo hosts.' },
      { h: 'Datos', facts: [
        ['Funciona en', 'macOS, Ubuntu, Debian, Fedora y la mayoría de sistemas Linux'], ['Deshacer', 'Un comando'], ['Precio', 'Gratis'],
      ]},
    ],
    related: ['browser', 'network', 'parents'],
  },

  network: {
    title: 'Bloquear la IA en toda una red: DNS, cortafuegos, políticas',
    desc: 'Listas gratuitas y un paquete IT para bloquear ChatGPT y más de 150 servicios de IA en toda una red: Pi-hole, AdGuard, Windows DNS, BIND, Squid, GPO, Intune.',
    h1: 'Bloquea la IA para cada dispositivo de la red.',
    lead: 'Para hogares, escuelas, oficinas y servicios públicos. Usa nuestras listas gratuitas con el filtro que ya tienes, o despliega hoy el paquete IT.',
    actions: [{ label: 'Descargar el paquete IT (13 KB)', url: DL + 'human-override-pro-pack.zip', solid: true, download: true }],
    blocks: [
      { h: 'Listas gratuitas', p: ['Añade una dirección a tu filtro. Las listas mantienen la misma dirección y se actualizan cuando aparecen nuevos servicios de IA.'], facts: [
        ['Lista AdGuard / uBlock', L('<a href="/downloads/adblock.txt">mindveto.app/downloads/adblock.txt</a>')],
        ['Archivo hosts', L('<a href="/downloads/hosts.txt">mindveto.app/downloads/hosts.txt</a>')],
        ['Dominios simples', L('<a href="/downloads/domains.txt">mindveto.app/downloads/domains.txt</a>')],
      ]},
      { h: 'Dónde usarlas', list: [
        'Router de casa u oficina con Pi-hole o AdGuard Home: añade la lista una vez y cada dispositivo del wifi queda cubierto.',
        'Android y iPhone: una cuenta gratuita de AdGuard DNS con nuestra lista como reglas propias, luego DNS privado (Android) o un perfil (iPhone).',
        'Un ordenador: añade la lista hosts al archivo hosts (requiere administrador).',
      ]},
      { h: 'En el paquete IT', list: [
        'Políticas de Chrome y Edge (GPO, Intune, Google Admin) para instalar la extensión de forma obligatoria y bloquear sitios de IA.',
        'Políticas de Firefox.',
        'Windows Server DNS (PowerShell), zona RPZ de BIND, Unbound, dnsmasq.',
        'ACL para el proxy Squid y una lista para cortafuegos Palo Alto, Fortinet y Check Point.',
      ], note: 'Las listas DNS bloquean dominios completos. Algunos bloqueos a nivel de página, como Bing Chat, solo funcionan en la extensión de navegador.' },
    ],
    faq: [
      { q: '¿Podemos usar las listas comercialmente?', a: L('Sí, dentro de tu propia organización. Revenderlas requiere permiso por escrito. Mira las <a href="/terms/">condiciones</a>.') },
      { q: '¿Ayudáis con un despliegue?', a: L('Sí. Escribe a <a href="mailto:hello@mindveto.app">hello@mindveto.app</a> con el número de dispositivos y tu configuración.') },
    ],
    related: ['schools', 'offices', 'windows'],
  },

  exam: {
    title: 'Bloquear la IA en exámenes y pruebas en línea',
    desc: 'Bloquea ChatGPT y otras IA durante exámenes y pruebas en línea: un toque bloquea la IA en los navegadores de tu clase. Gratis, sin cuentas ni nombres.',
    h1: 'Bloquear la IA durante exámenes y pruebas en línea.',
    lead: 'Un toque bloquea ChatGPT, Gemini, Copilot y más de 150 herramientas de IA en los navegadores de tu clase, mientras dure el examen. Tu sitio de examen sigue abierto. Gratis, sin cuentas, sin nombres de alumnos.',
    blocks: [
      { h: 'Cómo funciona', steps: ['Crea aquí una clase. Recibes un código de clase y un enlace privado de docente.', 'Los alumnos abren la extensión Mindveto, van a “Class · exam mode” y escriben el código.', 'Pulsa “Iniciar modo examen”. En menos de un minuto toda la IA queda bloqueada en sus navegadores, hasta que se acabe el tiempo o lo detengas.'] },
      { h: 'Pruebas en línea, Chromebooks y ordenadores del centro', list: ['Pruebas en línea: el modo examen solo bloquea sitios de IA. Tu plataforma de exámenes, Google Forms, Microsoft Forms o Moodle siguen funcionando; ChatGPT, Gemini, Copilot y el resto, no.', L('Ordenadores del centro (Windows): el equipo de TI instala la extensión una vez con una directiva del navegador, para que los alumnos no puedan quitarla. Para Copilot y Gemini integrados en Windows, Edge y Chrome, usa la <a href="/windows/">descarga para Windows</a>, opción 3. Mira también <a href="/remove-ai-button/">cómo quitar el botón de IA en Opera, Edge y Chrome</a>.'), L('Chromebooks: en un Chromebook del centro, TI añade extensiones en la consola de administración de Google, normalmente desde Chrome Web Store. Mindveto está allí, así que TI puede añadirla. Pruébala primero con una clase. Usa también nuestras <a href="/network/">listas gratuitas para la red del centro</a>: funcionan en todos los dispositivos de la wifi del centro, todo el día, no solo durante el examen.'), 'Exámenes en casa: el modo examen funciona en cualquier navegador del alumno que tenga la extensión y esté unido a la clase. No llega a un móvil, a un segundo dispositivo ni a otro navegador.'], note: 'Ninguna herramienta hace que un examen en casa sea imposible de copiar. Combina el modo examen con normas claras y preguntas en las que el alumno explique su propio trabajo.', human: true },
    ],
    faq: [
      { q: '¿Qué necesitan los alumnos?', a: L('La <a href="/browser-extension/">extensión Mindveto</a> en su navegador, unida a tu clase con el código. En los ordenadores del centro, el centro la instala una vez.') },
      { q: '¿Qué guarda vuestro servidor?', a: 'Un código de clase cifrado (hash), una clave de docente cifrada, la hora de fin del examen y las fechas de creación y de último uso. Sin nombres, sin correos. Para evitar abusos guardamos temporalmente una IP cifrada (hash) de quien crea la clase, hasta la siguiente limpieza.' },
      { q: '¿Puedo bloquear la IA durante una prueba en línea en casa?', a: 'Sí, en el navegador donde el alumno tiene la extensión Mindveto y se unió a tu clase. No ve ni bloquea un móvil ni un segundo ordenador, y un alumno que sea administrador del dispositivo puede quitar la extensión. Por eso, haz los exámenes importantes en el centro.' },
      { q: '¿El botón de examen funciona en Chromebooks?', a: L('La extensión es una extensión de Chrome, pero en los Chromebooks del centro normalmente solo TI puede añadir extensiones, desde la consola de administración de Google y casi siempre desde Chrome Web Store. Mindveto está allí: pide a tu equipo de TI que la añada y pruébala primero con una clase. Para toda la red, usa también las <a href="/network/">listas de red</a> gratuitas.') },
      { q: '¿El sitio del examen sigue abierto?', a: 'Sí. El modo examen solo bloquea los servicios de IA de la lista de Mindveto. Plataformas de aprendizaje, Google Forms, Microsoft Forms y otros sitios de examen siguen abiertos.' },
    ],
    related: ['schools', 'browser', 'network'],
  },

  paste: {
    title: 'Guardia de pegado: datos privados fuera de los chats de IA',
    desc: 'Mindveto avisa antes de que IBAN, números de tarjeta, listas de correos, claves secretas o textos confidenciales se peguen en ChatGPT y otros sitios de IA.',
    h1: 'Una segunda mirada antes de pegar.',
    lead: 'La gente pega primero y piensa después. En los sitios de IA, la guardia de pegado revisa lo que pegas, en tu propio ordenador, y pregunta antes de que datos privados entren en el chat.',
    actions: [{ label: 'Obtener la extensión', to: 'browser', solid: true }, { label: 'Para oficinas', to: 'offices' }],
    blocks: [
      { h: 'Qué detecta', list: [
        'Números de cuenta bancaria (IBAN) y de tarjeta.',
        'Números de registro nacional belgas. Los números de identidad de otros países aún no se reconocen.',
        'Listas de direcciones de correo.',
        'Claves secretas y tokens de acceso con un formato conocido. Las contraseñas normales no se reconocen.',
        'Textos marcados como “confidential”, “vertrouwelijk” o “confidentiel”.',
        'Tus propias palabras privadas: nombres de clientes, códigos de proyecto, números de expediente.',
      ]},
      { h: 'Qué puedes elegir', steps: [
        'No pegar.',
        'Pegar sin las partes privadas: se sustituyen por un marcador.',
        'Pegar de todos modos, si estás seguro.',
      ]},
      { h: 'Dónde se hace la comprobación', p: [
        'En tu ordenador, dentro del navegador. El texto pegado nunca se guarda ni se envía, tampoco a nosotros.',
      ], note: 'Funciona en sitios de IA de chat, búsqueda, escritura y programación. No vigila tu correo, tus documentos ni otras webs.', human: true },
    ],
    related: ['offices', 'browser', 'pricing'],
  },

  download: {
    title: 'Descargar Mindveto: navegador, Android, Windows, Mac',
    desc: 'Descarga Mindveto gratis: extensión de navegador, app para Android, scripts para Windows y Mac/Linux, listas y el paquete IT. Sin cuenta, sin rastreo.',
    h1: 'Descargar Mindveto.',
    lead: 'Elige el dispositivo que quieres proteger. Todo es gratis y no necesita cuenta. Las apps están en inglés, neerlandés y francés por ahora.',
    blocks: [
      { h: 'Navegador en un portátil o PC', p: ['Extensión de navegador. Chrome, Edge, Brave y Opera. Versión 1.8.1, 738 KB.'], actions: [{ label: 'Añadir a Chrome', url: 'https://chromewebstore.google.com/detail/bonhflefahkoflmldfkgpkkaolgnapja', solid: true }, { label: 'Descargar', url: DL + 'human-override-1.8.1.zip', download: true }, { label: 'Pasos de instalación', to: 'browser' }] },
      { h: 'Teléfono o tableta Android', p: ['App para Android (beta). Bloquea la IA en todas las apps. 389 KB.'], actions: [{ label: 'Descargar', url: DL + 'human-override-android.apk', solid: true, download: true }, { label: 'Pasos de instalación', to: 'android' }] },
      { h: 'PC con Windows: todas las apps', p: ['Windows. Todos los navegadores y apps del PC. 501 KB.'], actions: [{ label: 'Descargar', url: DL + 'human-override-windows.zip', solid: true, download: true }, { label: 'Pasos de instalación', to: 'windows' }] },
      { h: 'Ordenador Mac o Linux', p: ['Mac y Linux. Un comando, en todo el sistema. 498 KB.'], actions: [{ label: 'Descargar', url: DL + 'human-override-mac-linux.zip', solid: true, download: true }, { label: 'Pasos de instalación', to: 'maclinux' }] },
      { h: 'Todo el wifi de casa u oficina (IT)', p: ['Paquete IT y listas. Archivos para DNS, cortafuegos y políticas de navegador. 13 KB.'], actions: [{ label: 'Descargar', url: DL + 'human-override-pro-pack.zip', solid: true, download: true }, { label: 'Todas las listas', to: 'network' }] },
      { h: 'iPhone o iPad', p: ['Aún no hay app para iPhone. Bloquea la IA en todos los dispositivos de tu wifi con el pack IT, o bloquea sitios con Tiempo de uso en el iPhone.'] },
    ],
    related: ['check', 'help', 'pricing'],
  },

  pricing: {
    title: 'Precios de Mindveto: Gratis, Plus, Escuela y Business',
    desc: 'Bloquear es gratis. Plus 14,99 € al año para familias, 1 € por alumno para escuelas, 2,50 € por usuario al mes para oficinas. Gratis durante el lanzamiento.',
    h1: 'Bloquear es gratis. Los extras pagan el trabajo.',
    lead: 'Bloquear es gratis y seguirá siéndolo. Durante el lanzamiento todas las funciones son gratis; los planes de pago aún no se pueden comprar. Las primeras 25 escuelas que empiecen tienen el plan escolar gratis hasta el 30 de junio de 2027, mientras queden plazas.',
    blocks: [],
    faq: [
      { q: '¿Cuándo tengo que pagar?', a: 'Ahora no. Cuando empiecen los planes de pago, tú decides si mejoras. No se cobra nada automáticamente y el plan gratuito se queda.' },
      { q: '¿Los precios incluyen IVA?', a: 'Sí, los precios para particulares incluyen el IVA belga. Escuelas y empresas reciben una factura.' },
    ],
    related: ['parents', 'schools', 'offices'],
  },

  help: {
    title: 'Ayuda y preguntas frecuentes',
    desc: 'Respuestas sobre Mindveto: qué versión necesitas, PIN, horario, privacidad, desinstalación, y qué puede y qué no puede bloquear Mindveto.',
    h1: 'Ayuda',
    lead: 'Respuestas cortas a las preguntas más habituales. ¿No está la tuya? Escribe a hello@mindveto.app (respondemos en inglés, neerlandés o francés).',
    blocks: [
      { h: '¿Qué versión necesito?', facts: [
        ['El móvil Android de un niño', L('<a href="/android/">App para Android</a>')],
        ['Un ordenador familiar o de oficina', L('<a href="/browser-extension/">Extensión de navegador</a>, más <a href="/windows/">Windows</a> o <a href="/mac-linux/">Mac</a> para todas las apps')],
        ['Ordenadores escolares', L('<a href="/browser-extension/">Extensión</a> mediante políticas del navegador, más el <a href="/exam-button/">botón de examen</a>')],
        ['Todos los dispositivos de casa o del trabajo', L('<a href="/network/">Listas de red</a>')],
      ]},
    ],
    faq: [
      { q: 'He olvidado mi PIN.', a: 'Por seguridad no hay botón de restablecer. Quita la extensión en la página de extensiones del navegador (requiere control del ordenador) e instálala de nuevo.' },
      { q: 'Una web normal está bloqueada por error.', a: 'Abre la extensión y añade el sitio a tu lista de permitidos. Envíanos la dirección y corregimos la lista pública.' },
      { q: 'Una herramienta de IA no está bloqueada.', a: 'Añádela ya a tu propia lista de bloqueo y envíanos la dirección. Añadimos nuevos servicios de IA a la lista pública.' },
      { q: '¿Cómo lo desinstalo?', a: 'Navegador: quítalo en la página de extensiones. Android: apágalo y desinstálalo. Windows: ejecuta el script y escribe 2. Mac y Linux: ejecuta el script con “off”.' },
      { q: '¿Mindveto usa IA?', a: 'Para bloquear, no: el bloqueo y la guardia de pegado usan reglas simples en tu dispositivo. Solo «Pregunta al alumno» usa un modelo de IA abierto, en nuestro propio servidor, para crear preguntas.' },
      { q: '¿Quién hace Mindveto?', a: L('Amghar Said, un creador independiente. <a href="/about/">Acerca de</a>.') },
      { q: '¿Cómo quito el botón de IA de mi navegador?', a: L('Opera, Edge y Chrome tienen cada uno un ajuste para ello: <a href="/remove-ai-button/">quitar el botón de IA en Opera, Edge y Chrome</a>. En Windows, la opción 3 de la <a href="/windows/">descarga para Windows</a> desactiva la IA de Edge y Chrome para todos los usuarios.') },
    ],
    related: ['guide', 'download', 'privacy'],
  },

  about: {
    title: 'Acerca de Mindveto: quién lo hace y por qué',
    desc: 'Mindveto lo hace Amghar Said, un creador independiente. Por qué construimos un interruptor de IA, cómo lo mantenemos privado y qué pasa si algún día paramos.',
    h1: 'Las personas deberían decidir cuándo la IA forma parte de su día.',
    lead: 'Mindveto lo hace Amghar Said, un creador independiente. Empezó como Human Override en 2026 y recibió su propio nombre en noviembre de 2026.',
    blocks: [
      { h: 'Quién lo hace', p: [
        'En su trabajo diario, Amghar Said coordina estancias educativas para adolescentes. La tecnología es su pasión desde hace 30 años, y Mindveto es un proyecto que construye junto a su trabajo.',
        L('Síguelo o envíale un mensaje en <a href="https://www.linkedin.com/in/amghar-said-67a95a22/" rel="me">LinkedIn</a>.'),
      ]},
      { h: 'Por qué el nombre', p: [
        'En los años 80, el neurocientífico Benjamin Libet describió cómo la mente consciente puede frenar un impulso justo antes de actuar: un veto. Mindveto da esa pausa a quien la quiere frente a la IA.',
      ]},
      { h: 'Lo que prometemos', list: [
        'Sin cuenta, sin rastreo, sin anuncios, sin venta de datos.',
        'Límites honestos, escritos en las páginas de producto, no escondidos en la letra pequeña.',
        'Bloquear sigue siendo gratis.',
        'Web en 8 idiomas; soporte por correo en inglés, neerlandés y francés.',
      ]},
      { h: 'Si algún día paramos', p: [
        'Todo lo que instalaste sigue funcionando: la extensión, la app y los scripts bloquean con la lista que ya está en tu dispositivo. Siempre puedes quitarlos de la forma normal.',
      ]},
    ],
    related: ['vision', 'help', 'privacy'],
  },

  privacy: {
    title: 'Política de privacidad',
    desc: 'Sin cookies, sin rastreadores, sin cuentas. Qué tratan la web, las apps y el modo examen, y tus derechos según el RGPD.',
    h1: 'Política de privacidad',
    lead: 'Versión corta: sin cuenta, sin rastreadores, y no seguimos a nadie. Esta página explica las pocas cosas que sí pasan por un servidor, y tus derechos. Versión 3, 22 de diciembre de 2026. La versión inglesa es la de referencia.',
    blocks: [
      { h: 'Responsable', p: [L('Amghar Said, Bélgica. Contacto: <a href="mailto:hello@mindveto.app">hello@mindveto.app</a>.')] },
      { h: 'Esta web', list: [
        'Sin cookies, sin analítica, sin rastreadores, sin publicidad, sin fuentes ni scripts de otras empresas.',
        'La web está alojada en GitHub Pages (GitHub, Inc., EE. UU.). Como cualquier alojamiento, GitHub trata brevemente tu dirección IP en registros del servidor para servir y proteger la web. Nosotros no recibimos esos registros.',
        'La página del botón de examen guarda tu código de clase y tu clave de docente en tu propio navegador (almacenamiento local), solo para que la página funcione. Puedes borrarlos con “Olvidar esta clase”.',
        'La página de rastro de escritura guarda el borrador del alumno y su rastro en tu propio navegador (almacenamiento local), solo para no perder trabajo al recargar. No se envía nada. «Empezar un texto nuevo» lo borra.',
        `La página «Pregunta al alumno» envía el texto que pegas al servidor propio de Mindveto (${ASK_REGION.es}), solo para crear las preguntas. El texto se borra justo después: no se guarda, no se registra, no se usa para entrenar un modelo y ningún servicio de IA externo lo ve. El servidor guarda tu código de acceso solo de forma ilegible (hash), con el plan, la fecha de creación, un contador mensual y una nota breve para saber de quién es el código. El código también se guarda en tu navegador (almacenamiento local) para no tener que escribirlo otra vez. Marruecos está fuera de la UE: se aplica el acuerdo de tratamiento de datos de Oracle con las cláusulas contractuales tipo de la UE. Quita primero los nombres del texto.`,
        "La página de prueba «¿Funciona?» solo contacta con sitios de IA, y con Wikipedia como control, cuando pulsas su botón. Esos sitios ven entonces tu dirección IP, como en una visita normal. El resultado se queda en tu navegador.",
      ]},
      { h: 'Las apps y los scripts', list: [
        'El bloqueo, la guardia de pegado y todos los ajustes funcionan en tu dispositivo. El texto pegado nunca se guarda ni se envía.',
        'La extensión pide acceso a todos los sitios solo para que sus reglas de bloqueo puedan enviar cualquier dirección de IA a la página de Mindveto. La guardia de pegado solo funciona en los sitios de IA listados en la extensión y no envía lo que lee.',
        'La extensión descarga la lista pública de bloqueo una vez al día. No envía datos personales con esa petición.',
        'La app de Android solo filtra consultas de nombres de internet en el móvil. No nos envía nada.',
        'Para buscar nombres de sitios, la app de Android pasa las consultas no bloqueadas al servidor DNS que tu teléfono ya usa. Si no responde, usa Cloudflare (1.1.1.1) o Quad9 (9.9.9.9). Esos servicios ven el nombre del sitio y tu dirección IP, como en cualquier consulta DNS.',
      ]},
      { h: 'Modo examen', p: [
        'Cuando un docente crea una clase, nuestra base de datos (Supabase, Fráncfort, UE) guarda un código de clase cifrado (hash), una clave de docente cifrada, la hora de fin del examen y las fechas de creación y de último uso. Las extensiones de la clase envían solo el código de clase una vez por minuto. Para evitar abusos, se guarda temporalmente una versión cifrada de la dirección IP de quien crea la clase, hasta la siguiente limpieza. Sin nombres, sin correos.',
        'Base jurídica: nuestro interés legítimo en ofrecer el botón de examen de forma segura (artículo 6.1.f del RGPD).',
      ]},
      { h: 'Correo', p: ['Si nos escribes, usamos tu mensaje solo para responderte y lo borramos cuando ya no hace falta.'] },
      { h: 'Tus derechos', p: [
        L('Puedes pedir acceso, rectificación o supresión, y oponerte. Escribe a <a href="mailto:hello@mindveto.app">hello@mindveto.app</a>. También puedes reclamar ante la autoridad belga de protección de datos (<a href="https://www.dataprotectionauthority.be" rel="noopener">dataprotectionauthority.be</a>) o ante la autoridad de tu país.'),
      ]},
    ],
  },

  terms: {
    title: 'Condiciones de uso',
    desc: 'Condiciones de uso de Mindveto: qué hace y qué no, tu responsabilidad, sin garantía, responsabilidad limitada, propiedad y ley aplicable.',
    h1: 'Condiciones de uso',
    lead: 'Mindveto es software hecho por Amghar Said. Ayuda a bloquear servicios de IA, pero ninguna herramienta puede bloquear toda la IA. Versión 2, 12 de noviembre de 2026. Se aplica a la extensión, la app de Android, los scripts para Windows, Mac y Linux, las listas y el paquete IT. Esta es una traducción; si hay diferencias, prevalece la versión inglesa.',
    blocks: [
      { h: '1. Quién lo ofrece', p: [L('Mindveto (antes Human Override) ha sido creado por Amghar Said (“el autor”), que es su propietario. Contacto: <a href="mailto:hello@mindveto.app">hello@mindveto.app</a>.')] },
      { h: '2. Aceptación', p: ['Al instalar, descargar o usar Mindveto aceptas estas condiciones. Si no estás de acuerdo, no lo uses y quítalo.'] },
      { h: '3. Qué hace y qué no', p: ['Mindveto intenta impedir el acceso a servicios de IA bloqueando sus direcciones web. No garantiza que no se pueda llegar a ninguna IA. No puede bloquear la IA integrada en servicios que permites, la IA que funciona sin conexión en un dispositivo, otros navegadores, apps o dispositivos, VPN, proxies, otros servicios DNS, ni servicios de IA nuevos que aún no estén en la lista. Cualquiera con suficiente acceso al dispositivo puede cambiar o quitar los ajustes. Las listas pueden bloquear un sitio por error o no incluir alguno.'] },
      { h: '4. Tu responsabilidad', p: ['Tú decides dónde y cómo usas Mindveto. Escuelas, empresas y otras organizaciones siguen siendo plenamente responsables de sus propias normas, supervisión, seguridad, pruebas y cumplimiento de la ley, incluida la de privacidad y la laboral. Pruébalo antes de confiar en él. No lo uses para infringir la ley ni para vigilar a personas sin base legal.'] },
      { h: '5. Se ofrece “tal cual”', p: ['Mindveto se ofrece “tal cual” y “según disponibilidad”, sin garantía de ningún tipo, expresa o implícita, incluida la idoneidad para un fin concreto, la exactitud, la disponibilidad o la ausencia de errores.'] },
      { h: '6. Limitación de responsabilidad', p: ['En la máxima medida que permita la ley, Amghar Said no responde de ningún daño directo o indirecto, pérdida de datos, pérdida de ingresos, pérdida de acceso, bloqueos fallidos, sitios bloqueados por error ni ninguna otra consecuencia de usar o no poder usar Mindveto. En los planes de pago, la responsabilidad total se limita a lo que pagaste en los últimos doce meses. Nada de esto limita la responsabilidad que la ley no permite limitar, como en caso de dolo o negligencia grave, ni los derechos obligatorios de los consumidores.'] },
      { h: '7. Propiedad', p: ['Mindveto, su código, listas de bloqueo, iconos, textos y nombre son © 2026 Amghar Said, todos los derechos reservados. Puedes usar la versión oficial sin modificar. Copiarlo, modificarlo, redistribuirlo o venderlo requiere permiso por escrito.'] },
      { h: '8. Privacidad', p: [L('Lo que Mindveto trata y lo que no se explica en la <a href="/privacy/">política de privacidad</a>.')] },
      { h: '9. Planes de pago', p: ['Los planes de pago, cuando existan, se describen en la página de precios antes de comprar. Las compras a través de Google Play siguen también las condiciones de Google Play. Los consumidores conservan sus derechos legales, incluido el derecho de desistimiento cuando se aplique.'] },
      { h: '10. Cambios y fin', p: ['El autor puede cambiar Mindveto, las listas o estas condiciones, o dejar de ofrecerlo. La versión vigente de estas condiciones está siempre en esta página.'] },
      { h: '11. Ley aplicable', p: ['Estas condiciones se rigen por la ley belga, sin perjuicio de las normas obligatorias del país donde vive el consumidor.'] },
    ],
  },

  legal: {
    title: 'Aviso legal',
    desc: 'Aviso legal de Mindveto: quién publica la web y el software, cómo contactarnos, alojamiento y propiedad intelectual. Información del editor.',
    h1: 'Aviso legal',
    lead: 'Quién publica esta web y el software Mindveto.',
    blocks: [
      { h: 'Editor', facts: [
        ['Nombre', 'Amghar Said'], ['País', 'Bélgica'], ['Correo', L('<a href="mailto:hello@mindveto.app">hello@mindveto.app</a>')],
        ['Número de empresa', COMPANY.kbo || 'Se mostrará aquí antes de que empiece cualquier plan de pago'],
        ...(COMPANY.vat ? [['Número de IVA', COMPANY.vat] as [string, string]] : []),
        ...(COMPANY.address ? [['Dirección comercial', COMPANY.address] as [string, string]] : []),
      ]},
      { h: 'Alojamiento', p: ['GitHub Pages, GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, EE. UU.'] },
      { h: 'Propiedad intelectual', p: ['© 2026 Amghar Said. Todos los derechos reservados. Nombres de productos como ChatGPT, Gemini, Claude y Copilot pertenecen a sus dueños y se citan solo para describir lo que bloquea Mindveto. Mindveto no está afiliado a ellos.', 'Fuente: Atkinson Hyperlegible Next, SIL Open Font License, servida desde esta web. Fechas de vacaciones escolares: OpenHolidays API (ODbL).'] },
      { h: 'Fuentes y licencias', p: [L('Vacaciones escolares: datos de la API OpenHolidays, <a href="https://www.openholidaysapi.org/">openholidaysapi.org</a>, ODbL 1.0. Listas de bloqueo de adultos y apuestas: Sinfonietta/hostfiles, StevenBlack/hosts (clefspeare13) y bigdargon/hostsVN, licencia MIT; los avisos completos van en cada descarga. Fuente: Atkinson Hyperlegible Next, Braille Institute, SIL Open Font License 1.1.')] },
    ],
  },

  guide: {
    title: 'Cómo bloquear ChatGPT en cualquier dispositivo (guía 2026)',
    desc: 'Bloquea ChatGPT en Chrome, Windows, Mac, Android, iPhone o toda una red wifi. Métodos gratuitos paso a paso, con los límites honestos de cada uno.',
    h1: 'Cómo bloquear ChatGPT, en cada dispositivo.',
    lead: 'La respuesta corta: bloquea la dirección chatgpt.com (y chat.openai.com) en el navegador, en el ordenador, en el móvil o en el router. Esta página muestra la forma gratuita para cada caso, y cuál encaja con tu situación.',
    actions: [{ label: 'Descargar Mindveto gratis', to: 'download', solid: true }, { label: '¿Qué versión necesito?', to: 'help' }],
    blocks: [
      { h: 'Elige el método que encaja', facts: [
        ['Un navegador (Chrome, Edge, Brave, Opera)', L('<a href="/browser-extension/">Extensión de navegador</a>: un interruptor, PIN. Un minuto.')],
        ['Todo un PC con Windows, cada navegador y app', L('<a href="/windows/">Descarga para Windows</a>: añade las direcciones de IA al archivo hosts.')],
        ['Un Mac o un ordenador Linux', L('<a href="/mac-linux/">Un comando</a> en Terminal.')],
        ['Un móvil Android, también dentro de las apps', L('<a href="/android/">App para Android</a> con un filtro local y un PIN.')],
        ['Un iPhone', L('Un servicio DNS con nuestra <a href="/network/">lista gratuita</a>, o Tiempo de uso de Apple para sitios concretos.')],
        ['Todos los dispositivos del wifi', L('<a href="/network/">Listas de red</a> para Pi-hole, AdGuard Home o el DNS de la escuela u oficina.')],
      ]},
      { h: 'Bloquear ChatGPT en Chrome o Edge', steps: [
        L('Añade Mindveto con un clic desde la <a href="/browser-extension/">página de la extensión</a> (Chrome Web Store). También funciona en Edge.'),
        'Abre Mindveto, pulsa el interruptor y pon un PIN. ChatGPT, Gemini, Copilot y más de 150 herramientas de IA muestran ahora una página de bloqueo.',
        'En la página “Detalles” de la extensión, activa “Permitir en modo incógnito”, o las ventanas privadas no se bloquean.',
      ]},
      { h: 'Bloquear ChatGPT sin software', p: [
        L('Puedes hacerlo a mano. En un ordenador, añade estas líneas al archivo hosts (requiere administrador): <code>0.0.0.0 chatgpt.com</code> y <code>0.0.0.0 chat.openai.com</code>. En un router con Pi-hole o AdGuard Home, añade esos dos nombres a la lista de bloqueo.'),
        L('El problema: ChatGPT es solo una entre muchas. Gemini, Copilot, Claude, Character.AI y las demás siguen abiertas, y cada semana aparecen nuevas. Por eso Mindveto mantiene una <a href="/network/">lista pública de más de 150 servicios de IA</a> que actualizamos con regularidad. Puedes usar esa lista sin instalar nada nuestro.'),
      ]},
      { h: 'Límites honestos de cada método', list: [
        'Un bloqueo solo funciona donde lo instalas. Un niño o un compañero aún puede usar otro móvil u otra red.',
        'Quien es administrador del dispositivo puede quitar un bloqueo. Da a niños y personal una cuenta normal (sin administrador).',
        'Las extensiones de navegador no cubren otros navegadores ni apps. Para eso, bloquea en el ordenador, el móvil o la red.',
        'Las listas que bloquean dominios completos no pueden bloquear una sola página. Algunos bloqueos a nivel de página, como Bing Chat, solo funcionan en la extensión.',
      ], note: 'El bloqueo funciona mejor junto a una norma clara: cuándo se permite la IA, y por qué ahora no. Mindveto lo revisa todo en el dispositivo y no nos envía nada; solo impide que se abran direcciones de IA.', human: true },
    ],
    faq: [
      { q: '¿Cómo bloqueo ChatGPT en el móvil de mi hijo?', a: L('En Android, instala la <a href="/android/">app Mindveto</a>, activa “VPN siempre activada” y pon un PIN. En un iPhone, usa un servicio DNS con nuestra lista gratuita, o Tiempo de uso de Apple para bloquear chatgpt.com. Mira <a href="/parents/">para padres</a>.') },
      { q: '¿Cómo bloqueo ChatGPT en los ordenadores del colegio?', a: L('Instala la extensión de forma obligatoria con políticas de Chrome o Edge y bloquea la IA en el DNS del centro con el paquete IT. Los docentes también pueden usar el <a href="/exam-button/">botón de examen</a>. Mira <a href="/schools/">para escuelas</a>.') },
      { q: '¿Cómo bloqueo ChatGPT en el trabajo pero permito Copilot?', a: L('En la extensión, marca la IA que aprueba tu empresa y deja bloqueado el resto. La <a href="/paste-guard/">guardia de pegado</a> también avisa antes de pegar datos privados en un sitio de IA. Mira <a href="/offices/">para oficinas</a>.') },
      { q: '¿Bloquear ChatGPT es gratis?', a: 'Sí. El bloqueo, el PIN y el horario son gratis en Mindveto, y las listas de bloqueo son de uso libre.' },
      { q: '¿Puedo bloquear ChatGPT solo durante los deberes o el horario laboral?', a: 'Sí. La extensión tiene un horario, con las vacaciones escolares de Bélgica, Países Bajos y Francia incluidas.' },
    ],
    related: ['browser', 'android', 'network'],
  },

  policy: {
    title: 'Política de IA: plantilla gratis y generador',
    desc: 'Crea en tu navegador una política de IA de una página: herramientas aprobadas, qué nunca va a la IA y a quién preguntar. Imprime o copia. No se envía nada.',
    h1: 'Una política de IA que tu equipo lee en dos minutos.',
    lead: 'Una plantilla de una página para pequeñas oficinas y otras organizaciones. Rellena el formulario y tu navegador redacta la política por ti. O copia la plantilla de abajo y rellena las partes entre corchetes.',
    actions: [{ label: 'Crea tu propia política de IA', url: '#make', solid: true }, { label: 'Para oficinas', to: 'offices' }],
    blocks: [
      { h: 'Por qué tener una', p: ['Desde el 2 de febrero de 2025, el Reglamento europeo de IA pide a las organizaciones que usan herramientas de IA que ayuden a su personal a entenderlas (alfabetización en IA). Una política breve por escrito es un primer paso sencillo, y protege los datos de tus clientes.'] },
      { h: '1. Objetivo', p: ['Usamos la IA donde nos ayuda a trabajar mejor. Los datos de clientes y los expedientes confidenciales siguen protegidos. Esta política dice qué herramientas usamos y qué nunca entra en ellas.'] },
      { h: '2. Herramientas de IA aprobadas', list: ['[Herramienta, por ejemplo Microsoft Copilot con nuestra cuenta de empresa]: permitida para [redactar, resumir nuestros propios textos].', 'Los demás chatbots, buscadores con IA y herramientas de escritura con IA no se usan en dispositivos de trabajo ni para el trabajo.'] },
      { h: '3. Nunca en una herramienta de IA', list: ['Nombres de clientes junto con sus datos.', 'Números de cuenta y de tarjeta.', 'Números de identidad, de seguridad social u otros identificadores.', 'Contratos, declaraciones de impuestos, expedientes médicos o de RR. HH.', 'Contraseñas, códigos de acceso y claves.', 'Cualquier cosa marcada como confidencial.'] },
      { h: '4. Antes de usar un resultado de IA', list: ['Comprueba tú mismo hechos, cifras y fuentes.', 'Una persona valida cada consejo o carta que va a un cliente.', 'Di que la IA ayudó cuando un cliente lo pregunte, o cuando la ley o tus normas profesionales lo exijan.'] },
      { h: '5. Cómo lo cumplimos', list: ['En los ordenadores de trabajo, Mindveto bloquea las herramientas de IA que no aprobamos y avisa antes de pegar datos privados en un chat de IA. La comprobación se hace en el ordenador; no se envía nada.', 'Los ajustes están bloqueados con un PIN que guarda [nombre].'] },
      { h: '6. Errores y preguntas', p: ['¿Has pegado algo por error? Díselo a [nombre] el mismo día. Preferimos saberlo pronto que tarde.', 'Responsable de esta política: [nombre]. Última revisión: [fecha]. Próxima revisión: [fecha más seis meses].'], note: 'Esta plantilla te ayuda a empezar; no es asesoramiento legal. Revisa tus normas profesionales e informa al personal antes de introducir nuevas normas de IT.', human: true },
    ],
    related: ['offices', 'paste', 'pricing'],
  },

  family: {"title": "Bloquear sitios porno, de apuestas y de citas gratis", "desc": "Filtro familiar gratis: bloquea sitios porno y +18, apuestas y citas, fuerza SafeSearch y frena los trucos con VPN. Navegador, Android, Windows y Mac.", "h1": "Bloquea sitios porno, de apuestas y de citas.", "lead": "Mindveto tiene un filtro familiar junto al interruptor de IA. Tú eliges qué bloquea, y un PIN mantiene tu elección. Está apagado hasta que tú lo enciendas.", "actions": [{"label": "Descargar gratis", "to": "download", "solid": true}, {"label": "Para padres", "to": "parents"}], "blocks": [{"h": "Qué puedes activar", "list": ["Sitios para adultos: más de 60.000 sitios porno y +18.", "Apps de IA que «desnudan» y crean fotos de desnudos falsos de personas reales: bloqueadas junto con los sitios para adultos.", "SafeSearch: Google, Bing, DuckDuckGo y YouTube solo muestran resultados seguros, digan lo que digan los ajustes de búsqueda.", "Apuestas: 1.600 sitios de apuestas, casino y póker.", "Citas: 65 apps de citas y sitios de videochat aleatorio.", "Antievasión: sitios conocidos de VPN, proxy y Tor, para que el filtro no se salte con un clic.", "Cada parte tiene su propio interruptor. Funciona aparte del interruptor de IA."]}, {"h": "Cómo activarlo", "steps": ["Navegador: instala la <a href=\"/browser-extension/\">extensión de navegador</a>, ábrela y marca lo que quieras en el filtro familiar (“Family filter”).", "Android: instala la <a href=\"/android/\">app para Android</a> y usa los interruptores del filtro familiar. Así funciona en todas las apps del teléfono.", "Windows: ejecuta la <a href=\"/windows/\">descarga para Windows</a> y escribe 5. Pregunta por apuestas y citas.", "Mac y Linux: usa la <a href=\"/mac-linux/\">descarga para Mac y Linux</a> y escribe <code>sudo sh mindveto.sh family-on gambling dating</code>.", "En la extensión y en la app, pon un PIN: apagar el filtro pedirá el PIN. En un ordenador, da a tu hijo una cuenta normal (no administrador)."]}, {"h": "Límites honestos", "list": ["Ningún filtro lo atrapa todo. Cada día aparecen sitios nuevos, y aún pueden verse imágenes en chats, apps y redes sociales.", "Las listas frenan los sitios conocidos. Un niño con el teléfono de un amigo o una cuenta de administrador puede esquivarlas.", "En Android el filtro funciona mientras Mindveto está encendido. Activa “VPN siempre activa” para que siga encendido."], "note": "Mindveto no registra qué sitios se visitan y no nos envía nada. Un filtro ayuda; hablar con tu hijo ayuda más.", "human": true}, {"h": "Datos", "facts": [["Precio", "Gratis"], ["Sitios para adultos", "60.000+"], ["Sitios de apuestas", "1.600"], ["Citas y videochat", "65"], ["Listas", "Listas abiertas (licencia MIT) y nuestras propias listas"], ["Datos enviados", "Ninguno"]]}], "faq": [{"q": "¿El filtro familiar es gratis?", "a": "Sí. Hoy forma parte de las descargas gratuitas de Mindveto."}, {"q": "¿También bloquea la IA?", "a": "Solo si tú quieres. El interruptor de IA y el filtro familiar funcionan por separado: puedes usar uno sin el otro."}, {"q": "¿Funciona en un iPhone o en todo el wifi?", "a": "Todavía no hay app para iPhone. Puedes usar las mismas listas gratuitas en un filtro DNS como AdGuard Home o Pi-hole: mira <a href=\"/network/\">toda la red</a>."}, {"q": "¿Puede bloquear un sitio normal por error?", "a": "Puede pasar con cualquier lista. En la extensión puedes permitir un sitio de confianza; tu elección gana al filtro."}], "related": ["parents", "browser", "android"]},
  blog: {"title": "Blog de Mindveto: IA, niños y colegios", "desc": "Respuestas claras para familias, colegios y oficinas sobre apps de IA, amigos IA y la Ley europea de IA. Datos comprobados y límites honestos.", "h1": "Blog de Mindveto.", "lead": "Respuestas breves y comprobadas a las preguntas que familias, docentes y oficinas nos hacen sobre la IA. Cada artículo cita sus fuentes.", "blocks": [{"h": "Artículos", "list": ["<a href=\"/blog/chatgpt-customer-data-gdpr/\"><strong>ChatGPT y los datos de clientes según el RGPD</strong></a> Qué hace OpenAI con lo que pegas, qué espera el RGPD de tu oficina, y un plan en 5 pasos.", "<a href=\"/es/blog/es-character-ai-seguro-para-ninos/\"><strong>¿Es Character.AI seguro para niños?</strong></a> Las reglas de edad en 2026, los riesgos reales y cómo bloquear Character.AI y apps de amigo IA parecidas.", "<a href=\"/es/blog/ley-ia-articulo-4-colegios/\"><strong>Ley de IA, artículo 4, para colegios</strong></a> Lo que la norma de alfabetización en IA pide a un colegio en 2026, con un plan de 6 pasos para empezar esta semana."]}, {"h": "Cifras", "list": ["<a href=\"/ai-statistics/\"><strong>Niños, colegios e IA: las cifras (2026)</strong></a> 24 estadísticas comprobadas sobre chatbots, compañeros de IA, trampas, deepfakes y fugas de datos, cada una con su fuente. Libres para citar."]}], "related": ["parents", "schools", "guide"]},
  charai: {"title": "¿Es Character.AI seguro para niños? Guía para padres", "desc": "¿Es Character.AI seguro para niños? La edad mínima, el fin de los chats libres para menores de 18 en 2025, los riesgos reales y cómo bloquear Character.AI.", "h1": "¿Es Character.AI seguro para niños?", "lead": "Respuesta corta: no para niños. Character.AI es para mayores de 13 años (16 en la UE) y desde noviembre de 2025 las cuentas de menores de 18 ya no pueden chatear libremente con los personajes. Pero los controles de edad se pueden engañar, y muchas apps de «amigo IA» parecidas tienen reglas más débiles.", "blocks": [{"h": "Qué es Character.AI", "p": ["Character.AI es una web y una app donde se chatea con personajes de IA: personas inventadas, héroes de películas y juegos, bots de «novio» o «novia» y famosos. La mayoría de los personajes los crean otros usuarios.", "Los personajes responden al instante, a cualquier hora, recuerdan lo que les contaste y siempre son amables. Justo por eso parecen un amigo, y por eso los niños pueden pasar horas con ellos."]}, {"h": "Las reglas de edad en 2026", "list": ["Edad mínima: 13 años, y 16 en la Unión Europea.", "Desde finales de noviembre de 2025, las cuentas de menores de 18 ya no pueden tener conversaciones abiertas con personajes. Los adolescentes conservan otras funciones, como las historias interactivas (Stories).", "Character.AI estima la edad de cada cuenta con señales como el comportamiento y puede pedir un selfie o un documento si cree que alguien tiene menos de 18.", "Ningún control de edad es perfecto. Un niño que usa la cuenta de un padre o de un amigo mayor aún puede llegar a los chats de adultos."]}, {"h": "Los riesgos reales para los niños", "list": ["Apego emocional: un personaje que siempre está ahí puede sustituir a los amigos reales y al sueño. Vigila el uso nocturno.", "Contenido inadecuado: los personajes creados por usuarios pueden llevar la conversación hacia el sexo, la violencia o las autolesiones, incluso con filtros.", "Casos graves: en octubre de 2024 una madre de Florida demandó a Character.AI tras la muerte de su hijo de 14 años, que llevaba meses chateando con un personaje. La empresa cambió sus reglas para adolescentes al año siguiente.", "Privacidad: todo lo que escribe un niño se guarda en los servidores de la empresa.", "Imitadores: decenas de apps de amigo IA (Talkie, Chai, Janitor AI, Replika y más) ofrecen el mismo tipo de chat, a menudo con controles de edad más débiles."]}, {"h": "Señales a vigilar", "list": ["Mucho uso del móvil o del portátil tarde por la noche, a menudo con auriculares.", "Hablar de un «amigo IA» o de un personaje como si fuera una persona real.", "Esconder la pantalla, enfadarse cuando se le quita el aparato, perder interés por los amigos."]}, {"h": "Cómo bloquear Character.AI y apps parecidas", "steps": ["En el navegador (Chrome, Edge, Brave, Opera): instala la <a href=\"/es/extension-navegador/\">extensión Mindveto</a> gratuita. El interruptor «Apps de amigo IA» está activado por defecto y bloquea Character.AI, Replika, Talkie, Chai, Janitor AI y más de 20 otras. Un intento aparece en el registro de manipulación con una marca roja en el icono: lo sabes sin leer ningún chat.", "En Android: instala la <a href=\"/es/android/\">app Mindveto</a> (bloquea estos sitios en todas las apps) y en Google Family Link bloquea la app de Character.AI y activa la aprobación de nuevas descargas.", "En iPhone o iPad: abre Ajustes, luego Tiempo de uso, Restricciones de contenido y privacidad, Restricciones de contenido, Contenido web. Elige «Limitar sitios web para adultos» y añade character.ai en «No permitir nunca». Bloquea también la app en las compras del App Store.", "Para todos los aparatos de casa: usa nuestras listas gratuitas en un filtro DNS del wifi, ver <a href=\"/es/red/\">toda la red</a>.", "Pon un PIN en Mindveto y da a tu hijo una cuenta normal (no de administrador), para que el bloqueo siga activo."]}, {"h": "Primero hablar, luego bloquear", "p": ["Pregunta a tu hijo qué le gusta del personaje. A menudo es atención: alguien que escucha. Explica que un chatbot está hecho para que sigas hablando y acordad las normas juntos. Un bloqueo funciona mejor cuando el niño sabe por qué existe."], "note": "Mindveto no lee mensajes y no nos envía nada. El aviso de amigo IA solo guarda la hora de un intento, nunca el sitio ni la conversación.", "human": true}], "faq": [{"q": "¿Para qué edad es Character.AI?", "a": "A partir de 13 años, y de 16 en la Unión Europea. Desde noviembre de 2025 los menores de 18 no pueden tener conversaciones abiertas con personajes."}, {"q": "¿Tiene Character.AI control parental?", "a": "Ofrece «Parental Insights»: un correo semanal a un padre con el tiempo de uso y los personajes más usados, no las conversaciones. El adolescente debe añadir el correo del padre, así que solo funciona si colabora."}, {"q": "¿Puede mi hijo saltarse un bloqueo?", "a": "A veces: con otro móvil, el wifi de un amigo o una cuenta de administrador. Por eso un PIN, una cuenta de usuario normal y una conversación importan tanto como el bloqueo. Mira nuestra lista honesta de <a href=\"/es/trucos-evasion/\">trucos de evasión</a>."}, {"q": "¿Mindveto es gratis?", "a": "Sí. La extensión de navegador, la app de Android y las descargas para ordenador son gratuitas."}], "related": ["parents", "browser", "android"], "article": {"date": "2026-11-18", "sources": [["TechCrunch: Character.AI ends open-ended chat for under-18s (29 Oct 2025)", "https://techcrunch.com/2025/10/29/character-ai-is-killing-the-chatbot-experience-for-minors/"], ["eSafety Commissioner (Australia): Character.AI guide", "https://www.esafety.gov.au/key-topics/esafety-guide/characterai"], ["Internet Matters: What is Character.AI? Parent guide", "https://www.internetmatters.org/hub/news-blogs/what-is-character-ai-parent-guide/"], ["Google Family Link Help: manage your child's apps", "https://support.google.com/families/answer/7101025"]]}},
  aiact: {"title": "Ley de IA, artículo 4: qué deben hacer los colegios", "desc": "¿Se aplica la Ley europea de IA a los colegios? Lo que pide en 2026 el artículo 4 sobre alfabetización en IA tras el Digital Omnibus, con un plan de 6 pasos.", "h1": "Ley de IA, artículo 4: qué deben hacer los colegios.", "lead": "Respuesta corta: sí, se aplica a tu colegio si el personal usa herramientas de IA. El artículo 4 pide al colegio que tome medidas para desarrollar la alfabetización en IA de su personal. No hay examen ni certificado, pero debes poder mostrar lo que hiciste.", "blocks": [{"h": "¿Se aplica la Ley de IA a mi colegio?", "p": ["La Ley de IA (AI Act) llama «responsable del despliegue» a la organización que usa un sistema de IA bajo su propia autoridad. Un colegio cuyos docentes usan ChatGPT o Copilot, una herramienta de corrección con IA o la función de IA de una plataforma de aprendizaje es responsable del despliegue.", "El artículo 4 trata del personal y de otras personas que usan la IA en nombre del colegio. Los alumnos no están cubiertos por el artículo 4 en sí, pero enseñarles sobre IA es el siguiente paso lógico."]}, {"h": "Qué dice el artículo 4 en 2026", "list": ["Se aplica desde el 2 de febrero de 2025, en todos los países de la UE.", "La modificación «Digital Omnibus» de 2026, en vigor desde el 27 de julio de 2026, lo reescribió: el colegio debe tomar medidas para apoyar la alfabetización en IA de su personal, sin tener que garantizar un nivel fijo para cada persona.", "Las autoridades nacionales de vigilancia del mercado supervisan la ley desde agosto de 2026.", "La ley no fija una multa propia solo para el artículo 4. Pero si algo sale mal, por ejemplo datos de alumnos pegados en un chatbot gratuito, la falta de formación puede jugar en contra del colegio, también ante el RGPD.", "Algunos usos de la IA en el colegio son de «alto riesgo» (anexo III): IA que decide la admisión, califica trabajos, asigna un nivel o vigila a los alumnos en los exámenes. Para ellos hay reglas más estrictas, en una fecha posterior tras el aplazamiento de 2026."]}, {"h": "Un plan de 6 pasos para este curso", "steps": ["Haz una lista de las herramientas de IA en uso: también las gratuitas que los docentes usan por su cuenta y las funciones de IA dentro de herramientas que ya tenéis.", "Decide qué herramientas se permiten y escribe una política de IA breve. Empieza con nuestra <a href=\"/es/plantilla-politica-ia/\">plantilla de política de IA</a> gratuita.", "Da una formación corta por función: para todo el personal, qué es la IA, por qué se equivoca y por qué los datos de alumnos nunca van a un chatbot gratuito; más para informática, orientación y dirección.", "Explica las normas a familias y alumnos, por ejemplo con una carta al inicio del trimestre.", "Fija normas para pruebas y exámenes. El <a href=\"/es/boton-examen/\">botón de examen</a> gratuito apaga la IA para toda una clase durante una prueba.", "Lleva un registro sencillo: fecha, participantes y contenido. Esa es tu prueba."]}, {"h": "Qué puedes mostrar a una inspección", "list": ["Tu política de IA y la lista de herramientas aprobadas.", "Fechas de formación, temas y participantes.", "La carta a las familias y las normas para las pruebas.", "La configuración usada en los dispositivos del colegio."]}, {"h": "Dónde ayuda Mindveto, y dónde no", "list": ["IA aprobada: permite solo las herramientas de tu política y mantén el resto bloqueado.", "La <a href=\"/es/guardia-pegado/\">guardia de pegado</a> avisa antes de que números de cuenta, listas de correos o textos marcados como confidenciales lleguen a un sitio de IA.", "El botón de examen bloquea la IA para toda una clase durante una prueba.", "Mindveto no es un curso de formación y no hace que un colegio cumpla por sí solo. La formación y la política son tu parte."], "note": "Esta página es información general, no asesoramiento legal. Consulta el texto oficial en EUR-Lex y las orientaciones de tu ministerio de educación."}], "faq": [{"q": "¿Los docentes necesitan un certificado de alfabetización en IA?", "a": "No. El artículo 4 no pide certificado ni prueba. Pide que el colegio tome medidas adecuadas, como formación, y conviene anotar lo que hiciste."}, {"q": "¿Hay multa por ignorar el artículo 4?", "a": "La ley no fija una multa propia solo para el artículo 4. Las autoridades nacionales lo supervisan, y la falta de formación puede jugar en contra de un colegio si se incumple otra norma, por ejemplo el RGPD."}, {"q": "¿También cubre a los alumnos?", "a": "El artículo 4 trata del personal y de otras personas que usan la IA en nombre del colegio. No nombra a los alumnos, pero la mayoría de los colegios también les enseña sobre IA."}, {"q": "¿Se aplica la Ley de IA fuera de la UE?", "a": "Se aplica a los colegios de la UE que usan IA y a las empresas que ofrecen IA en la UE, estén donde estén."}], "related": ["schools", "policy", "exam"], "article": {"date": "2026-11-18", "sources": [["EUR-Lex: AI Act, Regulation (EU) 2024/1689", "https://eur-lex.europa.eu/eli/reg/2024/1689/oj"], ["European Commission: AI talent, skills and literacy", "https://digital-strategy.ec.europa.eu/en/policies/ai-talent-skills-and-literacy"], ["KI-Campus: AI Omnibus recalibrates Article 4, AI literacy remains mandatory", "https://ki-campus.org/en/blog/eu-ai-act-ai-omnibus-recalibrates-article-4-ai-literacy-remains-mandatory"], ["CMS: Compulsory or optional? AI literacy and the AI Act", "https://cms.law/en/bel/legal-updates/compulsory-or-optional-ai-literacy-a-central-component-of-compliance-with-ai-act"]]}},
  aibutton: {"title": "Quitar el botón de IA en Opera, Edge y Chrome", "desc": "Oculta o desactiva Opera AI (antes Aria), Copilot en Edge y Gemini en Chrome, paso a paso. Comprobado con las páginas de ayuda oficiales en diciembre de 2026.", "h1": "Quitar el botón de IA en Opera, Edge y Chrome.", "lead": "Opera, Microsoft Edge y Google Chrome tienen ahora cada uno un botón de IA integrado. Puedes ocultarlo o desactivarlo en la configuración del propio navegador en un minuto. Comprobamos cada paso con las páginas de ayuda oficiales el 4 de diciembre de 2026.", "actions": [{"label": "Windows: desactivarlo para todos los usuarios", "to": "windows", "solid": true}, {"label": "Bloquear también los sitios de IA", "to": "browser"}], "blocks": [{"h": "Opera: desactivar Opera AI (antes Aria)", "p": ["Desde finales de 2025, la IA integrada de Opera se llama Opera AI. Sustituyó a Aria en Opera One, Opera GX y Opera Air. Opera le da tres interruptores, tanto en la configuración como en Easy Setup."], "steps": ["Abre Opera y pulsa Alt+P para abrir la configuración. O abre Easy Setup: el icono a la derecha de la barra de direcciones, arriba a la derecha.", "Busca los tres interruptores de Opera AI.", "Desactiva “Opera AI”. Es el interruptor principal: todas las funciones de Opera AI del navegador se apagan.", "¿Solo quieres ocultar el botón? Deja activado el interruptor principal y desactiva el segundo, el del botón “AI” de arriba a la derecha.", "El tercer interruptor, “AI Prompts”, muestra sugerencias de IA al seleccionar texto en una página. Desactívalo también si no las quieres."], "note": "Las páginas de ayuda de Opera no dicen en qué parte de la configuración están estos interruptores, y no pudimos probar todas las versiones de Opera. Si no los encuentras, usa Easy Setup. Los nombres aparecen en inglés, como en las páginas oficiales; en tu navegador pueden estar en español."}, {"h": "Microsoft Edge: ocultar el botón de Copilot", "steps": ["Abre Edge, haz clic en los tres puntos (…) arriba a la derecha y luego en “Settings” (Configuración).", "Haz clic en “Appearance” (Apariencia) y luego en “Copilot and Sidebar”.", "En “App specific settings”, selecciona “Copilot”.", "Desactiva “Show Copilot button on the toolbar”."], "note": "Así ocultas el botón; Copilot sigue en Edge. Edge también tiene funciones de Copilot más nuevas, como Copilot Mode. No encontramos ninguna página oficial de Microsoft con pasos para desactivarlas, así que no lo adivinamos aquí. Los nombres de menú están en inglés, como en la página oficial de Microsoft; en tu navegador aparecen en español."}, {"h": "Google Chrome: ocultar Gemini y el Modo IA", "steps": ["Abre Chrome, haz clic en Más (⋮) arriba a la derecha y luego en “Configuración”.", "Haz clic en “Innovaciones de IA” y luego en “Gemini en Chrome”. Si el menú de la izquierda está oculto, haz clic primero en Menú.", "En “Preferencias”, desactiva “Mostrar Gemini en la parte superior del navegador”. En Windows, desactiva también “Mostrar Gemini en la bandeja del sistema y activar la combinación de teclas en Windows”; en un Mac, “Mostrar Gemini en la barra de menú de Mac y activar la combinación de teclas en macOS”.", "Más rápido: haz clic con el botón derecho en la parte superior del navegador y selecciona “Desfijar Gemini”.", "Modo IA en la barra de direcciones: haz clic con el botón derecho en la barra de direcciones y desmarca “Mostrar siempre el Modo IA”. Así se ocultan “Modo IA” y “Añadir pestañas y más”."], "note": "Gemini en Chrome necesita un perfil de Chrome con la sesión iniciada (no en modo incógnito) y llega país por país. El 4 de diciembre de 2026, la lista de Google incluía, entre otros, EE. UU., el Reino Unido, Canadá, México y Marruecos, pero ningún país de la UE. ¿No ves el botón de Gemini? Entonces aún no está en tu ordenador. Los padres que supervisan la cuenta de Google de su hijo con Family Link pueden desactivarle el acceso a Gemini en Chrome."}, {"h": "Para todo un centro o una oficina: directivas del navegador", "list": ["Chrome: pon la directiva GeminiSettings en 1 (“Do not allow Gemini integrations”) y AIModeSettings en 1 (el Modo IA deja de estar disponible). En la consola de administración de Google (menús en inglés): Devices > Chrome > Settings y luego Generative AI > Gemini integrations.", "Edge: la directiva HubsSidebarEnabled desactivada significa que la barra lateral no se muestra nunca; Microsoft la usa para apagar Copilot Chat en Edge por completo. Desde Edge 141, solo Microsoft365CopilotChatIconEnabled controla el botón de Copilot de la barra de herramientas, y Microsoft la describe para perfiles de trabajo o de centro educativo (Entra ID).", "Opera: no encontramos ninguna página oficial de Opera con una directiva para Opera AI, así que no damos ninguna. Usa los interruptores de arriba."]}, {"h": "Cómo ayuda Mindveto", "list": ["La <a href=\"/windows/\">descarga para Windows</a>, opción 3, aplica por ti las directivas oficiales en un solo paso: Gemini, el Modo IA, Ayúdame a escribir y otras funciones de IA en Chrome; la barra lateral y el botón de Copilot en Edge; y Copilot, Recall y Click to Do en el propio Windows. La opción 4 lo vuelve a activar. Después, Chrome y Edge indican que los administra tu organización: es normal.", "Da a los niños o al personal una cuenta estándar (no administrador): así no pueden deshacer la opción 3. Un ajuste cambiado a mano en el navegador, como arriba, lo puede volver a cambiar cualquiera que use ese navegador.", "Límites, con honestidad: Microsoft describe la directiva del botón de Copilot para perfiles de trabajo y de centro educativo, así que en un PC de casa oculta también el botón a mano (pasos de Edge arriba). La opción 3 no cambia nada en Opera, y nuestra lista de bloqueo no cubre Opera AI: desactívalo en Opera.", "La <a href=\"/browser-extension/\">extensión de navegador</a> para Chrome, Edge, Brave y Opera bloquea sitios de IA como gemini.google.com y copilot.microsoft.com en cada pestaña, protegida con un PIN. La opción 1 de la descarga para Windows los bloquea para todos los navegadores y apps del PC. Ninguna de las dos puede quitar un botón que forma parte del propio navegador: para eso, usa la configuración de arriba."], "note": "Ocultar un botón no es lo mismo que bloquear la IA: ChatGPT, Claude y otros sitios de IA siguen abriéndose en una pestaña. Mindveto bloquea más de 150 y no lee nada de lo que escribes.", "human": true}], "faq": [{"q": "¿Ocultar el botón apaga la IA?", "a": "No siempre. En Opera, el interruptor principal “Opera AI” apaga todas las funciones de Opera AI. En Edge y Chrome, ocultar el botón solo quita el acceso directo; las directivas del navegador (o la opción 3 de la descarga para Windows) desactivan las funciones."}, {"q": "¿Puede mi hijo volver a activar el botón?", "a": "Sí, si solo lo ocultaste en la configuración del navegador. Las directivas que aplica la <a href=\"/windows/\">descarga para Windows</a> quedan bloqueadas para una cuenta estándar (no administrador)."}, {"q": "¿Por qué no veo Gemini en Chrome?", "a": "Google lo lanza país por país. El 4 de diciembre de 2026 aún no estaba disponible en ningún país de la UE, tampoco en España. Además necesita un perfil de Chrome con la sesión iniciada y no funciona en modo incógnito."}, {"q": "¿Funciona en un Mac?", "a": "Los pasos en el navegador son los mismos en un Mac. La descarga para Windows es solo para Windows; en un Mac, usa la configuración del navegador y la <a href=\"/browser-extension/\">extensión de navegador</a>."}], "related": ["windows", "browser", "guide"], "article": {"date": "2026-12-04", "sources": [["Opera blog: Opera AI comes to Opera One, Opera GX, and Opera Air (11 Dec 2025)", "https://blogs.opera.com/news/2025/12/opera-ai-comes-to-opera-one-opera-gx-opera-air/"], ["Opera: Opera AI (previously Aria AI)", "https://www.opera.com/features/opera-ai"], ["Opera Help: keyboard shortcuts (Settings: Alt+P) and Easy Setup", "https://help.opera.com/en/latest/shortcuts/"], ["Microsoft Learn: Manage Copilot Chat, show the Copilot button in the toolbar", "https://learn.microsoft.com/en-us/copilot/manage/manage-copilot-chat"], ["Microsoft Learn: Edge policy Microsoft365CopilotChatIconEnabled", "https://learn.microsoft.com/en-us/deployedge/microsoft-edge-browser-policies/microsoft365copilotchaticonenabled"], ["Microsoft Learn: Edge policy HubsSidebarEnabled", "https://learn.microsoft.com/en-us/deployedge/microsoft-edge-browser-policies/hubssidebarenabled"], ["Google Chrome Help: Use Gemini in Chrome", "https://support.google.com/chrome/answer/16283624?hl=es"], ["Google Chrome Help: Use AI Mode in Chrome", "https://support.google.com/chrome/answer/16704170?hl=es"], ["Chrome Enterprise and Education Help: Gemini in Chrome (supported regions, GeminiSettings)", "https://support.google.com/chrome/a/answer/16291696?hl=en"], ["Chrome Enterprise: AIModeSettings policy", "https://chromeenterprise.google/policies/ai-mode-settings/"]]}, "checked": "2026-12-04"},
  vision: {"title": "Visión de Mindveto: un interruptor de IA independiente", "desc": "Hacia dónde va Mindveto: de bloquear la IA en tus dispositivos hoy a un interruptor independiente para robots y drones. Qué funciona ya y qué es una meta.", "h1": "Un interruptor para toda IA. En tus manos.", "lead": "Hoy, Mindveto bloquea ChatGPT y más de 150 servicios de IA en móviles, navegadores, ordenadores y redes. Nuestra meta a largo plazo es mayor: un interruptor independiente para la IA de robots, drones y máquinas inteligentes. Esta página dice con claridad qué funciona hoy y qué es todavía una meta.", "actions": [{"label": "Lo que funciona hoy", "to": "download", "solid": true}, {"label": "Acerca de Mindveto", "to": "about"}], "blocks": [{"h": "Lo que funciona hoy", "list": ["Un solo interruptor bloquea ChatGPT, Gemini, Character.AI y más de 150 servicios de IA.", "En navegadores, Android, Windows, Mac, Linux y en toda una red.", "Un PIN decide quién puede volver a activar la IA, y un registro muestra cada intento.", "Todo se comprueba en el propio dispositivo. No se nos envía nada."]}, {"h": "Por qué un interruptor independiente", "p": ["La IA sale de la ventana del chat y entra en robots, drones, coches y las máquinas de nuestras casas. Cada fabricante construirá su propio botón de parada. Pero un botón hecho por el fabricante sigue siendo el botón del fabricante.", "Queremos un interruptor que sea del propietario y funcione sea quien sea el fabricante, como el cuadro eléctrico de tu casa. Eso es lo que Mindveto llama el control humano sobre la IA."]}, {"h": "Lo que la ley ya pide", "list": ["El Reglamento europeo de IA, <a href=\"https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14\" rel=\"noopener\">artículo 14</a>: una persona debe poder interrumpir un sistema de IA de alto riesgo con un botón de «parada» o un procedimiento similar, para que se detenga de forma segura. Se aplica desde el 2 de diciembre de 2027 o el 2 de agosto de 2028, según el tipo de sistema.", "El <a href=\"https://osha.europa.eu/en/legislation/directive/regulation-20231230eu-machinery\" rel=\"noopener\">Reglamento europeo de máquinas 2023/1230</a> fija normas de seguridad para máquinas y ahora cubre también robots autónomos, equipos conectados e IA. La mayor parte se aplica desde el 20 de enero de 2027.", "La ley dice que debe existir un botón de parada. No dice quién lo construye. Ahí hay sitio para uno independiente."], "note": "Información general, no asesoramiento jurídico. Lee el texto oficial del Reglamento de IA en EUR-Lex."}, {"h": "Tres niveles de control", "list": ["<strong>1. IA apagada.</strong> Chatbots y servicios de IA en tu móvil, navegador y ordenador. Funciona hoy.", "<strong>2. Conexión cortada.</strong> La IA en la nube de los dispositivos inteligentes en casa y en el trabajo, con un filtro de red. En parte hoy, con la opción para toda la red; queremos ampliarlo.", "<strong>3. Parada segura.</strong> Robots, drones y máquinas con IA a bordo: un estándar abierto que los fabricantes integran, y una llave física en manos del propietario. Es una meta. Necesita socios y certificación."]}, {"h": "Hacia dónde vamos", "steps": ["Ahora: bloquear la IA en móviles, navegadores y ordenadores para familias, escuelas y oficinas.", "Meta para 2027: ampliar el filtro de red para cortar la IA en la nube de los dispositivos inteligentes.", "Meta para 2027–2028: publicar un primer borrador abierto del estándar, de acuerdo con las normas europeas.", "Meta desde 2029: una llave Veto física, certificación y un sello «Mindveto Override Ready» para fabricantes."]}, {"h": "Las reglas que nos imponemos", "list": ["El interruptor es del propietario, no del fabricante.", "Funciona sin internet.", "Detiene con seguridad: sin caídas ni choques repentinos.", "Cada uso queda en un registro que nadie puede borrar.", "Nunca entramos en dispositivos ajenos, no interferimos señales ni apagamos la máquina de otra persona."]}, {"h": "Límites honestos", "list": ["Mindveto no puede apagar hoy un robot, un dron ni un coche. Nada de lo que ofrecemos lo hace todavía.", "La IA que funciona dentro de un dispositivo sigue funcionando si se corta internet. El nivel 3 solo funciona si el fabricante integra la parada.", "Las fechas de esta página son metas, no promesas."], "note": "¿Fabricas robots, drones o dispositivos de IA? Queremos trabajar contigo en un interruptor independiente: hello@mindveto.app", "human": true}], "faq": [{"q": "¿Puede Mindveto apagar hoy mi robot o mi dron?", "a": "No. Hoy Mindveto bloquea servicios de IA en móviles, navegadores, ordenadores y redes. Apagar un robot o un dron es una meta para el futuro, y el fabricante tiene que integrar una parada."}, {"q": "¿Está listo el estándar?", "a": "No. Trabajamos en un primer borrador abierto. Cuando exista, lo publicaremos aquí."}, {"q": "¿Bloquear la IA seguirá siendo gratis?", "a": "Sí. Bloquear sigue siendo gratis, como prometemos en la página Acerca de."}, {"q": "¿Por qué querrían los fabricantes un interruptor independiente?", "a": "Las nuevas normas europeas piden un botón de parada para la IA de alto riesgo. Un estándar abierto e independiente permite a los propietarios confiar en esa parada, sea quien sea el fabricante."}], "related": ["about", "network", "bypass"], "checked": "2026-12-12"},
  ...PR.pages,
  ...LK.pages,
  ...TR.pages,
  ...ASK.es.pages,
};
