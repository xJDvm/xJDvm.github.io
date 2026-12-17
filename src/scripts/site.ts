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

/* Movimiento al hacer scroll: aparición de bloques, recorridos animados solo en pantalla y contadores.
   Con reduced-motion no se oculta nada ni se anima: el contenido queda en su estado final. */
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
if ('IntersectionObserver' in window && !reduced) {
  document.documentElement.classList.add('rv');
  const ro = new IntersectionObserver(
    (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } }),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  $$('[data-rv]').forEach((el) => ro.observe(el));

  const co = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('in-view', e.isIntersecting)));
  $$('[data-chain]').forEach((el) => co.observe(el));

  /* Arquitecturas del hero: rota entre proyectos reales cada dos pasadas del pulso; se pausa al pasar el ratón
     o fuera de pantalla, y los puntos permiten elegir una. Con reduced-motion se queda en la primera. */
  $$('[data-rot]').forEach((box) => {
    const slides = $$('.sys-slide', box);
    const dots = $$<HTMLButtonElement>('.sys-dots button', box);
    let cur = 0, hover = false, seen = false;
    const show = (n: number) => {
      cur = (n + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('is-on', i === cur));
      dots.forEach((d, i) => d.classList.toggle('is-on', i === cur));
      slides[cur].querySelectorAll('.ch-pulse, .ch-ico').forEach((el) => el.getAnimations().forEach((a) => { a.currentTime = 0; }));
    };
    dots.forEach((d, i) => d.addEventListener('click', () => show(i)));
    box.addEventListener('pointerenter', () => { hover = true; });
    box.addEventListener('pointerleave', () => { hover = false; });
    new IntersectionObserver((es) => { seen = es[0].isIntersecting; }).observe(box);
    setInterval(() => { if (seen && !hover && !document.hidden) show(cur + 1); }, 7200);
  });

  /* Contadores: anima la parte numérica inicial («60 %», «4 años», «25»); el texto final ya está en el HTML. */
  const no = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    no.unobserve(e.target);
    const el = e.target as HTMLElement;
    const full = el.textContent ?? '';
    const m = full.match(/^(\d+)(.*)$/s);
    if (!m) return;
    const end = Number(m[1]);
    const t0 = performance.now();
    const dur = 1100;
    el.setAttribute('aria-label', full);
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / dur);
      el.textContent = `${Math.round(end * (1 - Math.pow(1 - p, 3)))}${m[2]}`;
      if (p < 1) requestAnimationFrame(tick);
      else { el.textContent = full; el.removeAttribute('aria-label'); }
    };
    requestAnimationFrame(tick);
  }), { threshold: 0.6 });
  $$('[data-count]').forEach((el) => no.observe(el));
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
    items.forEach((it) => {
      it.hidden = k !== 'all' && !(it.dataset.area ?? '').split(' ').includes(k);
      /* Al filtrar, los proyectos visibles entran de nuevo con la misma animación */
      if (!it.hidden && !reduced) { it.classList.remove('in'); requestAnimationFrame(() => requestAnimationFrame(() => it.classList.add('in'))); }
    });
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
