document.documentElement.lang = 'zh-Hans';

customElements.whenDefined('sf-sortable').then(() => {
  SF.language.register('sf-sortable', 'zh-Hans', {
    "cancelled": "已取消移动。",
    "dropped": "已将“{item}”放到“{list}”的第 {index} 个位置。",
    "empty": "没有匹配结果",
    "hint": "按加号在后面插入。",
    "inserted": "已将“{item}”插入“{list}”的第 {index} 个位置。",
    "instructions": "按 Enter 或空格拿起，按方向键移动，再按 Enter 或空格放下，按 Escape 取消。",
    "instructions-select": "按空格选择，按 Enter 拿起，按方向键移动，按 Enter 放下，按 Escape 取消。",
    "menu": "插入",
    "move-down": "下移",
    "move-first": "移到顶部",
    "move-last": "移到底部",
    "move-menu": "移动“{item}”",
    "move-to": "移至",
    "move-up": "上移",
    "moved": "在“{list}”中位于第 {index} 项，共 {total} 项。",
    "picked": "已拿起“{item}”。在“{list}”中位于第 {index} 项，共 {total} 项。",
    "point": "插入位置：第 {index} 项，共 {total} 项",
    "refused": "不在此处",
    "roledescription": "可拖动",
    "search": "查找",
    "target": "目标：{target}。"
  });
});
