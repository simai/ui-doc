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

const chosen = new Set();
const rows = [...document.querySelectorAll('#tags-filter-list li')];
const state = document.querySelector('#tags-filter-state');

const applyFilter = (topic, active) => {
  if (active) chosen.add(topic); else chosen.delete(topic);
  let shown = 0;
  rows.forEach((row) => {
    row.hidden = chosen.size > 0 && !chosen.has(row.dataset.topic);
    if (!row.hidden) shown += 1;
  });
  state.textContent = chosen.size ? `主题：${[...chosen].join('、')}；文章数：${shown}` : `已显示全部文章：${shown}`;
};

// 整行共用一个监听器，每个标签报告自己的新状态。
document.querySelector('.filters').addEventListener('change', (event) => {
  if (event.target.localName !== 'sf-tag') return;
  applyFilter(event.target.getAttribute('text'), event.detail.active);
});
