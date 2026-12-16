// 이 프레임에는 출처가 없어 문서 사이트에 요청하면 콘솔에 CORS 오류가 발생합니다. 실제 요청 대신 간단한 404 응답으로 실패 상태를 표시합니다.
const realFetch = window.fetch.bind(window);
window.fetch = (input, init) => String(input).includes('/parts/missing/')
  ? Promise.resolve(new Response('', { status: 404, statusText: 'Not Found' }))
  : realFetch(input, init);
document.getElementById('part-missing').setAttribute('src', '/ru/parts/missing/');
