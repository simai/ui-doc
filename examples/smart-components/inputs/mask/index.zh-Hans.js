// 值使用掩码格式，例如 +86 138 0000 0000。
const initialize = async () => {
  await customElements.whenDefined('sf-input');
  const phone = document.querySelector('sf-input[name="phone"]');
  if (!phone || phone.dataset.exampleReady === 'true') return;
  phone.dataset.exampleReady = 'true';
  phone.addEventListener('change', () => docara.example.log('change', {value: phone.value}));
};

initialize();
