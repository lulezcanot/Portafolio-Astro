# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Proyecto

Portafolio personal de Luis Lezcano Tirado. Sitio **100% estático** con Astro 7 (sin adaptador; `npm run build` genera `dist/` y el usuario lo despliega por su cuenta), Tailwind v4, Three.js, GSAP (ScrollTrigger) + Lenis y Web3Forms para el formulario. Requiere Node >= 22.22.0. Todo el sitio y su código están en español.

## Comandos

```sh
astro dev --background      # servidor de desarrollo en http://localhost:4321 (usar siempre modo background)
astro dev status | logs | stop
npm run build               # sitio estático en dist/
npm run preview
npx astro check             # chequeo de tipos (tsconfig strict); no hay script de lint
npm test                    # Playwright, proyectos "desktop" (1440x900) y "mobile" (Pixel 7)
npx playwright test -g "honeypot" --project=desktop   # un solo test
node tests/shoot.mjs [url]  # capturas por sección en .impeccable/review/ (no es test; necesita el servidor arriba)
node tests/fullpage.mjs     # captura de página completa desktop/mobile en .impeccable/review/
```

Playwright reutiliza el servidor en :4321 si ya está corriendo; si no, levanta `npm run dev` con `PUBLIC_WEB3FORMS_KEY=clave-de-prueba`. Como `.env` tiene la clave real, **detén el dev server (`astro dev stop`) antes de `npm test`**: si no, el test que comprueba `access_key === 'clave-de-prueba'` falla. Chromium se lanza con SwiftShader (`--use-angle=swiftshader`) para que WebGL funcione sin GPU: el test de la escena espera `html[data-scene="ready"]`. Los tests del formulario interceptan `https://api.web3forms.com/**`, nunca envían de verdad.

## Arquitectura

### Fuentes de datos
- `src/data/profile.ts`: única fuente de datos personales (perfil, experiencia, trayectoria, habilidades, marquee, redes). Los componentes leen de aquí; no escribir datos a mano en los `.astro`. `Timeline.astro` agrupa `experience` por `company` (entradas seguidas de la misma empresa = un bloque; `context` de la primera entrada se muestra bajo el nombre).
- `src/content/projects/*.md`: colección `projects` (esquema en `src/content.config.ts`). `order` define el orden. Cada archivo genera una tarjeta en `Projects.astro` y una página `/proyectos/[slug]` vía `getStaticPaths`. Enlaces: `links.repo`, `links.demo` o `links.sites` (lista `{label, url}` para casos con varios sitios en vivo; en la tarjeta oculta la línea de stack del pie para que quepan). El markdown del cuerpo se estila con `.prose :global(...)` en `[slug].astro`.
- `src/data/marks.ts`: íconos de los casos en una malla de 120x120, compartidos por `ProjectMark.astro` (SVG) y `scene.ts` (Path2D en canvas). Para añadir un ícono hay que tocar `MarkKind`, `marks` y el `z.enum` de `mark` en `content.config.ts`.

### Arranque de scripts
- Solo `index.astro` usa `<BaseLayout scene>`, que monta el canvas fijo `#scene` y pone `body[data-scene="on"]`. La 404 y las páginas de caso no tienen escena.
- `index.astro` llama a `initMotion()` (`src/scripts/motion.ts`): Lenis conectado a ScrollTrigger, interceptación de enlaces `a[href^="#"]`, revelados por `[data-reveal]` (añade `.is-in`), `[data-hero]`, `[data-words]`, `[data-track]` (variable `--fill`) y la pila de casos `[data-cases]`.
- `scene.ts` se carga con `import()` dinámico en `requestIdleCallback`; si WebGL falla, se añade `html.no-webgl` y los componentes tienen estilos de respaldo.
- `Contact.astro` llama a `initContact()` (`src/scripts/contact.ts`) por su cuenta.

### Escena 3D controlada desde el DOM
`scene.ts` dibuja una ventana de navegador partida en cuatro placas (HTML, CSS, React, UI). No tiene posiciones fijas: cada sección declara un "hueco" con `data-stage` y atributos de pose (`data-spread`, `data-ry`, `data-rx` en grados, `data-size`, `data-screen` = `hero|about|case|contact`, `data-case`, `data-tags="on"`, `data-hidden="true"`). En cada frame la escena elige el hueco visible más cercano al centro del viewport y se amortigua hacia su pose y su rectángulo. **Para cambiar dónde o cómo aparece la ventana, edita los atributos del hueco en el componente, no `scene.ts`.**

