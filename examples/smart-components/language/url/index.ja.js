// 言語ごとのアドレスを持つサイト。最初のプルダウンは href="/{code}/" のパターンで、選択すると /en/ が開かれます。2つ目のプルダウンはパスの残り部分を保持し、Docaraサイトのように動作します。両方とも変更をキャンセルし、例のフレームは元の位置に留まり、開く先の場所を示します。

const PAGE = '/ja/docs/install/';

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  const pattern = document.querySelector('#language-url');
  const path = document.querySelector('#language-url-path');
  const status = document.querySelector('#language-url-status');
  if (!pattern || !path || !status || pattern.dataset.exampleReady === 'true') return;
  pattern.dataset.exampleReady = 'true';
  pattern.addEventListener('change', (event) => {
    event.preventDefault();
    status.textContent = `サイトは次のようになります ${event.detail.href}`;
  });
  path.addEventListener('change', (event) => {
    event.preventDefault();
    const rest = PAGE.replace(/^\/[^/]+\//u, '/');
    status.textContent = `ページから ${PAGE} サイトは次のようになります /${event.detail.value}${rest}`;
  });
};

initialize();
