// الصفحة تلعب المضيف: يحتفظ ملفات التعريف والأجوبة على كل طلب مع قائمة جديدة، كما يفعل الموقع بعد الحفظ.
const initializeProfilePicker = async () => {
  const picker = document.querySelector('#profile-picker-demo');
  const log = document.querySelector('#profile-picker-log');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  await customElements.whenDefined('sf-profile-picker');
  let profiles = [
    {id: 'regular', label: 'عادي', shared: true, builtin: true},
    {id: 'editors', label: 'المحررين', shared: true},
    {id: 'mine', label: 'ملفي الشخصي', shared: false},
  ];
  let next = 1;
  const answer = (current, note) => {
    picker.profiles = profiles;
    picker.rights = {create: {personal: !profiles.some((p) => !p.shared), shared: true}};
    if (current) picker.setAttribute('current', current);
    log.textContent = note;
  };
  answer('regular', '');

  picker.addEventListener('sf-profile-picker-select', ({detail}) => answer(detail.id, `الملف الشخصي المحدد ${detail.id}`));
  picker.addEventListener('sf-profile-picker-create', ({detail}) => {
    const id = `profile-${next++}`;
    profiles = [...profiles, {id, label: detail.label, shared: detail.shared}];
    answer(id, `إنشاء ملف شخصي «${detail.label}» — نسخ ${detail.from}`);
  });
  picker.addEventListener('sf-profile-picker-rename', ({detail}) => {
    profiles = profiles.map((p) => (p.id === detail.id ? {...p, label: detail.label} : p));
    answer(null, `إعادة تسمية الملف الشخصي إلى «${detail.label}»`);
  });
  picker.addEventListener('sf-profile-picker-delete', ({detail}) => {
    profiles = profiles.filter((p) => p.id !== detail.id);
    answer('regular', 'حذف الملف الشخصي');
  });
  picker.addEventListener('sf-profile-picker-reset', ({detail}) => answer(detail.id, 'إعادة تعيين الملف الشخصي إلى الافتراضي'));
};
initializeProfilePicker();
