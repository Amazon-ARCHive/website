/**
 * i18n.js — Motor de traducción para sitio HTML multipágina
 * Amazon Research Consortium
 * 
 * Idiomas: EN (default) | ES | PT
 * 
 * Incluir en CADA página HTML antes de </body>:
 *   <script src="/js/i18n.js"></script>
 * 
 * Botones de idioma (en navbar.html):
 *   <button data-lang="en">EN</button>
 *   <button data-lang="es">ES</button>
 *   <button data-lang="pt">PT</button>
 */

(function () {
  console.log('[i18n] Script cargado correctamente');
  const SUPPORTED_LANGS = ['en', 'es', 'pt'];
  const DEFAULT_LANG    = 'en';
  const LOCALES_BASE    = 'locales';
  console.log('[i18n] LOCALES_BASE:', LOCALES_BASE);

  let currentLang  = DEFAULT_LANG;
  let translations = {};

  function detectLang() {
    // 1. ¿El usuario ya eligió antes?
    const saved = localStorage.getItem('i18n_lang');
    if (saved && SUPPORTED_LANGS.includes(saved)) return saved;

    // 2. Siempre inglés por defecto
    return DEFAULT_LANG;
  }

  // Cargar JSON de traducciones
  async function loadTranslations(lang) {
    const url = `${LOCALES_BASE}/${lang}.json`;
    console.log('[i18n] Intentando cargar:', url);
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      console.log('[i18n] Traducciones cargadas correctamente:', lang);
      return data;
    } catch (e) {
      console.warn(`[i18n] No se pudo cargar ${lang}.json, usando inglés.`, e);
      if (lang !== DEFAULT_LANG) {
        const fallback = await fetch(`${LOCALES_BASE}/${DEFAULT_LANG}.json`);
        return fallback.json();
      }
      return {};
    }
  }

  // Resolver clave (ej: "data-i18n" o "data-i18n-placeholder") a su traducción
  function resolve(key, depth = 0) {

    if (depth > 10) {
      return key;
    }

    // Buscar la clave directamente
    if (translations[key] !== undefined) {
      const val = translations[key];
      if (typeof val === 'string' && val.includes('.') && !val.includes('&') && !val.includes(' ')) {
        const resolved = resolve(val, depth + 1);
        if (resolved !== val) return resolved;
      }
      return val;
    }

    // Navegar la estructura de objetos
    const nested = key.split('.').reduce((obj, k) => obj?.[k], translations);
    if (nested !== undefined && nested !== null) {
      if (typeof nested === 'string' && nested.includes('.') && !nested.includes('&') && !nested.includes(' ')) {
        const resolved = resolve(nested, depth + 1);
        if (resolved !== nested) return resolved;
      }
      return nested;
    }

    return null;
  }

  // ── Aplicar traducciones al DOM
  function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = resolve(key);
      if (val !== null) {
        if (el.children.length === 0) {
          el.textContent = val;
        } else {
          const textNode = [...el.childNodes].find(
            n => n.nodeType === Node.TEXT_NODE && n.textContent.trim()
          );
          if (textNode) textNode.textContent = val;
        }
      }
    });

    // Atributos: placeholder, alt, title, aria-label
    ['placeholder', 'alt', 'title', 'aria-label'].forEach(attr => {
      document.querySelectorAll(`[data-i18n-${attr}]`).forEach(el => {
        const key = el.getAttribute(`data-i18n-${attr}`);
        const val = resolve(key);
        if (val !== null) el.setAttribute(attr, val);
      });
    });

    // Marcar botón activo
    document.querySelectorAll('[data-lang]').forEach(btn => {
      btn.classList.toggle('i18n-active', btn.getAttribute('data-lang') === currentLang);
    });
    document.documentElement.lang = currentLang;
    document.dispatchEvent(new CustomEvent('i18n:changed', { detail: { lang: currentLang } }));
  }

  async function setLang(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) {
      console.warn(`[i18n] Idioma no soportado: ${lang}`);
      return;
    }
    currentLang = lang;
    localStorage.setItem('i18n_lang', lang);
    translations = await loadTranslations(lang);
    applyTranslations();
  }

  function reapply() {
    applyTranslations();
  }

  // Inicializar
  async function init() {
    console.log('[i18n] Inicializando sistema de traducciones...');
    const lang = detectLang();
    console.log('[i18n] Idioma detectado:', lang);
    currentLang  = lang;
    translations = await loadTranslations(lang);
    applyTranslations();
    console.log('[i18n] Sistema listo ✓');

    // Conectar botones de idioma (data-lang)
    document.querySelectorAll('[data-lang]').forEach(btn => {
      btn.addEventListener('click', () => setLang(btn.getAttribute('data-lang')));
    });
  }

  window.i18n = {
    setLang,
    reapply,
    getCurrentLang: () => currentLang,
    t: resolve,
  };

  // Ejecutar cuando el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

function getTranslation(obj, path) {
    return path.split('.').reduce((o, i) => (o ? o[i] : null), obj);
}