// 분석에 보낼 수 있는 예로 읽은 섹션을 순서대로 기록합니다.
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
    state.textContent = `읽은 부분: ${read.map((id) => document.getElementById(id)?.textContent).join(' → ')}`;
  });
};

initialize();
