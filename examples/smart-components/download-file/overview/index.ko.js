// 처음 두 파일은 링크를 통해 내려받습니다. 세 번째 파일은 요청을 받아 준비한 뒤
// 크기와 href를 지정하고 ready 상태로 바꾸면 한 번 다운로드됩니다.
const initialize = async () => {
  await customElements.whenDefined('sf-file-download');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const act = document.querySelector('#download-file-act');
  document.addEventListener('sf-file-download-download', (event) => {
    docara.example.log('sf-file-download-download', event.detail);
    if (event.target.closest('sf-file-download') !== act || act.getAttribute('href')) return;
    event.preventDefault();
    act.setAttribute('state', 'preparing');
    setTimeout(() => {
      const text = '날짜;문서;금액, RUB\n2026-11-01;청구서 1042;440000\n2026-11-05;결제;440000\n';
      const file = new Blob([text], {type: 'text/csv;charset=utf-8'});
      // 생성한 파일 크기를 전달하면 크기 조회 요청을 생략합니다.
      act.setAttribute('file-size', `${file.size} B`);
      act.setAttribute('href', URL.createObjectURL(file));
      act.setAttribute('state', 'ready');
    }, 1200);
  });
};

initialize();
