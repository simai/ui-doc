const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  const form = document.querySelector('#checkbox-from-code-form');
  const submit = document.querySelector('#checkbox-from-code-submit');
  if (form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';

  // Quando l’utente cambia la spunta, change aggiorna il pulsante.
  const terms = await SF.createAsync('checkbox', {
    name: 'terms',
    value: 'accepted',
    label: 'Accetto le condizioni.',
    onChange: (event) => submit.toggleAttribute('disabled', !event.target.checked),
  });
  form.prepend(terms);
  await terms.whenRendered();

  // setChecked() non emette change: la pagina aggiorna direttamente il pulsante.
  document.querySelector('#checkbox-from-code-reset').addEventListener('click', () => {
    terms.setChecked(false);
    submit.toggleAttribute('disabled', true);
  });
};

start();
