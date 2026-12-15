/**
 * Base de conocimiento del portfolio de Cristian Sasinka
 * Utilizada por el asistente RAG para responder preguntas
 * 
 * Sintaxis especial:
 * [texto visible](url) → se convierte en enlace clickeable
 * **texto** → se convierte en negrita
 */

// Utilidades para enlaces del portafolio
const LINKS = {
  home: "index.html#hero",
  servicios: "index.html#services",
  proyectos: "index.html#projects",
  sobreMi: "index.html#about",
  contacto: "index.html#contact",
  cvOnline: "CV_web/index.html",
  cvPdf: "CV_web/CV_Cristian_Sasinka.pdf",
  foda: "Flip_Card/index.html",
  whatsapp: "https://wa.me/543541682310",
  proyectoWhatsapp: "WHASAPP-ENVIAR%20-%20copia%202%20firebase/index.html",
  proyectoReciclados: "SASINKARECICLADOS/index.html",
  proyectoTourism: "Javascript-Speeach-to-Text-main/index.html",
  proyectoAmici: "https://carta-amici-2ss.pages.dev/",
  proyectoMetal: "https://sasinka-metal.pages.dev/",
  proyectoCv: "https://cv-cristian-sasinka.pages.dev/",
  proyectoQr: "https://codigo-qr-react.ssnkcode.workers.dev/",
  proyectoGrabador: "https://github.com/ssnkcode/grabador_pantalla.git",
  proyectoRag: "https://github.com/ssnkcode/rag_ssnk.git",
  proyectoCms: "https://github.com/ssnkcode/saska_cms_back-local.git",
  proyectoCmsCat: "https://saskashop.pages.dev/",
  agentes: "agentes/index.html"
};

