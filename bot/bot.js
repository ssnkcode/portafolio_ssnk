/**
 * Asistente RAG del portafolio de Cristian Sasinka
 * Motor de búsqueda semántica + interfaz de chat
 * 
 * Soporta sintaxis:
 *   [texto visible](url) → enlace clickeable
 *   **texto** → negrita
 */

// ===================== MOTOR RAG =====================

class RAGEngine {
  constructor(index) {
    this.index = index;
  }

  /**
   * Actualiza el índice de conocimiento (usado por el monitoreo de proyectos)
   */
  setIndex(newIndex) {
    this.index = newIndex;
  }

  /**
   * Tokeniza un texto: limpia, normaliza y separa en palabras clave
   */
  tokenize(text) {
    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter(t => t.length > 1);
  }

  /**
   * Calcula el score TF-IDF simplificado entre la query y un documento
   */
  calculateScore(queryTokens, docTextTokens, keywordsTokens) {
    const queryFreq = {};
    queryTokens.forEach(t => { queryFreq[t] = (queryFreq[t] || 0) + 1; });

    const docFreq = {};
    docTextTokens.forEach(t => { docFreq[t] = (docFreq[t] || 0) + 1; });

    const kwFreq = {};
    keywordsTokens.forEach(t => { kwFreq[t] = (kwFreq[t] || 0) + 1; });

    let score = 0;

    queryTokens.forEach(qt => {
      if (docFreq[qt]) {
        score += 2 * (docFreq[qt] / docTextTokens.length);
      }
    });

    queryTokens.forEach(qt => {
      if (kwFreq[qt]) {
        score += 5 * (kwFreq[qt] / Math.max(1, keywordsTokens.length));
      }
    });

    const queryStr = queryTokens.join(" ");
    const docStr = docTextTokens.join(" ");
    if (docStr.includes(queryStr)) {
      score += 10;
    }

    return score;
  }

  /**
   * Encuentra las mejores respuestas para una consulta
   */
  query(userQuestion) {
    const queryTokens = this.tokenize(userQuestion);
    if (queryTokens.length === 0) return [];

    // Refuerzo: si la consulta menciona proyectos, prioriza documentos de proyectos
    const projectIntent = ["proyecto", "proyectos", "portfolio", "portafolio", "trabajos"].some(
      (w) => queryTokens.includes(w)
    );

    const results = [];

    this.index.forEach(doc => {
      const docTokens = this.tokenize(doc.searchText);
      const kwTokens = this.tokenize(doc.keywords.join(" "));
      let score = this.calculateScore(queryTokens, docTokens, kwTokens);

      if (projectIntent && (doc.id.startsWith("proyecto") || doc.id === "proyectos-lista")) {
        score *= 3;
      }

      if (score > 0) {
        results.push({ ...doc, score });
      }
    });

    results.sort((a, b) => b.score - a.score);

    const maxScore = results.length > 0 ? results[0].score : 0;
    const threshold = maxScore * 0.3;

    return results.filter(r => r.score >= threshold).slice(0, 3);
  }

  /**
   * Genera una respuesta combinando los resultados relevantes
   */
  generateResponse(userQuestion) {
    const results = this.query(userQuestion);

    if (results.length === 0) {
      return (
        "No encontr\u00e9 informaci\u00f3n espec\u00edfica sobre eso en mi base de conocimiento. " +
        "\u00bfPodr\u00edas reformular tu pregunta?\n\n" +
        "**\u00bfQu\u00e9 puedo hacer por ti?**\n\n" +
        "\ud83d\udc64 Preg\u00fantame qui\u00e9n es Cristian\n" +
        "\ud83d\udcbb Qu\u00e9 tecnolog\u00edas maneja\n" +
        "\ud83d\udcc1 Ver o descargar su CV\n" +
        "\ud83d\udce6 Ir a una secci\u00f3n espec\u00edfica\n" +
        "\ud83c\udfaf Por qu\u00e9 contratarlo\n" +
        "\ud83d\udcf1 C\u00f3mo contactarlo\n\n" +
        "\u00a1O simplemente dime **\"\u00bfQu\u00e9 puedes hacer?\"** para ver todo!"
      );
    }

    if (results.length === 1) {
      return results[0].answer;
    }

    let response = "He encontrado informaci\u00f3n relacionada:\n\n";
    const seenAnswers = new Set();

    results.forEach(r => {
      const key = r.answer.substring(0, 50);
      if (!seenAnswers.has(key)) {
        seenAnswers.add(key);
        response += `\ud83d\udccc **${r.question}**\n${r.answer}\n\n`;
      }
    });

    return response.trim();
  }
}

