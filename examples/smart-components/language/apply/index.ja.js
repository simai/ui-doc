// apply="page"（デフォルト）において、この例のフレーム内では選択により SF.language.use が呼び出され、フレームの <html> 要素に lang および dir を設定します。その結果、以下に表示されるページネーションは選択された言語で表示されます。一方、フレームの周辺にあるドキュメントページは自らの言語を維持します。

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  const picker = document.querySelector('#language-apply');
  const root = document.querySelector('#language-apply-root');
  if (!picker || !root || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  const html = document.documentElement;
  const show = () => {
    root.textContent = `<html lang="${html.getAttribute('lang') ?? ''}" dir="${html.getAttribute('dir') ?? 'ltr'}">`;
  };
  new MutationObserver(show).observe(html, {attributes: true, attributeFilter: ['lang', 'dir']});
  show();
};

initialize();
