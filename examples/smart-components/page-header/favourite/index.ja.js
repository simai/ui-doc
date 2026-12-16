// スターは「サーバー」が保存した内容だけを表示します。ページはトグルをキャンセルし、回答を待ち、その時点でスター自体を設定します。ここではサーバーは「pause」です。
const saveFavourite = (on) => new Promise((resolve) => setTimeout(() => resolve(on), 500));

const initialize = async () => {
  await customElements.whenDefined('sf-header-page');
  const header = document.querySelector('#page-header-favourite');
  const state = document.querySelector('#page-header-favourite-state');
  if (!header || header.dataset.exampleReady === 'true') return;
  header.dataset.exampleReady = 'true';

  header.addEventListener('sf-header-page-toggle', async (event) => {
    event.preventDefault();
    state.textContent = '保存します…';
    const saved = await saveFavourite(event.detail.on);
    header.setAttribute('star', saved ? 'on' : 'off');
    state.textContent = saved ? 'サーバーが保存しました：お気に入りページ。' : 'サーバーが保存しました：ページがお気に入りから削除されました。';
  });
};

initialize();
