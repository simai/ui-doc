// 호스트는 sf-wizard-submit을 취소하고 단계를 running으로 표시한 뒤 작업 결과를 기록합니다. 첫 시도는 실패하고 재시도는 성공합니다.
const initialize = async () => {
  await customElements.whenDefined('sf-wizard');
  const wizard = document.querySelector('#wizard-import');
  if (!wizard || wizard.dataset.exampleReady === 'true') return;
  wizard.dataset.exampleReady = 'true';
  let attempts = 0;
  wizard.addEventListener('sf-wizard-submit', (event) => {
    docara.example.log('sf-wizard-submit', {step: event.detail.step, action: event.detail.action});
    if (event.detail.action !== 'run' && event.detail.action !== 'retry') return;
    event.preventDefault();
    const step = wizard.querySelector('sf-wizard-step[name="run"]');
    step.setAttribute('state', 'running');
    step.setAttribute('message', '연락처를 추가합니다.…');
    attempts += 1;
    setTimeout(() => {
      if (attempts === 1) {
        step.setAttribute('message', '서버가 응답하지 않았습니다. 다시 시도하세요.');
        step.setAttribute('state', 'error');
      } else {
        step.setAttribute('message', '추가되었습니다. 124 연락처.');
        step.setAttribute('state', 'done');
      }
    }, 1500);
  });
};

initialize();
