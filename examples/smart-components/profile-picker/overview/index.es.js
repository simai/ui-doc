// La página reproduce el host: mantiene los perfiles y responde a cada solicitud con una nueva lista, como un sitio lo haría después de guardar.
const initializeProfilePicker = async () => {
  const picker = document.querySelector('#profile-picker-demo');
  const log = document.querySelector('#profile-picker-log');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  await customElements.whenDefined('sf-profile-picker');
  let profiles = [
    {id: 'regular', label: 'Normal', shared: true, builtin: true},
    {id: 'editors', label: 'Editores', shared: true},
    {id: 'mine', label: 'Mi', shared: false},
  ];
  let next = 1;
  const answer = (current, note) => {
    picker.profiles = profiles;
    picker.rights = {create: {personal: !profiles.some((p) => !p.shared), shared: true}};
    if (current) picker.setAttribute('current', current);
    log.textContent = note;
  };
  answer('regular', '');

  picker.addEventListener('sf-profile-picker-select', ({detail}) => answer(detail.id, `Perfil seleccionado ${detail.id}`));
  picker.addEventListener('sf-profile-picker-create', ({detail}) => {
    const id = `profile-${next++}`;
    profiles = [...profiles, {id, label: detail.label, shared: detail.shared}];
    answer(id, `Se ha creado el perfil «${detail.label}» — copia ${detail.from}`);
  });
  picker.addEventListener('sf-profile-picker-rename', ({detail}) => {
    profiles = profiles.map((p) => (p.id === detail.id ? {...p, label: detail.label} : p));
    answer(null, `Se ha cambiado el nombre del perfil a «${detail.label}»`);
  });
  picker.addEventListener('sf-profile-picker-delete', ({detail}) => {
    profiles = profiles.filter((p) => p.id !== detail.id);
    answer('regular', 'Perfil eliminado');
  });
  picker.addEventListener('sf-profile-picker-reset', ({detail}) => answer(detail.id, 'Perfil restablecido al predeterminado'));
};
initializeProfilePicker();
