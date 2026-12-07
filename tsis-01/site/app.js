'use strict';

(() => {
  const supported = new Set(['kk', 'ru', 'en']);
  const textNodes = [...document.querySelectorAll('[data-i18n]')];
  const ariaNodes = [...document.querySelectorAll('[data-i18n-aria]')];
  const altNodes = [...document.querySelectorAll('[data-i18n-alt]')];
  const form = document.querySelector('#language-form');
  const select = document.querySelector('#language');
  const status = document.querySelector('#language-status');
  const description = document.querySelector('meta[name="description"]');
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');
  const english = Object.fromEntries(textNodes.map(node => [node.dataset.i18n, node.textContent]));
  ariaNodes.forEach(node => { english[node.dataset.i18nAria] = node.getAttribute('aria-label'); });
  altNodes.forEach(node => { english[node.dataset.i18nAlt] = node.getAttribute('alt'); });
  Object.assign(english, {
    metaTitle: document.title,
    metaDescription: description.content,
    loading: 'Loading the selected language…',
    applied: 'English applied. Your section has been preserved.',
    unsupported: 'Unsupported language. English is shown. Choose Kazakh, Russian or English.',
    unavailable: 'The translation could not be loaded. English and contact links remain available.'
  });
  const keys = Object.keys(english);
  const dictionaries = new Map([['en', english]]);
  let request = 0;
  // One 8-second deadline covers both the HTTP response and JSON decoding.
  const translationTimeoutMs = 8000;

  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    menu.setAttribute('aria-expanded', String(open));
  }

  document.documentElement.classList.add('enhanced');
  menu.hidden = false;
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });

  function isCompleteDictionary(dictionary) {
    return Boolean(dictionary && typeof dictionary === 'object'
      && keys.every(key => typeof dictionary[key] === 'string'));
  }

  function urlWithLanguage(language) {
    // Keep the deployment path, other query parameters and current section hash.
    const url = new URL(window.location.href);
    url.searchParams.set('lang', language);
    return url;
  }

  function render(dictionary, language, message) {
    textNodes.forEach(node => { node.textContent = dictionary[node.dataset.i18n]; });
    ariaNodes.forEach(node => { node.setAttribute('aria-label', dictionary[node.dataset.i18nAria]); });
    altNodes.forEach(node => { node.setAttribute('alt', dictionary[node.dataset.i18nAlt]); });
    document.title = dictionary.metaTitle;
    description.content = dictionary.metaDescription;
    document.documentElement.lang = language;
    select.value = language;
    status.textContent = dictionary[message];
    window.history.replaceState(null, '', urlWithLanguage(language));
  }

  async function loadDictionary(language) {
    let timeout;
    const deadline = new Promise((resolve, reject) => {
      timeout = setTimeout(() => reject(new Error('Translation timed out')), translationTimeoutMs);
    });
    try {
      const dictionary = await Promise.race([
        (async () => {
          const response = await fetch(`lang/${language}.json?v=photos-20261207`);
          if (!response.ok) throw new Error('Translation response unavailable');
          return response.json();
        })(),
        deadline
      ]);
      if (!isCompleteDictionary(dictionary)) throw new Error('Incomplete translation');
      return dictionary;
    } finally {
      // Also clear the deadline after rejection, invalid JSON or a stale request.
      clearTimeout(timeout);
    }
  }

  async function applyLanguage(language, announce = true) {
    const currentRequest = ++request;
    if (!supported.has(language)) {
      render(english, 'en', 'unsupported');
      form.setAttribute('aria-busy', 'false');
      return;
    }
    try {
      let dictionary = dictionaries.get(language);
      if (!dictionary) {
        const displayedDictionary = dictionaries.get(document.documentElement.lang) || english;
        status.textContent = displayedDictionary.loading;
        form.setAttribute('aria-busy', 'true');
        dictionary = await loadDictionary(language);
        dictionaries.set(language, dictionary);
      }
      if (currentRequest !== request) return;
      render(dictionary, language, announce ? 'applied' : 'ready');
    } catch {
      if (currentRequest !== request) return;
      render(english, 'en', 'unavailable');
    } finally {
      if (currentRequest === request) form.setAttribute('aria-busy', 'false');
    }
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    applyLanguage(select.value);
  });
  function readLocation() {
    const language = new URL(window.location.href).searchParams.get('lang');
    applyLanguage(language === null ? 'en' : language, false);
  }
  window.addEventListener('popstate', readLocation);
  readLocation();
})();
