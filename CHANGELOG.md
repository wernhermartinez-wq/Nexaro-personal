# Guía de decisiones de la página web Nexaro

**Este es el documento único de decisiones, historial de cambios y evolución de nexaro-ia.com.**
Aquí se registra qué se decidió, por qué, qué se publicó y dónde está la documentación de apoyo. Cada entrada nueva va arriba, en la sección "Historial".
Los `*.md` están en `.vercelignore`, así que este documento no se publica.

- **Repositorio:** `wernhermartinez-wq/Nexaro-personal` (rama `main`)
- **Despliegue:** Vercel, proyecto `nexaro-personal` → https://nexaro-ia.com (cada push a `main` despliega a producción)
- **Stack:** HTML/CSS/JS estático, sin build. Auth en `/auth/` y `/app/` con Supabase (supabase-js alojado en el propio sitio).

## Documentación de apoyo

Está fuera del sitio público, en `G:\GitHub Clone-Proyectos\Nexaro Paginas web\_privado-nexaro\`.

| Documento | Para qué sirve |
|---|---|
| [GUIA-OFICIAL-PALETA-NEXARO-WEB.md](../_privado-nexaro/GUIA-OFICIAL-PALETA-NEXARO-WEB.md) | Guía de color vigente (v1.0, 19 sep 2026). La fuente de verdad son los tokens de `css/styles.css`. |
| [docs/buyer-persona.md](../_privado-nexaro/docs/buyer-persona.md) | Nicho y buyer persona: propietario/a operativo/a de bar o restaurante. Es una hipótesis, no un perfil validado. |
| [docs/keywords-seo.md](../_privado-nexaro/docs/keywords-seo.md) | Palabras clave del nicho y medición de volúmenes (12 oct 2026). |
| [docs/oferta-web-nueva.md](../_privado-nexaro/docs/oferta-web-nueva.md) | Oferta de lanzamiento de web nueva: precio, condiciones y cobro (13 dic 2026). |
| [docs/seo-baseline-2026-12-13.md](../_privado-nexaro/docs/seo-baseline-2026-12-13.md) | Línea base de Search Console antes de la reestructura de servicios. Sirve para medir después. |
| [docs/seo-baseline-basilico-2026-12-13.md](../_privado-nexaro/docs/seo-baseline-basilico-2026-12-13.md) | Línea base equivalente de Basílico (otro sitio). |
| [docs/gbp-api-solicitud-acceso.md](../_privado-nexaro/docs/gbp-api-solicitud-acceso.md) | Solicitud de acceso a la API de Google Business Profile (14 dic 2026). La envía el propietario. |
| [backup-antes-de-purgar.bundle](../_privado-nexaro/backup-antes-de-purgar.bundle) y [shas-antiguos.txt](../_privado-nexaro/shas-antiguos.txt) | Copia del historial git anterior a una purga del repositorio, con los SHA antiguos de `main` y de la rama. |

## Decisiones vigentes

Resumen de lo que está decidido hoy. El detalle y la fecha están en el historial.

1. **Nicho:** bares, cafeterías, gastrobares, pizzerías y restaurantes independientes, con un solo local y un propietario que decide. Se excluyen cadenas, discotecas y negocios solo delivery. Decidido el 11 oct 2026 a partir del documento de posicionamiento v1.0. Está pendiente de validar con unos diez establecimientos reales antes de escalar.
2. **Voz:** tuteo en todo el sitio (12 oct 2026).
3. **Identidad visual:** paleta pizarra, papel, tiza terracota, tiza suave y oliva. La identidad azul/cyan está retirada (19 sep 2026). Los colores se cambian en `css/styles.css` y en la guía de paleta a la vez.
4. **Oferta comercial:** acompañamiento mensual de 95 € + IVA desde el día 15 del mes siguiente, con alta de 199 € + IVA y sin permanencia. Aparte, la web nueva a 201 € + IVA, como oferta de lanzamiento que se cierra por número de clientes y sin fecha pública. La web se cobra con un enlace de Stripe creado a mano, fuera de la plataforma (13 dic 2026).
5. **Qué no se publica:** documentos internos, estrategia y material fuente quedan fuera del despliegue con `.vercelignore` (`docs/`, `_source/`, la guía de paleta, `.claude/`, `.superpowers/` y `*.md`).
6. **Seguridad:** cabeceras y CSP, `supabase-js` alojado en el propio sitio, `/auth/` y `/app/` con reglas propias (10 dic 2026). El 15 dic 2026 se ampliaron los orígenes de Google en la CSP pública para el botón de Favoritos; el 17 dic 2026 se revirtió (ver el historial).
7. **SEO:** la demanda directa del nicho es pequeña. Solo 8 de 21 keywords medidas tenían volumen y la mayor llegaba a 320 búsquedas al mes. Reorientar la página de IA al nicho ganó encaje y perdió volumen: 10 búsquedas al mes frente a 110–210 de las keywords antiguas. El schema FAQ debe coincidir con el texto visible. El sitemap lleva `lastmod`.
8. **Visibilidad en Google:** el botón oficial de Favoritos se añadió el 15 dic 2026 y se retiró el 17 dic 2026 por si causaba el aviso de seguridad (hipótesis sin confirmar). En pausa; el historial tiene el código para volver a ponerlo. No se considera una garantía de más visibilidad.

## Línea base para medir resultados

Search Console, 12 sep a 12 dic 2026 (antes de publicar el recorrido completo, la oferta y la reestructura de `/servicios/`): **2 clics y 166 impresiones**. Solo la consulta "inteligencia artificial para restaurantes" es del nicho actual (1 impresión, posición 50). Detalle en `docs/seo-baseline-2026-12-13.md`.

---

# Historial

## 2026-12-20 — FAQ de la home ampliada y enlace en el menú

**Qué:** en `index.html`, la sección "Preguntas frecuentes" (`#preguntas`) pasa de 6 a 10 preguntas. Nuevas: cuándo se cobra la primera cuota, si se garantiza salir el primero en Google Maps o que ChatGPT recomiende el local, si hay que hacer todas las fases y qué puede hacer la IA en el local. Las respuestas repiten lo que ya dicen `/servicios/` y `/inteligencia-artificial-para-empresas/`. Las 6 preguntas anteriores no cambian. Se añaden las 4 al schema `FAQPage` con el mismo texto visible. El menú superior de la home suma el enlace "Preguntas" → `#preguntas` (clase `nav-faq`). En pantallas de 400 px o menos ese enlace se oculta (`css/styles.css`), porque con cuatro enlaces el menú se montaba sobre el logo a 320 px.

