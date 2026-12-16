// Mantieni visibili i valori durante il salvataggio e poi mostra «Salvato alle HH:MM». Le preferenze
// di visualizzazione si applicano subito (C176). Password e disconnessione hanno comandi propri. La
// disconnessione richiede conferma nella riga (C166, punto 4).
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form', 'button']);
  const form = document.querySelector('#profile-form');
  const look = document.querySelector('#profile-look-form');
  const lookState = document.querySelector('#profile-look-state');

  form.addEventListener('sf-form-submit', async (event) => {
    event.preventDefault();
    form.busy = true;
    await sleep(600);
    form.saved();
    docara.example.log('saved', event.detail.value);
  });
  look.addEventListener('sf-form-change', (event) => {
    lookState.textContent = 'Applicato.';
    docara.example.log('look', event.detail);
  });
  document.querySelector('#profile-password').addEventListener('click', () => docara.example.log('password', {}));
  const out = document.querySelector('#profile-sign-out');
  out.addEventListener('click', () => {
    const row = document.querySelector('#profile-sessions-row');
    if (row.querySelector('sf-confirm')) return;
    const ask = document.createElement('sf-confirm');
    ask.setAttribute('appearance', 'inline');
    ask.setAttribute('status', 'danger');
    ask.setAttribute('question', 'Esci dagli altri due dispositivi? Dovrai accedere di nuovo su entrambi.');
    ask.setAttribute('accept-text', 'Esci');
    ask.setAttribute('decline-text', 'Annulla');
    row.append(ask);
    ask.addEventListener('sf-confirm-answer', (answer) => {
      docara.example.log('sign-out', {accepted: Boolean(answer.detail?.accepted)});
      setTimeout(() => ask.remove(), 300);
    });
  });
};

start();
