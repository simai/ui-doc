// href가 있으면 버튼은 <a>를 렌더링합니다. 이 예제에서는 프레임을 이동하지 않고 목적지만 표시합니다. ftp: 항목은 <button>으로 유지됩니다.
const initialize = async () => {
  await customElements.whenDefined('sf-button');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('click', (event) => {
    const host = event.target.closest('sf-button');
    if (!host) return;
    const link = event.target.closest('a[href]');
    if (link) {
      event.preventDefault();
      docara.example.log('<a>', link.getAttribute('href'));
    } else {
      docara.example.log('<button>', '링크 없음: 다이어그램 ftp: 적합하지 않아요.');
    }
  });
};

initialize();
