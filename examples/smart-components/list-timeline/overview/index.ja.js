// «もっと表示» は sf-list-timeline-load-more を呼び出します。ホストは読み込み中を設定し、次のページを items に追加し、存在しない場合は has-more をクリアします。タイトルリンクは sf-list-timeline-navigate を最初に呼び出しますが、ここではキャンセルされます。
const OLDER = [
  {id: 'php', time: '2026-10-20T15:30:00+03:00', icon: 'tune', title: 'PHP 8.3 サイト用に有効です', actor: '花'},
  {id: 'server', time: '2026-10-19T09:00:00+03:00', status: 'success', title: 'サーバーはパネルに接続されています', actor: 'インストーラー'},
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
