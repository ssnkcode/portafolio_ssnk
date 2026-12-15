/* ============================================
   AGENTES PAGE — JavaScript
   Tabs, Copy-to-Clipboard, Navbar, Scroll
   ============================================ */

(function () {
  'use strict';

  // ===== DOM REFS =====
  const tabs = document.querySelectorAll('.agentes-tab');
  const tabContents = document.querySelectorAll('.tab-content');
  const menuToggle = document.getElementById('menuToggle');
  const overlay = document.getElementById('agentesOverlay');
  const overlayClose = document.getElementById('overlayClose');
  const navbar = document.getElementById('agentesNavbar');
  const scrollBtn = document.getElementById('scrollTopBtn');

  // ===== TAB SWITCHING =====
  function switchTab(tabId) {
    // Desactivar todos los tabs y contenidos
    tabs.forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tabContents.forEach((tc) => tc.classList.remove('active'));

    // Activar el tab y contenido correspondiente
    const activeTab = document.querySelector(`.agentes-tab[data-tab="${tabId}"]`);
    const activeContent = document.getElementById(`tab-${tabId}`);

    if (activeTab) {
      activeTab.classList.add('active');
      activeTab.setAttribute('aria-selected', 'true');
    }
    if (activeContent) {
      activeContent.classList.add('active');
    }

    // Cerrar overlay si está abierto
    if (overlay && overlay.classList.contains('open')) {
      closeOverlay();
    }

    // Scroll suave al contenido
    const main = document.getElementById('agentesMain');
    if (main) {
      main.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Guardar estado
    try {
      sessionStorage.setItem('agentes-active-tab', tabId);
    } catch (e) { /* ignorar */ }
  }

  // Click en tabs
  tabs.forEach((tab) => {
    tab.addEventListener('click', function () {
      const tabId = this.getAttribute('data-tab');
      if (tabId) switchTab(tabId);
    });

    // Soporte tecla Enter y Space
    tab.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const tabId = this.getAttribute('data-tab');
        if (tabId) switchTab(tabId);
      }
    });
  });

  // Restaurar tab activo desde sessionStorage
  try {
    const savedTab = sessionStorage.getItem('agentes-active-tab');
    if (savedTab && document.querySelector(`.agentes-tab[data-tab="${savedTab}"]`)) {
      switchTab(savedTab);
    }
  } catch (e) { /* ignorar */ }

  // ===== MOBILE OVERLAY =====
  function openOverlay() {
    if (!overlay) return;
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeOverlay() {
    if (!overlay) return;
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      if (overlay && overlay.classList.contains('open')) {
        closeOverlay();
      } else {
        openOverlay();
      }
    });
  }

  if (overlayClose) {
    overlayClose.addEventListener('click', closeOverlay);
  }

  if (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeOverlay();
    });
  }

  // Cerrar overlay con Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay && overlay.classList.contains('open')) {
      closeOverlay();
    }
  });

  // ===== COPY-TO-CLIPBOARD =====
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', async function () {
      const codeId = this.getAttribute('data-copy');
      const codeEl = document.getElementById(codeId);
      if (!codeEl) return;

      const text = codeEl.textContent;

      try {
        await navigator.clipboard.writeText(text);
        showCopiedFeedback(this);
      } catch (err) {
        // Fallback para navegadores sin clipboard API
        try {
          const textarea = document.createElement('textarea');
          textarea.value = text;
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          textarea.style.pointerEvents = 'none';
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
          showCopiedFeedback(this);
        } catch (e2) {
          console.warn('No se pudo copiar al portapapeles:', e2);
        }
      }
    });
  });

  function showCopiedFeedback(btn) {
    btn.classList.add('copied');
    const tooltip = btn.querySelector('.copy-tooltip');
    const originalText = tooltip ? tooltip.textContent : 'Copiar';
    if (tooltip) tooltip.textContent = '✓ Copiado';

    setTimeout(function () {
      btn.classList.remove('copied');
      if (tooltip) tooltip.textContent = originalText;
    }, 2000);
  }

  // ===== SCROLL: Navbar shadow + Scroll to top button =====
  let lastScrollY = window.scrollY;

  function handleScroll() {
    const currentScrollY = window.scrollY;

    // Navbar shadow
    if (navbar) {
      if (currentScrollY > 10) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    // Scroll to top button
    if (scrollBtn) {
      if (currentScrollY > 300) {
        scrollBtn.classList.add('visible');
      } else {
        scrollBtn.classList.remove('visible');
      }
    }

    lastScrollY = currentScrollY;
  }

  // Throttled scroll handler para rendimiento
  let scrollTimeout;
  window.addEventListener('scroll', function () {
    if (scrollTimeout) return;
    scrollTimeout = requestAnimationFrame(function () {
      handleScroll();
      scrollTimeout = null;
    });
  }, { passive: true });

  // Scroll to top
  if (scrollBtn) {
    scrollBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ===== KEYBOARD NAV — Flechas entre tabs =====
  document.addEventListener('keydown', function (e) {
    // Solo si no estamos en un input/textarea
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    const activeTab = document.querySelector('.agentes-tab.active');
    if (!activeTab) return;

    const tabArray = Array.from(tabs);
    const currentIndex = tabArray.indexOf(activeTab);

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIndex = (currentIndex + 1) % tabArray.length;
      const nextTab = tabArray[nextIndex];
      const tabId = nextTab.getAttribute('data-tab');
      if (tabId) switchTab(tabId);
      nextTab.focus();
    }

    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prevIndex = (currentIndex - 1 + tabArray.length) % tabArray.length;
      const prevTab = tabArray[prevIndex];
      const tabId = prevTab.getAttribute('data-tab');
      if (tabId) switchTab(tabId);
      prevTab.focus();
    }
  });

  // ===== INICIALIZAR =====
  handleScroll();
})();
