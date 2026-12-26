// 더 보기 버튼은 sf-list-timeline-load-more를 보냅니다. 호스트는 loading을 설정하고 다음 페이지를 items에 추가하며 남은 페이지가 없으면 has-more를 해제합니다. 제목 링크의 sf-list-timeline-navigate 요청은 이 예제에서 취소합니다.
const OLDER = [
  {id: 'php', time: '2026-10-20T15:30:00+03:00', icon: 'tune', title: 'PHP 8.3 사이트에 적용됨', actor: '안나'},
  {id: 'server', time: '2026-10-19T09:00:00+03:00', status: 'success', title: '서버가 패널에 연결됨', actor: '설치 프로그램'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list-timeline');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const timeline = document.querySelector('#timeline-overview');
  timeline.addEventListener('sf-list-timeline-navigate', (event) => {
    event.preventDefault();
    docara.example.log('sf-list-timeline-navigate', event.detail);
  });
  timeline.addEventListener('sf-list-timeline-load-more', (event) => {
    docara.example.log('sf-list-timeline-load-more', event.detail);
    timeline.loading = true;
    setTimeout(() => {
      timeline.items = [...timeline.items, ...OLDER];
      timeline.loading = false;
      timeline.hasMore = false;
    }, 800);
  });
};

initialize();