**Por qué:** la objeción "¿me garantizáis el primer puesto?" solo se respondía en páginas internas, y la FAQ no tenía acceso desde el menú.

**Cómo se comprobó:** las 10 preguntas visibles y las 10 del schema coinciden texto a texto (script de comparación) y el JSON-LD es válido. Menú comprobado en Chrome headless a 320, 360, 375, 414, 768 y 1280 px: sin solape con el logo ni scroll horizontal. Pendiente: pasar la Prueba de resultados enriquecidos tras publicar.

**Estado:** en la rama `faq-ampliada`, pendiente de publicar en `main`.

## 2026-12-17 — Se quitan los accesos públicos al panel de clientes

**Qué:** se retiraron los botones "Entrar a mi panel →" de `empresas.html` (el de arriba y el del cierre) y los enlaces "Ver cómo es el panel →" de la home y de `/servicios/`. En el cierre de `empresas.html`, "Ver diagnóstico de mi local" pasó a ser el botón principal.

**Por qué:** Search Console mostró un aviso de seguridad, "páginas engañosas" (17 dic 2026). El informe de Navegación segura marca `nexaro-ia.com` y sus rutas. Los subdominios `n8n`, `chat`, `whatsapp`, `radar` y `empresas` salen limpios. El código del repo y el HTML en vivo no tienen scripts ni formularios ajenos. No se pudo identificar la página concreta, porque Search Console da "URLs de muestra: N/D". Una hipótesis es el formulario de acceso de `/auth/` enlazado desde la web pública. Otra es el botón de Favoritos del 15 dic, que puede ser coincidencia. Ninguna está confirmada. Además, a `/auth/` solo se llega al cerrar una venta, así que no tiene por qué estar enlazado desde la web pública.

**Qué no se tocó:** las páginas `/auth/` y `/app/` siguen publicadas para los clientes, solo que ya no se enlazan desde la web pública. `empresas.html` sigue publicada, con enlaces de texto en el pie y en "Sigue leyendo".