// ===================== INTERFAZ DE CHAT =====================

class ChatUI {
  constructor(ragEngine) {
    this.rag = ragEngine;
    this.isOpen = false;

    this.createChatElements();
    this.bindEvents();
  }

  createChatElements() {
    // ===== BOTÓN FLOTANTE =====
    this.botBtn = document.createElement("button");
    this.botBtn.id = "bot-floating-btn";
    this.botBtn.className = "bot-floating-btn";
    this.botBtn.setAttribute("aria-label", "Abrir asistente virtual");
    this.botBtn.setAttribute("title", "Pregúntale al asistente IA");
    this.botBtn.innerHTML = `
      <svg class="bot-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <!-- Antena -->
        <path d="M12 3v5"></path>
        <circle cx="12" cy="2.5" r="1.2"></circle>
        <!-- Cabeza robot -->
        <rect x="3" y="8" width="18" height="13" rx="3"></rect>
        <!-- Ojos robóticos tipo visor -->
        <rect x="6" y="11" width="4" height="3.5" rx="0.8"></rect>
        <rect x="14" y="11" width="4" height="3.5" rx="0.8"></rect>
        <!-- Pupilas brillantes -->
        <circle cx="8" cy="12.75" r="0.8" fill="currentColor"></circle>
        <circle cx="16" cy="12.75" r="0.8" fill="currentColor"></circle>
        <!-- Boca - rejilla de altavoz -->
        <line x1="8.5" y1="17" x2="15.5" y2="17"></line>
        <line x1="9.5" y1="18" x2="14.5" y2="18"></line>
        <!-- Tornillos laterales -->
        <circle cx="2" cy="13.5" r="1"></circle>
        <circle cx="22" cy="13.5" r="1"></circle>
      </svg>
      <span class="bot-btn-text">Asistente IA</span>
    `;
    document.body.appendChild(this.botBtn);

    // ===== MODAL DEL CHAT =====
    this.chatModal = document.createElement("div");
    this.chatModal.id = "bot-chat-modal";
    this.chatModal.className = "bot-chat-modal";
    this.chatModal.setAttribute("role", "dialog");
    this.chatModal.setAttribute("aria-label", "Chat con asistente virtual");
    this.chatModal.setAttribute("aria-modal", "true");
    this.chatModal.innerHTML = `
      <div class="bot-chat-window">
        <div class="bot-chat-header">
          <div class="bot-chat-header-info">
            <div class="bot-avatar">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 3v5"></path>
                <circle cx="12" cy="2.5" r="1.2"></circle>
                <rect x="3" y="8" width="18" height="13" rx="3"></rect>
                <rect x="6" y="11" width="4" height="3.5" rx="0.8"></rect>
                <rect x="14" y="11" width="4" height="3.5" rx="0.8"></rect>
                <circle cx="8" cy="12.75" r="0.8" fill="currentColor"></circle>
                <circle cx="16" cy="12.75" r="0.8" fill="currentColor"></circle>
                <line x1="8.5" y1="17" x2="15.5" y2="17"></line>
                <line x1="9.5" y1="18" x2="14.5" y2="18"></line>
                <circle cx="2" cy="13.5" r="1"></circle>
                <circle cx="22" cy="13.5" r="1"></circle>
              </svg>
            </div>
            <div>
              <div class="bot-chat-title">Asistente IA</div>
              <div class="bot-chat-status">En l&iacute;nea</div>
            </div>
          </div>
          <button class="bot-chat-close" id="bot-chat-close" aria-label="Cerrar chat">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div class="bot-chat-body" id="bot-chat-body">
          <div class="bot-message bot-message-initial">
            <div class="bot-message-avatar">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 3v5"></path>
                <circle cx="12" cy="2.5" r="1.2"></circle>
                <rect x="3" y="8" width="18" height="13" rx="3"></rect>
                <rect x="6" y="11" width="4" height="3.5" rx="0.8"></rect>
                <rect x="14" y="11" width="4" height="3.5" rx="0.8"></rect>
                <circle cx="8" cy="12.75" r="0.8" fill="currentColor"></circle>
                <circle cx="16" cy="12.75" r="0.8" fill="currentColor"></circle>
                <line x1="8.5" y1="17" x2="15.5" y2="17"></line>
                <line x1="9.5" y1="18" x2="14.5" y2="18"></line>
                <circle cx="2" cy="13.5" r="1"></circle>
                <circle cx="22" cy="13.5" r="1"></circle>
              </svg>
            </div>
            <div class="bot-message-content">
              <p>¡Hola! 👋 Soy el <strong>asistente virtual</strong> del portafolio de <strong>Cristian Sasinka</strong>.</p>
              <p>🤖 <strong>¿Qué puedo hacer por ti?</strong></p>
              <ul>
                <li>👤 <strong>Información</strong> sobre Cristian</li>
                <li>🔗 <strong>Enlaces directos</strong> a cualquier sección</li>
                <li>📄 <strong>CV online</strong> o para <strong>descargar</strong></li>
                <li>💼 <strong>Servicios, proyectos</strong> y <strong>habilidades</strong></li>
                <li>🎯 <strong>Info para reclutadores</strong></li>
                <li>🐙 <strong>OpenCode AI</strong> y <strong>Freebuff</strong></li>
              </ul>
              <p>👇 <strong>Prueba preguntándome:</strong></p>
              <p><em>"¿Quién es Cristian?", "Llévame a los proyectos", "¿Qué es OpenCode?", "¿Qué puedes hacer?"</em></p>
              <p>¡Estoy aquí para ayudarte! 🚀</p>
            </div>
          </div>
        </div>
        <div class="bot-chat-footer">
          <div class="bot-chat-suggestions" id="bot-chat-suggestions">
            <button class="bot-suggestion-chip" data-question="¿Quién es Cristian Sasinka?">👤 ¿Quién es?</button>
            <button class="bot-suggestion-chip" data-question="¿Qué puedes hacer?">🤖 ¿Qué puedes hacer?</button>
            <button class="bot-suggestion-chip" data-question="Llévame a los proyectos">📁 Proyectos</button>
            <button class="bot-suggestion-chip" data-question="¿Qué es OpenCode?">🐙 OpenCode</button>
            <button class="bot-suggestion-chip" data-question="Quiero ver el CV">📄 Ver CV</button>
          </div>
          <form class="bot-chat-form" id="bot-chat-form">
            <input
              type="text"
              id="bot-chat-input"
              class="bot-chat-input"
              placeholder="Ej: Llévame a los proyectos..."
              autocomplete="off"
              aria-label="Escribe tu pregunta"
            />
            <button type="submit" class="bot-chat-send" id="bot-chat-send" aria-label="Enviar mensaje">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </form>
        </div>
      </div>
    `;
    document.body.appendChild(this.chatModal);
  }

