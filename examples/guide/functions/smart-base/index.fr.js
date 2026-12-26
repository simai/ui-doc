// Charger la base sur une page sans composant intelligent, puis vérifier sa disponibilité.
const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  log('avant l’appel', {'SF.smart': SF.smart ? 'présent' : 'absent'});
  document.getElementById('smart-base-load').addEventListener('click', async () => {
    const smart = await SF.loadSmartBase();
    const ready = await SF.smartBaseReady;
    log('SF.loadSmartBase', {members: Object.keys(smart ?? {}), 'même objet': smart === ready && smart === SF.smart});
  });
};

start();
