// Il pacchetto tedesco omette intenzionalmente alcune voci.
const pack = {
  schema: 'simai.language-pack',
  schema_version: 1,
  delivery: 'docs-example',
  lang: 'de',
  name: 'Deutsch',
  dir: 'ltr',
  status: 'draft',
  words: {
    'sf-empty-state': {
      'nothing-found-title': 'Nichts gefunden',
    },
    'sf-pagination': {
      'aria-label': 'Ergebnisseiten',
      'range': '{from}–{to} von {total}',
      'page-size-text': '{size} pro Seite',
      'page-field-label': 'Seite:',
      'first-label': 'Erste Seite',
      'previous-label': 'Vorherige Seite',
      'next-label': 'Nächste Seite',
      'last-label': 'Letzte Seite',
    },
  },
};

const initializeLanguageFile = async () => {
  const root = document.querySelector('[data-language-file-demo]');
  if (!root || root.dataset.exampleReady === 'true') return;
  await Promise.all(['sf-segmented', 'sf-empty-state', 'sf-pagination', 'sf-checkbox'].map((tag) => customElements.whenDefined(tag)));
  root.dataset.exampleReady = 'true';

  SF.language.registerAll('it', {
    'sf-pagination': {
      'aria-label': 'Pagine dei risultati',
      'first-label': 'Prima pagina',
      'last-label': 'Ultima pagina',
      'next-label': 'Pagina successiva',
      'previous-label': 'Pagina precedente',
      'next-text': 'Avanti',
      'previous-text': 'Indietro',
      'of-pages': '{page} di {count}',
      'page-field-label': 'Pagina:',
      'page-label': 'Pagina',
      'page-size-label': 'Per pagina:',
      'page-size-text': '{size} per pagina',
      'pages-label': 'Pagine:',
      'range': '{from}–{to} di {total}',
      'title-page': 'Pagina {page}',
      'total-label': 'Totale:',
    },
    'sf-empty-state': {'nothing-found-title': 'Nessun risultato'},
  });
  SF.language.registerAll(pack.lang, pack.words);

  const result = root.querySelector('[data-language-file-result]');
  const choice = root.querySelector('[data-language-choice]');
  const oneWord = root.querySelector('[data-one-word]');
  const report = () => {
    const names = ['Nächste Seite', 'Weiter', 'Next page', 'Pagina successiva'];
    const next = [...root.querySelectorAll('sf-pagination [aria-label]')].find((node) => names.includes(node.getAttribute('aria-label')));
    result.textContent = `Lingua: ${root.lang} · nome del pulsante per la pagina successiva: «${next?.getAttribute('aria-label') ?? '—'}»`;
  };

  new MutationObserver(report).observe(root.querySelector('sf-pagination'), {subtree: true, childList: true, attributes: true, attributeFilter: ['aria-label']});

  const switchLanguage = (code) => {
    SF.language.use(code);
    root.lang = code;
    requestAnimationFrame(() => requestAnimationFrame(report));
  };

  choice.addEventListener('change', () => switchLanguage(choice.value));
  oneWord.addEventListener('change', () => {
    SF.language.register('sf-pagination', 'de', {'next-label': oneWord.checked ? 'Weiter' : pack.words['sf-pagination']['next-label']});
    requestAnimationFrame(() => requestAnimationFrame(report));
  });
  switchLanguage(choice.value || 'de');
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeLanguageFile, {once: true});
} else {
  initializeLanguageFile();
}
