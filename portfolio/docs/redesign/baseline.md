# Baseline del rediseño (T01)

Estado del proyecto **antes** de tocar nada del rediseño. Sirve de referencia para comparar capturas y resultados en cada tarea.

- **Fecha:** 2026-11-25
- **Rama:** `redesign` (partiendo de `master`)
- **Entorno:** Node 26.13.1, npm 11.20.0, Next 16.2.4 (webpack), React 19.2.4

## Comandos

| Comando | Resultado |
|---|---|
| `npm run lint` | OK. Sin errores ni advertencias |
| `npx tsc --noEmit` | OK. Sin errores |
| `npm run build` | OK. Compila en 17,5 s y genera 10 páginas estáticas |

Rutas del build: `/` (estática), `/_not-found`, `/api/send` (dinámica) y `/proyectos/[slug]` (SSG, 6 slugs). El build muestra un aviso de Node (`DEP0205`, `module.register()` deprecado) que no viene del código del proyecto.

## Métricas de layout (dev, `http://localhost:3000`)

`docW` es el ancho del documento (el valor que queda por debajo del viewport es el ancho de la barra de scroll). Ninguna página tiene scroll horizontal.

| Ancho | Home: alto | Detalle `/proyectos/kira`: alto | Scroll horizontal |
|---|---|---|---|
| 1440 | 5782 px | 1037 px | No |
| 1280 | 5776 px | 965 px | No |
| 768 | 8097 px | 1126 px | No |
| 375 | 9930 px | 2999 px | No |

A 375 px la barra de navegación fija mide **142 px de alto** (dos filas), casi el 18 % de un viewport de 812 px.

## Capturas

Carpeta: [`docs/redesign/baseline/`](baseline/). Cada una muestra solo el primer viewport (arriba de la página), no la página completa.

| Ancho | Home | Detalle (KIRA) |
|---|---|---|
| 1440 × 900 | [home-1440.jpg](baseline/home-1440.jpg) | [kira-1440.jpg](baseline/kira-1440.jpg) |
| 1280 × 800 | [home-1280.jpg](baseline/home-1280.jpg) | [kira-1280.jpg](baseline/kira-1280.jpg) |
| 768 × 1024 | [home-768.jpg](baseline/home-768.jpg) | [kira-768.jpg](baseline/kira-768.jpg) |
| 375 × 812 | [home-375.jpg](baseline/home-375.jpg) | [kira-375.jpg](baseline/kira-375.jpg) |

## Observaciones y límites

1. **El hero puede quedar invisible hasta que haya interacción.** En el navegador integrado, con el viewport emulado, el `<h1>` del hero seguía con `opacity: 0` cinco segundos después de cargar, con la pestaña visible y sin scroll. Un scroll corto de arranque lo hizo aparecer. En la misma sesión, `requestAnimationFrame` tardó unos 980 ms en responder. Lo más probable es que sea una limitación de la herramienta (animaciones sin frames hasta recibir una entrada), pero **no lo pude descartar como problema real del sitio**. Para que las capturas del hero salieran completas, las de la home a 1440, 768 y 375 px se tomaron después de ese scroll. Conviene revisarlo en un navegador normal antes de la tarea del Hero (T14).
2. **El indicador de Next en dev** (círculo con una "N" abajo a la izquierda) aparece en las capturas. No es parte del sitio.
3. **Las capturas son del servidor de desarrollo**, no del build de producción ni del sitio publicado en Netlify.
4. **No se midió rendimiento real** (Lighthouse, FPS al scrollear, repintados). Esos números no existen todavía como baseline.
5. **No se probó el envío del formulario**, para no mandar emails reales por Resend.