  bindEvents() {
    this.botBtn.addEventListener("click", () => this.toggleChat());

    document.getElementById("bot-chat-close").addEventListener("click", () => this.closeChat());

    document.getElementById("bot-chat-form").addEventListener("submit", (e) => {
      e.preventDefault();
      this.sendMessage();
    });

    document.querySelectorAll(".bot-suggestion-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        const question = chip.getAttribute("data-question");
        document.getElementById("bot-chat-input").value = question;
        this.sendMessage();
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.isOpen) {
        this.closeChat();
      }
    });

    this.chatModal.addEventListener("click", (e) => {
      if (e.target === this.chatModal) {
        this.closeChat();
      }
    });
  }

  toggleChat() {
    if (this.isOpen) this.closeChat();
    else this.openChat();
  }

  openChat() {
    this.isOpen = true;
    this.chatModal.classList.add("open");
    this.botBtn.classList.add("hidden");
    document.body.style.overflow = "hidden";
    setTimeout(() => {
      document.getElementById("bot-chat-input").focus();
    }, 400);
  }

  closeChat() {
    this.isOpen = false;
    this.chatModal.classList.remove("open");
    this.botBtn.classList.remove("hidden");
    document.body.style.overflow = "";
  }

  sendMessage() {
    const input = document.getElementById("bot-chat-input");
    const question = input.value.trim();
    if (!question) return;

    this.addUserMessage(question);
    input.value = "";
    input.disabled = true;

    const delay = 300 + Math.random() * 400;
    setTimeout(() => {
      const response = this.rag.generateResponse(question);
      this.addBotMessage(response);
      input.disabled = false;
      input.focus();
      this.scrollToBottom();
    }, delay);
  }

  addUserMessage(text) {
    const body = document.getElementById("bot-chat-body");
    const msgDiv = document.createElement("div");
    msgDiv.className = "bot-message bot-message-user";
    msgDiv.innerHTML = `<div class="bot-message-content"><p>${this.escapeHtml(text)}</p></div>`;
    body.appendChild(msgDiv);
    this.scrollToBottom();
  }

  addBotMessage(text) {
    const body = document.getElementById("bot-chat-body");
    const msgDiv = document.createElement("div");
    msgDiv.className = "bot-message bot-message-bot";

    // 1. Escapar HTML
    let formattedText = this.escapeHtml(text);

    // 2. Convertir **texto** en <strong>texto</strong> (antes de los enlaces para evitar conflictos)
    formattedText = formattedText.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");

    // 3. Convertir [texto](url) en <a href="url" target="_blank">texto</a>
    formattedText = formattedText.replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      '<a href="$2" target="_blank" class="bot-link" rel="noopener noreferrer">$1</a>'
    );

    // 4. Convertir saltos de línea
    formattedText = formattedText
      .split("\n")
      .join("<br>");

    msgDiv.innerHTML = `
      <div class="bot-message-avatar">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 3v5"></path>
          <circle cx="12" cy="2.5" r="1.2"></circle>
          <rect x="3" y="8" width="18" height="13" rx="3"></rect>
          <rect x="6" y="11" width="4" height="3.5" rx="0.8"></rect>
          <rect x="14" y="11" width="4" height="3.5" rx="0.8"></rect>
          <circle cx="8" cy="12.75" r="0.8" fill="currentColor"></circle>
          <circle cx="16" cy="12.75" r="0.8" fill="currentColor"></circle>
          <line x1="8.5" y1="17" x2="15.5" y2="17"></line>
          <line x1="9.5" y1="18" x2="14.5" y2="18"></line>
          <circle cx="2" cy="13.5" r="1"></circle>
          <circle cx="22" cy="13.5" r="1"></circle>
        </svg>
      </div>
      <div class="bot-message-content"><p>${formattedText}</p></div>
    `;
    body.appendChild(msgDiv);
    this.scrollToBottom();
  }

  scrollToBottom() {
    const body = document.getElementById("bot-chat-body");
    requestAnimationFrame(() => {
      body.scrollTop = body.scrollHeight;
    });
  }

  escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }
}

