const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['bulk-actions']);
  const bar = document.querySelector('#bulk-all');
  const said = document.querySelector('#bulk-all-said');

  // scope는 작업 범위를 지정합니다. 화면에 표시된 행 또는 필터에 일치하는 전체 행을 대상으로 합니다.
  bar.addEventListener('sf-bulk-actions-action', (event) => {
    const {id, scope, count} = event.detail;
    said.textContent = `작업 ${bar.actions.find(action => action.id === id)?.text ?? id}: ${scope === 'all' ? '필터 결과 전체' : '이 페이지의 선택 항목'}, ${count}.`;
    bar.result({id, ok: count, failed: []});
  });
  bar.addEventListener('sf-bulk-actions-clear', () => {
    bar.count = 12; // 예제는 현재 페이지의 선택을 유지합니다
  });
};

start();
