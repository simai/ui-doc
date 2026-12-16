const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('CountryCode', () => {
  const field = document.querySelector('input[name="phone"]');
  const state = document.querySelector('#country-code-state');

  document.querySelectorAll('[data-iso2]:not(.sf-country-code)').forEach((button) => {
    button.addEventListener('click', () => SF.CountryCode.setState(field, {iso2: button.dataset.iso2}));
  });

  // Le changement de pays met à jour la valeur et déclenche input et change.
  field.addEventListener('change', () => {
    state.textContent = `Valeur : ${field.value}`;
  });
}));
