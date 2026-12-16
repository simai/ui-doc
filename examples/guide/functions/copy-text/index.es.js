const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// SF.copyText indica cómo se copió el texto o por qué no se pudo copiar.
const start = async () => {
  const SF = await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.getElementById('copy-text-run').addEventListener('click', async () => {
    const text = document.getElementById('copy-text-value').textContent;
    try {
      log('SF.copyText', {text, how: await SF.copyText(text)});
    } catch (error) {
      log('SF.copyText', {text, error: error.name === 'Error' ? error.message : error.name});
    }
  });
};

start();
