// يفتح الزر اللوحة ؛ يتم إجراء تدريبات اختيار ، يتحول التبديل في صفه. يسرد log الطلب (change) والحقيقة (تغير).

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
