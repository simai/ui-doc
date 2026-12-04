document.documentElement.lang = 'zh-Hans';

customElements.whenDefined('sf-tag').then(() => {
  SF.language.register('sf-tag', 'zh-Hans', {
    "remove": "移除",
    "remove-named": "移除{label}",
    "more": {
      "one": "另有 {n} 项：{names}",
      "other": "另有 {n} 项：{names}"
    },
    "position": "{label}，第 {position} 项，共 {total} 项。按 Delete 移除"
  });
});

customElements.whenDefined('sf-tag-group').then(() => {
  SF.language.register('sf-tag-group', 'zh-Hans', {
    "more": {
      "one": "另有 {n} 项：{names}",
      "other": "另有 {n} 项：{names}"
    },
    "more-panel": {
      "one": "另有 {n} 个标签",
      "other": "另有 {n} 个标签"
    },
    "position": "{label}，第 {position} 项，共 {total} 项。按 Delete 移除",
    "position-plain": "{label}，第 {position} 项，共 {total} 项"
  });
});

const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['tag-group', 'tag']);
  const chosen = document.querySelector('#tag-group-chosen');
  const show = document.querySelector('#tag-group-show');
  const status = document.querySelector('#tag-group-status');
  const say = () => {
    const many = status.selectedIds ?? [];
    const textFor = (group, key) => group.querySelector(`sf-tag[key="${key}"]`)?.getAttribute('text') || key;
    const selected = show.selected ? textFor(show, show.selected) : '无';
    const statuses = many.map(key => textFor(status, key)).join('、') || '不限';
    chosen.textContent = `显示：${selected}。状态：${statuses}。`;
  };

  // 组报告完整的选择结果，包括标识符、所按标签及其新的选中状态。
  for (const group of [show, status]) {
    group.addEventListener('sf-tag-group-select', say);
  }
  say();
};

start();
