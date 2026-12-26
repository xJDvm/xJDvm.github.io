import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n';
import reservas from '../assets/shots/sportapp-reservas.png';
import dashboard from '../assets/shots/sportapp-dashboard.png';
import gInicio from '../assets/shots/grafika-inicio.webp';
import gArticulo from '../assets/shots/grafika-articulo.webp';
import gBuscar from '../assets/shots/grafika-buscar.webp';
import gGlosario from '../assets/shots/grafika-glosario.webp';
import gMovil from '../assets/shots/grafika-movil-inicio.webp';
import mtHome from '../assets/shots/mt-home.png';
import mtCaptura from '../assets/shots/mt-captura.png';
import mtReportes from '../assets/shots/mt-reportes.png';
import mtPlan from '../assets/shots/mt-plan.png';
import chHome from '../assets/shots/ch-home.png';
import chNosotros from '../assets/shots/ch-nosotros.png';
import chHistoria from '../assets/shots/ch-historia.png';
import chStats from '../assets/shots/ch-stats.png';
import chRuleta from '../assets/shots/ch-ruleta.png';
import suMetricas from '../assets/shots/suite-metricas.png';
import suPreguntas from '../assets/shots/suite-preguntas.png';
import suKb from '../assets/shots/suite-kb.png';
import p3dPortada from '../assets/shots/p3d-portada.webp';
import p3dMundos from '../assets/shots/p3d-mundos.webp';
import p3dPuente from '../assets/shots/p3d-puente.webp';
import p3dFotos from '../assets/shots/p3d-fotos.webp';
import p3dTelefonos from '../assets/shots/p3d-telefonos.webp';

/* Capturas reales tomadas en local.
   SportApp: panel web con datos de ejemplo (nombres ficticios, sin backend real).
   Grafika: copia local del repositorio público, sin peticiones a servicios externos salvo las fuentes.
   Money Tracker: copia local con base D1 propia y movimientos inventados.
   Couple Hub: modo demo con la configuración de ejemplo (Alex & Sam), sin red.
   Presentación 3D: build local con el contenido de ejemplo (inventado) del repositorio.
   Suite de la clínica: interfaz real con la API simulada, datos ficticios y sin nombre ni logo del cliente. */
export type Shot = { src: ImageMetadata; url: string; alt: Record<Lang, string>; caption: Record<Lang, string> };

const sportReservas: Shot = {
  src: reservas, url: 'panel / reservas',
  alt: { es: 'Captura del panel web de SportApp: bandeja de reservas con cliente, cancha, horario, precio, estado y botones para confirmar, rechazar o completar', en: 'Screenshot of the SportApp web panel: bookings inbox with customer, court, time, price, status and buttons to confirm, reject or complete' },
  caption: { es: 'Bandeja de reservas, con datos de ejemplo.', en: 'Bookings inbox, with sample data.' },
};
const sportDashboard: Shot = {
  src: dashboard, url: 'panel / dashboard',
  alt: { es: 'Captura del panel web de SportApp: resumen del complejo con reservas de hoy, pendientes, confirmadas e ingresos estimados', en: 'Screenshot of the SportApp web panel: venue summary with today’s bookings, pending, confirmed and estimated revenue' },
  caption: { es: 'Panel del complejo, en local y con datos de ejemplo.', en: 'Venue panel, run locally with sample data.' },
};

export const shots: Record<string, { home?: Shot; detail?: Shot }> = {
  sportapp: { home: sportReservas, detail: sportDashboard },
};

