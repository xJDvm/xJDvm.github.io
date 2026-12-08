/* Efectos interactivos, cargados bajo demanda desde site.ts.
   Todo es mejora progresiva: sin este módulo el contenido se ve y funciona igual (estático).
   Con prefers-reduced-motion los diagramas se resaltan sin transición. */
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s as any)) as T[];

let started = false;

export function init() {
  if (started) return;
  started = true;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('fx');
  diagrams(reduced);
  lightbox();
}

/* ---------- Diagramas: resaltar el recorrido hasta un paso y botón «Recorrer» ---------- */
function diagrams(reduced: boolean) {
  $$('[data-flow]').forEach((fig) => {
    const steps = $$<HTMLLIElement>('.fn', fig);
    const play = fig.querySelector<HTMLButtonElement>('[data-flow-play]');
    const live = fig.querySelector<HTMLElement>('[data-flow-live]');
    if (!steps.length) return;
    let timer = 0;
    const light = (upto: number) => {
      fig.classList.toggle('lit', upto >= 0);
      steps.forEach((s, i) => {
        s.classList.toggle('on', i <= upto);
        s.classList.toggle('cur', i === upto);
      });
    };
    const label = (i: number) => steps[i].querySelector('b')?.textContent ?? '';
    steps.forEach((s, i) => {
      s.addEventListener('pointerenter', () => { if (!timer) light(i); });
    });
    fig.querySelector('.flow-list')?.addEventListener('pointerleave', () => { if (!timer) light(-1); });
    if (!play || !live) return;
    play.hidden = false;
    play.addEventListener('click', () => {
      clearInterval(timer);
      const n = steps.length;
      const say = (i: number) => { live.textContent = `${play.dataset.step} ${i + 1} ${play.dataset.of} ${n}: ${label(i)}`; };
      if (reduced) { light(n - 1); live.textContent = steps.map((_, i) => label(i)).join(' → '); return; }
      let i = 0;
      light(0); say(0);
      play.setAttribute('aria-pressed', 'true');
      timer = window.setInterval(() => {
        i += 1;
        if (i >= n) {
          clearInterval(timer); timer = 0;
          play.setAttribute('aria-pressed', 'false');
          setTimeout(() => light(-1), 1400);
          return;
        }
        light(i); say(i);
      }, 650);
    });
  });
}

/* ---------- Visor de capturas: <dialog> nativo (Esc cierra, foco atrapado y devuelto), flechas para navegar ---------- */
function lightbox() {
  const links = $$<HTMLAnchorElement>('a[data-lb]');
  if (!links.length || typeof HTMLDialogElement === 'undefined') return;
  const b = document.body.dataset;
  const dlg = document.createElement('dialog');
  dlg.className = 'lb';
  dlg.innerHTML = `
    <figure class="lb-fig"><img class="lb-img" alt="" /><figcaption class="lb-cap"></figcaption></figure>
    <div class="lb-bar">
      <button type="button" class="lb-btn lb-prev"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M19 12H5M12 19l-7-7 7-7"/></svg><span class="sr-only"></span></button>
      <span class="lb-count mono" aria-live="polite"></span>
      <button type="button" class="lb-btn lb-next"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M12 5l7 7-7 7"/></svg><span class="sr-only"></span></button>
      <button type="button" class="lb-btn lb-close"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M18 6 6 18M6 6l12 12"/></svg><span class="sr-only"></span></button>
    </div>`;
  document.body.appendChild(dlg);
  const img = dlg.querySelector<HTMLImageElement>('.lb-img')!;
  const cap = dlg.querySelector<HTMLElement>('.lb-cap')!;
  const count = dlg.querySelector<HTMLElement>('.lb-count')!;
  const prev = dlg.querySelector<HTMLButtonElement>('.lb-prev')!;
  const next = dlg.querySelector<HTMLButtonElement>('.lb-next')!;
  const close = dlg.querySelector<HTMLButtonElement>('.lb-close')!;
  prev.querySelector('.sr-only')!.textContent = b.lbPrev ?? 'Previous';
  next.querySelector('.sr-only')!.textContent = b.lbNext ?? 'Next';
  close.querySelector('.sr-only')!.textContent = b.lbClose ?? 'Close';
  dlg.setAttribute('aria-label', cap.textContent || 'Visor');
  let group: HTMLAnchorElement[] = [];
  let idx = 0;
  let opener: HTMLElement | null = null;
  const show = (i: number) => {
    idx = (i + group.length) % group.length;
    const a = group[idx];
    const alt = a.dataset.alt ?? a.querySelector('img')?.getAttribute('alt') ?? '';
    img.src = a.href;
    img.alt = alt;
    cap.textContent = a.dataset.cap || alt;
    dlg.setAttribute('aria-label', a.dataset.cap || alt);
    count.textContent = group.length > 1 ? `${idx + 1} / ${group.length}` : '';
    prev.hidden = next.hidden = group.length < 2;
  };
  links.forEach((a) => {
    a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      opener = a;
      group = a.dataset.lb ? links.filter((l) => l.dataset.lb === a.dataset.lb) : [a];
      show(group.indexOf(a));
      dlg.showModal();
      close.focus();
    });
  });
  prev.addEventListener('click', () => show(idx - 1));
  next.addEventListener('click', () => show(idx + 1));
  close.addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' && group.length > 1) show(idx - 1);
    if (e.key === 'ArrowRight' && group.length > 1) show(idx + 1);
  });
  dlg.addEventListener('close', () => { img.removeAttribute('src'); opener?.focus(); });
}
