---
title: "内容编辑器"
description: "将旧版 pro 包中的 sf-editor-content 迁移到 editor 组件集的统一块编辑器 sf-editor。"
---

# 内容编辑器

`<sf-editor-content>` 是 `pro` 包中的旧版 SIMAI 页面编辑器，将整页作为连续文本编辑。根据 2026-11-03 的决定，[页面编辑器](/zh-hans/sets/editor/editor/) `<sf-editor>` 取代了它。这个统一的块编辑器来自 [editor 组件集](/zh-hans/sets/editor/)，可同时编辑布局和文本。它能直接打开旧编辑器的文档（采用 `structured-content` 配置的 Composition Document）。迁移时只需更换标签：

```html
<sf-editor id="page"></sf-editor>
<script>
  page.document = doc; // 沿用原有的 structured-content 文档
  page.addEventListener('change', (event) => save(event.detail.document));
</script>
```

与旧组件一样，编辑器每次修改后都会在 `change` 事件中传出新文档，由应用负责保存。

对于已锁定版本的项目，`<sf-editor-content>` 仍可通过 `pro` 包使用至 2027-03-01，详见 [Pro](/zh-hans/pro/)。本站没有加载 `pro` 包，因此此处没有在线示例。

## 另请参阅

- [页面编辑器](/zh-hans/sets/editor/editor/)提供 `<sf-editor>` 的示例和参考资料。
- [自定义块](/zh-hans/sets/editor/blocks/)介绍如何将宿主应用提供的块加入编辑器目录。
