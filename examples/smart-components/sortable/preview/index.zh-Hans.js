// 组件报告移动意图，由页面更新列表。
customElements.whenDefined('sf-sortable').then(() => {
  document.documentElement.lang = 'zh-Hans';
  SF.language.register('sf-sortable', 'zh-Hans', {
    "cancelled": "已取消移动。",
    "dropped": "已将“{item}”放到“{list}”的第 {index} 个位置。",
    "empty": "没有找到匹配项",
    "hint": "按加号可在后面插入。",
    "inserted": "已将“{item}”插入“{list}”的第 {index} 个位置。",
    "instructions": "按空格或 Enter 拿起，用方向键移动，再按空格或 Enter 放下，按 Escape 取消。",
    "instructions-select": "按空格选择，按 Enter 拿起，用方向键移动，再按 Enter 放下，按 Escape 取消。",
    "menu": "插入",
    "move-down": "下移",
    "move-first": "移到开头",
    "move-last": "移到末尾",
    "move-menu": "移动“{item}”",
    "move-to": "移至",
    "move-up": "上移",
    "moved": "“{list}”中的第 {index} 项，共 {total} 项。",
    "picked": "已拿起“{item}”，位于“{list}”的第 {index} 项，共 {total} 项。",
    "point": "插入到第 {index} 个位置，共 {total} 个位置",
    "roledescription": "可移动",
    "search": "查找",
    "target": "目标：{target}。"
  });
});

document.querySelectorAll('[data-sortable-demo]').forEach((demo) => {
  const status = demo.querySelector('[data-sortable-status]');
  demo.addEventListener('sf-sortable-move', (event) => {
    const { item, to, index } = event.detail;
    const list = demo.querySelector(`#${to}`);
    const element = demo.querySelector(`[data-sf-sortable-item="${item}"]`);
    if (!list || !element) return;
    element.remove();
    const items = [...list.querySelectorAll('[data-sf-sortable-item]')];
    list.insertBefore(element, items[index] || null);
    const label = [...element.childNodes].filter((node) => node.nodeType === Node.TEXT_NODE).map((node) => node.textContent).join('').trim();
    if (status) status.textContent = `已将“${label}”移到“${list.getAttribute('label')}”的第 ${index + 1} 个位置。`;
  });
});
