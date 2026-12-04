const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form']);
  // Avec apply="instant", chaque changement est appliqué immédiatement et émet un événement pour le champ.
  document.querySelector('#form-block').addEventListener('sf-form-change', (event) => {
    console.log(`Champ ${event.detail.key}:`, event.detail.value);
  });
};

start();
