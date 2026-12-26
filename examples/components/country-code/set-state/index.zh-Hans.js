const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('CountryCode', () => {
  const field = document.querySelector('input[name="phone"]');
  const state = document.querySelector('#country-code-state');

  document.querySelectorAll('[data-iso2]:not(.sf-country-code)').forEach((button) => {
    button.addEventListener('click', () => SF.CountryCode.setState(field, {iso2: button.dataset.iso2}));
  });

  // 切换国家或地区会更新号码，并触发 input 和 change 事件。
  field.addEventListener('change', () => {
    state.textContent = `当前值：${field.value}`;
  });
}));
