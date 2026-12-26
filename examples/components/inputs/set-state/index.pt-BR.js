const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Inputs', () => {
  const field = document.querySelector('input[name="email"]');
  const hint = 'O convite será enviado para este endereço';

  // A página valida o valor. O componente apenas exibe o estado.
  const check = () => {
    const personal = /@(gmail|mail|yandex)\./.test(field.value);
    SF.Input.setState(field, personal
      ? {invalid: true, errorMessage: 'Informe seu e-mail corporativo'}
      : {invalid: false, errorMessage: hint});
  };

  document.querySelector('#inputs-check').addEventListener('click', check);
  // A mudança no código gera o mesmo evento input que a digitação.
  document.querySelector('#inputs-fix').addEventListener('click', () => {
    SF.Input.setState(field, {value: 'ivan@company.ru'});
    check();
  });
}));
