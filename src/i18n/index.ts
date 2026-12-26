export type Lang = 'es' | 'en';
export const LANGS: Lang[] = ['es', 'en'];

/* URL del receptor de visitas (worker/). Vacía = sin registro, sin enlace ni página de privacidad. */
export const VISITS_ENDPOINT: string = import.meta.env.PUBLIC_VISITS_ENDPOINT ?? '';
export const EMAIL = 'juandiegovaldesm03@gmail.com';
export const GITHUB = 'https://github.com/xJDvm';
export const LINKEDIN = 'https://www.linkedin.com/in/juan-diego-vald%C3%A9s-merch%C3%A1n-637981278/';
// TODO(usuario): añadir el CV en PDF cuando esté actualizado.
// export const CV_URL = '';

/* Datos indicados por el usuario: 4 años de experiencia construyendo software (nov 2026).
   Nexus Challenge: ganador; Intelix y AWS Kiro se nombran solo en ese logro, por petición explícita.
   Todas las cifras salen de research/ (conteos sobre los repositorios); no hay métricas de negocio inventadas. */

/** Slug público de un caso por idioma (si no hay entrada, el slug es la clave). */
const CASE_SLUGS: Record<string, Record<Lang, string>> = {
  clinic: { es: 'clinica', en: 'clinic' },
};
export const caseSlug = (l: Lang, key: string) => CASE_SLUGS[key]?.[l] ?? key;

export const paths = {
  home: (l: Lang) => `/${l}/`,
  privacy: (l: Lang) => (l === 'es' ? '/es/privacidad/' : '/en/privacy/'),
  case: (l: Lang, key: string) => (l === 'es' ? `/es/proyectos/${caseSlug('es', key)}/` : `/en/projects/${caseSlug('en', key)}/`),
};

/** Área principal de un proyecto: sirve para el filtro de la lista. */
export type Area = 'fullstack' | 'cloud' | 'ai';

export type Project = {
  /** Identificador estable (diagrama animado en src/lib/chains.ts). */
  id: string;
  year: string;
  title: string;
  kind: string;
  role: string;
  area: Area[];
  desc: string;
  points: string[];
  figures?: { v: string; l: string }[];
  stack: string[];
  /** Clave del caso de estudio (página de detalle). */
  caseKey?: string;
  /** Clave de la galería de capturas (src/lib/shots.ts). */
  gallery?: string;
  link?: string;
};
export type Mini = { year: string; title: string; desc: string; stack: string; caseKey?: string; link?: string; gallery?: string };
export type Job = { when: string; title: string; org: string; summary: string; points: string[]; award?: { label: string; text: string } };
export type Edu = { when: string; what: string; where: string; status?: string };

const mail = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