const KNOWLEDGE_BASE = [
  // ===== INFORMACIÓN PERSONAL =====
  {
    id: "personal-nombre",
    keywords: ["nombre", "quien", "eres", "llamas", "cristian", "sasinka", "identidad"],
    question: "¿Quién es Cristian Sasinka?",
    answer: `¡Hola! Soy [Cristian Sasinka](${LINKS.home}), un Desarrollador Fullstack apasionado por crear experiencias de usuario excepcionales. Trabajo con tecnologías como HTML, CSS, JavaScript, React, Angular, Node.js, Python y SQL. Me encanta aprender nuevas tecnologías y siempre estoy buscando oportunidades para mejorar mis habilidades.\n\nPuedes verme en la [sección Sobre mí](${LINKS.sobreMi}) del portafolio.`
  },
  {
    id: "personal-edad",
    keywords: ["edad", "años", "tiene", "viejo", "joven", "nacimiento", "cumpleaños"],
    question: "¿Cuál es la edad de Cristian?",
    answer: "No tengo el dato exacto de su fecha de nacimiento en mi base de conocimiento, pero puedo decirte que Cristian es un desarrollador joven con experiencia laboral desde 2014."
  },
  {
    id: "personal-ubicacion",
    keywords: ["vive", "vive", "donde", "ubicación", "ubicado", "dirección", "cordoba", "punilla", "argentina", "lugar", "ciudad", "pais", "país"],
    question: "¿Dónde vive Cristian Sasinka?",
    answer: `Cristian vive en Punilla, Córdoba, Argentina. Específicamente en Los Chañares, Santa María de Punilla, Córdoba.\n\nPuedes ver más datos de [contacto aquí](${LINKS.contacto}).`
  },
  {
    id: "personal-telefono",
    keywords: ["teléfono", "telefono", "whatsapp", "contactar", "llamar", "número", "numero", "celular", "+54", "3541"],
    question: "¿Cuál es el número de teléfono de Cristian?",
    answer: `Puedes contactar a Cristian al **+54 3541682310**. También hay un botón de [WhatsApp flotante](${LINKS.whatsapp}) en la página que te lleva directamente a su WhatsApp, o puedes ir a la [sección de contacto](${LINKS.contacto}).`
  },
  {
    id: "personal-email",
    keywords: ["email", "correo", "mail", "electrónico", "sasinkaa2011", "gmail", "contacto", "enviar"],
    question: "¿Cuál es el email de Cristian?",
    answer: `El email de contacto de Cristian es: **sasinkaa2011@gmail.com**\n\nPuedes ver más info en la [sección de contacto](${LINKS.contacto}).`
  },

  // ===== PERFIL PROFESIONAL =====
  {
    id: "profesion",
    keywords: ["profesión", "profesion", "trabajo", "hace", "dedica", "fullstack", "desarrollador", "developer", "frontend", "backen", "programador"],
    question: "¿A qué se dedica Cristian?",
    answer: `Cristian es **Desarrollador Fullstack Freelance**. Trabaja de forma independiente y remota desde Enero 2025, diseñando, desarrollando y manteniendo aplicaciones web y móviles completas.\n\nPuedes ver los [servicios que ofrece](${LINKS.servicios}) y sus [proyectos realizados](${LINKS.proyectos}).`
  },
  {
    id: "perfil-profesional",
    keywords: ["perfil", "profesional", "descripción", "resumen", "about", "sobre", "presentación", "quien"],
    question: "¿Cómo describirías a Cristian profesionalmente?",
    answer: `Cristian se describe como una persona que se esfuerza en todo por garantizar la satisfacción del cliente, es versátil y capaz de simultanear varias tareas, destaca por su capacidad de liderazgo, con alta experiencia en entornos laborales donde se valora el compromiso. Se caracteriza por su dinamismo, proactividad y entusiasmo, y posee excelentes conocimientos digitales y capacidad de organización.\n\nMira la [sección Sobre mí](${LINKS.sobreMi}) para más detalles.`
  },
  {
    id: "servicios",
    keywords: ["servicios", "ofrece", "servicio", "hacer", "crear", "desarrollo", "diseño", "pagina", "web", "aplicacion"],
    question: "¿Qué servicios ofrece Cristian?",
    answer: `Cristian ofrece los siguientes servicios:\n\n1. 🖥️ **Desarrollo web completo**: Desde el diseño hasta el despliegue de aplicaciones web personalizadas.\n2. 🎨 **Desarrollo de front-end**: Creación de interfaces de usuario modernas y responsivas con React, Angular, TypeScript y TailwindCSS.\n3. ⚙️ **Desarrollo de back-end**: Construcción de APIs robustas y escalables con Node.js, Express y Python.\n4. 🔧 **Mantenimiento y actualización de sitios web**: Corrección de errores, nuevas funcionalidades y optimización de rendimiento.\n5. 🔌 **Integración de APIs**: Conexión con servicios externos para ampliar funcionalidades.\n6. 📱 **Desarrollo de sitios web responsivos** adaptados a todos los dispositivos (290px en adelante).\n7. 🔍 **Optimización de sitios web** para motores de búsqueda (SEO).\n\n👉 [Ir a la sección de Servicios](${LINKS.servicios})`
  },

  // ===== HABILIDADES =====
  {
    id: "habilidades-programacion",
    keywords: ["habilidades", "skills", "tecnologías", "tecnologias", "lenguajes", "programación", "sabe", "conoce", "maneja", "domina", "stack"],
    question: "¿Qué tecnologías y habilidades tiene Cristian?",
    answer: `Cristian maneja las siguientes tecnologías y habilidades:\n\n💻 **Frontend:** HTML5, CSS3, JavaScript, React, Angular, TypeScript, TailwindCSS, Ionic\n🖥️ **Backend:** Node.js, Express, Python\n🗄️ **Bases de datos:** SQL, PostgreSQL, MySQL, MongoDB\n🛠️ **Herramientas:** Git, Firebase, Docker, Figma\n\nAdemás tiene habilidades blandas como: atención a los detalles, aprendizaje rápido, flexibilidad, liderazgo, dinamismo, proactividad y entusiasmo.\n\n👉 [Ver perfil completo](${LINKS.sobreMi})`
  },
  {
    id: "habilidades-react",
    keywords: ["react", "framework", "biblioteca", "libreria"],
    question: "¿Cristian sabe React?",
    answer: `¡Sí! Cristian ha explorado y trabajado con **React**. Es uno de los frameworks que menciona en su portafolio y CV como parte de su stack tecnológico.\n\nPuedes ver sus [proyectos](${LINKS.proyectos}) para ejemplos de su trabajo.`
  },
  {
    id: "habilidades-angular",
    keywords: ["angular", "framework", "typescript", "spa"],
    question: "¿Cristian sabe Angular?",
    answer: `¡Sí! **Angular** es parte del stack de Cristian. Trabaja con Angular y TypeScript para crear aplicaciones SPA modernas y escalables.\n\nPuedes ver sus [proyectos](${LINKS.proyectos}) para más detalles.`
  },
  {
    id: "habilidades-node",
    keywords: ["node", "nodejs", "node.js", "backend", "servidor", "api", "rest", "express"],
    question: "¿Cristian trabaja con Node.js?",
    answer: "Sí, Cristian utiliza **Node.js** con **Express** para desarrollo backend, construcción de APIs RESTful y microservicios."
  },
  {
    id: "habilidades-python",
    keywords: ["python", "django", "flask", "lenguaje"],
    question: "¿Cristian sabe Python?",
    answer: "Sí, **Python** es parte del stack tecnológico de Cristian, lo utiliza en sus proyectos de desarrollo."
  },
  {
    id: "habilidades-sql",
    keywords: ["sql", "base", "datos", "database", "mysql", "postgresql", "mongodb", "bd"],
    question: "¿Cristian maneja bases de datos?",
    answer: "Sí, Cristian trabaja con bases de datos **SQL** (PostgreSQL, MySQL) y **NoSQL** (MongoDB) para el almacenamiento y gestión de datos en sus aplicaciones."
  },
  {
    id: "habilidades-tailwind",
    keywords: ["tailwind", "tailwindcss", "css", "estilos", "diseño", "responsive"],
    question: "¿Cristian usa TailwindCSS?",
    answer: "Sí, **TailwindCSS** es parte del stack de Cristian. Lo utiliza para crear diseños modernos, responsivos y consistentes de manera eficiente."
  },
  {
    id: "habilidades-ionic",
    keywords: ["ionic", "movil", "app", "hibrida", "mobile", "celular"],
    question: "¿Cristian trabaja con Ionic?",
    answer: "Sí, **Ionic Framework** está en el stack de Cristian para el desarrollo de aplicaciones móviles híbridas multiplataforma."
  },
  {
    id: "habilidades-typescript",
    keywords: ["typescript", "tipado", "lenguaje", "javascript"],
    question: "¿Cristian usa TypeScript?",
    answer: "Sí, **TypeScript** es parte fundamental del stack de Cristian. Lo utiliza tanto en frontend (Angular, React) como en backend (Node.js)."
  },

  // ===== EDUCACIÓN =====
  {
    id: "educacion",
    keywords: ["educación", "educacion", "estudios", "estudio", "carrera", "título", "titulo", "universidad", "curso", "formacion", "formación", "academico"],
    question: "¿Qué estudios tiene Cristian?",
    answer: `Cristian cuenta con la siguiente formación académica:\n\n📚 **Analista Jurídico** - Ceicos (2020)\n💻 **Programación Full Stack** - Universidad Provincial de Córdoba (Cursando actualmente)\n🌐 **Programación y Desarrollo Web** - Instituto Mariano Moreno (2019-2022)\n🎤 **Oratoria en Expresión** - Universidad Nacional de Córdoba (2019-2021)\n\n👉 [Ir a Sobre mí](${LINKS.sobreMi})`
  },
  {
    id: "educacion-upc",
    keywords: ["upc", "universidad", "provincial", "cordoba", "full", "stack", "cursando"],
    question: "¿Qué está estudiando actualmente Cristian?",
    answer: `Actualmente Cristian está cursando la carrera de **Programación Full Stack** en la **Universidad Provincial de Córdoba (UPC)**.\n\n👉 [Ver más en Sobre mí](${LINKS.sobreMi})`
  },

  // ===== EXPERIENCIA LABORAL =====
  {
    id: "experiencia-actual",
    keywords: ["experiencia", "trabajo", "laboral", "empleo", "freelance", "actual", "presente", "remoto", "independiente"],
    question: "¿Cuál es la experiencia laboral actual de Cristian?",
    answer: `Desde **Enero 2025**, Cristian trabaja como **Desarrollador Fullstack Freelance** de forma independiente y remota. Sus responsabilidades incluyen:\n\n• Diseño, desarrollo y mantenimiento de aplicaciones web y móviles\n• Colaboración directa con clientes para definir requisitos\n• Implementación de APIs RESTful y microservicios\n• Optimización del rendimiento, seguridad y escalabilidad\n• Gestión de proyectos y comunicación con stakeholders\n• Desarrollo de interfaces responsivas y accesibles\n\n👉 [Ver CV online](${LINKS.cvOnline})`
  },
  {
    id: "experiencia-reciclados",
    keywords: ["reciclados", "sasinka", "reciclaje", "operario", "cajero", "proveedores"],
    question: "¿Cristian trabajó en Sasinka Reciclados?",
    answer: `Sí, Cristian trabajó como **Operario Integral** en [Sasinka Reciclados](${LINKS.proyectoReciclados}) en Santa María, Córdoba desde **2023 hasta Noviembre 2024**. Sus funciones incluían atención al público como cajero, gestión personalizada de clientes potenciales y en cartera, y atención a proveedores.`
  },
  {
    id: "experiencia-minimercado",
    keywords: ["minimercado", "caparral", "cajero", "atencion", "cliente"],
    question: "¿Cristian trabajó en un minimercado?",
    answer: "Sí, Cristian trabajó como **Cajero y Atención al Cliente** en Minimercado Caparral en Santa María, Córdoba durante el 2023. Sus funciones incluían gestión de clientes, manejo de caja y atención a proveedores."
  },
  {
    id: "experiencia-seguridad",
    keywords: ["seguridad", "guardia", "fenix", "vigilancia", "control", "mina"],
    question: "¿Cristian fue guardia de seguridad?",
    answer: "Sí, Cristian trabajó como **Guardia de Seguridad** en Fenix Seguridad, en Carlos Paz, Córdoba desde **2019 hasta Enero 2021**. Sus funciones eran realizar controles de ingreso, inspecciones de mina y reportar novedades."
  },
  {
    id: "experiencia-restobar",
    keywords: ["restobar", "delicity", "mozo", "cajero", "restaurant", "bar", "carlos paz"],
    question: "¿Cristian trabajó en un restaurante?",
    answer: "Sí, Cristian trabajó como **Cajero y Mozo** en Delicity Resto-bar en Carlos Paz, Córdoba desde **2014 hasta 2017**. Sus funciones eran atención al público, atención a proveedores, control de stock y manejo de caja."
  },
  {
    id: "experiencia-completa",
    keywords: ["trayectoria", "carrera", "historial", "curriculum", "cv", "hoja", "vida"],
    question: "¿Cuál es la trayectoria laboral completa de Cristian?",
    answer: `La trayectoria laboral de Cristian incluye:\n\n1️⃣ **Desarrollador Fullstack Freelance** (Ene 2025 - Presente) - Trabajo independiente remoto\n2️⃣ **Operario Integral** en Sasinka Reciclados (2023 - Nov 2024)\n3️⃣ **Cajero y Atención al Cliente** en Minimercado Caparral (2023)\n4️⃣ **Guardia de Seguridad** en Fenix Seguridad (2019 - Ene 2021)\n5️⃣ **Cajero y Mozo** en Delicity Resto-bar (2014 - 2017)\n\n👉 [Ver CV completo](${LINKS.cvOnline}) | [Descargar CV en PDF](${LINKS.cvPdf})`
  },

  // ===== IDIOMAS =====
  {
    id: "idiomas",
    keywords: ["idiomas", "idioma", "lengua", "habla", "español", "ingles", "lenguaje"],
    question: "¿Qué idiomas habla Cristian?",
    answer: "Cristian habla **Español** como lengua nativa."
  },

  // ===== PROYECTOS =====
  {
    id: "proyectos-lista",
    keywords: ["proyectos", "proyecto", "trabajos", "portfolio", "portafolio", "realizado", "creado", "desarrollado"],
    question: "¿Qué proyectos ha realizado Cristian?",
    answer: `Cristian tiene **8 proyectos destacados** en su portafolio:\n\n1️⃣ **WebSite Sasinka Reciclados** - Página web de compra de materiales reciclables. [Ver proyecto](${LINKS.proyectoReciclados})\n\n2️⃣ **Comidas AMICI - Menú Digital** - Menú digital interactivo para restaurante con diseño mobile-first. [Ver proyecto](${LINKS.proyectoAmici})\n\n3️⃣ **SASINKA Metal - Planta de Reciclaje** - Sitio web con precios actualizados y contacto directo para venta de metales. [Ver proyecto](${LINKS.proyectoMetal})\n\n4️⃣ **CV Cristian Sasinka - Currículum Web** - Currículum vitae digital descargable en PDF. [Ver proyecto](${LINKS.proyectoCv})\n\n5️⃣ **Generador QR Pro** - Genera códigos QR personalizados con logos. [Ver proyecto](${LINKS.proyectoQr})\n\n6️⃣ **Grabador Pro** - Aplicación de escritorio en Windows para grabar la pantalla con interfaz en español, cámara web, micrófono y mezcla con ffmpeg. [Ver repositorio](${LINKS.proyectoGrabador})\n\n7️⃣ **Chat con tus Documentos (RAG Local)** - Aplicación RAG 100% local con Streamlit y Ollama para conversar con tus documentos. [Ver repositorio](${LINKS.proyectoRag})\n\n8️⃣ **Catálogo SsnkCode con CMS Local** - Catálogo digital con CMS local que actualiza la tienda web automáticamente. [Ver repositorio](${LINKS.proyectoCms}) · [Ver catálogo](${LINKS.proyectoCmsCat})\n\n👉 [Ir a la sección de Proyectos](${LINKS.proyectos})`
  },
  {
    id: "proyecto-reciclados",
    keywords: ["sasinka", "reciclados", "reciclaje", "materiales", "compra"],
    question: "¿Qué es WebSite Sasinka Reciclados?",
    answer: `**WebSite Sasinka Reciclados** es una página web dedicada a la compra de materiales reciclables. Fue desarrollada con HTML5, CSS3 y JavaScript, y ofrece una plataforma para la gestión de materiales reciclables.\n\n👉 [Ver proyecto](${LINKS.proyectoReciclados})`
  },
  {
    id: "proyecto-amici",
    keywords: ["amici", "comidas", "menu", "digital", "carta", "bialet", "pizzas", "lomos", "restaurant", "empanadas"],
    question: "¿Qué es Comidas AMICI - Menú Digital?",
    answer: `**Comidas AMICI - Menú Digital** es un menú digital interactivo para el restaurante Comidas AMICI en Bialet Massé. Incluye un catálogo de pizzas, lomos, empanadas y más, con diseño moderno y experiencia mobile-first.\n\n👉 [Ver proyecto](${LINKS.proyectoAmici})`
  },
  {
    id: "proyecto-metal",
    keywords: ["metal", "planta", "reciclaje", "chatarra", "cobre", "aluminio", "bronce", "metales", "santa maria"],
    question: "¿Qué es SASINKA Metal - Planta de Reciclaje?",
    answer: `**SASINKA Metal** es la página web de una planta de reciclaje en Santa María de Punilla, Córdoba, especializada en la compra de chatarra, cobre, aluminio, bronce y otros metales.\n\nIncluye precios actualizados, tarjetas interactivas y un formulario de contacto directo para gestionar la venta de materiales reciclables.\n\n👉 [Ver proyecto](${LINKS.proyectoMetal})`
  },
  {
    id: "proyecto-cv",
    keywords: ["cv", "curriculum", "currículum", "web", "digital", "pdf", "descargar", "cristian"],
    question: "¿Qué es el CV Cristian Sasinka - Currículum Web?",
    answer: `**CV Cristian Sasinka** es un currículum vitae digital de Cristian Sasinka, Desarrollador Fullstack. Incluye perfil profesional, educación, habilidades técnicas, experiencia laboral y descarga de PDF.\n\nDiseñado con estilo dark metálico y acentos rojos, totalmente responsive y moderno.\n\n👉 [Ver proyecto](${LINKS.proyectoCv})`
  },
  {
    id: "proyecto-qr",
    keywords: ["qr", "codigo", "código", "generador", "generar", "escaneo", "wifi", "whatsapp", "logo"],
    question: "¿Qué es el Generador QR Pro?",
    answer: `**Generador QR Pro** es una aplicación web creada con React y desplegada en Cloudflare Workers que genera códigos QR personalizados.\n\nPermite crear QR de texto, URLs, WiFi y WhatsApp, con opciones para ajustar el tamaño, subir logos personalizados al centro del código y descargar el resultado en PNG. Incluye modo oscuro/claro y validación en tiempo real.\n\n👉 [Ver proyecto](${LINKS.proyectoQr})`
  },
  {
    id: "proyecto-grabador",
    keywords: ["grabador", "grabar", "pantalla", "screen", "recorder", "video", "ffmpeg", "webcam", "camara", "micrófono", "microfono", "windows"],
    question: "¿Qué es Grabador Pro?",
    answer: `**Grabador Pro** es una aplicación de escritorio para **Windows** desarrollada en **Python** que permite grabar la pantalla con una interfaz gráfica en español.\n\nPermite seleccionar con el mouse el área a grabar, superponer la cámara web y grabar el micrófono en simultáneo, mezclando luego el audio y el video con **ffmpeg**. Incluye hotkeys globales para iniciar, pausar y guardar la grabación.\n\n👉 [Ver repositorio en GitHub](${LINKS.proyectoGrabador})`
  },
  {
    id: "proyecto-rag",
    keywords: ["rag", "chat", "documentos", "faiss", "ollama", "streamlit", "ia", "inteligencia", "preguntas", "pdf", "local"],
    question: "¿Qué es Chat con tus Documentos (RAG Local)?",
    answer: `**Chat con tus Documentos (RAG Local)** es una aplicación de **RAG (Retrieval Augmented Generation) 100% local** construida con **Streamlit y Ollama** en Python.\n\nPermite subir documentos (PDF, DOCX, TXT, PPTX y XLSX), procesarlos y hacerles preguntas en lenguaje natural con respuestas en streaming, sin enviar datos a la nube.\n\n👉 [Ver repositorio en GitHub](${LINKS.proyectoRag})`
  },
  {
    id: "proyecto-cms",
    keywords: ["cms", "catálogo", "catalogo", "panel", "administración", "admin", "productos", "tienda", "saskashop", "saska", "local", "publicar"],
    question: "¿Qué es el Catálogo SsnkCode con CMS Local?",
    answer: `**Catálogo SsnkCode con CMS Local** es un catálogo digital con un sistema de gestión de contenidos (CMS) que se administra desde tu propia máquina.\n\nCargas y editas los productos en local y, al subirlos a la web, el catálogo en línea se actualiza automáticamente: la tienda refleja al instante los últimos cambios, para una experiencia de compra siempre actualizada y sin complicaciones.\n\n👉 [Ver repositorio en GitHub](${LINKS.proyectoCms}) · [Ver catálogo](${LINKS.proyectoCmsCat})`
  },

  // ===== AGENTES OPENCODE =====
  {
    id: "agentes-que-es",
    keywords: ["agentes", "agente", "opencode", "freebuff", "pagina agentes", "nueva pagina"],
    question: "¿Qué es la página de Agentes?",
    answer: `La **[página de Agentes](${LINKS.agentes})** es una sección del portafolio dedicada a **OpenCode AI** y **Freebuff**.\n\n🐙 **OpenCode**: Comandos esenciales y guía de instalación para OpenCode AI, incluyendo un script PowerShell para instalar 6 agentes especializados.\n🛡️ **Freebuff**: Asistente inteligente para seguridad informática (próximamente).\n\n👉 [Ir a la página de Agentes](${LINKS.agentes})`
  },
  {
    id: "agentes-opencode",
    keywords: ["opencode", "comandos", "instalación", "npm", "terminal", "cli", "ia", "inteligencia artificial"],
    question: "¿Qué es OpenCode y cómo se instala?",
    answer: `**OpenCode** es una herramienta CLI de inteligencia artificial para desarrollo de software.\n\n**Instalación:**\n\`\`\`\nnpm i -g opencode-ai@latest\n\`\`\`\n\n**Comandos básicos:**\n• \`opencode\` - Inicia OpenCode\n• \`opencode agent list\` - Lista agentes instalados\n• \`opencode session list\` - Lista sesiones\n• \`opencode session new --agent "Frontend Specialist"\` - Inicia sesión con un agente\n\n**Agentes disponibles (6):**\n1. 🤖 Frontend Specialist (Angular, React, TypeScript, TailwindCSS, Ionic)\n2. 🖥️ Backend Specialist (Node.js, Express, TypeORM, PostgreSQL, JWT)\n3. 🗄️ Database Specialist (PostgreSQL, MySQL, MongoDB, SQL Server, Redis)\n4. 🧪 Tester Specialist (Jest, Cypress, Playwright, Supertest)\n5. 🎨 UI-UX Designer (Figma, TailwindCSS, Material Design, Framer Motion)\n6. 🚀 DevOps Specialist (Docker, Kubernetes, GitHub Actions, AWS)\n\n👉 [Ver página completa de Agentes](${LINKS.agentes})`
  },
  {
    id: "agentes-freebuff",
    keywords: ["freebuff", "seguridad", "hacking", "etico", "auditoria", "vulnerabilidades", "instalar freebuff"],
    question: "¿Qué es Freebuff y cómo se instala?",
    answer: `**Freebuff** es un asistente inteligente para seguridad informática, auditorías de seguridad, análisis de vulnerabilidades y hacking ético.\n\n**Instalación:**\n\`\`\`\nnpm install -g freebuff\n\`\`\`\n\nActualmente en desarrollo. Más contenido próximamente.\n\n👉 [Ver página de Agentes](${LINKS.agentes})`
  },
  {
    id: "agentes-script",
    keywords: ["script", "powershell", "instalar", "agentes", "instalación", "ps1", "install"],
    question: "¿Cómo instalo los 6 agentes de OpenCode?",
    answer: `Puedes instalar los **6 agentes de OpenCode** con el script PowerShell completo:\n\n🐙 **Frontend Specialist** - Experto en Angular, React, TypeScript, TailwindCSS, Ionic\n🖥️ **Backend Specialist** - Experto en Node.js, Express, TypeORM, PostgreSQL, JWT\n🗄️ **Database Specialist** - Experto en PostgreSQL, MySQL, MongoDB, SQL Server\n🧪 **Tester Specialist** - Experto en Jest, Cypress, Playwright, Supertest\n🎨 **UI-UX Designer** - Experto en Figma, TailwindCSS, Material Design, Framer Motion\n🚀 **DevOps Specialist** - Experto en Docker, Kubernetes, GitHub Actions, AWS\n\n👉 [Ir a la página y copiar el script](${LINKS.agentes})\n\nEl script incluye:\n• Creación automática de directorios\n• Limpieza de agentes anteriores\n• Instalación de los 6 agentes con configuraciones completas\n• Verificación final con \`opencode agent list\``
  },

  // ===== CV / CURRÍCULUM =====
  {
    id: "cv-ver",
    keywords: ["ver", "cv", "curriculum", "currículum", "hoja", "vida", "carrera", "online", "navegar"],
    question: "¿Dónde puedo ver el CV de Cristian?",
    answer: `Puedes ver el CV online de Cristian dando clic aquí:\n\n👉 **[Ver CV Online](${LINKS.cvOnline})**\n\nTambién puedes ir a la [sección Sobre mí](${LINKS.sobreMi}) y hacer clic en el botón **"Ver CV"**.\n\n¿Prefieres descargarlo en PDF? ¡También puedo darte el enlace de descarga!`
  },
  {
    id: "cv-descargar",
    keywords: ["descargar", "download", "pdf", "cv", "curriculum", "archivo", "documento"],
    question: "¿Cómo descargo el CV de Cristian en PDF?",
    answer: `Puedes descargar el CV en PDF dando clic aquí:\n\n👉 **[Descargar CV PDF](${LINKS.cvPdf})**\n\nO puedes ir a la [sección Sobre mí](${LINKS.sobreMi}) y hacer clic en el botón **"Download CV"**.\n\n¿Quieres verlo online primero? También tengo el enlace al [CV Online](${LINKS.cvOnline}).`
  },

  // ===== PORTAFOLIO - INFORMACIÓN GENERAL =====
  {
    id: "portafolio-que-es",
    keywords: ["portafolio", "pagina", "web", "sitio", "carta de presentacion", "cristian"],
    question: "¿Qué es este portafolio?",
    answer: `Este es el **portafolio web de Cristian Sasinka**, un desarrollador Fullstack. Aquí encontrarás información sobre sus [servicios](${LINKS.servicios}), [proyectos realizados](${LINKS.proyectos}), su [formación académica](${LINKS.sobreMi}), [experiencia laboral](${LINKS.sobreMi}) y [formas de contacto](${LINKS.contacto}). Es su carta de presentación profesional en la web.\n\nTambién incluye una [sección de Agentes](${LINKS.agentes}) con herramientas OpenCode AI y Freebuff.`
  },
  {
    id: "ir-a-seccion",
    keywords: ["ir", "llevar", "navegar", "seccion", "sección", "quiere", "quiero", "llevame", "mostrar", "ir a", "dirigir", "pagina", "parte"],
    question: "¿A qué sección del portafolio quieres ir?",
    answer: `¡Puedo llevarte a cualquier sección del portafolio! Elige a cuál quieres ir:\n\n🏠 **[Ir al Inicio](${LINKS.home})** - Presentación principal\n🛠️ **[Ir a Servicios](${LINKS.servicios})** - Servicios que ofrece\n📁 **[Ir a Proyectos](${LINKS.proyectos})** - Proyectos realizados\n👤 **[Ir a Sobre mí](${LINKS.sobreMi})** - Información personal y profesional\n📞 **[Ir a Contacto](${LINKS.contacto})** - Datos de contacto\n🐙 **[Ir a Agentes](${LINKS.agentes})** - OpenCode y Freebuff\n📄 **[Ver CV Online](${LINKS.cvOnline})** - Currículum completo\n📥 **[Descargar CV PDF](${LINKS.cvPdf})** - Descargar CV\n📊 **[Ver Análisis FODA](${LINKS.foda})** - Fortalezas, Oportunidades, Debilidades y Amenazas\n\n¡Solo dime a cuál quieres ir y te llevo directamente! 🚀`
  },
  {
    id: "ir-a-inicio",
    keywords: ["inicio", "hero", "home", "principal", "empezar", "inicio", "llevame inicio", "ir inicio"],
    question: "Ir al inicio del portafolio",
    answer: `¡Vamos al inicio! 🏠\n\n👉 **[Ir al Inicio](${LINKS.home})**\n\nAquí encontrarás la presentación principal de Cristian.`
  },
  {
    id: "ir-a-servicios",
    keywords: ["servicios", "servicio", "ir servicios", "quiero servicios", "mostrar servicios"],
    question: "Ir a la sección de Servicios",
    answer: `¡Te llevo a los Servicios! 🛠️\n\n👉 **[Ir a Servicios](${LINKS.servicios})**\n\nAquí verás todo lo que Cristian puede hacer por ti: desarrollo web completo, frontend, backend, APIs, SEO y más.`
  },
  {
    id: "ir-a-proyectos",
    keywords: ["proyectos", "proyecto", "portfolio", "ir proyectos", "quiero proyectos", "mostrar proyectos", "trabajos"],
    question: "Ir a la sección de Proyectos",
    answer: `¡Aquí tienes los Proyectos! 📁\n\n👉 **[Ir a Proyectos](${LINKS.proyectos})**\n\n🤖 Pregúntame **"¿Qué proyectos ha realizado?"** para ver la lista completa y actualizada de todos los proyectos.\n\nTambién puedes preguntarme por un proyecto puntual, por ejemplo **"¿Qué es el Generador QR Pro?"**, y te explico qué hace.`
  },
  {
    id: "ir-a-sobremi",
    keywords: ["sobre", "about", "mi", "ir sobre", "sobre mi", "quien es", "presentacion"],
    question: "Ir a la sección Sobre mí",
    answer: `¡Vamos a conocerme mejor! 👤\n\n👉 **[Ir a Sobre mí](${LINKS.sobreMi})**\n\nAquí encontrarás mi perfil profesional, CV, formación académica y análisis FODA.`
  },
  {
    id: "ir-a-contacto",
    keywords: ["contacto", "contact", "contactar", "ir contacto", "quiero contactar", "como contactar", "telefono", "email", "whatsapp contacto"],
    question: "Ir a la sección de Contacto",
    answer: `¡Aquí tienes los datos de Contacto! 📞\n\n👉 **[Ir a Contacto](${LINKS.contacto})**\n\n• Teléfono: +54 3541682310\n• Email: sasinkaa2011@gmail.com\n• Ubicación: Punilla, Córdoba, Argentina\n\nO escríbele directamente por [WhatsApp](${LINKS.whatsapp}).`
  },
  {
    id: "ir-a-agentes",
    keywords: ["agentes", "opencode", "freebuff", "ir agentes", "quiero agentes", "mostrar agentes"],
    question: "Ir a la página de Agentes",
    answer: `¡Vamos a la página de Agentes! 🐙\n\n👉 **[Ir a Agentes](${LINKS.agentes})**\n\nAquí encontrarás:\n• OpenCode AI - Comandos, instalación y 6 agentes especializados\n• Freebuff - Asistente de seguridad informática\n• Scripts PowerShell para instalar todo`
  },
  {
    id: "ir-a-cv",
    keywords: ["ir cv", "mostrar cv", "quiero cv", "cv online", "curriculum", "hoja vida"],
    question: "Ir al CV online",
    answer: `¡Aquí tienes el CV Online! 📄\n\n👉 **[Ver CV Online](${LINKS.cvOnline})**\n\n¿Prefieres descargarlo? [Descargar CV PDF](${LINKS.cvPdf})`
  },
  {
    id: "portafolio-secciones",
    keywords: ["secciones", "partes", "menu", "navegacion", "seccion", "apartados", "estructura", "organizacion"],
    question: "¿Qué secciones tiene el portafolio?",
    answer: `El portafolio de Cristian tiene las siguientes secciones:\n\n🏠 **[Inicio](${LINKS.home})** - Presentación principal\n🛠️ **[Servicios](${LINKS.servicios})** - Servicios que ofrece\n📁 **[Proyectos](${LINKS.proyectos})** - Proyectos realizados\n👤 **[Sobre mí](${LINKS.sobreMi})** - Información personal y profesional\n📞 **[Contacto](${LINKS.contacto})** - Datos de contacto\n🐙 **[Agentes](${LINKS.agentes})** - OpenCode y Freebuff\n💬 **Chat IA** - Asistente virtual (estás aquí)\n\n¿A cuál quieres ir? ¡Dímelo y te llevo! 🚀`
  },

  // ===== CONTACTO =====
  {
    id: "contacto-redes",
    keywords: ["redes", "sociales", "facebook", "instagram", "linkedin", "github", "social"],
    question: "¿Qué redes sociales tiene Cristian?",
    answer: `En el portafolio de Cristian encontrarás enlaces a Facebook, Instagram y Behance en la sección del footer. Para contacto directo, lo mejor es usar el [WhatsApp](${LINKS.whatsapp}) (+54 3541682310) o el email (sasinkaa2011@gmail.com).\n\n👉 [Ir a la sección de Contacto](${LINKS.contacto})`
  },
  {
    id: "contacto-whatsapp",
    keywords: ["whatsapp", "wp", "whats", "app", "burbuja", "flotante", "boton"],
    question: "¿Cómo contacto por WhatsApp?",
    answer: `Puedes contactar a Cristian por WhatsApp de estas formas:\n\n📱 **[Abrir WhatsApp](${LINKS.whatsapp})** - Haz clic aquí para ir directamente\n🟢 Botón flotante de WhatsApp en la esquina inferior derecha de la página\n📞 Teléfono: +54 3541682310\n\n👉 [Ir a Contacto](${LINKS.contacto})`
  },

  // ===== FODA =====
  {
    id: "foda",
    keywords: ["foda", "dafo", "fortalezas", "debilidades", "oportunidades", "amenazas", "matriz", "flip", "card", "tarjeta"],
    question: "¿Cristian tiene un análisis FODA?",
    answer: `Sí, Cristian ha desarrollado un **análisis FODA** (Fortalezas, Oportunidades, Debilidades y Amenazas) en formato de tarjetas interactivas.\n\n👉 **[Ver Análisis FODA](${LINKS.foda})**\n\nTambién puedes hacer clic en el botón **"FODA"** en la [sección Sobre mí](${LINKS.sobreMi}).`
  },

  // ===== ROL COMO RECLUTADOR =====
  {
    id: "reclutador-contratar",
    keywords: ["contratar", "emplear", "trabajar", "oferta", "trabajo", "empleo", "reclutador", "rrhh", "recursos", "humanos", "entrevista", "por que"],
    question: "¿Por qué debería contratar a Cristian?",
    answer: `**🎯 Razones para contratar a Cristian:**\n\n✅ **Experiencia Fullstack** - React, Angular, Node.js, Python, SQL, TypeScript\n✅ **Capacidad de liderazgo** y trabajo en equipo comprobada\n✅ **Atención al detalle** y enfoque en la satisfacción del cliente\n✅ **Aprendizaje rápido** y adaptabilidad a nuevas tecnologías\n✅ **Visión integral** del negocio por experiencia en múltiples rubros\n✅ **Proactivo, dinámico** y con gran capacidad de organización\n✅ **Experiencia en trabajo remoto** y gestión independiente de proyectos\n✅ **Compromiso y entusiasmo** comprobados en su trayectoria\n✅ **Conocimiento en DevOps** - Docker, CI/CD, Firebase Hosting\n\n👉 [Ver CV completo](${LINKS.cvOnline}) | [Descargar CV PDF](${LINKS.cvPdf})\n\n¿Quieres saber algo más específico para tu reclutamiento? ¡Pregúntame!`
  },
  {
    id: "reclutador-preguntas-frecuentes",
    keywords: ["reclutador", "preguntas", "entrevista", "saber", "informacion", "reclutar", "talento", "humano"],
    question: "¿Qué información útil para un reclutador está disponible aquí?",
    answer: `**📋 Información completa para reclutadores:**\n\n📌 [Perfil profesional](${LINKS.sobreMi}) completo\n📌 Formación académica y cursos\n📌 [Experiencia laboral](${LINKS.sobreMi}) detallada con fechas\n📌 Stack tecnológico (React, Angular, Node.js, Python, SQL, TypeScript, TailwindCSS, Ionic)\n📌 [Proyectos realizados](${LINKS.proyectos}) con enlaces funcionales\n📌 [CV online](${LINKS.cvOnline}) y [descargable en PDF](${LINKS.cvPdf})\n📌 [Datos de contacto](${LINKS.contacto}) directo\n📌 [Análisis FODA](${LINKS.foda}) personal\n📌 [Sección de Agentes](${LINKS.agentes}) con OpenCode AI\n\n¿Necesitas algo más? ¡Estoy aquí para ayudarte!`
  },
  {
    id: "reclutador-disponibilidad",
    keywords: ["disponibilidad", "horario", "full", "time", "part", "remoto", "presencial", "inmediata", "disponible"],
    question: "¿Cristian está disponible para trabajar?",
    answer: `Sí, Cristian está actualmente trabajando como **Desarrollador Fullstack Freelance** desde Enero 2025, lo que indica que está **activo en el mercado laboral** y disponible para nuevos proyectos y oportunidades profesionales.\n\n👉 [Contactar a Cristian](${LINKS.contacto}) | [Ver CV](${LINKS.cvOnline})`
  },

  // ===== INFORMACIÓN TÉCNICA DEL PORTAFOLIO =====
  {
    id: "tecnico-construccion",
    keywords: ["construido", "creado", "tecnología", "tecnica", "framework", "librería", "biblioteca", "lenguaje", "codigo", "codigo"],
    question: "¿Con qué tecnologías está construido este portafolio?",
    answer: "Este portafolio está construido con tecnologías web estándar: **HTML5, CSS3 y JavaScript**. Utiliza animaciones CSS, diseño responsivo con media queries, Bootstrap Icons, y está desplegado en **Firebase Hosting**. También incluye un asistente RAG (Retrieval Augmented Generation) y un reproductor de música con YouTube IFrame API."
  },
  {
    id: "tecnico-host",
    keywords: ["hosting", "alojado", "servidor", "firebase", "dominio", "publicado", "desplegado", "deploy"],
    question: "¿Dónde está alojado este portafolio?",
    answer: "Este portafolio está alojado en **Firebase Hosting**, la plataforma de alojamiento web de Google, con dominio personalizado."
  },
  {
    id: "tecnico-responsivo",
    keywords: ["responsivo", "responsive", "adaptable", "movil", "movil", "tablet", "celular", "pantalla", "tamaño", "290px"],
    question: "¿Este portafolio es responsivo?",
    answer: `Sí, este portafolio está diseñado para ser **completamente responsivo**. Se adapta desde pantallas de **290px** hasta pantallas 4K. Puedes verlo correctamente en celulares, tablets y monitores.\n\nLa [página de Agentes](${LINKS.agentes}) también es 100% responsiva desde 290px.`
  },
  {
    id: "tecnico-musica",
    keywords: ["música", "musica", "reproductor", "player", "youtube", "sonido", "audio", "cancion", "loop"],
    question: "¿Cómo funciona el reproductor de música?",
    answer: "El portafolio tiene un reproductor de música de fondo que reproduce un fragmento (desde 3:25 hasta el final) de un video de YouTube en loop imperceptible, con fade in/out suave para que el reinicio no se note. Tiene parlantes 3D realistas y un botón de play/pausa en el encabezado."
  },

  // ===== ASISTENTE =====
  {
    id: "asistente-quien",
    keywords: ["asistente", "bot", "chat", "quien", "eres", "inteligencia", "artificial", "ia", "ayudante", "virtual", "que eres"],
    question: "¿Quién eres? ¿Qué eres?",
    answer: `¡Hola! Soy el **asistente virtual inteligente** del portafolio de Cristian Sasinka 🤖\n\nSoy un sistema **RAG (Retrieval Augmented Generation)** que tiene toda la información sobre Cristian, sus proyectos, habilidades, experiencia, formación y las herramientas OpenCode y Freebuff.\n\n**¿Qué puedo hacer por ti?**\n\n✅ Responder preguntas sobre Cristian\n✅ Darte enlaces directos a cualquier sección del portafolio\n✅ Ayudarte como reclutador a evaluar su perfil\n✅ Decirte sus tecnologías, proyectos y experiencia\n✅ Darte su CV online o para descargar\n✅ Información sobre OpenCode AI y sus 6 agentes\n✅ Comandos de instalación de Freebuff\n✅ ¡Y mucho más!\n\n**¿En qué puedo ayudarte hoy?** 😊`
  },
  {
    id: "asistente-que-puedo",
    keywords: ["puedes", "hacer", "preguntar", "ayuda", "funciones", "capacidades", "preguntas", "que puedes", "como funciona", "utilidad", "servicio"],
    question: "¿Qué puedes hacer? ¿Cómo funcionas?",
    answer: `**🤖 Mis capacidades completas:**\n\nPuedo hacer todo esto por ti:\n\n━━━━━━━━━━━━━━━━━━━━━━\n**📋 INFORMACIÓN GENERAL**\n━━━━━━━━━━━━━━━━━━━━━━\n• 👤 ¿Quién es Cristian? → [Ir al inicio](${LINKS.home})\n• 🛠️ ¿Qué servicios ofrece? → [Ir a Servicios](${LINKS.servicios})\n• 💻 ¿Qué tecnologías maneja? (React, Angular, TypeScript, Node.js, Python, SQL)\n• 📚 ¿Qué estudios tiene?\n• 💼 ¿Cuál es su experiencia laboral?\n\n━━━━━━━━━━━━━━━━━━━━━━\n**🔗 NAVEGACIÓN RÁPIDA**\n━━━━━━━━━━━━━━━━━━━━━━\n• 📁 [Ir a Proyectos](${LINKS.proyectos})\n• 👤 [Ir a Sobre mí](${LINKS.sobreMi})\n• 📞 [Ir a Contacto](${LINKS.contacto})\n• 🐙 [Ir a Agentes](${LINKS.agentes})\n\n━━━━━━━━━━━━━━━━━━━━━━\n**🐙 OPENCODE Y FREEBUFF**\n━━━━━━━━━━━━━━━━━━━━━━\n• 🤖 ¿Qué es OpenCode? Comandos y agentes\n• 🛡️ ¿Qué es Freebuff? Instalación y uso\n• 📦 Script PowerShell de instalación (6 agentes)\n• 🔧 Comandos avanzados por agente\n\n━━━━━━━━━━━━━━━━━━━━━━\n**📄 CV Y DOCUMENTOS**\n━━━━━━━━━━━━━━━━━━━━━━\n• 📄 [Ver CV Online](${LINKS.cvOnline})\n• 📥 [Descargar CV PDF](${LINKS.cvPdf})\n• 📊 [Ver Análisis FODA](${LINKS.foda})\n\n━━━━━━━━━━━━━━━━━━━━━━\n**🎯 PARA RECLUTADORES**\n━━━━━━━━━━━━━━━━━━━━━━\n• ❓ ¿Por qué contratarlo?\n• 📋 Información completa para RRHH\n• 📞 ¿Cómo contactarlo?\n\n━━━━━━━━━━━━━━━━━━━━━━\n**📱 PROYECTOS**\n━━━━━━━━━━━━━━━━━━━━━━\n• 📁 [Ir a Proyectos](${LINKS.proyectos}) · Pregúntame **"¿Qué proyectos ha realizado?"** para ver la lista actualizada\n• 🔍 ¿Querés saber qué hace uno en particular? Pregunta p. ej. **"¿Qué es el Generador QR Pro?"**\n\n━━━━━━━━━━━━━━━━━━━━━━\n\n**💡 ¿Cómo preguntarme?**\nSolo escríbeme lo que necesitas saber, por ejemplo:\n• "¿Quién es Cristian?"\n• "Llévame a los proyectos"\n• "Quiero ver su CV"\n• "¿Por qué contratarlo?"\n• "¿Qué es OpenCode?"\n• "¿Cómo instalo Freebuff?"\n• "¿Qué sabes hacer?"\n\n¡Estoy aquí para ayudarte! 🚀`
  },

  // ===== COPYRIGHT =====
  {
    id: "copyright",
    keywords: ["copyright", "derechos", "autor", "licencia", "legal", "año"],
    question: "¿De qué año es el portafolio?",
    answer: "Este portafolio tiene **Copyright © 2026 Sasinka**. Todos los derechos reservados."
  }
];

// Generar índice de búsqueda
function buildSearchIndex() {
  const index = [];
  KNOWLEDGE_BASE.forEach(item => {
    const searchText = item.keywords.join(" ") + " " + item.question.toLowerCase();
    index.push({
      id: item.id,
      searchText: searchText,
      keywords: item.keywords,
      question: item.question,
      answer: item.answer
    });
  });
  return index;
}

const SEARCH_INDEX = buildSearchIndex();