// ===================== INDEXADOR DINÁMICO DE PROYECTOS =====================

/**
 * Entradas estáticas de proyectos que se reemplazan en tiempo real
 * para que el bot siempre refleje los proyectos actuales del portafolio.
 */
const STATIC_PROJECT_IDS = [
  "proyectos-lista",
  "proyecto-reciclados",
  "proyecto-amici",
  "proyecto-metal",
  "proyecto-cv",
  "proyecto-qr",
  "proyecto-grabador",
  "proyecto-rag",
  "proyecto-cms"
];

class ProjectIndexer {
  constructor(ragEngine) {
    this.rag = ragEngine;
    this.observer = null;
    this.lastSignature = "";
  }

  /**
   * Lee los proyectos directamente del DOM (#projects .project-item).
   * Así, cuando se agrega o borra un proyecto en index.html,
   * el bot lo detecta sin tocar la base de conocimiento.
   */
  extractProjects() {
    const container = document.querySelector("#projects .all-projects");
    if (!container) return [];

    return Array.from(container.querySelectorAll(".project-item"))
      .map((item) => {
        const titleEl = item.querySelector(".project-info h2");
        const descEl = item.querySelector(".project-info p");
        const linkEls = item.querySelectorAll(".project-info a");
        return {
          title: titleEl ? titleEl.textContent.trim() : "",
          description: descEl ? descEl.textContent.trim() : "",
          url: linkEls.length > 0 ? linkEls[0].href : null,
          links: Array.from(linkEls).map((a) => ({
            text: a.textContent.trim() || "Ver proyecto",
            url: a.href
          }))
        };
      })
      .filter((p) => p.title);
  }

