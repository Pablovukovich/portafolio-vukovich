# Informe final del rediseño

Rama `redesign`, 29 commits sobre `master`. Este documento resume qué se hizo, cómo se verificó, qué se desvió del plan y qué queda pendiente. El plan completo está en la carpeta de planes de Claude Code; el estado inicial, en [baseline.md](baseline.md).

## Qué se hizo

| Fase | Tareas | Resultado |
|---|---|---|
| A. Preparación | T01 | Baseline con capturas y resultados de lint, tsc y build |
| B. Limpieza | T02–T07 | Se quitaron 7 componentes y el hook sin uso, CSS muerto, 2 dependencias y 7 archivos de `public/`; favicon, `lang="es"`, metadata y tildes corregidos |
| C. Fundaciones | T08–T13 | Paleta nombrada (`--pv-*`), tokens y `MotionProvider` con `prefers-reduced-motion`, estados hover/foco/active, loops pausados fuera de pantalla, imágenes con `next/image`, home como server component |
| D. Secciones | T14–T23 | Hero, Sobre mí, Skills, Proyectos, caso de estudio, formulario, API, navegación y footer |
| E. Movimiento | T24 | La imagen de cada proyecto se transforma entre su tarjeta y su página (View Transitions) |
| QA | T26, T27 | Barrido responsive y de accesibilidad con correcciones |
| Cierre | T28 | Revisión de código de toda la rama, con 7 hallazgos corregidos, y este informe |

Además: se quitó `ui/button.tsx` y sus dos dependencias (`@base-ui/react`, `class-variance-authority`) cuando dejaron de usarse.

## Criterios de aceptación del plan

| Criterio | Estado |
|---|---|
| `npm run lint`, `npx tsc --noEmit` y `npm run build` sin errores | Cumplido en cada commit |
| Sin scroll horizontal a 375 px (y a 320, 768, 1280, 1440). Nav móvil de una fila. Objetivos táctiles de 44 px | Cumplido. En móvil la barra mide 62 px (antes ~110). Los chips con forma de enlace miden 44 px solo en pantallas táctiles (en mouse mantienen 36 px) |
| Todo lo interactivo funciona con teclado y tiene foco visible; nada parece botón sin serlo | Cumplido: 31 elementos enfocables en la home y 13 en un caso, todos con indicador. Los chips de Skills ahora son etiquetas estáticas |
| Con `prefers-reduced-motion`: sin loops, sin traslaciones, scroll instantáneo | Cumplido (Motion, CSS, scroll y View Transitions). Se probó forzando la configuración, no con la preferencia real del sistema |
| Paleta, tipografías y clases `pv-*` conservadas; ninguna dependencia nueva | Cumplido. Solo se quitaron dependencias |
| Imágenes de contenido con `next/image` y `sizes`; favicon y `lang="es"` | Cumplido. Las tarjetas bajaron de hasta 816 KB a 9–29 KB |
| Ningún enlace a la misma página; un solo CTA principal por tarjeta | Cumplido |
| Capturas antes y después a 1440, 1280, 768 y 375 px | **Parcial**: las capturas de antes están en `baseline/`. Las de después no se guardaron: el panel del navegador integrado estaba tan angosto que las imágenes salían de 354 px de ancho, sin comparación posible con las de 800 px |

## Desviaciones respecto del plan

- **Diagrama del ecosistema (T18/T25).** No se puso en una introducción aparte porque la imagen de la tarjeta de Panel Knews ya es ese diagrama, y habría quedado repetida. T25 (animar los nodos) no se hizo: el diagrama es una imagen PNG, no hay nodos que animar sin rehacerlo como SVG.
- **Galería de KIRA (T19).** Va arriba, como imagen principal del caso, y no al final, para no repetir la misma foto.
- **`data-scroll-behavior="smooth"` en `<html>`.** Next 16 ya no desactiva el scroll suave al cambiar de ruta; sin esto, el botón "Siguiente" abría la página siguiente subiendo lentamente.
- **Campos nuevos en `Project`:** `kind` y `highlightFeature`, además de los `role`, `year` y `repoUrl` previstos.
- **Campo señuelo.** Se llama `hp_check` (no `website`) para que el autocompletado de los navegadores no lo llene. Lo encontró la revisión de código.

## Hallazgos de la revisión de código (todos corregidos)

1. Menú móvil: en Safari/iOS, tocar un ítem podía cerrar el menú antes de registrar el toque.
2. Un autocompletado podía llenar el campo señuelo y descartar en silencio un mensaje real.
3. El límite de tamaño de la API se comprobaba después de leer todo el cuerpo y en caracteres.
4. `aria-controls` apuntaba a un elemento inexistente con el menú cerrado.
5. La sección activa de la barra no se actualizaba si el alto de la página cambiaba sin scroll.
6. `Resend` se creaba al importar el módulo (ya existía antes): ahora se crea dentro de la petición.
7. `CLAUDE.md` describía componentes de shadcn que ya no existen.

## Qué no se pudo verificar

- **Movimiento a velocidad real.** Con el panel del navegador oculto o angosto, los frames no corren de forma continua. Se midieron valores de las animaciones, no su fluidez.
- **Rendimiento real** (Lighthouse, FPS al scrollear): nunca se midió, ni antes ni después.
- **Safari, dispositivos físicos y la transición de vistas con animación visible.**
- **Envío real de email.** Solo se probó la API con payloads inválidos y con el señuelo. Un envío válido no se probó para no mandar emails reales.
- **Que el sitio publicado en Netlify coincida** con el código local.

## Pendiente (necesita contenido o decisión tuya)

- **Datos de los proyectos:** `role`, `year`, `projectUrl` y `repoUrl` de cada uno (las tarjetas y los casos ya los muestran si existen). Capturas reales en vez de mockups.
- **Textos para revisar** (marcados `TODO(contenido)`): la bajada y los tres puntos de Sobre mí, y la frase del footer. El subtítulo del hero no se cambió.
- **Imagen para compartir el link** (Open Graph): no hay ninguna de 1200×630.
- **`favicon.ico` pesa 270 KB.**
- **Advertencia de Motion en desarrollo** ("container non-static position") en la home: es ruido de consola; los valores del parallax son correctos.
- **Skills (decisión 12):** no se instaló ninguna.
- **Configuración de Git:** cada comando usó la excepción de seguridad y la identidad solo por comando; no se guardó nada en la configuración.
- **`CLAUDE.md` y `.claude/`:** siguen sin commitear.
