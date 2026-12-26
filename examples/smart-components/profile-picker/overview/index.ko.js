// 페이지에서 프로필을 보관하고 사이트에서 저장한 뒤처럼 각 요청에 새 목록으로 응답합니다.
const initializeProfilePicker = async () => {
  const picker = document.querySelector('#profile-picker-demo');
  const log = document.querySelector('#profile-picker-log');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  await customElements.whenDefined('sf-profile-picker');
  let profiles = [
    {id: 'regular', label: '일반', shared: true, builtin: true},
    {id: 'editors', label: '편집자', shared: true},
    {id: 'mine', label: '내 프로필', shared: false},
  ];
  let next = 1;
  const answer = (current, note) => {
    picker.profiles = profiles;
    picker.rights = {create: {personal: !profiles.some((p) => !p.shared), shared: true}};
    if (current) picker.setAttribute('current', current);
    log.textContent = note;
  };
  answer('regular', '');

  picker.addEventListener('sf-profile-picker-select', ({detail}) => answer(detail.id, `선택한 프로필 ${detail.id}`));
  picker.addEventListener('sf-profile-picker-create', ({detail}) => {
    const id = `profile-${next++}`;
    profiles = [...profiles, {id, label: detail.label, shared: detail.shared}];
    answer(id, `생성한 프로필 ${detail.label} — 사본 ${detail.from}`);
  });
  picker.addEventListener('sf-profile-picker-rename', ({detail}) => {
    profiles = profiles.map((p) => (p.id === detail.id ? {...p, label: detail.label} : p));
    answer(null, `변경한 프로필 이름 ${detail.label}`);
  });
  picker.addEventListener('sf-profile-picker-delete', ({detail}) => {
    profiles = profiles.filter((p) => p.id !== detail.id);
    answer('regular', '삭제한 프로필');
  });
  picker.addEventListener('sf-profile-picker-reset', ({detail}) => answer(detail.id, '기본 프로필로 재설정했습니다'));
};
initializeProfilePicker();
