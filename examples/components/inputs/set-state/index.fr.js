const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Inputs', () => {
  const field = document.querySelector('input[name="email"]');
  const hint = 'Nous enverrons l’invitation à cette adresse';

  // La page vérifie la valeur, le composant affiche l’état correspondant.
  const check = () => {
    const personal = /@(gmail|mail|yandex)\./.test(field.value);
    SF.Input.setState(field, personal
      ? {invalid: true, errorMessage: 'Saisissez votre adresse e-mail professionnelle'}
      : {invalid: false, errorMessage: hint});
  };

  document.querySelector('#inputs-check').addEventListener('click', check);
  // Une modification de value par script déclenche input sur le champ comme une saisie clavier.
  document.querySelector('#inputs-fix').addEventListener('click', () => {
    SF.Input.setState(field, {value: 'ivan@company.ru'});
    check();
  });
}));