/** Galerías: la primera captura es la principal; el resto se abre en el visor. */
export const galleries: Record<string, Shot[]> = {
  money: [
    {
      src: mtHome, url: 'money / inicio',
      alt: { es: 'Captura de Money Tracker en el móvil: saldo disponible del mes, lo que entró y salió, cuentas y pagos próximos', en: 'Screenshot of Money Tracker on a phone: the month’s available balance, money in and out, accounts and upcoming payments' },
      caption: { es: 'Inicio: el mes de un vistazo, con datos de ejemplo.', en: 'Home: the month at a glance, with sample data.' },
    },
    {
      src: mtCaptura, url: 'money / registrar',
      alt: { es: 'Captura de Money Tracker: la frase «30 flores ana + 65 cena banco» convertida en dos gastos con persona, cuenta y categoría', en: 'Screenshot of Money Tracker: the phrase “30 flores ana + 65 cena banco” turned into two expenses with person, account and category' },
      caption: { es: 'Una frase se convierte en dos gastos antes de guardar.', en: 'One sentence becomes two expenses before saving.' },
    },
    {
      src: mtReportes, url: 'money / reportes',
      alt: { es: 'Captura de Money Tracker: balance del mes, ingresos y gastos comparados con el mes anterior y un gráfico de categorías', en: 'Screenshot of Money Tracker: monthly balance, income and spending compared with last month and a category chart' },
      caption: { es: 'Reportes: balance y comparación con el mes anterior.', en: 'Reports: balance and a comparison with last month.' },
    },
    {
      src: mtPlan, url: 'money / plan',
      alt: { es: 'Captura de Money Tracker: pagos fijos del mes con el próximo cobro y un calendario que marca cada vencimiento', en: 'Screenshot of Money Tracker: the month’s fixed payments with the next charge and a calendar marking each due date' },
      caption: { es: 'Pagos fijos con aviso antes de cada cobro.', en: 'Fixed payments with a reminder before each charge.' },
    },
  ],
  couple: [
    {
      src: chHome, url: 'couple / hoy',
      alt: { es: 'Captura de Couple Hub en el móvil: cuenta regresiva al próximo cumpleaños, accesos rápidos y la película que están viendo', en: 'Screenshot of Couple Hub on a phone: countdown to the next birthday, quick actions and the movie in progress' },
      caption: { es: 'Hoy: la próxima fecha y qué ver, en modo demo.', en: 'Today: the next date and what to watch, in demo mode.' },
    },
    {
      src: chNosotros, url: 'couple / calendario',
      alt: { es: 'Captura de Couple Hub: calendario de fechas especiales con días restantes y un recordatorio para subir fotos de un plan', en: 'Screenshot of Couple Hub: calendar of special dates with days left and a reminder to add photos from a plan' },
      caption: { es: 'Fechas especiales con días restantes.', en: 'Special dates with days left.' },
    },
    {
      src: chHistoria, url: 'couple / historia',
      alt: { es: 'Captura de Couple Hub: línea de tiempo con fechas próximas, películas vistas y recuerdos', en: 'Screenshot of Couple Hub: timeline with upcoming dates, watched movies and memories' },
      caption: { es: 'La historia en una línea de tiempo.', en: 'Their story as a timeline.' },
    },
    {
      src: chStats, url: 'couple / estadísticas',
      alt: { es: 'Captura de Couple Hub: estadísticas de películas vistas, nota media de cada persona y ranking', en: 'Screenshot of Couple Hub: stats on watched movies, each person’s average rating and a ranking' },
      caption: { es: 'Estadísticas de lo que han visto juntos.', en: 'Stats on what they have watched together.' },
    },
    {
      src: chRuleta, url: 'couple / ruleta',
      alt: { es: 'Captura de Couple Hub: ruleta con cuatro películas por ver y botón para girar', en: 'Screenshot of Couple Hub: a wheel with four movies to watch and a spin button' },
      caption: { es: 'La ruleta para decidir qué ver.', en: 'The wheel that decides what to watch.' },
    },
  ],
  show3d: [
    {
      src: p3dPortada, url: 'presentación / inicio',
      alt: { es: 'Captura de la presentación 3D: la Luna con gorro de dormir junto a un libro titulado «Nuestra historia», entre nubes de noche', en: 'Screenshot of the 3D presentation: the Moon in a nightcap next to a book titled “Nuestra historia”, among night clouds' },
      caption: { es: 'El narrador abre el cuento, con contenido de ejemplo.', en: 'The narrator opens the story, with sample content.' },
    },
    {
      src: p3dMundos, url: 'presentación / primer acto',
      alt: { es: 'Captura de la presentación 3D: el libro abierto con un paisaje desplegable y el rótulo «Dos mundos»', en: 'Screenshot of the 3D presentation: the open book with a pop-up landscape and the act title' },
      caption: { es: 'El libro se abre en el primer acto.', en: 'The book opens for the first act.' },
    },
    {
      src: p3dPuente, url: 'presentación / recuerdos',
      alt: { es: 'Captura de la presentación 3D: dos islas flotantes unidas por un puente colgante y el narrador a un lado', en: 'Screenshot of the 3D presentation: two floating islands joined by a rope bridge, with the narrator beside them' },
      caption: { es: 'El puente que construye el público desde sus teléfonos.', en: 'The bridge the audience builds from their phones.' },
    },
    {
      src: p3dFotos, url: 'presentación / fotos',
      alt: { es: 'Captura de la presentación 3D: fotos de ejemplo colgadas en un tendedero con luces sobre una isla flotante', en: 'Screenshot of the 3D presentation: sample photos hanging on a lit clothesline on a floating island' },
      caption: { es: 'Las fotos, con imágenes de relleno.', en: 'The photos, with placeholder images.' },
    },
    {
      src: p3dTelefonos, url: 'teléfono / invitados',
      alt: { es: 'Capturas de dos teléfonos: uno pide nombre y color para convertirse en luciérnaga y otro saluda y explica cómo moverla', en: 'Screenshots of two phones: one asks for a name and color to become a firefly, the other says hello and explains how to move it' },
      caption: { es: 'Los invitados entran desde un QR.', en: 'Guests join from a QR code.' },
    },
  ],
  clinic: [
    {
      src: suMetricas, url: 'suite / métricas',
      alt: { es: 'Captura de la aplicación interna de la clínica: métricas de 30 días con mensajes, conversaciones, resueltas por el agente, derivadas y duración mediana', en: 'Screenshot of the clinic’s internal app: 30-day metrics with messages, conversations, resolved by the agent, handed off and median duration' },
      caption: { es: 'Métricas del agente, con datos ficticios y sin marca del cliente.', en: 'Agent metrics, with made-up data and no client branding.' },
    },
    {
      src: suPreguntas, url: 'suite / preguntas abiertas',
      alt: { es: 'Captura de la aplicación interna: lista de preguntas que el agente no supo responder, con tema, canal, frecuencia y cobertura', en: 'Screenshot of the internal app: questions the agent could not answer, with topic, channel, frequency and coverage' },
      caption: { es: 'Lo que el agente no supo responder, listo para contestar.', en: 'What the agent could not answer, ready to be answered.' },
    },
    {
      src: suKb, url: 'suite / base de conocimiento',
      alt: { es: 'Captura de la aplicación interna: base de conocimiento por categoría con estados de borrador, pendiente y en uso', en: 'Screenshot of the internal app: knowledge base by category with draft, pending and in-use states' },
      caption: { es: 'La base de conocimiento con aprobación antes de que el agente la use.', en: 'The knowledge base, approved before the agent can use it.' },
    },
  ],
  sportapp: [sportDashboard, sportReservas],
  grafika: [
    {
      src: gInicio, url: 'grafika / inicio',
      alt: { es: 'Captura de Grafika: portada con el buscador, accesos a clases y una composición geométrica de colores', en: 'Screenshot of Grafika: home page with the search box, links to classes and a colorful geometric composition' },
      caption: { es: 'Portada con buscador.', en: 'Home page with search.' },
    },
    {
      src: gArticulo, url: 'grafika / artículo',
      alt: { es: 'Captura de Grafika: guía de Psicología del color con índice lateral, cuerpo del artículo y temas relacionados', en: 'Screenshot of Grafika: the Color psychology guide with a side index, article body and related topics' },
      caption: { es: 'Guía de clase generada desde Markdown, con índice lateral.', en: 'Class guide rendered from Markdown, with a side index.' },
    },
    {
      src: gBuscar, url: 'grafika / buscar',
      alt: { es: 'Captura de Grafika: búsqueda de «tipografia» sin tilde que sugiere una guía, una clase y dos términos del glosario', en: 'Screenshot of Grafika: a search for “tipografia” without the accent suggesting a guide, a class and two glossary terms' },
      caption: { es: 'Búsqueda sin tilde: sugiere guía, clase y glosario.', en: 'Accent-insensitive search: suggests a guide, a class and glossary terms.' },
    },
    {
      src: gGlosario, url: 'grafika / glosario',
      alt: { es: 'Captura de Grafika: glosario académico con 40 términos, filtro por letra y tarjetas de definiciones', en: 'Screenshot of Grafika: academic glossary with 40 terms, a letter filter and definition cards' },
      caption: { es: 'Glosario de 40 términos con filtro por letra.', en: '40-term glossary with a letter filter.' },
    },
    {
      src: gMovil, url: 'grafika / móvil',
      alt: { es: 'Captura de Grafika en un teléfono: portada con navegación deslizable y tarjetas de acceso', en: 'Screenshot of Grafika on a phone: home page with a scrollable nav and link cards' },
      caption: { es: 'La misma portada en el móvil.', en: 'The same home page on a phone.' },
    },
  ],
};
