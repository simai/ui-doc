// يظهر state الانتظار بالطريقة التي تجعلها الصحافة: الإجابة المضغوطة تحمل الدوار للزر. تجيب العينة على الشخص ولا يطبق أحد الإجابة ، لذلك يستمر في الانتظار.
const initialize = async () => {
  await customElements.whenDefined('sf-confirm');
  const confirm = document.querySelector('sf-confirm[data-specimen="pending"]');
  if (!confirm || confirm.dataset.exampleReady === 'true') return;
  confirm.dataset.exampleReady = 'true';
  confirm.confirm();
};

initialize();