const es = {
  htmlLang: 'es',
  locale: 'es_VE',
  metaTitle: 'Juan Diego Valdés M. | Ingeniero de software full-stack y AWS',
  metaDesc: 'Ingeniero de software full-stack con 4 años de experiencia: aplicaciones web con React, Next.js y NestJS, arquitectura serverless en AWS e integraciones. Disponible para empleo y freelance.',
  skip: 'Saltar al contenido',
  navLabel: 'Principal',
  langLabel: 'Idioma',
  langCurrent: 'Idioma actual',
  themeToDark: 'Activar modo oscuro',
  themeToLight: 'Activar modo claro',
  homeAria: 'Juan Diego Valdés, inicio',
  nav: [['proyectos', 'Proyectos'], ['experiencia', 'Experiencia'], ['stack', 'Stack'], ['contacto', 'Contacto']] as [string, string][],
  navCta: 'Escríbeme',

  status: 'Abierto a empleo y freelance',
  role: 'Ingeniero de software full-stack',
  lede: 'Desarrollador full-stack en Valencia, Venezuela. Desde 2024 construyo para un cliente retail los backends serverless en AWS, las aplicaciones en Next.js y las integraciones con SAP que usan sus equipos de ventas. Por mi cuenta hago proyectos completos para clientes pequeños, de la base de datos a la interfaz.',
  keywords: ['Full-stack', 'Arquitectura en la nube', 'Integraciones', 'IA aplicada'],
  ctaWork: 'Ver proyectos',
  ctaMail: 'Escribirme',
  mailHref: mail('Oportunidad para Juan Diego'),
  profileLabel: 'En resumen',
  sysH: 'Arquitecturas que he llevado a producción',
  sysItems: ['Ventas B2B · AWS serverless', 'Clínica · AWS con IA', 'Despachos · Next.js en AWS', 'App para dos · Cloudflare', 'App deportiva · móvil y API'],
  toolsLabel: 'Herramientas con las que trabajo',
  profile: [
    ['Rol actual', 'Desarrollador de aplicaciones en una consultora de software (desde 2024)'],
    ['Enfoque', 'Full-stack, arquitectura en la nube (AWS y Cloudflare) e integraciones'],
    ['Stack principal', 'TypeScript, React, Next.js, NestJS, Python, PostgreSQL, AWS'],
    ['Ubicación', 'Valencia, Venezuela (GMT-4), en remoto'],
    ['Idiomas', 'Español nativo, inglés B2'],
    ['Formación', 'Ingeniero en Computación (UJAP, 2025)'],
  ] as [string, string][],
  stats: [
    { v: '4 años', l: 'de experiencia profesional, en equipo y por mi cuenta' },
    { v: 'AWS y Cloudflare', l: 'en producción, con infraestructura como código y despliegue continuo' },
    { v: 'Ganador', l: 'del Nexus Challenge 2026 con un bot de ventas completo' },
  ],

  projNum: '01',
  projH: 'Proyectos seleccionados',
  projP: 'Trabajo para clientes y proyectos propios. El código de los clientes es privado, así que explico la arquitectura y lo que hice yo.',
  filterLabel: 'Filtrar proyectos por área',
  filters: [['all', 'Todos'], ['fullstack', 'Full-stack'], ['cloud', 'Nube'], ['ai', 'IA']] as [string, string][],
  readCase: 'Caso completo',
  viewShots: 'Ver capturas',
  repo: 'Repositorio',
  pointsLabel: 'Puntos clave',
  projects: [
    {
      id: 'messaging', year: '2024–2025', title: 'Integración de mensajería para ventas B2B', kind: 'Backend serverless · cliente retail', role: 'Desarrollador principal',
      area: ['cloud'],
      desc: 'Backend que conecta el canal de ventas a empresas de un cliente retail (en Respond.io) con sus sistemas internos. Cada evento de mensajes, contactos y conversaciones entra por API Gateway, se reparte por SNS a colas SQS independientes, lo procesa una Lambda y termina en Aurora PostgreSQL.',
      points: [
        'Fan-out por tipo de evento: si un proceso falla o se atrasa, los demás siguen.',
        'Procesos de negocio aislados: avisos fuera de horario, palabras clave, despachos y cotizaciones desde SAP.',
        'Infraestructura como código con AWS SAM, desplegada igual en cada ambiente.',
      ],
      stack: ['Python 3.12', 'AWS SAM', 'API Gateway', 'SNS', 'SQS', 'Lambda', 'Aurora PostgreSQL', 'EventBridge'],
      caseKey: 'respondio-aws',
    },
    {
      id: 'dispatch', year: '2025–2026', title: 'Formularios y panel de despachos', kind: 'Aplicación web · cliente retail', role: 'Desarrollador principal (en pareja)',
      area: ['fullstack'],
      desc: 'Formularios públicos de despacho a domicilio, retiro en tienda y confirmación, que se abren con enlaces cifrados generados por los flujos de mensajería, y un panel donde los asesores gestionan solicitudes y cotizaciones por cliente.',
      points: [
        'Next.js 15 con App Router y React 19, conectado a las Lambdas del backend con AWS SDK v3.',
        'Acceso de asesores con NextAuth y cuentas corporativas de Google; formularios públicos por enlace cifrado.',
        'Construido en pareja: soy autor de la mayor parte del código.',
      ],
      stack: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind', 'NextAuth', 'AWS Lambda', 'DynamoDB'],
    },
    {
      id: 'sportapp', year: '2026', title: 'SportApp · reservas de canchas', kind: 'Producto · backend y panel web', role: 'Autor del backend',
      area: ['fullstack'],
      desc: 'Plataforma para reservar canchas deportivas desde el móvil y administrarlas desde un panel web: canchas, horarios, pagos, promociones y empleados sobre el mismo dominio de reservas.',
      points: [
        'Arquitectura hexagonal por módulos, con errores como valores (tipo Result) y API versionada /api/v1.',
        'La base de datos impide reservar dos veces la misma cancha a la misma hora (restricción EXCLUDE en PostgreSQL).',
        'Dos dominios de identidad: clientes del móvil y empleados con roles; contraseñas con argon2 y JWT.',
      ],
      figures: [{ v: '16', l: 'módulos' }, { v: '69', l: 'casos de uso' }, { v: '38', l: 'tablas' }, { v: '89', l: 'pruebas + 64 propiedades' }],
      stack: ['TypeScript', 'Express 5', 'PostgreSQL', 'Zod', 'Vitest', 'fast-check', 'React 19', 'Expo'],
      caseKey: 'sportapp', gallery: 'sportapp',
    },
    {
      id: 'money', year: '2026', title: 'Money Tracker · finanzas personales', kind: 'Producto propio · código abierto', role: 'Autor',
      area: ['fullstack', 'cloud'],
      desc: 'Aplicación de finanzas personales que convierte una frase como «12.5 almuerzo efectivo» en un gasto categorizado. Lleva varias cuentas y monedas con contabilidad de partida doble y se instala en el móvil como PWA, con inicio de sesión por Face ID.',
      points: [
        'Un Worker de Cloudflare en TypeScript con D1 (SQLite) y un frontend en módulos ES, sin framework ni paso de build.',
        'Dinero en centavos enteros y movimientos que se anulan en vez de borrarse, así que cualquier cambio se puede deshacer.',
        'Passkeys (WebAuthn), recordatorios de pagos por Web Push y un pipeline que prueba cada push y despliega con punto de restauración de la base.',
      ],
      figures: [{ v: '25', l: 'pruebas unitarias del parser y los cobros' }, { v: '7', l: 'migraciones SQL' }],
      stack: ['TypeScript', 'Cloudflare Workers', 'D1 (SQLite)', 'WebAuthn', 'Web Push', 'PWA', 'GitHub Actions'],
      gallery: 'money',
    },
    {
      id: 'couple', year: '2026', title: 'Couple Hub · app privada para dos', kind: 'Producto propio · código abierto', role: 'Autor',
      area: ['fullstack', 'cloud'],
      desc: 'PWA instalable para una pareja: películas por ver, lugares, fechas especiales con cuenta regresiva, una ruleta para decidir, recuerdos con fotos e ideas de regalo, con notificaciones push.',
      points: [
        'Un solo Worker de Cloudflare sirve la app en React 19 y la API, con D1 para los datos y R2 para las fotos privadas; todo en el plan gratuito.',
        'Local-first: una copia vive en el teléfono, funciona sin conexión y sincroniza a través de una cola de envíos pendientes.',
        'Login sin terceros (contraseña con PBKDF2 y luego passkey o Face ID) y Web Push escrito desde cero sobre WebCrypto, sin dependencias.',
      ],
      figures: [{ v: '9', l: 'migraciones SQL' }, { v: '0', l: 'servidores propios' }],
      stack: ['React 19', 'Vite', 'TypeScript', 'Cloudflare Workers', 'D1', 'R2', 'WebAuthn', 'Web Push', 'PWA'],
      gallery: 'couple',
    },
    {
      id: 'show3d', year: '2026', title: 'Presentación 3D interactiva', kind: 'Producto propio · repositorio público', role: 'Autor',
      area: ['fullstack', 'cloud'],
      desc: 'Una historia contada en 3D en el navegador: un narrador animado la cuenta con voz grabada, quien presenta avanza con el teclado y el público participa desde su teléfono tras escanear un código QR.',
      points: [
        'La pantalla grande y los teléfonos se sincronizan en tiempo real por WebSockets, con una sala por Durable Object en Cloudflare.',
        'Cada acto pide algo distinto al público: tocar para construir un puente, lanzar aviones de papel, votar o dejar un deseo.',
        'El motor está separado del contenido: cada quien cuenta su historia en una carpeta que git ignora, con guías para Claude Code.',
      ],
      stack: ['TypeScript', 'Three.js', 'Vite', 'Cloudflare Workers', 'Durable Objects', 'WebSockets', 'Web Audio'],
      gallery: 'show3d', link: 'https://github.com/xJDvm/interactive-3d-presentation',
    },
    {
      id: 'clinic', year: '2026', title: 'Atención automatizada para una clínica', kind: 'Full-stack en AWS · cliente', role: 'Autor único',
      area: ['fullstack', 'cloud', 'ai'],
      desc: 'Atención a pacientes por Messenger e Instagram con IA, una aplicación web interna para el equipo y una memoria compartida de pacientes para los directores médicos, en cuatro repositorios.',
      points: [
        'Entrada por eventos con firma HMAC verificada, cola FIFO por paciente e idempotencia en base de datos.',
        'Agrupa ráfagas de mensajes y pasa a una persona cuando hace falta; nunca responde dos veces.',
        'Desde diciembre responde con un modelo de Amazon Bedrock elegido por evaluación (17 o 18 de 18 escenarios): los mensajes ya no salen de AWS.',
        'Despliegues con GitHub Actions y OIDC, sin llaves guardadas, en stacks separados por producto.',
      ],
      figures: [{ v: '29', l: 'tablas' }, { v: '21', l: 'migraciones' }, { v: '176', l: 'pruebas' }],
      stack: ['Node 20', 'React', 'Vite', 'PostgreSQL', 'AWS SAM', 'Lambda', 'SQS FIFO', 'Aurora', 'Amazon Bedrock', 'Meta Graph API', 'GitHub Actions'],
      caseKey: 'clinic', gallery: 'clinic',
    },
    {
      id: 'b2b', year: '2026', title: 'Plataforma B2B de compras', kind: 'Arquitectura · proyecto propio', role: 'Autor',
      area: ['fullstack', 'cloud'],
      desc: 'Plataforma de compras entre empresas para clínicas: pedidos, ofertas de proveedores en dos monedas y aprobaciones según el monto, con núcleo serverless en AWS Lambda.',
      points: [
        'Monorepo en TypeScript con arquitectura hexagonal: dominio, aplicación, contratos y adaptadores.',
        'PostgreSQL como fuente de verdad: transacciones, bloqueos de fila, RLS y dinero exacto.',
        'DynamoDB solo guarda proyecciones reconstruibles: si falla, se degradan lecturas, no la corrección.',
      ],
      stack: ['TypeScript', 'AWS Lambda', 'AWS CDK', 'PostgreSQL', 'Drizzle', 'Zod', 'DynamoDB'],
    },
    {
      id: 'assistants', year: '2025–2026', title: 'Asistentes de IA para atención al cliente', kind: 'IA aplicada · cliente retail', role: 'Autor único',
      area: ['ai', 'cloud'],
      desc: 'Tres asistentes que atienden ventas, recepción y soporte por WhatsApp y web, gobernados como código, y la migración del asistente de ventas a Amazon Bedrock AgentCore.',
      points: [
        'Catálogo por ambiente, publicaciones en dry-run hasta confirmar y una suite de regresión común.',
        'Migración a AgentCore con Strands y memoria entre turnos, sin interrumpir la atención.',
        'Las preguntas frecuentes se responden desde DynamoDB sin invocar al modelo.',
      ],
      figures: [{ v: '14', l: 'ADR' }, { v: '221', l: 'pruebas unitarias' }],
      stack: ['Python', 'Bedrock AgentCore', 'Strands', 'AWS SAM', 'SQS', 'Lambda', 'DynamoDB', 'n8n'],
      caseKey: 'contact-center-ai',
    },
  ] as Project[],
  moreH: 'Otros proyectos',
  more: [
    { year: '2026', title: 'Asistente de horas con MCP y políticas Cedar', desc: 'Agente en Google Chat que registra horas tras una política default-deny: 10 acciones permitidas y confirmación antes de cambiar algo.', stack: 'AgentCore Gateway · Node 22 · Python', caseKey: 'mcp-cedar-gateway' },
    { year: '2026', title: 'Timesheets llenados por un agente', desc: 'CLI en Python y una skill para Claude Code, Devin o Cursor: cruza el calendario y los commits, propone bloques de trabajo y los registra en Kimai solo cuando el usuario confirma.', stack: 'Python · API de Kimai · skills para agentes' },
    { year: '2026', title: 'Friends Monitor', desc: 'App colaborativa en tiempo real sobre el edge de Cloudflare, instalable como PWA y con notificaciones push.', stack: 'Cloudflare Workers · D1 · Durable Objects · WebSockets' },
    { year: '2026', title: 'Grafika', desc: 'Sitio de recursos académicos sin dependencias: contenido en Markdown, búsqueda tolerante a errores y lectura sin conexión.', stack: 'JavaScript · Markdown · Service Worker', link: 'https://github.com/xJDvm/grafika', gallery: 'grafika' },
    { year: '2026', title: 'Plataforma de gestión Nest + Vue', desc: 'API y SPA con JWT en cookies, throttling, WebSockets y despliegue en contenedores con nginx.', stack: 'NestJS 11 · TypeORM · PostgreSQL · Vue 3 · Docker' },
    { year: '2025', title: 'Tesis: inventario clínico con IA local', desc: 'Inventario con permisos por rol y almacén; un LLM local convierte notas en texto libre en parámetros de reabastecimiento.', stack: 'NestJS · Next.js · FastAPI · Ollama', caseKey: 'clinical-inventory-ai' },
    { year: '2025–2026', title: 'Facecard', desc: 'Sitio de un estudio creativo de identidad visual, con animaciones y navegación fluida, hecho junto a su equipo.', stack: 'Next.js 14 · TypeScript · Tailwind · Framer Motion' },
  ] as Mini[],

  expNum: '02',
  expH: 'Experiencia',
  jobs: [
    {
      when: 'may 2024 – hoy', title: 'Desarrollador de aplicaciones', org: 'Consultora de software · cliente retail en Latinoamérica',
      summary: 'Trabajo en equipos de varias personas con GitFlow, revisión de código y ambientes separados. Construyo backends serverless, aplicaciones web e integraciones entre sistemas.',
      points: [
        'Desarrollador principal del backend serverless de mensajería para ventas, con eventos en SNS y SQS, Lambda y Aurora PostgreSQL.',
        'Formularios y panel de despachos en Next.js 15 con login corporativo.',
        'Módulo de transferencias de la suite interna en NestJS y React: servicios, reportes por email y transferencias masivas.',
        'Integraciones con SAP y punto de venta (AWS SAM, Python, SNS) y mantenimiento del servicio de tasas oficiales (Node.js, DB2).',
        'Asistentes de IA para el contact center y un agente MCP con políticas Cedar para la herramienta interna de horas.',
        'Herramienta interna en Python para que un agente de IA llene los timesheets a partir del calendario y los commits.',
      ],
      award: { label: 'Ganador del Nexus Challenge 2026', text: 'Bot de ventas completo, con carrito y flujo de compra. Organizado por Intelix y AWS Kiro.' },
    },
    {
      when: '2022 – hoy', title: 'Desarrollador full-stack independiente', org: 'Clientes propios',
      summary: 'Proyectos para clientes pequeños: diseño la arquitectura, construyo el producto y lo entrego documentado.',
      points: [
        'Atención automatizada para una clínica, como autor único: contact center con IA en Amazon Bedrock, suite interna, memoria de pacientes e inventario, con despliegue continuo por GitHub Actions.',
        'Sitio corporativo de un estudio creativo, en equipo con sus desarrolladores.',
      ],
    },
  ] as Job[],
  focusH: 'Especialización',
  focus: [
    ['Arquitectura en la nube', 'Serverless en AWS (Lambda, API Gateway, SNS, SQS, Aurora, DynamoDB, Amplify, Bedrock) y en Cloudflare (Workers, D1, R2), con la infraestructura como código (SAM, CDK, Wrangler). Elijo según el caso, no por costumbre.'],
    ['Aplicaciones full-stack', 'APIs en NestJS, Express y FastAPI; interfaces en React, Next.js y Vue.'],
    ['Modelado de datos', 'PostgreSQL como fuente de verdad: restricciones en la base, idempotencia y transacciones.'],
    ['Pruebas y documentación', 'Vitest, fast-check y pytest; las decisiones de arquitectura quedan escritas en ADR.'],
    ['IA aplicada', 'Agentes con herramientas acotadas (MCP, Bedrock AgentCore), solo donde ahorran trabajo real.'],
  ] as [string, string][],
  eduH: 'Formación',
  education: [
    { when: '2022–2025', what: 'Ingeniería en Computación', where: 'Universidad José Antonio Páez (UJAP)', status: 'Graduado' },
    { when: '2020–2024', what: 'TSU en Ingeniería en Información', where: 'Universidad Tecnológica del Centro (UNITEC)', status: 'Graduado' },
    { when: '2021 – hoy', what: 'Rutas de desarrollo backend', where: 'Platzi' },
  ] as Edu[],
  langsH: 'Idiomas',
  langs: [['Español', 'Nativo'], ['Inglés', 'B2']] as [string, string][],

  stackNum: '03',
  stackH: 'Stack',
  stackP: 'Lo que uso a diario y en los proyectos de esta página.',
  stack: [
    ['Frontend', ['React', 'Next.js', 'Vue 3', 'TypeScript', 'Tailwind', 'Vite']],
    ['Backend', ['Node.js', 'NestJS', 'Express', 'Python', 'FastAPI', 'Django']],
    ['Nube', ['AWS Lambda', 'API Gateway', 'SQS', 'SNS', 'EventBridge', 'S3', 'ECS', 'AWS SAM', 'AWS CDK', 'Cloudflare Workers']],
    ['Datos', ['PostgreSQL', 'Aurora', 'DynamoDB', 'Cloudflare D1', 'MySQL', 'OpenSearch']],
    ['IA', ['Amazon Bedrock', 'Bedrock AgentCore', 'Strands', 'MCP', 'n8n', 'Ollama']],
    ['Calidad y entrega', ['Docker', 'GitFlow', 'Vitest', 'fast-check', 'pytest', 'GitHub Actions']],
  ] as [string, string[]][],

  contactNum: '04',
  contactH: 'Hablemos',
  contactP: 'Busco un puesto full-stack o cloud, o un proyecto freelance. Cuéntame del equipo, el stack y el problema que quieren resolver. Suelo responder en menos de 24 horas.',
  copy: 'Copiar',
  copied: 'Copiado',
  footer: '© 2026 Juan Diego Valdés M.',
  top: 'Volver arriba',
  builtWith: 'Diseñado y programado por mí con Astro.',
  source: 'Ver el código',
  privacy: {
    link: 'Privacidad',
    title: 'Privacidad',
    intro: 'Registro cada visita para saber si el portafolio se está viendo y desde dónde. No uso cookies ni servicios de publicidad.',
    sections: [
      { h: 'Qué se guarda', list: ['Fecha y hora, y página de entrada.', 'Sitio desde el que llegaste (solo el dominio) y el código ref del enlace, si lo tiene. Ese código puede indicar a qué empresa le envié el enlace.', 'Idioma del navegador y si la pantalla es de móvil o de escritorio.', 'País y ciudad aproximados, y organización dueña de la red (por ejemplo, tu operador o tu empresa).'], p: '' },
      { h: 'Qué no se guarda', p: 'Ni tu nombre, ni tu dirección IP, ni un identificador que permita seguirte. La IP se usa solo en el momento de la petición, para obtener la ubicación aproximada y limitar abusos.', list: [] as string[] },
      { h: 'Dónde y cuánto tiempo', p: 'Los datos se guardan en Cloudflare, solo los consulto yo y se borran a los 12 meses. En tu navegador queda una marca temporal, que se borra al cerrar la pestaña, para no contar dos veces la misma visita.', list: [] as string[] },
      { h: 'Cómo evitarlo', p: 'Si tu navegador envía Do Not Track o Global Privacy Control, no se registra nada. También puedes desactivarlo aquí para este navegador; no borra las visitas ya registradas.', list: [] as string[] },
    ],
    off: 'No registrar mis visitas',
    on: 'Registro desactivado. Volver a activar',
    contact: 'Para cualquier duda, escríbeme a',
  },

  lbClose: 'Cerrar', lbPrev: 'Anterior', lbNext: 'Siguiente', lbOpen: 'Ampliar captura',
  galleryLabel: 'Capturas',
  flowArch: 'Arquitectura', flowPlay: 'Recorrer el flujo', flowStep: 'Paso', flowOf: 'de',
  caseBack: 'Volver a proyectos',
  caseNext: 'Siguiente',
  casePrev: 'Anterior',
  caseCta: 'Escríbeme sobre este proyecto',
  facts: { problem: 'Problema', decision: 'Decisión clave', role: 'Mi rol', result: 'Resultado', stack: 'Stack', period: 'Periodo', footprint: 'Huella técnica', evidence: 'Cómo sé que funciona', change: 'Lo que cambiaría' },
  footprintNote: 'Conteos hechos sobre los repositorios',
  dec: {
    h: 'Decisiones de ingeniería',
    labels: { problem: 'Problema', options: 'Alternativas', decision: 'Decisión', why: 'Por qué', tradeoff: 'Trade-off' },
    estimate: 'Estimado (precio de lista)',
    measured: 'Medido',
  },
  notFound: 'Página no encontrada',
  goHome: 'Ir al inicio',
};

