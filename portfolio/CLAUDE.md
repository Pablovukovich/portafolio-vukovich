# CLAUDE.md

Este archivo da orientación a Claude Code (claude.ai/code) para trabajar con el código de este repositorio.

@AGENTS.md

## Comandos

```bash
npm run dev      # next dev --webpack, puerto 3000 (también .claude/launch.json "portfolio-dev")
npm run build    # next build --webpack
npm run start    # sirve el build de producción
npm run lint     # eslint (flat config: next core-web-vitals + typescript)
npx tsc --noEmit # chequeo de tipos (no hay script para esto)
```

- `dev` y `build` ejecutan Next con `node --max-old-space-size=12288` y fuerzan **webpack** (no Turbopack). Mantené esas opciones si tocás los scripts.
- No hay ningún test runner configurado.
- Next es 16.x con React 19. Según AGENTS.md, leé la guía correspondiente en `node_modules/next/dist/docs/01-app/` antes de usar cualquier API de Next; por ejemplo, `params` en las rutas es una `Promise` en esta versión (ver `src/app/proyectos/[slug]/page.tsx`).

## Arquitectura

Portfolio personal de una sola página, en español (App Router, carpeta `src/`, alias `@/*` → `src/*`). Tailwind v4 (configuración en CSS, sin archivo de config de Tailwind) con shadcn (estilo `base-nova`, primitivos de Base UI, configuración en `components.json`).

### Rutas
- `/` (`src/app/page.tsx`) — server component que apila las secciones: Header → TechMarquee → SobreMi → Skills → Proyectos → Contacto. Cada sección es un componente cliente envuelto en `Section` (`src/components/section.tsx`).
- `/proyectos/[slug]` — página de detalle de proyecto generada estáticamente (`generateStaticParams` a partir de la lista de proyectos; un slug desconocido → `notFound()`).
- `POST /api/send` (`src/app/api/send/route.tsx`) — backend del formulario de contacto. Valida `name`/`email`/`message`, renderiza `components/secciones/contacto/resend/email-template.tsx` a HTML con `@react-email/render` y lo envía con Resend. El remitente es la dirección sandbox `onboarding@resend.dev` de Resend y el destinatario está hardcodeado en la ruta. Requiere `RESEND_API_KEY` en `.env` (ignorado por git).

### Navegación dentro de la página (involucra varios archivos)
La navegación no se basa en anclas/hash. `SectionNavigationProvider` (`src/components/section-navigation.tsx`, montado en `layout.tsx`) guarda un ref por cada `SectionKey` (`top | sobreMi | skills | proyectos | contacto`). `Section` y `HomeMain` (`src/components/section.tsx`) registran los nodos del DOM con `setSectionNode`; `SiteNav` y otros usan `scrollToSection`. Si el destino no está montado (por ejemplo, el usuario está en `/proyectos/[slug]`), guarda una sección pendiente, hace `router.push("/")` y hace scroll cuando la home registra sus nodos. Para agregar una sección: extendé `SectionKey` **y** los dos `switch`/refs del provider, envolvela en `Section` en `page.tsx` y sumala a `navItems` en `site-nav.tsx`. El scroll programático usa `scrollBehavior()` (`src/lib/motion.ts`), que respeta `prefers-reduced-motion`.

### Contenido como datos
Todo el contenido de los proyectos (tarjetas de la home y páginas de detalle) vive en `src/lib/projects.ts`, como un array tipado `projects` más `getProjectBySlug`. Los proyectos se agregan/editan ahí; las imágenes se sirven desde `public/`. Banderas como `featured` y `standalone` (proyecto que no es parte del ecosistema Knews) determinan el layout en `Proyectos.tsx`.

### Estilos
- Solo modo oscuro: `<html className="dark ...">` está fijo en `layout.tsx`; las fuentes son Manrope (`--font-sans`) y Fraunces (`--font-display`, usada con `font-display`).
- La paleta está nombrada como variables `--pv-*` en `globals.css` y expuesta como utilidades (`text-pv-rose-200`, `bg-pv-rose-400`, `text-pv-text`…): usalas en vez de hex inline.
- Motion: `src/lib/motion.ts` define easing, duraciones y variants compartidos; `MotionProvider` (en `layout.tsx`) aplica `prefers-reduced-motion` a todas las animaciones de Motion. Los loops CSS fuera de pantalla se pausan con `.pv-paused` (ver `Header.tsx` y `TechMarquee.tsx`).
- El panel del navegador integrado, si está oculto, no recibe frames: las animaciones de Motion y las de CSS no avanzan, así que no sirve para verificar movimiento.
- El sistema de diseño propio del proyecto son las clases `pv-*` definidas en `@layer components` de `src/app/globals.css` (`pv-card`, `pv-btn`, `pv-chip`, `pv-eyebrow`, `pv-field`, `pv-tilt`, animaciones, etc.). Preferí reutilizarlas antes que armar Tailwind ad hoc para tarjetas/botones/campos; las utilidades de Tailwind con sufijo `!` se usan para sobrescribirlas.
- `src/components/ui/` solo tiene `reveal.tsx` (Reveal, RevealGroup, RevealItem, SectionHeading) y `tilt-card.tsx`, wrappers de animación propios (usan `motion`); ya no hay primitivos de shadcn (el helper `cn()` está en `src/lib/utils.ts`; el paquete `shadcn` solo aporta su CSS).
- Las secciones de la página están en `src/components/secciones/<nombre>/` (carpetas y componentes con nombres en español: `SobreMi`, `Proyectos`, `Contacto`, ...).
