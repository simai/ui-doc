// 閲覧したセクションを順に記録します。アクセス解析に送信できる情報の例です。
const read = [];
const analytics = {track: (name, id) => read.push(id)};

const initialize = async () => {
  await customElements.whenDefined('sf-contents');
  const contents = document.querySelector('#contents-change');
  const state = document.querySelector('#contents-change-state');
  if (!contents || contents.dataset.exampleReady === 'true') return;
  contents.dataset.exampleReady = 'true';

  contents.addEventListener('sf-contents-change', ({detail}) => {
    analytics.track('section', detail.id);
    state.textContent = `読まれたセクション: ${read.map((id) => document.getElementById(id)?.textContent).join(' → ')}`;
  });
};

initialize();
