const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  const form = document.querySelector('#checkbox-from-code-form');
  const submit = document.querySelector('#checkbox-from-code-submit');
  if (form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';

  // Die Auswahl löst change aus und aktualisiert die Schaltfläche.
  const terms = await SF.createAsync('checkbox', {
    name: 'terms',
    value: 'accepted',
    label: 'Ich akzeptiere die Bedingungen',
    onChange: (event) => submit.toggleAttribute('disabled', !event.target.checked),
  });
  form.prepend(terms);
  await terms.whenRendered();

  // setChecked() löst kein change aus. Die Seite aktualisiert daher die Schaltfläche selbst.
  document.querySelector('#checkbox-from-code-reset').addEventListener('click', () => {
    terms.setChecked(false);
    submit.toggleAttribute('disabled', true);
  });
};

start();
