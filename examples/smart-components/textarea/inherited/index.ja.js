// 継承されたテキストは、フィールドが自らの値を持っていないときのみ表示されます。キャンセル可能な sf-field-reset により、リセットボタンはその値に戻します。
const initialize = async () => {
  await customElements.whenDefined('sf-input-textarea');
  const field = document.querySelector('sf-input-textarea[name="signature"]');
  if (!field || field.dataset.exampleReady === 'true') return;
  field.dataset.exampleReady = 'true';
  field.addEventListener('change', () => docara.example.log('change', {value: field.value}));
  field.addEventListener('sf-field-reset', (event) => docara.example.log('sf-field-reset', event.detail));
};

initialize();
