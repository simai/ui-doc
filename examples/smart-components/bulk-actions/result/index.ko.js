const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['bulk-actions']);
  const bar = document.querySelector('#bulk-run');

  bar.addEventListener('sf-bulk-actions-action', async (event) => {
    const {id, count} = event.detail;
    // 짧은 작업의 진행 상황을 막대에 표시합니다.
    for (let done = 1; done <= count; done += 1) {
      bar.progress({done, total: count});
      await wait(150);
    }
    // Failed items stay selected; the bar offers 자세히 보기 and 다시 시도.
    bar.result({id, ok: count - 2, failed: [
      {id: 'p3', text: '창고', reason: '홈페이지가 없습니다'},
      {id: 'p5', text: '블로그', reason: '섹션 접근 권한이 없습니다'},
    ]});
    bar.count = 2;
  });
  bar.addEventListener('sf-bulk-actions-clear', () => {
    bar.count = 12; // the example keeps its rows selected
  });
};

start();
