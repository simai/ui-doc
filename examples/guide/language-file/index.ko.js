// 이 예제에서 바꿀 독일어 문구를 등록합니다. 나머지 키는 Framework가 찾습니다.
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

  // 컴포넌트별·키별로 구성된 파일 전체를 등록합니다.
  SF.language.registerAll(pack.lang, pack.words);

  const result = root.querySelector('[data-language-file-result]');
  const choice = root.querySelector('[data-language-choice]');
  const oneWord = root.querySelector('[data-one-word]');
  const report = () => {
    const names = ['Nächste Seite', 'Weiter', 'Next page', '다음 페이지'];
    const next = [...root.querySelectorAll('sf-pagination [aria-label]')].find((node) => names.includes(node.getAttribute('aria-label')));
    result.textContent = `언어: ${SF.language.current(root)} · 다음 페이지 버튼 이름: ‘${next?.getAttribute('aria-label') ?? '—'}’`;
  };

  const switchLanguage = (code) => {
    SF.language.use(code);
    // 문서 프레임에서는 예제 루트에도 언어를 지정합니다. 일반 페이지에서는 <html lang>이면 충분합니다.
    root.lang = code;
    requestAnimationFrame(() => requestAnimationFrame(report));
  };

  choice.addEventListener('change', () => switchLanguage(choice.value));
  // 체크박스를 해제하면 파일에 있는 원래 버튼 이름을 다시 등록합니다.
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
