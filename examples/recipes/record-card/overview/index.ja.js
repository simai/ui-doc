// 記録ページ：ヘッダーにはパスが表示され、1つのリンクと「⋯」が並びます。事実カードの編集は1つのセクションとして表示されます。履歴は、広い画面の横に、狭い画面の下に配置されます。
const initialize = async () => {
  await Promise.all(['sf-menu-context', 'sf-button-icon'].map((tag) => customElements.whenDefined(tag)));
  const anchor = document.querySelector('#record-more');
  const menu = document.querySelector('#record-menu');
  if (!menu || menu.dataset.exampleReady === 'true') return;
  menu.dataset.exampleReady = 'true';
  menu.entries = [
    {id: 'copy', text: 'アドレスをコピー', icon: 'content_copy'},
    {id: 'stop', text: '止める', icon: 'pause_circle'},
    {type: 'separator'},
    {id: 'delete', text: 'サイト削除', icon: 'delete', danger: true},
  ];
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    docara.example.log('sf-menu-context-select', {id: event.detail.id});
  });
};

initialize();
