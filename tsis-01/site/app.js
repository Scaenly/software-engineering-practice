'use strict';

(() => {
  const supported = new Set(['kk', 'ru', 'en']);
  const textNodes = [...document.querySelectorAll('[data-i18n]')];
  const ariaNodes = [...document.querySelectorAll('[data-i18n-aria]')];
  const form = document.querySelector('#language-form');
  const select = document.querySelector('#language');
  const status = document.querySelector('#language-status');
  const description = document.querySelector('meta[name="description"]');
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');
  const english = Object.fromEntries(textNodes.map(node => [node.dataset.i18n, node.textContent]));
  ariaNodes.forEach(node => { english[node.dataset.i18nAria] = node.getAttribute('aria-label'); });
  Object.assign(english, {
    metaTitle: document.title,
    metaDescription: description.content,
    applied: 'English applied. Your section has been preserved.',
    unsupported: 'Unsupported language. English is shown. Choose Kazakh, Russian or English.',
    unavailable: 'The translation could not be loaded. English and contact links remain available.'
  });
  const keys = Object.keys(english);
  const dictionaries = new Map([['en', english]]);
  let request = 0;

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

  function render(dictionary, language, message) {
    textNodes.forEach(node => { node.textContent = dictionary[node.dataset.i18n]; });
    ariaNodes.forEach(node => { node.setAttribute('aria-label', dictionary[node.dataset.i18nAria]); });
    document.title = dictionary.metaTitle;
    description.content = dictionary.metaDescription;
    document.documentElement.lang = language;
    select.value = language;
    status.textContent = dictionary[message];
    // URL state only: keep the deployment path, other query parameters and section hash.
    const url = new URL(window.location.href);
    url.searchParams.set('lang', language);
    window.history.replaceState(null, '', url);
  }

  async function applyLanguage(language, announce = true) {
    const currentRequest = ++request;
    if (!supported.has(language)) {
      render(english, 'en', 'unsupported');
      return;
    }
    try {
      let dictionary = dictionaries.get(language);
      if (!dictionary) {
        const response = await fetch(`lang/${language}.json`);
        if (!response.ok) throw new Error('Translation response unavailable');
        dictionary = await response.json();
        if (!dictionary || typeof dictionary !== 'object' || keys.some(key => typeof dictionary[key] !== 'string')) {
          throw new Error('Incomplete translation');
        }
        dictionaries.set(language, dictionary);
      }
      if (currentRequest !== request) return;
      render(dictionary, language, announce ? 'applied' : 'ready');
    } catch {
      if (currentRequest !== request) return;
      render(english, 'en', 'unavailable');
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