  /**
   * Formatea los enlaces de un proyecto como enlaces clickeables
   */
  formatLinks(p) {
    if (p.links && p.links.length > 0) {
      const items = p.links.map((l) => `[${l.text}](${l.url})`).join(" · ");
      return `\n\n👉 ${items}`;
    }
    return p.url ? `\n\n👉 [Ver proyecto](${p.url})` : "";
  }

  /**
   * Convierte los proyectos del DOM en documentos RAG
   */
  buildDocs(projects) {
    const docs = [];
    if (projects.length === 0) return docs;

    const count = projects.length;
    const listAnswer =
      `Cristian tiene **${count} ${count === 1 ? "proyecto destacado" : "proyectos destacados"}** en su portafolio:\n\n` +
      projects
        .map((p, i) => {
          const n = i + 1;
          return `${n}️⃣ **${p.title}**${this.formatLinks(p)}`;
        })
        .join("\n\n") +
      `\n\n👉 [Ir a la sección de Proyectos](#projects)`;

    docs.push({
      id: "proyectos-lista",
      searchText: this.tokenizeKeywords("proyectos proyecto trabajos portfolio portafolio realizado creado desarrollado listado lista").join(" "),
      keywords: ["proyectos", "proyecto", "trabajos", "portfolio", "portafolio", "realizado", "creado", "desarrollado", "lista", "listado"],
      question: "¿Qué proyectos ha realizado Cristian?",
      answer: listAnswer
    });

    projects.forEach((p, i) => {
      const keywords = this.tokenizeKeywords(p.title + " " + p.description);
      docs.push({
        id: "proyecto-dinamico-" + (i + 1),
        searchText: keywords.join(" "),
        keywords: keywords,
        question: `¿Qué hace ${p.title}?`,
        answer: `**${p.title}**\n\n${p.description}${this.formatLinks(p)}`
      });
    });

    return docs;
  }

  tokenizeKeywords(text) {
    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((t) => t.length > 1);
  }

  /**
   * Firma de los proyectos actuales para detectar altas, bajas o ediciones
   */
  signature() {
    return this.extractProjects()
      .map((p) => p.title + "|" + p.description)
      .join("\n");
  }

  /**
   * Reconstruye el índice de conocimiento: base estática + proyectos del DOM
   */
  refresh() {
    const staticBase = Array.isArray(SEARCH_INDEX) ? SEARCH_INDEX : [];
    const baseDocs = staticBase.filter((d) => !STATIC_PROJECT_IDS.includes(d.id));
    const projectDocs = this.buildDocs(this.extractProjects());
    this.rag.setIndex(baseDocs.concat(projectDocs));
    this.lastSignature = this.signature();
  }

  /**
   * Inicia el monitoreo continuo de la sección de proyectos.
   * Si cambia el número de proyectos, se agrega uno nuevo o se edita,
   * el índice del bot se actualiza en tiempo real.
   */
  start() {
    this.refresh();

    const container = document.querySelector("#projects .all-projects");
    if (!container || typeof MutationObserver === "undefined") return;

    this.observer = new MutationObserver(() => {
      const sig = this.signature();
      if (sig !== this.lastSignature) {
        this.refresh();
      }
    });

    this.observer.observe(container, { childList: true, subtree: true });
  }
}

// ===================== INICIALIZACIÓN =====================

document.addEventListener("DOMContentLoaded", () => {
  const rag = new RAGEngine(SEARCH_INDEX);
  const chat = new ChatUI(rag);
  const projectIndexer = new ProjectIndexer(rag);
  projectIndexer.start();
  window.__botChat = chat;
  window.__botRag = rag;
  window.__botProjects = projectIndexer;
});
