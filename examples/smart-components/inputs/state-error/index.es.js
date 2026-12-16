// La página establece el error y lo elimina: después de que la persona corrige la dirección y sale del campo, la comprobación pasa y no es válida.
const initialize = async () => {
  await customElements.whenDefined('sf-input');
  const email = document.querySelector('sf-input[name="email"]');
  if (!email || email.dataset.exampleReady === 'true') return;
  email.dataset.exampleReady = 'true';
  email.addEventListener('change', () => {
    const valid = email.getInputElement().checkValidity();
    email.toggleAttribute('invalid', !valid);
    if (valid) email.removeAttribute('error-message');
    else email.setAttribute('error-message', 'Introduce la dirección completa, por ejemplo ivanov@example.com');
    docara.example.log('change', {value: email.value, invalid: !valid});
  });
};

initialize();
