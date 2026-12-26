const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form']);
  // apply="instant" übernimmt Änderungen sofort und sendet ein Ereignis je Feld.
  document.querySelector('#form-block').addEventListener('sf-form-change', (event) => {
    console.log(`Feld ${event.detail.key}:`, event.detail.value);
  });
};

start();
