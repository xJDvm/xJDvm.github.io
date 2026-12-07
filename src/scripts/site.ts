/* Comportamiento compartido: nav activa, filtro de proyectos, tema, copiar email y carga diferida de efectos. */
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s as any) as T | null;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s as any)) as T[];

if ('IntersectionObserver' in window) {
  const links = $$<HTMLAnchorElement>('.nav-links a[data-sec]');
  const so = new IntersectionObserver(
    (es) => es.forEach((e) => {
      if (e.isIntersecting) links.forEach((a) => a.setAttribute('aria-current', String(a.dataset.sec === e.target.id)));
    }),
    { rootMargin: '-45% 0px -50% 0px' },
  );
  $$('main section[id]').forEach((s) => so.observe(s));
}

/* Filtro de proyectos por área (mejora progresiva: sin JS se ven todos y no hay botones) */
const filters = $('[data-filters]');
if (filters) {
  filters.hidden = false;
  const btns = $$<HTMLButtonElement>('[data-filter]', filters);
  const items = $$('.project');
  btns.forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.filter!;
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    items.forEach((it) => { it.hidden = k !== 'all' && !(it.dataset.area ?? '').split(' ').includes(k); });
  }));
}

/* Alternar tema claro/oscuro (persistido con try/catch) */
const toggle = $<HTMLButtonElement>('#theme-toggle');
const darkMq = matchMedia('(prefers-color-scheme: dark)');
const effective = () => document.documentElement.getAttribute('data-theme') || (darkMq.matches ? 'dark' : 'light');
function syncToggle() {
  if (!toggle) return;
  const isDark = effective() === 'dark';
  toggle.setAttribute('aria-label', (isDark ? toggle.dataset.labelLight : toggle.dataset.labelDark) ?? '');
  toggle.dataset.mode = isDark ? 'dark' : 'light';
}
if (toggle) {
  toggle.hidden = false;
  syncToggle();
  toggle.addEventListener('click', () => {
    const next = effective() === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) { /* almacenamiento no disponible */ }
    syncToggle();
  });
  darkMq.addEventListener?.('change', syncToggle);
}

/* Copiar email */
$$<HTMLButtonElement>('[data-copy]').forEach((btn) => {
  const original = btn.textContent;
  btn.hidden = false;
  btn.addEventListener('click', () => {
    const email = btn.dataset.copy!;
    const ok = () => {
      btn.textContent = btn.dataset.done ?? '✓';
      setTimeout(() => { btn.textContent = original; }, 1800);
    };
    if (navigator.clipboard) navigator.clipboard.writeText(email).then(ok, () => { location.href = `mailto:${email}`; });
    else location.href = `mailto:${email}`;
  });
});

/* Efectos interactivos (diagramas y visor de capturas): el módulo se descarga solo cuando
   el primer elemento [data-fx] se acerca a la pantalla, sin bloquear el render inicial. */
const fxTargets = $$('[data-fx]');
if (fxTargets.length) {
  let loaded = false;
  const load = () => {
    if (loaded) return;
    loaded = true;
    import('./fx').then((m) => m.init()).catch(() => { /* sin efectos: el contenido estático sigue funcionando */ });
  };
  /* Si el puntero o el foco llegan antes que el observador, se carga en ese momento. */
  fxTargets.forEach((el) => { el.addEventListener('pointerenter', load, { once: true }); el.addEventListener('focus', load, { once: true }); });
  if ('IntersectionObserver' in window) {
    const fo = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { fo.disconnect(); load(); } }, { rootMargin: '200px 0px' });
    fxTargets.forEach((el) => fo.observe(el));
  } else load();
}
