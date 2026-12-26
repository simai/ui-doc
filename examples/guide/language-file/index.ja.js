// A language file in the shape of the standard. German is not built into the
// components: the page registers the file's words. A word the file leaves
// out (the pagination's 「of 12」) is said in English, the fallback language.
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

  // このデモで使う日本語の文言を登録します。
  SF.language.registerAll('ja', {
    'sf-pagination': {
      'aria-label': 'ページ送り', 'pages-label': 'ページ：', 'total-label': '合計：',
      'range': '{from}～{to}件（全{total}件）', 'page-size-text': '1ページに{size}件',
      'page-field-label': 'ページ：', 'first-label': '最初のページ', 'previous-label': '前のページ',
      'next-label': '次のページ', 'last-label': '最後のページ',
    },
    'sf-empty-state': {'nothing-found-title': '見つかりませんでした'},
    'sf-tag': {remove: '削除'},
  });

  // One call registers the whole file: words by component, then by key.
  SF.language.registerAll(pack.lang, pack.words);

  const result = root.querySelector('[data-language-file-result]');
  const choice = root.querySelector('[data-language-choice]');
  const oneWord = root.querySelector('[data-one-word]');
  const report = () => {
    const names = ['Nächste Seite', 'Weiter', 'Next page', '次のページ'];
    const next = [...root.querySelectorAll('sf-pagination [aria-label]')].find((node) => names.includes(node.getAttribute('aria-label')));
    result.textContent = `言語: ${SF.language.current(root)} · 次のページのボタン名 「${next?.getAttribute('aria-label') ?? '—'}」`;
  };

  const switchLanguage = (code) => {
    SF.language.use(code);
    // In the documentation frame the example's root carries the language too;
    // on a page of your own <html lang> is enough.
    root.lang = code;
    requestAnimationFrame(() => requestAnimationFrame(report));
  };

  choice.addEventListener('change', () => switchLanguage(choice.value));
  // One word over the file: a later registration wins, null takes it back.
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
