// 호스트가 step()으로 단계를 갱신하고 chunk()로 로그를 추가하며 취소, 다시 시도, 숨기기를 처리합니다. 이 예제는 타이머로 사이트 생성 작업을 모의 실행합니다.
const STEPS = [
  {id: 'dns', title: '사이트 주소', state: 'waiting'},
  {id: 'files', title: '사이트 파일', state: 'waiting'},
  {id: 'db', title: '데이터베이스', state: 'waiting'},
  {id: 'ssl', title: '인증서', state: 'waiting'},
];
const OUTPUT = {dns: 'DNS: 정상', files: '파일 120개 복사 완료', db: '테이블 생성 완료', ssl: '인증서 발급 완료'};

const initialize = async () => {
  await customElements.whenDefined('sf-progress-run');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const run = document.querySelector('#run-overview');
  let timer = null;
  const start = () => {
    clearTimeout(timer);
    run.steps = STEPS.map((step) => ({...step}));
    run.setAttribute('run-state', 'auto');
    run.removeAttribute('result-text');
    run.clear();
    run.chunk({text: '$ create-site shop\n'});
    let index = 0;
    const next = () => {
      if (index > 0) {
        const done = STEPS[index - 1].id;
        run.step({id: done, state: 'done', duration: 900});
        run.chunk({text: `${OUTPUT[done]}\n`});
      }
      if (index === STEPS.length) {
        run.setAttribute('result-text', '사이트를 만들었습니다');
        return;
      }
      run.step({id: STEPS[index].id, state: 'running', started: new Date().toISOString()});
      index += 1;
      timer = setTimeout(next, 900);
    };
    next();
  };
  run.addEventListener('sf-progress-run-cancel', (event) => {
    docara.example.log('sf-progress-run-cancel', event.detail);
    clearTimeout(timer);
    run.setAttribute('run-state', 'cancelled');
  });
  run.addEventListener('sf-progress-run-retry', (event) => {
    docara.example.log('sf-progress-run-retry', event.detail);
    start();
  });
  run.addEventListener('sf-progress-run-close', (event) => {
    event.preventDefault();
    docara.example.log('sf-progress-run-close', event.detail);
    start();
  });
  start();
};

initialize();
