const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// 페이지에 선언된 세트와 선언되지 않은 세트를 각각 요청합니다.
const ask = async (name) => {
  try {
    const exports = await window.SF.package(name);
    log(`SF.package('${name}')`, {exports: Object.keys(exports ?? {})});
  } catch (error) {
    log(`SF.package('${name}')`, {error: error.message});
  }
};
const start = async () => {
  await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.getElementById('package-pro').addEventListener('click', () => ask('pro'));
  document.getElementById('package-chart').addEventListener('click', () => ask('chart'));
};

start();
