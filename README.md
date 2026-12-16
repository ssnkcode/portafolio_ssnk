# Portafolio Personal — Cristian Sasinka

Portafolio profesional de **Cristian Sasinka**, Desarrollador Full Stack. Sitio web estático, responsive y con estética *dark* (negro/rojo `#dc143c`), que reúne proyectos, servicios, currículum, análisis FODA y un asistente virtual con IA local.

- **Producción:** https://master.portafolio-ssnk.pages.dev/
- **Repositorio:** https://github.com/ssnkcode/portafolio_ssnk
- **Hosting:** Cloudflare Pages (proyecto `portafolio-ssnk`, rama `master`)

---

## Tabla de contenidos

- [Características principales](#características-principales)
- [Tecnologías](#tecnologías)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Proyectos del portafolio](#proyectos-del-portafolio)
- [Asistente virtual (bot RAG)](#asistente-virtual-bot-rag)
- [Atajos de comandos GitHub](#atajos-de-comandos-github)
- [Reproductor de música de fondo](#reproductor-de-música-de-fondo)
- [Cómo ejecutar en local](#cómo-ejecutar-en-local)
- [Despliegue en Cloudflare Pages](#despliegue-en-cloudflare-pages)
- [Contacto](#contacto)
- [Licencia](#licencia)

---

## Características principales

- **Diseño responsive** mobile-first con navegación tipo hamburguesa en móviles.
- **Header inteligente:** cambia de color al hacer scroll y se oculta al bajar / reaparece al subir.
- **Secciones:** Hero, Servicios, Proyectos, Sobre mí, Contacto y Footer.
- **Menú hamburguesa** con accesos a las secciones y a las subpáginas **Agentes** y **COMANDOS**.
- **Filtro de proyectos** por categoría en cliente: Todos, Python y CMS.
- **Asistente virtual flotante** con motor RAG propio (sin backend ni API externa) que responde preguntas sobre Cristian, sus habilidades, servicios, CV, contacto y proyectos.
- **Reproductor de música de fondo** usando el iframe de YouTube con loop personalizado, fade de volumen y control play/pausa.
- **Botón flotante de WhatsApp** con número visible.
- **Tema oscuro** con acentos rojos metálicos y fuente Montserrat.
- **Botones de copiar código** (`.copy-btn`) con fallback para navegadores sin `navigator.clipboard`.
- **SVG favicon** embebido (icono de robot).

---

## Tecnologías

### Frontend principal
| Capa | Tecnología |
|------|------------|
| Marcado | HTML5 semántico |
| Estilos | CSS3 (Flexbox/Grid, animaciones, variables, dark theme) |
| Lógica | JavaScript vanilla (ES6+, sin frameworks) |
| Iconos | [Bootstrap Icons 1.11.3](https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css) vía CDN |
| Tipografía | Montserrat, Raleway y Segoe UI según subpágina |
| Multimedia | YouTube IFrame Player API |

### Subpáginas / subproyectos
- **SASINKA RECICLADOS:** HTML5, CSS3, Bootstrap 3, jQuery 1.8.3, Font Awesome 4.1/4.7, WOW.js, Isotope, Magnific Popup, animate.css.
- **Flip Card (FODA):** HTML5 + CSS3 (tarjetas con efecto flip) + JS de navegación.
- **CV Web:** HTML5 + CSS3 puro (sin dependencias externas) y PDF descargable.
- **Agentes:** HTML5 + CSS3 + JavaScript vanilla con pestañas (tabs) OpenCode / Freebuff.
- **Comandos:** HTML5 + CSS3 + JavaScript vanilla; reutiliza `agentes/style.css` y `agentes/app.js` para la navegación, pestaña `atajos-comandos-github`, bloque de código con autocopiado y explicación paso a paso.

### Herramientas
- **Deploy:** [Wrangler](https://developers.cloudflare.com/workers/wrangler/) (Cloudflare Pages)
- **Control de versiones:** Git
- **Editor:** VS Code

---

## Estructura del proyecto

```
master.portafolio-ssnk.pages.dev/
├── index.html                  # Página principal del portafolio
├── app.js                      # Menú móvil, scroll header, filtros, copy buttons
├── style.css                   # Estilos globales del portafolio
├── deploy_cloudflare.bat       # Script de despliegue a Cloudflare Pages (Windows)
├── img/                        # Imágenes e iconos del portafolio
│   ├── hero-bg.png
│   ├── img-1.png / img-2.png
│   ├── ico1.png
│   ├── contacto-1.png
│   ├── correo-1.png
│   └── ubicacion.png
├── bot/
│   ├── bot.js                  # Motor RAG, UI de chat e indexador dinámico de proyectos
│   ├── knowledge-base.js       # Base de conocimiento estática (preguntas/respuestas)
│   └── bot.css                 # Estilos del asistente flotante
├── agentes/                    # Guía de agentes OpenCode y Freebuff
│   ├── index.html
│   ├── app.js
│   └── style.css
├── comandos/                   # Atajos y comandos de GitHub
│   └── index.html              # Pestaña atajos-comandos-github + script copiable y explicación
├── CV_web/                     # Currículum vitae web
│   ├── index.html
│   ├── mi_bello_rostro.png
│   └── CV_Cristian_Sasinka.pdf
├── Flip_Card/                  # Análisis FODA con tarjetas flip
│   ├── index.html
│   ├── css/ (style.css, navbar.css)
│   ├── js/ (navbar.js)
│   └── img/ (fortaleza, debilidad, oportunidades, amenazas, iconos SVG)
├── SASINKARECICLADOS/          # Subproyecto: web de Sasinka Reciclados
│   ├── index.html
│   ├── favicon.ico
│   ├── css/  (style.css, responsive.css, bootstrap.css, animate.css,
│   │          font-awesome.css, magnific-popup.css, styleprop.css)
│   ├── js/   (jquery, bootstrap, isotope, wow, classie, magnific-popup, easing)
│   ├── fonts/ (Font Awesome)
│   └── img/  (logo, servicios, maquinas, cobre, aluminio, chatarra, etc.)
└── .wrangler/                  # Caché de Wrangler (no versionar)
```

> Nota: las carpetas `.wrangler/` y `.vscode/` corresponden a configuración/caché local y no forman parte del sitio publicado.

---

## Proyectos del portafolio

### Fullstack / Catálogos
| Proyecto | Descripción | Enlace |
|----------|-------------|--------|
| **WebSite Sasinka Reciclados** | Compra de materiales reciclables en HTML5, CSS3 y JS. | `SASINKARECICLADOS/index.html` |
| **Comidas AMICI — Menú Digital** | Menú interactivo para Bialet Massé (pizzas, lomos, empanadas), mobile-first. | https://carta-amici-2ss.pages.dev/ |
| **SASINKA Metal — Planta de Reciclaje** | Sitio de reciclaje en Santa María de Punilla con precios y contacto. | https://sasinka-metal.pages.dev/ |
| **CV Cristian Sasinka** | Currículum web con descarga de PDF, tema dark metálico. | https://cv-cristian-sasinka.pages.dev/ |
| **Generador QR Pro** | App React en Cloudflare Workers para QR (texto, URL, WiFi, WhatsApp) con logo y PNG. | https://codigo-qr-react.ssnkcode.workers.dev/ |

### Python
| Proyecto | Descripción | Enlace |
|----------|-------------|--------|
| **Grabador Pro** | Grabación de pantalla en Windows con Tkinter, cámara web, micrófono y ffmpeg. | https://github.com/ssnkcode/grabador_pantalla.git |
| **Chat con tus Documentos (RAG Local)** | RAG local con Streamlit y Ollama sobre PDF, DOCX, TXT, PPTX y XLSX. | https://github.com/ssnkcode/rag_ssnk.git |

### CMS
| Proyecto | Descripción | Enlace |
|----------|-------------|--------|
| **Catálogo SsnkCode con CMS Local** | Catálogo digital administrable desde local que actualiza la tienda al instante. | https://github.com/ssnkcode/saska_cms_back-local.git · https://saskashop.pages.dev/ |

---

## Asistente virtual (bot RAG)

El bot flotante («Asistente IA») se carga en `index.html` mediante `bot/knowledge-base.js` y `bot/bot.js`.

### Arquitectura
1. **`RAGEngine`** — búsqueda semántica ligera sin servidor:
   - Tokeniza y normaliza texto (minúsculas, sin acentos, sin signos).
   - Calcula puntajes tipo TF-IDF simplificado sobre texto y keywords, con bonus por coincidencia exacta de frase.
   - Prioriza documentos de proyectos si la pregunta menciona «proyecto», «portfolio», «trabajos», etc.
   - Devuelve hasta 3 respuestas por encima del 30 % del puntaje máximo.
2. **`ChatUI`** — interfaz creada dinámicamente en JS (botón flotante, modal, historial, chips de sugerencias, formulario y soporte teclado `Escape`).
3. **`ProjectIndexer`** — indexa los proyectos leyendo directamente el DOM (`#projects .all-projects .project-item`) y usa un `MutationObserver` para actualizar el índice en tiempo real si se agregan, editan o eliminan proyectos en `index.html`. No hace falta tocar la base de conocimiento al cambiar proyectos.
4. **`knowledge-base.js`** — base estática (`KNOWLEDGE_BASE` → `SEARCH_INDEX`) con secciones: información personal, perfil profesional, habilidades, educación, experiencia, idiomas, proyectos, agentes OpenCode/Freebuff, CV, secciones del portafolio, contacto, FODA, perfil de reclutador, información técnica y copyright.

### Sintaxis soportada en respuestas
- `[texto visible](url)` → enlace clickeable
- `**texto**` → negrita
- `\n` → salto de línea

### Personalización
- Agregar/editar respuestas en `bot/knowledge-base.js`.
- Los proyectos mostrados por el bot se toman automáticamente de `index.html` (sección `#projects`).
- Los estilos del chat están en `bot/bot.css`.

---

## Atajos de comandos GitHub

La subpágina `comandos/index.html` se accede desde el botón **COMANDOS** del menú de navegación. Reutiliza la estructura visual de `agentes/` (navbar fija, pestañas, overlay móvil, botón de copiar y scroll-to-top) y muestra una única pestaña superior llamada **`atajos-comandos-github`**.

### Contenido
- **Bloque de código** con el script de PowerShell para gestionar Git/GitHub de forma guiada, con botón de **autocopiado** (`.copy-btn[data-copy="code-commit-push"]`).
- **Explicación paso a paso** debajo del código (lista numerada) de cada parte del script.

### Qué hace el script
1. Pide confirmación inicial (`s/n`); con `n` cancela.
2. Si no existe `.git`, ejecuta `git init`; si ya existe, pregunta si hacer `git pull` (solo si hay remoto `origin`).
3. Lista los archivos modificados/nuevos con `git status --porcelain` y los numera.
4. Permite elegir archivos por índice separados por coma o `all` para `git add`.
5. Pide el mensaje y ejecuta `git commit -m`.
6. Si existe remoto `origin`, hace `git push`; si no, pide el nombre del repositorio y lo crea con `gh repo create --public --source=. --remote=origin --push`.

### Personalización
- Editar el código en `comandos/index.html` (respetar el escape de `<` como `&lt;` y `>` como `&gt;` dentro del `<code>`).
- Los estilos propios (lista de explicación, ajustes responsive y etiquetas largas) están embebidos en el `<style>` de la misma página.

---

## Reproductor de música de fondo

Implementado con la YouTube IFrame API en `index.html`:

- Reproduce el video `UdJTHTdUODw` desde el segundo **205 (3:25)**.
- No hay autoplay: la música comienza al pulsar el botón (altavoces animados en el header).
- Al acercarse al final calcula `fadeStart = duración - 1.3s` y `seekAt = duración - 0.5s`, baja el volumen suavemente, rebobina al inicio del loop y vuelve a subir el volumen para un loop imperceptible.
- Controla el estado play/pausa del icono (`bi-play-fill` / `bi-pause-fill`).

---

## Cómo ejecutar en local

El sitio es 100% estático; no requiere build ni `npm install`.

### Opción 1 — Servidor estático de Python
```bash
python -m http.server 8080
```
Luego abrir http://localhost:8080/.

### Opción 2 — VS Code Live Server
Abrir `index.html` con la extensión **Live Server**.

### Opción 3 — NPX
```bash
npx serve .
```

> Abrir `index.html` directamente con `file://` también funciona, pero algunas funciones (clipboard, iframe API, rutas relativas) funcionan mejor con un servidor local.

---

## Despliegue en Cloudflare Pages

### Opción A — Script automático (Windows)
Ejecutar:
```bat
deploy_cloudflare.bat
```
El script:
1. Mantiene la ventana abierta (`cmd /k`).
2. Usa `wrangler` si está instalado globalmente o `npx wrangler` si no.
3. Ejecuta:
   ```bash
   wrangler pages deploy . --project-name portafolio-ssnk --branch master --commit-dirty=true
   ```
4. Muestra la URL de despliegue y abre el navegador.

### Opción B — Manual
```bash
npx wrangler pages deploy . --project-name portafolio-ssnk --branch master --commit-dirty=true
```

**URL de producción:** https://master.portafolio-ssnk.pages.dev/

Requisitos: cuenta de Cloudflare autenticada en Wrangler (`wrangler login`) y acceso al proyecto `portafolio-ssnk`.

---

## Contacto

- **Teléfono / WhatsApp:** +54 3541 682310 — https://wa.me/543541682310
- **Email:** sasinkaa2011@gmail.com
- **Ubicación:** Punilla, Córdoba, Argentina
- **GitHub:** https://github.com/ssnkcode

---

## Licencia

© 2026 Sasinka. Todos los derechos reservados.
