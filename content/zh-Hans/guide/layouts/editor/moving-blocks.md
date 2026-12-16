---
title: "移动和插入内容块"
description: "使用鼠标、触摸或键盘移动画布节点，或从库中插入内容块。"
---

# 移动和插入内容块

**移动。** 拖动面板中带 `drag_indicator` 图标的操作手柄即可移动节点。没有手柄时，拖动所选边框的标签即可。使用键盘时，在结构树中按空格键拾取节点，用方向键选择位置，按 Enter 放下或 Escape 取消。覆盖层通过 `sf-editor-overlay-move` 事件报告新的父节点、插槽和位置。

**内容块库**使用 `<sf-sortable mode="copy">`。卡片保留在库中，画布收到插入事件，其 `item` 字段包含来源卡片。应用决定据此插入一个节点还是项目内容块（Recipe 模板）。设置 `accepts="blocks"` 的覆盖层允许将这些卡片放到插入点。

下面的示例展示应用如何处理移动和插入：

```js
overlay.addEventListener('sf-editor-overlay-move', (event) => {
  const {node_id, parent_id, slot, index} = event.detail;
  applyAndSave({type: 'move', node_id, parent_id, slot, index});
});
overlay.addEventListener('sf-editor-overlay-insert', (event) => {
  const {parent_id, slot, index, item} = event.detail; // item — 库中的卡片
  applyAndSave({type: 'insert', parent_id, slot, index, block: item});
});
overlay.setDropFilter({filter: (place) => place.slot !== 'header'});
```

`applyAndSave` 属于应用。`setDropFilter` 会隐藏应用一定会拒绝的位置，例如共享模板的页头。最终结果仍需通过 Document 校验，并按预期修订版本保存。
