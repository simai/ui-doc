const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('CountryCode', () => {
  const field = document.querySelector('input[name="phone"]');
  const state = document.querySelector('#country-code-state');

  document.querySelectorAll('[data-iso2]:not(.sf-country-code)').forEach((button) => {
    button.addEventListener('click', () => SF.CountryCode.setState(field, {iso2: button.dataset.iso2}));
  });

  // 국가를 바꾸면 값이 갱신되고 input과 change 이벤트가 발생합니다.
  field.addEventListener('change', () => {
    state.textContent = `값: ${field.value}`;
  });
}));
