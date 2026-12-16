const initialize = async () => {
  await customElements.whenDefined('sf-tabs');
  const tabs = document.querySelector('#tabs-go-to');
  const state = document.querySelector('#tabs-go-to-state');
  if (!tabs || tabs.dataset.exampleReady === 'true') return;
  tabs.dataset.exampleReady = 'true';

  // 사용자가 탭을 바꾸면 핸들러가 새 탭 번호를 받습니다.
  tabs.onTabChange((current) => { state.textContent = `사람이 탭을 열었습니다. ${current}`; });
  // goTo()는 결과를 반환하며 이벤트를 보내지 않습니다.
  document.querySelector('#tabs-go-to-history').addEventListener('click', () => {
    const {outcome, reason} = tabs.goTo(2);
    state.textContent = `goTo(2): ${outcome}${reason ? `, ${reason}` : ''}`;
  });
};

initialize();
