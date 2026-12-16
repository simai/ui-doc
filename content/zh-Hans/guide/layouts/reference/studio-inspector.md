---
title: "布局检查器"
description: "在布局检查器中修改 JSON，即可查看校验结果、摘要、HTML 和诊断信息。"
---

# 布局检查器

**布局检查器**允许修改 JSON 并立即查看结果。它使用相同的锁定 Core 发行包，显示实际校验、规范化和渲染结果，包括文档摘要、生成的 HTML 和带错误字段路径的诊断信息。预览使用隔离的 iframe，不会执行结果中的脚本。预览中的简单样式便于阅读结构；项目负责引入实际样式和行为。

试着将节点类型替换为 `unknown.type`，查看报错中的字段路径。

检查器嵌在文档的布局页面中。“示例”列表包括商品目录、信息页和复合界面。

:::internal_preview {size="tall" title="交互示例"}
[打开演示](/zh-hans/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.zh-Hans.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.zh-Hans.js" lang="javascript" title="index.js"}
:::

检查器适合学习示例、准备参考文件、共同分析错误或向 AI 分派任务。权限和发布由项目负责。
