// الصفحة تحدد الخطأ وتزيله:  —  بدون حالة تظهر مرة أخرى ، الخيار يزيلها. تتحقق الصفحة من الصحافة نفسها ، كما يفعل معالج النموذج submit.
const initialize = async () => {
  await customElements.whenDefined('sf-dropdown');
  const status = document.querySelector('sf-dropdown[name="status"]');
  // sf-button يسلم البيانات * إلى زرها الخاص ، لذلك يتم قراءة السمة على أي منهما.
  const save = document.querySelector('[data-save]');
  if (!status || !save || status.dataset.exampleReady === 'true') return;
  status.dataset.exampleReady = 'true';
  save.addEventListener('click', () => {
    const empty = !status.value;
    status.setError({message: empty ? 'اختر حالة الطلب' : ''});
    docara.example.log('save', {value: status.value, invalid: empty});
  });
  status.addEventListener('change', () => {
    if (status.value) status.setError({message: ''});
    docara.example.log('change', {value: status.value});
  });
};

initialize();
