const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Inputs', () => {
  const field = document.querySelector('input[name="email"]');
  const hint = 'L’invito sarà inviato a questo indirizzo';

  // La pagina convalida il valore e il componente mostra lo stato.
  const check = () => {
    const personal = /@(gmail|libero|virgilio)\./.test(field.value);
    SF.Input.setState(field, personal
      ? {invalid: true, errorMessage: 'Inserisci l’e-mail di lavoro'}
      : {invalid: false, errorMessage: hint});
  };

  document.querySelector('#inputs-check').addEventListener('click', check);
  // Anche impostando il valore da codice, il campo riceve l’evento input.
  document.querySelector('#inputs-fix').addEventListener('click', () => {
    SF.Input.setState(field, {value: 'mario@example.it'});
    check();
  });
}));
