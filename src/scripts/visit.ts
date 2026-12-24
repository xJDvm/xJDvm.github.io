/* Registro de visitas propio: una petición por visita, sin cookies ni identificadores.
   Una visita es una sesión de pestaña: recargar o cambiar de página no cuenta otra vez, salvo con un ?ref= distinto. Respeta Do Not Track y Global Privacy Control.
   Qué se guarda y cuánto tiempo: página de privacidad y worker/index.js. */
import { VISITS_ENDPOINT } from '../i18n';

const SENT = 'visit-sent';
const OPT_OUT = 'visit-opt-out';

async function record() {
  /* Astro empaqueta este script aunque el registro esté apagado. */
  if (!VISITS_ENDPOINT) return;
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  if (nav.globalPrivacyControl || nav.doNotTrack === '1' || nav.webdriver) return;
  if (['localhost', '127.0.0.1'].includes(location.hostname)) return;
  if (localStorage.getItem(OPT_OUT)) return;

  const ref = (new URLSearchParams(location.search).get('ref') ?? '').slice(0, 64);
  const sent = sessionStorage.getItem(SENT);
  if (sent !== null && (!ref || ref === sent)) return;

  /* La raíz redirige por idioma y deja aquí el referente original. Solo se envía el dominio. */
  const from = sessionStorage.getItem('entry-ref') || document.referrer;
  const host = from ? new URL(from).hostname : '';
  const res = await fetch(VISITS_ENDPOINT, {
    method: 'POST',
    keepalive: true,
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    /* Cadena sin Content-Type propio: petición simple, sin preflight. */
    body: JSON.stringify({
      path: location.pathname,
      ref,
      referrer: host === location.hostname ? '' : host,
      lang: navigator.language,
      device: matchMedia('(max-width: 767px)').matches ? 'mobile' : 'desktop',
    }),
  });
  if (res.ok) sessionStorage.setItem(SENT, ref);
}

/* La analítica nunca debe afectar a la página: sin red o sin almacenamiento, no pasa nada. */
record().catch(() => {});

const toggle = document.querySelector<HTMLButtonElement>('#visit-toggle');
if (toggle) {
  try {
    const paint = () => {
      const off = localStorage.getItem(OPT_OUT) !== null;
      toggle.textContent = (off ? toggle.dataset.on : toggle.dataset.off) ?? '';
    };
    toggle.addEventListener('click', () => {
      if (localStorage.getItem(OPT_OUT)) localStorage.removeItem(OPT_OUT);
      else localStorage.setItem(OPT_OUT, '1');
      paint();
    });
    paint();
    toggle.hidden = false;
  } catch { /* sin almacenamiento no hay preferencia que guardar */ }
}
