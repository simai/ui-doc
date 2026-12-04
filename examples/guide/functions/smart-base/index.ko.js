const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// 스마트 요소 없이 공통 기반을 불러온 뒤 두 호출의 결과를 비교합니다.
const start = async () => {
  const SF = await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  log('호출 전', {'SF.smart': SF.smart ? '있음' : '없음'});
  document.getElementById('smart-base-load').addEventListener('click', async () => {
    const smart = await SF.loadSmartBase();
    const ready = await SF.smartBaseReady;
    log('SF.loadSmartBase', {멤버: Object.keys(smart ?? {}), '같은 객체': smart === ready && smart === SF.smart});
  });
};

start();
