// chunk()로 출력을 추가합니다. 마지막 줄을 보고 있을 때만 새 줄을 따라갑니다. 다운로드 요청은 취소한 뒤 자체 파일을 제공할 수 있으며 toggle 이벤트는 패널의 열림 상태를 알립니다.
const initialize = async () => {
  await customElements.whenDefined('sf-progress-run');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const run = document.querySelector('#run-output');
  run.addEventListener('sf-progress-run-toggle', (event) => docara.example.log('sf-progress-run-toggle', event.detail));
  run.addEventListener('sf-progress-run-download', (event) => {
    event.preventDefault();
    docara.example.log('sf-progress-run-download', event.detail);
  });
  let count = 0;
  const timer = setInterval(() => {
    count += 1;
    run.chunk({text: `파일 ${count * 40}개 압축 완료\n`});
    if (count === 30) clearInterval(timer);
  }, 600);
};

initialize();
