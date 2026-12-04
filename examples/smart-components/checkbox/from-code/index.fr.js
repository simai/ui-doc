const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  const form = document.querySelector('#checkbox-from-code-form');
  const submit = document.querySelector('#checkbox-from-code-submit');
  if (form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';

  // Quand l’utilisateur coche la case, l’événement change active le bouton.
  const terms = await SF.createAsync('checkbox', {
    name: 'terms',
    value: 'accepted',
    label: 'J’accepte les conditions',
    onChange: (event) => submit.toggleAttribute('disabled', !event.target.checked),
  });
  form.prepend(terms);
  await terms.whenRendered();

  // setChecked() n’émet pas change. La page désactive donc elle-même le bouton.
  document.querySelector('#checkbox-from-code-reset').addEventListener('click', () => {
    terms.setChecked(false);
    submit.toggleAttribute('disabled', true);
  });
};

start();
