// 例では、実際のリクエストのない失敗状態が示されている。フレームはオリジンを持っていないため、ドキュメントサイトへのリクエストはコンソールでCORSエラーとなる。この場合の回答はシンプルな404である。
const realFetch = window.fetch.bind(window);
window.fetch = (input, init) => String(input).includes('/parts/missing/')
  ? Promise.resolve(new Response('', { status: 404, statusText: 'Not Found' }))
  : realFetch(input, init);
document.getElementById('part-missing').setAttribute('src', '/ja/parts/missing/');