**Estado:** cambios publicados el 17 dic 2026 (commits `4dd730d` y `2b3613c`). **Revisión solicitada en Search Console el 17 dic 2026** (Problemas de seguridad, "Páginas engañosas"), con la explicación de qué se retiró y sin afirmar causa confirmada. **Resultado (17 dic 2026, el mismo día):** Search Console muestra "No se ha detectado ningún problema" en Problemas de seguridad, y el informe de Navegación segura ya no marca `nexaro-ia.com` (antes: "Algunas páginas de este sitio no son seguras"). **La causa no está confirmada**: se hicieron varios cambios a la vez (botón de Favoritos con su iframe, CSP, enlaces a `/auth/`) y no se sabe cuál influyó, ni si Google solo reevaluó un falso positivo. No hace falta retirar `/auth/` ni `/app/`.

### Segundo cambio el mismo día: se retira el botón de Favoritos de Google

**Qué:** se quitó el script `news.google.com/swg/js/v1/publisher.js` y el `<div google-favorites-btn>` de la home, `/servicios/` y la página de IA. Se restauró la CSP de las páginas públicas a la anterior a `94f64a1` (solo `'self'`, sin orígenes de Google).

**Por qué:** en la web en vivo el botón inyecta un iframe oculto (1 px, `opacity: 0`, fuera de pantalla) que carga `news.google.com/swg/ui/v1/serviceiframe`, y la CSP ampliada permitía `accounts.google.com` y `*.google.com`. Un iframe invisible de otro dominio es un patrón que los sistemas anti-engaño pueden vigilar. El botón se añadió el 15 dic y el aviso apareció el 17 dic. **Es una hipótesis, no una causa confirmada**: Google no indica qué página ni elemento.

**Cómo comprobarlo:** si tras la revisión el aviso desaparece, la causa era esto o algo ligado a ello. Si no, el botón se puede volver a añadir (ver la entrada "Botón Favoritos de Google" más abajo, con el código y la CSP exactos) y se sigue buscando en otro sitio (`/auth/` y `/app/`).

**Efecto:** se pierde, por ahora, la posibilidad de que los lectores añadan el sitio a Favoritos de Google. La decisión 8 de "Decisiones vigentes" queda en pausa.

