const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// スマート要素のないページで SF.loadSmartBase を呼び、続けて SF.smartBaseReady を待ちます。
const start = async () => {
  const SF = await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  log('呼び出し前', {'SF.smart': SF.smart ? 'あり' : 'なし'});
  document.getElementById('smart-base-load').addEventListener('click', async () => {
    const smart = await SF.loadSmartBase();
    const ready = await SF.smartBaseReady;
    log('SF.loadSmartBase', {members: Object.keys(smart ?? {}), '同じオブジェクト': smart === ready && smart === SF.smart});
  });
};

start();
