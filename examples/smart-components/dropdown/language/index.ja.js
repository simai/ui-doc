// 設定ページでは言語はフォームフィールドとして表示され、検索可能なドロップダウンメニューで複数の言語が選択可能。ページは選択された言語を保存し、その場で適用します。
const initialize = async () => {
  const root = document.querySelector('[data-solution-language="dropdown"]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await customElements.whenDefined('sf-dropdown');
  const picker = root.querySelector('sf-dropdown');
  const result = root.querySelector('[data-language-result]');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker || !picker.value) return;
    SF.language.use(picker.value);
    root.lang = picker.value;
    result.textContent = `ページの言語: ${SF.language.current()} (${picker.triggerText})`;
  });
};

initialize();
