---
title: "就地编辑文字"
description: "直接在页面上修改标题和段落。"
---

# 就地编辑文字

用户可以直接在页面上编辑标题和段落。行内编辑器使用同一套[无 HTML 的结构化文本模型](/zh-hans/guide/layouts/content-and-data/structured-text/)，**直接返回可写入节点的 `content` 数组**。

```js
await customElements.whenDefined('sf-editor-inline');
canvas.addEventListener('dblclick', (event) => {
  const element = event.target.closest('[data-sf-composition-id]');
  const node = findNode(element.dataset.sfCompositionId); // 应用模型
  SF.Composition.startInlineEdit(element, {content: node.data.content, nodeId: node.id, label: '段落'});
});
document.addEventListener('sf-editor-inline-change', (event) => {
  saveProperty(event.detail.id, 'content', event.detail.content);
});
```

接入要求：

- 编辑器页面必须包含 `<sf-editor-inline>` 标签，加载器通过该标签加载编辑代码。
- 加载完成前调用 `startInlineEdit` 会抛出 `inline_editor_not_loaded` 错误。

编辑器支持以下操作：

- Ctrl/Cmd+B、I、E 分别设置粗体、斜体与代码格式。Ctrl/Cmd+K 创建链接并校验地址。
- 内嵌组件（`badge`、`kbd`、`icon`、`button`）各占一个光标位置。方向键可跳过整个组件，Backspace 和 Delete 会将其整体删除，复制、粘贴时则予以保留（见[内嵌组件](/zh-hans/guide/layouts/content-and-data/structured-text/#内嵌组件)）。
- 遇到无法识别的记录，编辑器会原样返回。
- 编辑器有独立的撤销历史记录。
- 按 Enter 或移开焦点即保存，按 Escape 则取消编辑并恢复原有标记。
- 从 Word 或网页粘贴时，只保留允许的格式和安全链接。

无论保存还是取消，画布最终都会恢复显示应用渲染的 HTML。