**Qué dice la documentación de Google sobre colocar el botón en varias páginas (consultada el 17 dic 2026, https://developers.google.com/search/docs/appearance/favorites, actualizada por Google el 9 dic 2026):**
- No limita el número de páginas. Indica poner el `<script>` en "tus páginas web" (preferiblemente en el `<head>`) y el `<div>` "en cualquier lugar donde quieras que aparezca el botón". Tener el botón en varias páginas es el uso previsto, así que la hipótesis de que el error fue ponerlo en varias no tiene apoyo en la documentación.
- Dice que implementar el botón no es necesario para aparecer como favorito.
- Ofrece una alternativa sin JavaScript: un enlace de texto o imagen a `https://www.google.com/preferences/favorites?q=nexaro-ia.com`. No carga script ni iframe de terceros.

**Tercer cambio, 17 dic 2026 (prueba para aislar la causa):** el aviso se levantó tras la revisión. Por decisión de Wernher se **recuperó el botón de Favoritos exactamente como estaba** (script en el `<head>`, `<div google-favorites-btn>` en el pie y CSP ampliada, restaurado desde el commit `4dd730d`) en la home, `/servicios/` y la página de IA. El razonamiento: `/auth/` y los enlaces al panel llevaban semanas sin dar aviso, y lo único nuevo antes del 17 dic era el botón y la CSP del 15 dic. Los enlaces al panel siguen retirados. **Cómo leer el resultado:** si el aviso vuelve a aparecer, la causa está en el botón o en la CSP ampliada, y se retira de nuevo (y se usa el enlace directo, sin script). Si no vuelve en unos días, probablemente fue un falso positivo que Google reevaluó. Revisar Search Console (Problemas de seguridad) y el informe de Navegación segura en 2-3 días.

**Si tras la revisión el aviso desaparece:** recuperar la función con el **enlace directo** en lugar del botón con script, para no volver a meter el iframe oculto. El aviso desapareció el 17 dic 2026; queda pendiente decidir si se recupera (decisión de Wernher). Si se recupera y el aviso vuelve, la causa estaría en ese elemento.

## 2026-12-15 — Color de los enlaces del texto

**Qué:** los enlaces dentro del texto (por ejemplo "ayuda del Perfil de Negocio", "Google Search Central" y los de "Sigue leyendo") salían con los colores por defecto del navegador, azul y morado de visitado, sobre el fondo oscuro. Casi no se leían y no seguían la paleta. Se vio en una captura de `/` al revisar el botón de Favoritos.

**Causa:** `css/styles.css` no tenía ninguna regla base para `a`. Solo los enlaces con clase (menú, botones, pie) tenían color propio.

**Corrección:** dos reglas con especificidad cero, junto a `::selection`, en `css/styles.css`:
- `:where(a){color:var(--tiza-soft);text-underline-offset:3px}`
- `:where(a:visited){color:var(--tiza-soft)}`

Con `:where()` no pisan ninguna regla con clase, así que botones, menú y pie conservan su color. El enlace usa `--tiza-soft`, el color de enlaces de la guía de paleta. Los visitados no cambian de color, decisión tomada para mantener el contraste.

**Verificado en local:** en `/`, `/servicios/`, `/inteligencia-artificial-para-empresas/`, `/empresas.html`, `/ejemplos/` y `/404.html`, ningún enlace usa ya el azul ni el morado por defecto. Todos usan colores de la paleta. `/auth/` y `/app/` no se revisaron.

## 2026-12-15 — Botón "Favoritos" de Google

**Qué:** se añadió el botón oficial de Google para que los lectores agreguen nexaro-ia.com a sus favoritos (antes "Fuentes preferidas").
Con eso Google puede mostrar el sitio con la insignia "Favorito" en Noticias destacadas y, según Google, también como enlace de respaldo en Modo IA y AI Overviews.

**Dónde:** `index.html` y `inteligencia-artificial-para-empresas/index.html` (commit `94f64a1`).
- Antes de `</head>`: `<script async src="https://news.google.com/swg/js/v1/publisher.js"></script>`
- Dentro de `<footer class="end">`: `<div google-favorites-btn data-lang="es" data-label="source"></div>` (texto "Agregar fuente a favoritos", en español).

**Comprobaciones hechas:**
- Elegibilidad: `nexaro-ia.com` aparece en la herramienta de favoritos de Google (https://www.google.com/preferences/favorites?q=nexaro-ia.com). Es un dominio raíz, como exige Google.
- Tras el despliegue, `curl` confirma el script y el `<div>` en producción en las dos páginas.

**Corrección el mismo día (CSP, commit `e3204b5`):**

*Qué falló.* La primera versión (commit `94f64a1`) no se dibujaba en producción. La verificación inicial solo comprobó con `curl` que el script y el `<div>` estaban en el HTML, no que se ejecutaran. Al abrir la web en un navegador, el `<div>` estaba vacío y `SWG` no existía. La causa: la CSP de las páginas públicas (`script-src 'self' 'unsafe-inline'`) bloqueaba `news.google.com`, y la consola mostraba el error de CSP.

*Qué se cambió.* Se amplió la CSP en `vercel.json`, solo en la regla de páginas públicas (no en `/auth/`, `/app/` ni en la demo de Taberna El Zaguán):
- `script-src` y `style-src`: `https://news.google.com`
- `connect-src`: `https://news.google.com` y `https://*.google.com`
- `frame-src`: `https://news.google.com`, `https://accounts.google.com` y `https://www.google.com`
- `img-src`: `https://*.gstatic.com` y `https://*.google.com`; `font-src`: `https://fonts.gstatic.com`

*Cómo se verificó.* Primero en local con la CSP nueva (el script y su iframe de servicio cargaban sin violaciones). Después en producción, en `nexaro-ia.com`: el botón "Añadir fuente a favoritos" aparece dentro de un shadow DOM, con el icono de Google, en `/`, `/servicios/` y `/inteligencia-artificial-para-empresas/`. En la home el botón tardó unos segundos y apareció tras recargar. No se probó el clic ni el flujo de añadir a favoritos, porque exige sesión de Google.

*Lección.* Antes de añadir un script de terceros hay que revisar la CSP y comprobar en un navegador que se ejecuta, no solo que está en el HTML. La CSP de `vercel.json` ya no es solo `'self'`: ahora permite orígenes de Google (ver decisión 6).

**También en `/servicios/`:** mismo script en el `<head>` y mismo botón en `<footer class="end">`.

**Pendiente (requiere cuenta de Google del propietario):**
1. Probar el botón en la web en vivo, con sesión de Google iniciada.
2. En Search Console, verificar que el sitio esté incluido en las funciones de IA generativa (condición de Google para aparecer en Modo IA y AI Overviews).
3. Medir el efecto contra la línea base.

**Referencia:** https://developers.google.com/search/docs/appearance/preferred-sources (la función se llama ahora "Favoritos"; el atributo antiguo `google-add-preferred-source-btn` sigue funcionando).

## Diciembre 2026 — Servicios y estructura comercial

- **13 dic** — Página de **servicios y precios** (`/servicios/`), enlazada desde el menú y el sitemap. Se añadió la oferta de lanzamiento de web nueva (ver `docs/oferta-web-nueva.md`), el recorrido completo y la nota de facturación del día 15. Después se reestructuró alrededor de la búsqueda de precio y se retituló la página de IA para restaurantes. La home pasó a la estructura de diez puntos, con corrección de las viñetas de ideas clave.
- **11 dic** — Home: pie de foto del fundador, credenciales y recomendación de IA. Título exacto del máster, sin las horas en el texto de credenciales.

## 10 dic 2026 — Endurecimiento técnico y SEO

- Cabeceras de seguridad y CSP. `supabase-js` pasó a alojarse en el propio sitio. La CSP se ajustó con orígenes regex para `/auth/`, `/app/` y la demo.
- Documentos internos excluidos del despliegue (`.vercelignore`) y movidos a `_privado-nexaro`. El hero de 3,7 MB en PNG se reemplazó por WebP.
- Sitemap con `lastmod` y caché de imágenes de una semana.
- El schema FAQ ahora coincide con el texto visible y enlaza a URLs canónicas.
- Página 404 propia, con redirección de `/404.html` a la home.
- Se hizo una copia del historial git antes de purgar el repositorio (ver `backup-antes-de-purgar.bundle`).

## Octubre 2026 — Reposicionamiento a bares y restaurantes

- **12 oct** — Login con Supabase y área privada `/app/`. Página de ejemplos alineada con el nicho y voz unificada en tuteo. Medición de keywords del nicho (`docs/keywords-seo.md`).
- **11 oct** — Reposicionamiento de la home, de `empresas` (ahora panel de seguimiento para bares y restaurantes) y de la página de IA para el nicho de hostelería. Buyer persona (`docs/buyer-persona.md`).

## Septiembre 2026 — Lanzamiento y construcción de la web

- **19 sep** — Refuerzo de accesibilidad y comportamiento responsive. Se retiró la identidad azul antigua y se publicó la guía de paleta.
- **11 sep** — Página de **ejemplos**: demo Taberna El Zaguán y showcase de Basílico.
- **5 sep** — Landing de **servicios de IA**. Sección teaser de la app Nexaro con captura. Reescritura de la sección de dolores con las 5 promesas rotas de las agencias. Gancho del hero centrado en lo que hace Nexaro. Logo real de Basílico como avatar. Acentos de color en titulares y ajuste del espaciado vertical.
- **4 sep** — Página `empresas.html` para la suscripción a la app Nexaro. El enlace Empresas abre en pestaña nueva.
- **3 sep** — Logo, foto del hero y retoques de copy. SEO base: título y meta description, canonical, favicon, Open Graph/Twitter, JSON-LD LocalBusiness, `robots.txt` y `sitemap.xml`. Foto del hero extraída de base64 a archivo cacheable. Se retiró `plan.html` del sitio público.
- **2 sep** — Commit inicial: proyecto de landing Nexaro.

---

## Cómo añadir una entrada

1. Pon la fecha y un título corto arriba del historial, en el formato de la entrada del 15 dic.
2. Indica qué cambió, en qué archivos, el hash del commit y cómo se comprobó en producción.
3. Si la entrada cambia algo de "Decisiones vigentes", actualiza esa sección en el mismo cambio.
4. Anota lo pendiente que dependa de cuentas externas (Search Console, Google, etc.).
5. Haz commit de este archivo junto al cambio (el archivo no se publica, pero el push sí lanza un despliegue sin cambios visibles).
