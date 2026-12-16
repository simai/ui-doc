// ページはホストの役割を果たします。プロフィールを保持し、すべてのリクエストに対して新しいリストを返します。これは、サイトがデータを保存した後の動作と同等です。
const initializeProfilePicker = async () => {
  const picker = document.querySelector('#profile-picker-demo');
  const log = document.querySelector('#profile-picker-log');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  await customElements.whenDefined('sf-profile-picker');
  let profiles = [
    {id: 'regular', label: '通常', shared: true, builtin: true},
    {id: 'editors', label: 'エディターリスト', shared: true},
    {id: 'mine', label: '私の', shared: false},
  ];
  let next = 1;
  const answer = (current, note) => {
    picker.profiles = profiles;
    picker.rights = {create: {personal: !profiles.some((p) => !p.shared), shared: true}};
    if (current) picker.setAttribute('current', current);
    log.textContent = note;
  };
  answer('regular', '');

  picker.addEventListener('sf-profile-picker-select', ({detail}) => answer(detail.id, `プロフィールが選ばれました ${detail.id}`));
  picker.addEventListener('sf-profile-picker-create', ({detail}) => {
    const id = `profile-${next++}`;
    profiles = [...profiles, {id, label: detail.label, shared: detail.shared}];
    answer(id, `プロフィールが作成されました «${detail.label}» — コピー ${detail.from}`);
  });
  picker.addEventListener('sf-profile-picker-rename', ({detail}) => {
    profiles = profiles.map((p) => (p.id === detail.id ? {...p, label: detail.label} : p));
    answer(null, `プロフィールが再命名されました «${detail.label}»`);
  });
  picker.addEventListener('sf-profile-picker-delete', ({detail}) => {
    profiles = profiles.filter((p) => p.id !== detail.id);
    answer('regular', 'プロフィールが削除されました');
  });
  picker.addEventListener('sf-profile-picker-reset', ({detail}) => answer(detail.id, 'プロフィールが標準値に復元されました'));
};
initializeProfilePicker();
