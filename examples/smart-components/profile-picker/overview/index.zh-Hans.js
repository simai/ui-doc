// 页面充当宿主，保存配置方案并在处理每个请求后返回更新的列表。
const initializeProfilePicker = async () => {
  const picker = document.querySelector('#profile-picker-demo');
  const log = document.querySelector('#profile-picker-log');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  await customElements.whenDefined('sf-profile-picker');
  let profiles = [
    {id: 'regular', label: '默认', shared: true, builtin: true},
    {id: 'editors', label: '编辑团队', shared: true},
    {id: 'mine', label: '我的方案', shared: false},
  ];
  let next = 1;
  const answer = (current, note) => {
    picker.profiles = profiles;
    picker.rights = {create: {personal: !profiles.some((p) => !p.shared), shared: true}};
    if (current) picker.setAttribute('current', current);
    log.textContent = note;
  };
  answer('regular', '');

  picker.addEventListener('sf-profile-picker-select', ({detail}) => answer(detail.id, `已选择配置方案：${detail.id}`));
  picker.addEventListener('sf-profile-picker-create', ({detail}) => {
    const id = `profile-${next++}`;
    profiles = [...profiles, {id, label: detail.label, shared: detail.shared}];
    answer(id, `已根据 ${detail.from} 创建配置方案“${detail.label}”`);
  });
  picker.addEventListener('sf-profile-picker-rename', ({detail}) => {
    profiles = profiles.map((p) => (p.id === detail.id ? {...p, label: detail.label} : p));
    answer(null, `配置方案已重命名为“${detail.label}”`);
  });
  picker.addEventListener('sf-profile-picker-delete', ({detail}) => {
    profiles = profiles.filter((p) => p.id !== detail.id);
    answer('regular', '配置方案已删除');
  });
  picker.addEventListener('sf-profile-picker-reset', ({detail}) => answer(detail.id, '配置方案已恢复默认设置'));
};
initializeProfilePicker();
