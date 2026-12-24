# Portafolio · Juan Diego Valdés M.

Sitio estático con Astro 5 y TypeScript, en español (`/es/`) e inglés (`/en/`), con tema claro y oscuro (sigue `prefers-color-scheme` y tiene un botón que guarda la elección). El CSS es nativo con tokens. No hay islas de JS hidratadas (la integración de Preact queda instalada pero sin componentes). Los efectos interactivos (diagramas y visor de capturas) viven en `src/scripts/fx.ts`, que se descarga solo cuando hace falta. Los iconos se empaquetan en el build, sin CDN; créditos y licencias en `THIRD_PARTY_NOTICES.md`. Los casos de estudio están en MDX.

## Comandos

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # genera dist/
npm run preview   # sirve dist/
npm run check     # tipos y diagnóstico de Astro
npm run scan      # build + axe (contraste y WCAG A/AA) en todas las páginas ES/EN, tema claro y oscuro, 375 y 1300 px; capturas en .scan/
SITE_URL=https://tu-dominio npm run build   # dominio propio (por defecto https://xjdvm.github.io) para canonical, OG, hreflang y sitemap
node scripts/make-images.mjs                # regenera public/og.png y apple-touch-icon.png
```

## Dónde editar

- **Todos los textos de la portada, en los dos idiomas:** `src/i18n/index.ts`. Hero (rol, resumen, ficha rápida y cuatro cifras), proyectos destacados (`projects`: año, tipo, rol, área para el filtro, descripción, puntos clave, cifras, stack y enlace al caso), «Otros proyectos» (`more`), experiencia, especialización, formación, idiomas, stack agrupado y contacto.
- **Casos de estudio:** `src/content/cases/{es,en}/*.mdx` (frontmatter con problema, decisión, rol, resultado, huella técnica, evidencia y «lo que cambiaría»). El orden de anterior/siguiente sigue el de la portada.
- **Decisiones de ingeniería de cada caso** (plegables al final de la página del caso): `src/i18n/decisions.ts`, campo `case`.
- **Diagramas de arquitectura:** `src/lib/flows.ts`, dibujados por `src/components/Flow.astro`; iconos en `src/lib/cloud-icons.ts`.
- **Capturas reales:** `src/assets/shots/` y `src/lib/shots.ts` (`galleries`). En la portada se abren con «Ver capturas».
- **Diseño:** `src/styles/global.css` (tokens claro/oscuro documentados arriba del archivo). Rojo de marca solo en el botón principal y acentos; tipografía Instrument Sans + JetBrains Mono.

## Registro de visitas

Una petición por visita, es decir, por sesión de pestaña (`src/scripts/visit.ts`), a un Cloudflare Worker con D1 (`worker/`). Sin cookies ni IP guardada; las filas se borran a los 12 meses. Está apagado mientras `PUBLIC_VISITS_ENDPOINT` esté vacía. Si cambia lo que se guarda, hay que actualizar `privacy` en `src/i18n/index.ts`.

```bash
npx wrangler login
npx wrangler d1 create portfolio-visits     # copiar database_id en worker/wrangler.toml
npx wrangler d1 execute portfolio-visits --remote --config worker/wrangler.toml --file worker/schema.sql
npx wrangler deploy --config worker/wrangler.toml
gh variable set PUBLIC_VISITS_ENDPOINT --body https://portfolio-visits.<cuenta>.workers.dev
npm run visits                               # últimas 50 visitas
```

Enlaces por destinatario: `https://xjdvm.github.io/?ref=empresa-x`.

## Pendiente de confirmar por el usuario

- **Experiencia.** El sitio dice 4 años de experiencia construyendo software (dato del usuario, noviembre de 2026); hay que actualizarlo con el tiempo en `src/i18n/index.ts` (pruebas del hero, experiencia y sobre mí). La home muestra 3 casos destacados (los de `order` 1 a 3) y el resto en una fila; «Cómo sé que funciona» sale del campo `evidence` del caso (solo evidencia verificable).
- **Nexus Challenge.** Solo consta «ganador»; Intelix y AWS Kiro se nombran solo en ese logro, por petición del usuario.

- **Dominio final.** Por defecto se publica en `https://xjdvm.github.io`; con dominio propio, construir con `SITE_URL`.
- **LinkedIn y CV en PDF.** No se publican hasta tenerlos; están como TODO.
- **Cifras de impacto por caso.** Se rellenan en `metrics` (no hay ninguna inventada).
- **Enlace verificable del Nexus Challenge y testimonios.** No se publican hasta tenerlos.
- **Caso de la clínica.** Se nombra solo como «una clínica» (slug `/es/proyectos/clinica/` · `/en/projects/clinic/`, definido en `caseSlug` de `src/i18n/index.ts`); faltan sus cifras.
- **Titulación y graduación.** Falta confirmar si se terminaron ambas carreras (UJAP 2022–2025, U. Tecnológica del Centro 2020–2024) y si hay certificaciones.
- **Permisos.** Falta el visto bueno para describir de forma genérica el trabajo para el cliente retail.
