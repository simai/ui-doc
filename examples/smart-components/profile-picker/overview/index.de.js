// Die Seite verwaltet die Profile und gibt nach jeder Aktion die aktualisierte Liste zurück.
const initializeProfilePicker = async () => {
  const picker = document.querySelector('#profile-picker-demo');
  const log = document.querySelector('#profile-picker-log');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  await customElements.whenDefined('sf-profile-picker');
  let profiles = [
    {id: 'regular', label: 'Standard', shared: true, builtin: true},
    {id: 'editors', label: 'Redaktion', shared: true},
    {id: 'mine', label: 'Mein Profil', shared: false},
  ];
  let next = 1;
  const answer = (current, note) => {
    picker.profiles = profiles;
    picker.rights = {create: {personal: !profiles.some((p) => !p.shared), shared: true}};
    if (current) picker.setAttribute('current', current);
    log.textContent = note;
  };
  answer('regular', '');

  picker.addEventListener('sf-profile-picker-select', ({detail}) => answer(detail.id, `Profil ausgewählt: ${detail.id}`));
  picker.addEventListener('sf-profile-picker-create', ({detail}) => {
    const id = `profile-${next++}`;
    profiles = [...profiles, {id, label: detail.label, shared: detail.shared}];
    answer(id, `Profil „${detail.label}“ als Kopie von „${detail.from}“ erstellt.`);
  });
  picker.addEventListener('sf-profile-picker-rename', ({detail}) => {
    profiles = profiles.map((p) => (p.id === detail.id ? {...p, label: detail.label} : p));
    answer(null, `Profil in „${detail.label}“ umbenannt.`);
  });
  picker.addEventListener('sf-profile-picker-delete', ({detail}) => {
    profiles = profiles.filter((p) => p.id !== detail.id);
    answer('regular', 'Profil gelöscht.');
  });
  picker.addEventListener('sf-profile-picker-reset', ({detail}) => answer(detail.id, 'Profil auf den Standard zurückgesetzt.'));
};
initializeProfilePicker();
