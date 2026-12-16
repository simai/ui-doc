// 値が自身の値を持たない間は、継承された値を表示します。リセットボタンはその値に戻し、キャンセル可能な sf-field-reset を最初に送信します。
const initialize = async () => {
  await customElements.whenDefined('sf-input');
  const field = document.querySelector('sf-input[name="sender"]');
  if (!field || field.dataset.exampleReady === 'true') return;
  field.dataset.exampleReady = 'true';
  field.addEventListener('change', () => docara.example.log('change', {value: field.value}));
  field.addEventListener('sf-field-reset', (event) => docara.example.log('sf-field-reset', event.detail));
};

initialize();