Acoplamientos que hay que mantener:
- Las tarjetas de `Projects.astro` exponen `data-card`, `data-title`, `data-mark`, `data-year` y `data-stack` (separado por `|`); la escena los lee para pintar la pantalla del caso. `motion.ts` actualiza `data-case` y `data-ry` del hueco `casos` mientras avanza la pila.
- `contact.ts` emite `mensaje:enviado` y `mensaje:reabrir` en `window`; la escena junta las placas en la pantalla `sent` y las vuelve a abrir.
- Los colores y fuentes del objeto `C` de `scene.ts` se sobrescriben al iniciar con los tokens de `global.css`: la paleta se cambia en el CSS.
- La pila fijada de casos solo existe con `min-width: 901px`, `min-height: 600px` y sin movimiento reducido (`gsap.matchMedia`); fuera de eso las tarjetas son una lista con `data-reveal`. Estos cortes están repetidos en el CSS de `Projects.astro`. En modo fijado `motion.ts` pone `--card-h` (altura de la tarjeta más alta) para que todas midan igual; si no, la siguiente tarjeta (al 108% de su propia altura) tapa el pie de una activa más alta. Al añadir o alargar un caso, revisar con `node tests/shoot.mjs` que ninguna tarjeta desborde a 1366x768.

### Formulario de contacto
El navegador hace POST directo a Web3Forms con `PUBLIC_WEB3FORMS_KEY` (pública por diseño; copiar `.env.example` a `.env` y reiniciar el dev server). Sin clave, el formulario avisa y deja el correo visible. El campo oculto `company` es un honeypot que finge éxito sin enviar. Hay límite de 3 envíos cada 10 minutos en `localStorage`. Los mensajes se imprimen como líneas en `[data-log]` con `data-tone` (`info|ok|error`), no como alertas.

### Estilos
- `src/styles/global.css`: `@import 'tailwindcss'` (plugin `@tailwindcss/vite`), tokens en `:root` (`--bg`, `--surface`, `--sand`, `--ink`, `--accent`, `--olive`...), escala tipográfica `--step-*`, radios `--r-*`, sombras y curvas `--ease-out` / `--dur-*`. Cada componente lleva sus estilos en un `<style>` con scope.
- `--accent` (terracota) es para formas sin texto encima; para texto o botones usa `--accent-strong` (contraste AA). Lo mismo con `--olive` / `--olive-strong`.
- Fuentes con la Fonts API de Astro en `astro.config.mjs` (Bricolage Grotesque, Archivo, JetBrains Mono) expuestas como `--font-display`, `--font-body`, `--font-label` y cargadas con `<Font>` en `BaseLayout.astro`.
- `BaseLayout` añade la clase `js` al `<html>` con un script inline. Los estados ocultos antes de un revelado se escriben bajo `:global(.js)` para que el contenido se vea sin JavaScript.

## Reglas del producto (de PRODUCT.md)
- Solo español neutro-peruano, en primera persona y sin hype.
- Solo hechos del CV (`CV_Lezcano Tirado Luis.pdf`, copiado a `public/cv-luis-lezcano-tirado.pdf`), de GitHub (lulezcanot) y de los proyectos freelance. No inventar testimonios, métricas ni certificaciones. No publicar el teléfono en la web. Lo que falta se marca como pendiente.
- **Nunca nombrar las marcas de clientes de la consultora** (tiendas VTEX): describirlas por rubro amplio y tipo de trabajo, sin rasgos que las identifiquen. Los trabajos freelance (Pizzería San Remo, Savia Lounge) sí se nombran y enlazan, pero sin enlazar su código.
- El contenido tiene que leerse sin WebGL, sin JS y con `prefers-reduced-motion`; cada efecto de movimiento tiene su camino reducido y hay tests que lo comprueban.
- Los íconos de `ProjectMark` y las portadas son material provisional, pensado para reemplazarse por capturas reales.
- Las imágenes derivadas de un original llevan al lado un `.json` que documenta su procedencia (ej. `src/assets/img/luis-recorte.webp.json`).

## Documentos de diseño
- `DESIGN.md` (y su espejo `.impeccable/design.json`) describe la dirección vigente, "Taller de capas": paleta Arcilla y crema, hojas apiladas con esquinas superiores redondeadas, terracota como único acento y la ventana 3D en capas. El mundo anterior "Despacho" (cinta naranja, mayúsculas condensadas, radio 0) es anti-referencia. Si cambias tokens o componentes, actualiza ambos archivos.
- `PRODUCT.md`: audiencias, restricciones y principios. `.impeccable/surfaces/src-pages-index-astro.md`: contrato de dirección de la página principal.

## Pendientes conocidos (de README.md)
- `site` está comentado en `astro.config.mjs`: hasta definir el dominio no se generan `canonical` ni `og:url`.
- No hay imagen Open Graph.
