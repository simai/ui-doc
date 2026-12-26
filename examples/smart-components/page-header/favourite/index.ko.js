// 즐겨찾기 별은 서버가 저장한 상태만 표시합니다. 페이지는 기본 전환을 취소하고 응답을 기다려 직접 star를 설정합니다. 여기서는 지연으로 서버를 대신합니다.
const saveFavourite = (on) => new Promise((resolve) => setTimeout(() => resolve(on), 500));

const initialize = async () => {
  await customElements.whenDefined('sf-header-page');
  const header = document.querySelector('#page-header-favourite');
  const state = document.querySelector('#page-header-favourite-state');
  if (!header || header.dataset.exampleReady === 'true') return;
  header.dataset.exampleReady = 'true';

  header.addEventListener('sf-header-page-toggle', async (event) => {
    event.preventDefault();
    state.textContent = '저장 중…';
    const saved = await saveFavourite(event.detail.on);
    header.setAttribute('star', saved ? 'on' : 'off');
    state.textContent = saved ? '저장되었습니다. 페이지를 즐겨찾기에 추가했습니다.' : '저장되었습니다. 페이지를 즐겨찾기에서 제거했습니다.';
  });
};

initialize();
