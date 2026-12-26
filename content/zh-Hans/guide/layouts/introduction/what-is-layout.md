---
title: "什么是布局"
description: "用结构化数据描述页面，再由框架生成 HTML。"
---

# 什么是布局

布局使用结构化数据描述页面，让服务器、浏览器、编辑器和 AI 能按照同一规则解释和校验同一条页面记录。

## 定义

**布局**用 JSON 描述页面由哪些部分构成、如何嵌套以及排列顺序。完整布局是 `simai.composition.document` 文档，带有 `"schema_version": 1`。也接受旧标识 `simai.composition.document.v1`，例如按旧形式的 Recipe 构建的文档就使用该标识（见[名称与版本](/zh-hans/guide/standards/map/)）。文档保存元素类型、配置和内容。框架校验文档，再将其转换为安全的 HTML。

核心原则是**同一份记录在各处生成相同的页面**。服务器、浏览器、编辑器、文档生成器和 AI 按相同规则处理同一文档。相同文档在 Node.js、浏览器和 PHP 检查中具有相同的规范形式与 SHA-256 摘要，因此结果可缓存、比较和复现。

## 可以解决哪些问题

- **将页面与标记分离。** 页面源数据保存结构，HTML 在最后根据结构生成。
- **在 CMS 中搭建页面。** 编辑器可以直接调整区段顺序、修改文字，无需改写 HTML 字符串。
- **一个页面支持多个变体。** 例如站点设置可选择紧凑或展开的页头，构建器只展开选中的分支。
- **展示前校验。** 未知类型、错误插槽、不安全的链接或超出限制的问题，均在访客看到页面之前发现。
- **机器可读的描述。** AI 可生成和校验布局。每个字段必须由模式声明，不能添加任意字段。

## 示例：商品目录

商品目录可以表示为一个页面，其中有一个包含标题、介绍段落和筛选器及商品分栏的区段。JSON 指定展示内容，框架负责校验和渲染，项目负责加载商品并决定访客可以访问的内容。

:::internal_preview {size="tall" title="通过 JSON 布局构建的商品目录"}
[打开演示](/zh-hans/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/assets/catalog.zh-Hans.json" lang="json" title="商品目录文档"}
:::

## 布局不包含什么

布局描述的是**展示什么**，不包含以下内容：

- HTML、JavaScript、PHP、SQL、查询和表达式。
- 任意 CSS 类，只允许已注册的外观选项。
- 密码、令牌、Cookie 和授权请求头等机密信息。
- 权限判定和业务规则。

文档在校验时会拒绝出现在任何位置的 `html`、`script`、`class`、`query`、`sql`、`token` 和 `password` 等字段，错误码为 `executable_or_secret_field_forbidden`。

## 何时不需要布局

对于固定不变的普通页面，可以直接用 HTML 搭配工具类和组件，见[工具类与布局](/zh-hans/guide/utilities/what-is/)和[什么是组件](/zh-hans/guide/components/what-is/)。需要将页面结构与标记分开存储、在系统间传递、按设置生成、使用编辑器修改或让 AI 创建页面时，布局的价值才会体现。

## 框架中的“布局”

[工具类与布局](/zh-hans/guide/utilities/layout/)中的布局指元素在 CSS 中的排列方式，使用 `grid` 或 `flex` 等工具类。本章讨论的布局是组合文档：它描述页面的节点树，而 CSS 布局工具类为生成的 HTML 排版。

## 另请参阅

- [Recipe、Document 与 HTML](/zh-hans/guide/layouts/introduction/recipe-document-html/)：页面的三种表示。
- [布局工具类](/zh-hans/guide/utilities/layout/)：用于排列元素的工具类。
- [什么是组件](/zh-hans/guide/components/what-is/)：组件的概念。
