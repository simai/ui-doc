const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('CountryCode', () => {
  const field = document.querySelector('input[name="phone"]');
  const state = document.querySelector('#country-code-state');

  document.querySelectorAll('[data-iso2]:not(.sf-country-code)').forEach((button) => {
    button.addEventListener('click', () => SF.CountryCode.setState(field, {iso2: button.dataset.iso2}));
  });

  // 国の変更に伴い値が更新され、input と change が発生します。
  field.addEventListener('change', () => {
    state.textContent = `値：${field.value}`;
  });
}));
