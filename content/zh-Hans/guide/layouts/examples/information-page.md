---
title: "信息页"
description: "最小可用文档只包含一个页面、一个区段、一个标题和一个段落。"
---

# 信息页

最小可用文档只需一个页面、一个区段、一个标题和一个段落。其树结构为 `layout.page → layout.section → content.heading, content.paragraph`，无需外部数据。

此结构可用于“关于我们”、服务条款或简单的说明页。从这个示例入手，每次只增加一个区段，并在每次修改后校验文档。

## 在浏览器中试用

在示例列表中选择“信息页”。校验后可以看到文档摘要和 HTML 预览。修改“关于我们”文字，再点击“校验并预览”。JSON 位于预览上方，生成的 HTML 可在下方展开。

:::internal_preview {size="tall" title="交互示例"}
[打开演示](/zh-hans/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.zh-Hans.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.zh-Hans.js" lang="javascript" title="index.js"}
:::
