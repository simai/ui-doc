---
title: "构建流程"
description: "构建器将 Recipe 与数据快照转换为 Document，再将 Document 渲染为 HTML。"
---

# 构建流程

构建器将 Recipe 与数据快照转换为 Document，再将 Document 渲染为 HTML。本页介绍页面的生成过程及构建提供的保证。

## 页面生成流程

每次构建都遵循同一条路径：

```text
Recipe + 设置和内容快照
              ↓ SF.Composition.resolveRecipe()
     Document + 依赖清单
              ↓ SF.Composition.render()
        HTML + 资源 + 激活交互所需的信息
```

1. **展开 Recipe。** 框架读取 Recipe，从产品获取已授权的设置和内容，只展开被选中的模板和变体。
2. **校验与规范化。** 按 Document 的规则校验生成的树，将其转换为规范形式并计算摘要。
3. **渲染。** 类型的渲染函数生成标记，将 Document 转换为 HTML 并列出所需资源。

## 全部成功或全部失败

任何步骤发生错误都会中止整个构建。此时 `document` 和依赖清单均为 `null`，诊断信息给出原因。系统不会生成或发布不完整的 Document。读取文字时被拒绝访问、模板修订版本不匹配、循环引用和超出限制都属于错误。

预览、发布、修改模板或内容后的重新构建都遵循这套流程。因此可以追溯结果使用的输入，未完成的页面不会生效。

## 渲染期间不获取数据

渲染器接收 Document 后，**不再重新选择变体，也不请求数据**。输出需要的一切都已写入文档。因此结果可以复现：相同的 Document 在服务端与浏览器中生成相同 HTML。

## 由产品生成 Recipe

产品可以自行生成 Recipe。例如，静态站点生成器读取 Markdown 及从站点、章节和页面继承的设置，生成 Recipe 并交给框架公共构建器。产品的渲染器将得到的 Document 转换为静态 HTML。

```text
Markdown + 站点设置
             ↓ 产品适配器
           Recipe
             ↓ resolveRecipe()
          Document
             ↓ 产品渲染器
       静态 HTML
```

读取源文件和处理设置继承由产品负责，共同标准负责以可校验的方式构建树。页面报告记录 Recipe 和 Document 的摘要，便于追踪结果来自哪些输入。

服务端产品无需使用框架源码仓库。组合模块以 ESM 模块形式与 Core 一同包含在 `ui` 发行包（`distr/core/js/composition/`）中。在浏览器中，Core（`core.min.js` 或可读版 `core.js`）执行后即可通过 `SF.Composition` 使用该模块，无需等待[加载器事件](/zh-hans/guide/connection/loader/#加载器事件)。

在服务器或 Node.js 构建流程中，从发行包导入模块。`index.mjs` 以与 `SF.Composition` 相同的名称导出全部功能，包括 `resolveRecipe`、`validate`、`normalize`、`render`、`extendRegistry`、`createRegistry`、`BUILTIN_TYPE_MANIFESTS`、`compositionTypeFromSmartManifest` 等；默认导出是 `Composition` 对象本身：

```js
import { readFile } from 'node:fs/promises';
import { render, extendRegistry, compositionTypeFromSmartManifest } from './ui/distr/core/js/composition/index.mjs';

// 从同一发行包的清单中获取智能组件类型。
const button = JSON.parse(await readFile('./ui/distr/smart/button/smart.manifest.json', 'utf8'));
const doc = JSON.parse(documentJson); // 文档 simai.composition.document
const result = await render(doc, { registry: extendRegistry([compositionTypeFromSmartManifest(button)]) });
```

如果文档包含智能节点，输出页面须引入 Core 和加载器。节点被渲染为组件标签，加载器负责加载组件，见[布局中的智能组件](/zh-hans/guide/layouts/building/smart-component/)。

模块不依赖 `window` 或 `document` 等浏览器对象。它仅使用 Node.js 20 及以上版本包含的全局对象 `crypto.subtle`、`TextEncoder` 和 `URL`。框架的验证流程运行于 Node.js 20。在浏览器中，只有安全上下文（`https` 或 `localhost`）才提供 `crypto.subtle`，没有它时 `render()` 会抛出 `composition_crypto_unavailable`。

## 另请参阅

- [模板、插入项与变体](/zh-hans/guide/layouts/building/recipe-templates-and-variants/)：Recipe 的模板、插入项与变体。
- [内容与数据](/zh-hans/guide/layouts/content-and-data/)：输入、快照和依赖清单。
- [构建与渲染 API](/zh-hans/guide/layouts/reference/api/)：操作、参数与结果。
