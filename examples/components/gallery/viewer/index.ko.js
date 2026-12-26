const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const items = [
  {src: 'assets/place-01-16x9-label.svg', alt: '계곡 위의 언덕과 해', caption: '부지 도면'},
  {src: 'assets/place-02-16x9-label.svg', alt: '언덕 기슭의 도시', caption: '건물 외벽'},
  {src: 'assets/place-03-16x9-label.svg', alt: '언덕 사이의 호수', caption: '호수 전망'},
];

const start = async () => {
  const SF = await sfReady();
  const state = document.querySelector('#gallery-viewer-state');
  document.querySelector('#gallery-viewer-files').addEventListener('click', async (event) => {
    const link = event.target.closest('a[data-index]');
    if (!link) return;
    event.preventDefault();
    // 뷰어 스크립트는 갤러리와 함께 제공되므로 먼저 로더로 갤러리를 불러옵니다.
    await SF.Loader.ensure(['sf-gallery']);
    const viewer = SF.Gallery.view(items, {start: Number(link.dataset.index), opener: link});
    state.textContent = `뷰어 열림: ${viewer.current} 중 ${viewer.total}`;
  });
};

start();
