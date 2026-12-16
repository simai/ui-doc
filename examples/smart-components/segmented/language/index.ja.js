// ヘッダー内のセグメント付きスイッチで2言語を表示：両方の言語が表示され、1回のタップで言語が切り替わる。ここではスイッチがヘッダーのメニューを再ラベル化し、例のルート要素にlangを設定する。ルートはドキュメントフレーム内に存在する。
const words = {
  ja: {catalog: 'カタログ', pricing: '価格', contacts: '連絡先'},
  en: {catalog: 'Catalog', pricing: 'Pricing', contacts: 'Contacts'},
};

const initialize = async () => {
  const root = document.querySelector('[data-solution-language="segmented"]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await customElements.whenDefined('sf-segmented');
  const group = root.querySelector('sf-segmented');
  const switchLanguage = (code) => {
    SF.language.use(code);
    document.documentElement.lang = code;
    root.lang = code;
    root.querySelectorAll('[data-i18n]').forEach((link) => {
      link.textContent = words[code][link.dataset.i18n];
    });
    docara.example.log('言語', SF.language.current());
  };
  root.querySelectorAll('a').forEach((link) => link.addEventListener('click', (event) => event.preventDefault()));
  group.addEventListener('change', () => switchLanguage(group.value));
  switchLanguage(group.value || 'ja');
};

initialize();
