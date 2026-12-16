const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const items = [
  {src: 'assets/place-01-16x9-label.svg', alt: '丘と、谷間を照らす太陽', caption: '敷地のプラン'},
  {src: 'assets/place-02-16x9-label.svg', alt: '丘のふもとの街並み', caption: 'ファサード'},
  {src: 'assets/place-03-16x9-label.svg', alt: '丘に囲まれた湖', caption: '湖の景色'},
];

const start = async () => {
  const SF = await sfReady();
  const state = document.querySelector('#gallery-viewer-state');
  document.querySelector('#gallery-viewer-files').addEventListener('click', async (event) => {
    const link = event.target.closest('a[data-index]');
    if (!link) return;
    event.preventDefault();
    // ビューアーのスクリプトはギャラリーに含まれます。先にローダーで読み込みます。
    await SF.Loader.ensure(['sf-gallery']);
    const viewer = SF.Gallery.view(items, {start: Number(link.dataset.index), opener: link});
    state.textContent = `表示中： ${viewer.current} / ${viewer.total}`;
  });
};

start();
