// Le site conserve la liste et la renvoie au sélecteur après chaque modification.
const initializeProfilePicker = async () => {
  const picker = document.querySelector('#profile-picker-demo');
  const log = document.querySelector('#profile-picker-log');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  await customElements.whenDefined('sf-profile-picker');
  let profiles = [
    {id: 'regular', label: 'Standard', shared: true, builtin: true},
    {id: 'editors', label: 'Équipe éditoriale', shared: true},
    {id: 'mine', label: 'Mon profil', shared: false},
  ];
  let next = 1;
  const answer = (current, note) => {
    picker.profiles = profiles;
    picker.rights = {create: {personal: !profiles.some((p) => !p.shared), shared: true}};
    if (current) picker.setAttribute('current', current);
    log.textContent = note;
  };
  answer('regular', '');

  picker.addEventListener('sf-profile-picker-select', ({detail}) => answer(detail.id, `Profil sélectionné : ${detail.id}`));
  picker.addEventListener('sf-profile-picker-create', ({detail}) => {
    const id = `profile-${next++}`;
    profiles = [...profiles, {id, label: detail.label, shared: detail.shared}];
    answer(id, `Création du profil « ${detail.label} », à partir de ${detail.from}`);
  });
  picker.addEventListener('sf-profile-picker-rename', ({detail}) => {
    profiles = profiles.map((p) => (p.id === detail.id ? {...p, label: detail.label} : p));
    answer(null, `Nouveau nom du profil : « ${detail.label} »`);
  });
  picker.addEventListener('sf-profile-picker-delete', ({detail}) => {
    profiles = profiles.filter((p) => p.id !== detail.id);
    answer('regular', 'Profil supprimé');
  });
  picker.addEventListener('sf-profile-picker-reset', ({detail}) => answer(detail.id, 'Profil standard rétabli'));
};
initializeProfilePicker();