type Dict = typeof es;

const en: Dict = {
  htmlLang: 'en',
  locale: 'en_US',
  metaTitle: 'Juan Diego Valdés M. | Full-stack software engineer, AWS',
  metaDesc: 'Full-stack software engineer with 4 years of experience: web apps with React, Next.js and NestJS, serverless architecture on AWS and system integrations. Open to full-time roles and freelance.',
  skip: 'Skip to content',
  navLabel: 'Main',
  langLabel: 'Language',
  langCurrent: 'Current language',
  themeToDark: 'Switch to dark mode',
  themeToLight: 'Switch to light mode',
  homeAria: 'Juan Diego Valdés, home',
  nav: [['proyectos', 'Projects'], ['experiencia', 'Experience'], ['stack', 'Stack'], ['contacto', 'Contact']],
  navCta: 'Get in touch',

  status: 'Open to full-time roles and freelance',
  role: 'Full-stack software engineer',
  lede: 'Full-stack developer based in Valencia, Venezuela. Since 2024 I have built the serverless back ends on AWS, the Next.js apps and the SAP integrations that a retail client’s sales teams rely on. On my own I take on complete projects for small clients, from the database to the interface.',
  keywords: ['Full-stack', 'Cloud architecture', 'Integrations', 'Applied AI'],
  ctaWork: 'See projects',
  ctaMail: 'Email me',
  mailHref: mail('Opportunity for Juan Diego'),
  profileLabel: 'In short',
  sysH: 'Architectures I’ve shipped',
  sysItems: ['B2B sales · AWS serverless', 'Clinic · AWS with AI', 'Deliveries · Next.js on AWS', 'App for two · Cloudflare', 'Sports app · mobile and API'],
  toolsLabel: 'Tools I work with',
  profile: [
    ['Current role', 'Application developer at a software consultancy (since 2024)'],
    ['Focus', 'Full-stack, cloud architecture (AWS and Cloudflare) and integrations'],
    ['Core stack', 'TypeScript, React, Next.js, NestJS, Python, PostgreSQL, AWS'],
    ['Location', 'Valencia, Venezuela (GMT-4), remote'],
    ['Languages', 'Spanish (native), English B2'],
    ['Education', 'B.S. Computer Engineering (UJAP, 2025)'],
  ],
  stats: [
    { v: '4 years', l: 'of professional experience, on teams and on my own' },
    { v: 'AWS and Cloudflare', l: 'in production, with infrastructure as code and continuous deployment' },
    { v: 'Winner', l: 'of the Nexus Challenge 2026 with a complete sales bot' },
  ],

  projNum: '01',
  projH: 'Selected projects',
  projP: 'Client work and my own projects. Client code is confidential: I describe the architecture and my part, with no client data.',
  filterLabel: 'Filter projects by area',
  filters: [['all', 'All'], ['fullstack', 'Full-stack'], ['cloud', 'Cloud'], ['ai', 'AI']],
  readCase: 'Full case study',
  viewShots: 'View screenshots',
  repo: 'Repository',
  pointsLabel: 'Highlights',
  projects: [
    {
      id: 'messaging', year: '2024–2025', title: 'Messaging integration for B2B sales', kind: 'Serverless back end · retail client', role: 'Lead developer',
      area: ['cloud'],
      desc: 'The back end that connects a retail client’s business-sales channel (on Respond.io) to its internal systems. Every message, contact and conversation event comes in through API Gateway, fans out through SNS to independent SQS queues, is processed by a Lambda and lands in Aurora PostgreSQL.',
      points: [
        'Fan-out by event type: if one process fails or lags, the others keep going.',
        'Isolated business processes: after-hours notices, keywords, deliveries and quotes from SAP.',
        'Infrastructure as code with AWS SAM, deployed the same way to every environment.',
      ],
      stack: ['Python 3.12', 'AWS SAM', 'API Gateway', 'SNS', 'SQS', 'Lambda', 'Aurora PostgreSQL', 'EventBridge'],
      caseKey: 'respondio-aws',
    },
    {
      id: 'dispatch', year: '2025–2026', title: 'Delivery forms and dashboard', kind: 'Web application · retail client', role: 'Lead developer (pair)',
      area: ['fullstack'],
      desc: 'Public forms for home delivery, in-store pickup and confirmation, opened through encrypted links generated by the messaging workflows, plus a dashboard where sales advisors manage requests and quotes per customer.',
      points: [
        'Next.js 15 App Router and React 19, wired to the back-end Lambdas with AWS SDK v3.',
        'Advisor sign-in with NextAuth and corporate Google accounts; public forms behind encrypted links.',
        'Built as a pair: I wrote most of the code.',
      ],
      stack: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind', 'NextAuth', 'AWS Lambda', 'DynamoDB'],
    },
    {
      id: 'sportapp', year: '2026', title: 'SportApp · court bookings', kind: 'Product · back end and web panel', role: 'Back-end author',
      area: ['fullstack'],
      desc: 'A platform to book sports courts from a phone and run them from a web panel: courts, schedules, payments, promotions and staff on one booking domain.',
      points: [
        'Modular hexagonal architecture, errors as values (a Result type) and a versioned /api/v1.',
        'The database itself prevents double-booking a court for the same slot (a PostgreSQL EXCLUDE constraint).',
        'Two identity domains: mobile customers and staff with roles; argon2 passwords and JWT.',
      ],
      figures: [{ v: '16', l: 'modules' }, { v: '69', l: 'use cases' }, { v: '38', l: 'tables' }, { v: '89', l: 'tests + 64 properties' }],
      stack: ['TypeScript', 'Express 5', 'PostgreSQL', 'Zod', 'Vitest', 'fast-check', 'React 19', 'Expo'],
      caseKey: 'sportapp', gallery: 'sportapp',
    },
    {
      id: 'money', year: '2026', title: 'Money Tracker · personal finance', kind: 'Own product · open source', role: 'Author',
      area: ['fullstack', 'cloud'],
      desc: 'A personal finance app that turns a sentence like “12.5 lunch cash” into a categorised expense. It tracks several accounts and currencies with double-entry bookkeeping and installs on a phone as a PWA, with Face ID sign-in.',
      points: [
        'A TypeScript Cloudflare Worker with D1 (SQLite) and a vanilla ES-modules front end: no framework, no build step.',
        'Money as integer cents, and movements are voided instead of deleted, so every change can be undone.',
        'Passkeys (WebAuthn), payment reminders over Web Push and a pipeline that tests every push and deploys with a database restore point.',
      ],
      figures: [{ v: '25', l: 'unit tests for the parser and billing' }, { v: '7', l: 'SQL migrations' }],
      stack: ['TypeScript', 'Cloudflare Workers', 'D1 (SQLite)', 'WebAuthn', 'Web Push', 'PWA', 'GitHub Actions'],
      gallery: 'money',
    },
    {
      id: 'couple', year: '2026', title: 'Couple Hub · a private app for two', kind: 'Own product · open source', role: 'Author',
      area: ['fullstack', 'cloud'],
      desc: 'An installable PWA for a couple: movies to watch, places, special dates with a countdown, a wheel to decide, memories with photos and gift ideas, with push notifications.',
      points: [
        'A single Cloudflare Worker serves the React 19 app and the API, with D1 for data and R2 for private photos, all on the free tier.',
        'Local-first: a copy lives on the phone, works offline and syncs through an outbox queue.',
        'Sign-in with no third parties (a PBKDF2 password, then a passkey or Face ID) and Web Push written from scratch on WebCrypto, with no dependencies.',
      ],
      figures: [{ v: '9', l: 'SQL migrations' }, { v: '0', l: 'servers to run' }],
      stack: ['React 19', 'Vite', 'TypeScript', 'Cloudflare Workers', 'D1', 'R2', 'WebAuthn', 'Web Push', 'PWA'],
      gallery: 'couple',
    },
    {
      id: 'show3d', year: '2026', title: 'Interactive 3D presentation', kind: 'Own product · public repository', role: 'Author',
      area: ['fullstack', 'cloud'],
      desc: 'A story told in 3D in the browser: an animated narrator tells it with a recorded voice, the presenter advances with the keyboard and the audience joins from their phones by scanning a QR code.',
      points: [
        'The big screen and the phones stay in sync in real time over WebSockets, with one Durable Object room on Cloudflare.',
        'Each act asks the audience for something different: tap to build a bridge, throw paper planes, vote or leave a wish.',
        'The engine is separate from the content: you tell your own story in a git-ignored folder, with guides for Claude Code.',
      ],
      stack: ['TypeScript', 'Three.js', 'Vite', 'Cloudflare Workers', 'Durable Objects', 'WebSockets', 'Web Audio'],
      gallery: 'show3d', link: 'https://github.com/xJDvm/interactive-3d-presentation',
    },
    {
      id: 'clinic', year: '2026', title: 'Automated patient service for a clinic', kind: 'Full-stack on AWS · client', role: 'Sole author',
      area: ['fullstack', 'cloud', 'ai'],
      desc: 'AI-assisted patient service over Messenger and Instagram, an internal web app for staff and a shared patient memory for the medical directors, across four repositories.',
      points: [
        'Event-driven intake with verified HMAC signatures, a FIFO queue per patient and database idempotency.',
        'Batches message bursts and hands off to a person when needed; never replies twice.',
        'Since December it replies with an Amazon Bedrock model chosen by evaluation (17 or 18 of 18 scenarios): messages no longer leave AWS.',
        'Deploys through GitHub Actions with OIDC, no stored keys, in separate stacks per product.',
      ],
      figures: [{ v: '29', l: 'tables' }, { v: '21', l: 'migrations' }, { v: '176', l: 'tests' }],
      stack: ['Node 20', 'React', 'Vite', 'PostgreSQL', 'AWS SAM', 'Lambda', 'SQS FIFO', 'Aurora', 'Amazon Bedrock', 'Meta Graph API', 'GitHub Actions'],
      caseKey: 'clinic', gallery: 'clinic',
    },
    {
      id: 'b2b', year: '2026', title: 'B2B purchasing platform', kind: 'Architecture · own project', role: 'Author',
      area: ['fullstack', 'cloud'],
      desc: 'A business-to-business purchasing platform for clinics: orders, supplier offers in two currencies and approvals by amount, with a serverless core on AWS Lambda.',
      points: [
        'TypeScript monorepo with hexagonal architecture: domain, application, contracts and adapters.',
        'PostgreSQL as the source of truth: transactions, row locks, RLS and exact money.',
        'DynamoDB only holds rebuildable projections: if it fails, fast reads degrade, correctness does not.',
      ],
      stack: ['TypeScript', 'AWS Lambda', 'AWS CDK', 'PostgreSQL', 'Drizzle', 'Zod', 'DynamoDB'],
    },
    {
      id: 'assistants', year: '2025–2026', title: 'AI assistants for customer service', kind: 'Applied AI · retail client', role: 'Sole author',
      area: ['ai', 'cloud'],
      desc: 'Three assistants for sales, reception and support over WhatsApp and web, governed as code, and the migration of the sales assistant to Amazon Bedrock AgentCore.',
      points: [
        'One catalog per environment, dry-run publishing until confirmed and a shared regression suite.',
        'Migration to AgentCore with Strands and memory across turns, without interrupting service.',
        'Frequent questions are answered from DynamoDB without calling the model.',
      ],
      figures: [{ v: '14', l: 'ADRs' }, { v: '221', l: 'unit tests' }],
      stack: ['Python', 'Bedrock AgentCore', 'Strands', 'AWS SAM', 'SQS', 'Lambda', 'DynamoDB', 'n8n'],
      caseKey: 'contact-center-ai',
    },
  ],
  moreH: 'Other projects',
  more: [
    { year: '2026', title: 'Time-tracking assistant with MCP and Cedar policies', desc: 'A Google Chat agent that logs hours behind a default-deny policy: 10 allowed actions and a confirmation before any change.', stack: 'AgentCore Gateway · Node 22 · Python', caseKey: 'mcp-cedar-gateway' },
    { year: '2026', title: 'Timesheets filled in by an agent', desc: 'A Python CLI and a skill for Claude Code, Devin or Cursor: it cross-checks the calendar and commits, proposes work blocks and logs them in Kimai only after the user confirms.', stack: 'Python · Kimai API · agent skills' },
    { year: '2026', title: 'Friends Monitor', desc: 'A real-time collaborative app on Cloudflare’s edge, installable as a PWA with push notifications.', stack: 'Cloudflare Workers · D1 · Durable Objects · WebSockets' },
    { year: '2026', title: 'Grafika', desc: 'A dependency-free study-resources site: Markdown content, typo-tolerant search and offline reading.', stack: 'JavaScript · Markdown · Service Worker', link: 'https://github.com/xJDvm/grafika', gallery: 'grafika' },
    { year: '2026', title: 'Nest + Vue management platform', desc: 'API and SPA with JWT in cookies, throttling, WebSockets and containerised deployment behind nginx.', stack: 'NestJS 11 · TypeORM · PostgreSQL · Vue 3 · Docker' },
    { year: '2025', title: 'Thesis: clinical inventory with a local LLM', desc: 'Inventory with role and warehouse permissions; a local LLM turns free-text notes into restocking parameters.', stack: 'NestJS · Next.js · FastAPI · Ollama', caseKey: 'clinical-inventory-ai' },
    { year: '2025–2026', title: 'Facecard', desc: 'Website for a creative studio, with animation and smooth navigation, built alongside its team.', stack: 'Next.js 14 · TypeScript · Tailwind · Framer Motion' },
  ],

  expNum: '02',
  expH: 'Experience',
  jobs: [
    {
      when: 'May 2024 – now', title: 'Application developer', org: 'Software consultancy · retail client in Latin America',
      summary: 'I work on multi-person teams with GitFlow, code review and separate environments, building serverless back ends, web applications and integrations between systems.',
      points: [
        'Lead developer of the serverless messaging back end for sales, with events on SNS and SQS, Lambda and Aurora PostgreSQL.',
        'Delivery forms and dashboard in Next.js 15 with corporate sign-in.',
        'Transfers module of the internal suite in NestJS and React: services, email reports and bulk transfers.',
        'Integrations with SAP and point of sale (AWS SAM, Python, SNS) and upkeep of the official exchange-rate service (Node.js, DB2).',
        'AI assistants for the contact center and an MCP agent with Cedar policies for the internal time-tracking tool.',
        'An internal Python tool that lets an AI agent fill in timesheets from the calendar and commit history.',
      ],
      award: { label: 'Winner, Nexus Challenge 2026', text: 'A complete sales bot with cart and checkout flow. Organised by Intelix and AWS Kiro.' },
    },
    {
      when: '2022 – now', title: 'Independent full-stack developer', org: 'Own clients',
      summary: 'Projects for small clients: I design the architecture, build the product and hand it over documented.',
      points: [
        'Automated patient service for a clinic, as sole author: contact center with AI on Amazon Bedrock, internal suite, patient memory and inventory, with continuous deployment through GitHub Actions.',
        'Corporate website for a creative studio, together with its developers.',
      ],
    },
  ],
  focusH: 'Specialties',
  focus: [
    ['Cloud architecture', 'Serverless on AWS (Lambda, API Gateway, SNS, SQS, Aurora, DynamoDB, Amplify, Bedrock) and on Cloudflare (Workers, D1, R2), with infrastructure as code (SAM, CDK, Wrangler). I choose per project, not out of habit.'],
    ['Full-stack applications', 'APIs in NestJS, Express and FastAPI; interfaces in React, Next.js and Vue.'],
    ['Data modelling', 'PostgreSQL as the source of truth: constraints in the database, idempotency and transactions.'],
    ['Testing and documentation', 'Vitest, fast-check and pytest; architecture decisions written down as ADRs.'],
    ['Applied AI', 'Agents with scoped tools (MCP, Bedrock AgentCore), only where they save real work.'],
  ],
  eduH: 'Education',
  education: [
    { when: '2022–2025', what: 'B.S. Computer Engineering', where: 'Universidad José Antonio Páez (UJAP)', status: 'Graduated' },
    { when: '2020–2024', what: 'Associate degree in Information Engineering', where: 'Universidad Tecnológica del Centro (UNITEC)', status: 'Graduated' },
    { when: '2021 – now', what: 'Back-end development tracks', where: 'Platzi' },
  ],
  langsH: 'Languages',
  langs: [['Spanish', 'Native'], ['English', 'B2']],

  stackNum: '03',
  stackH: 'Stack',
  stackP: 'What I use day to day and in the projects on this page.',
  stack: [
    ['Front end', ['React', 'Next.js', 'Vue 3', 'TypeScript', 'Tailwind', 'Vite']],
    ['Back end', ['Node.js', 'NestJS', 'Express', 'Python', 'FastAPI', 'Django']],
    ['Cloud', ['AWS Lambda', 'API Gateway', 'SQS', 'SNS', 'EventBridge', 'S3', 'ECS', 'AWS SAM', 'AWS CDK', 'Cloudflare Workers']],
    ['Data', ['PostgreSQL', 'Aurora', 'DynamoDB', 'Cloudflare D1', 'MySQL', 'OpenSearch']],
    ['AI', ['Amazon Bedrock', 'Bedrock AgentCore', 'Strands', 'MCP', 'n8n', 'Ollama']],
    ['Quality & delivery', ['Docker', 'GitFlow', 'Vitest', 'fast-check', 'pytest', 'GitHub Actions']],
  ],

  contactNum: '04',
  contactH: 'Let’s talk',
  contactP: 'I’m looking for a full-stack or cloud role, or a freelance project. Tell me about the team, the stack and the problem you want to solve. I usually reply within 24 hours.',
  copy: 'Copy',
  copied: 'Copied',
  footer: '© 2026 Juan Diego Valdés M.',
  top: 'Back to top',
  builtWith: 'Designed and built by me with Astro.',
  source: 'View source',
  privacy: {
    link: 'Privacy',
    title: 'Privacy',
    intro: 'I record each visit to know whether this portfolio is being seen and from where. I use no cookies and no advertising services.',
    sections: [
      { h: 'What is stored', list: ['Date and time, and the page you landed on.', 'The site you came from (domain only) and the link’s ref code, if it has one. That code may indicate which company I sent the link to.', 'Browser language and whether the screen is mobile or desktop.', 'Approximate country and city, and the organization that owns the network (for example, your provider or your company).'], p: '' },
      { h: 'What is not stored', p: 'Not your name, your IP address, or any identifier that could follow you. The IP is used only while the request is handled, to get the approximate location and limit abuse.', list: [] as string[] },
      { h: 'Where and for how long', p: 'The data is stored on Cloudflare, only I look at it, and it is deleted after 12 months. A temporary marker stays in your browser until you close the tab, so the same visit is not counted twice.', list: [] as string[] },
      { h: 'How to opt out', p: 'If your browser sends Do Not Track or Global Privacy Control, nothing is recorded. You can also turn it off here for this browser; this does not delete visits already recorded.', list: [] as string[] },
    ],
    off: 'Do not record my visits',
    on: 'Recording is off. Turn it back on',
    contact: 'If you have any questions, write to me at',
  },

  lbClose: 'Close', lbPrev: 'Previous', lbNext: 'Next', lbOpen: 'Enlarge screenshot',
  galleryLabel: 'Screenshots',
  flowArch: 'Architecture', flowPlay: 'Walk through the flow', flowStep: 'Step', flowOf: 'of',
  caseBack: 'Back to projects',
  caseNext: 'Next',
  casePrev: 'Previous',
  caseCta: 'Email me about this project',
  facts: { problem: 'Problem', decision: 'Key decision', role: 'My role', result: 'Result', stack: 'Stack', period: 'Period', footprint: 'Technical footprint', evidence: 'How I know it works', change: 'What I’d change' },
  footprintNote: 'Counts taken from the repositories',
  dec: {
    h: 'Engineering decisions',
    labels: { problem: 'Problem', options: 'Options', decision: 'Decision', why: 'Why', tradeoff: 'Trade-off' },
    estimate: 'Estimate (list price)',
    measured: 'Measured',
  },
  notFound: 'Page not found',
  goHome: 'Go home',
};

export const dict: Record<Lang, Dict> = { es, en };
