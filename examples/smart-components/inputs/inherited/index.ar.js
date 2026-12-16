// حتى يكون للحقل value من تلقاء نفسه ، فإنه يظهر واحد موروثة ؛ يعود زر reset إليه ويرسل sf-field-reset القابل للإلغاء أولاً.
const initialize = async () => {
  await customElements.whenDefined('sf-input');
  const field = document.querySelector('sf-input[name="sender"]');
  if (!field || field.dataset.exampleReady === 'true') return;
  field.dataset.exampleReady = 'true';
  field.addEventListener('change', () => docara.example.log('change', {value: field.value}));
  field.addEventListener('sf-field-reset', (event) => docara.example.log('sf-field-reset', event.detail));
};

initialize();
