// 카드는 실제 문서 페이지와 연결됩니다. 예제는 자체 라우터처럼 요청을 취소하여 현재 화면에 머뭅니다.
document.querySelectorAll('sf-pager').forEach((pager) => {
  if (pager.dataset.exampleReady === 'true') return;
  pager.dataset.exampleReady = 'true';
  pager.addEventListener('sf-pager-navigate', (event) => event.preventDefault());
});
