---
title: "构建与渲染 API"
description: "在浏览器中通过 `SF.Composition` 使用 API，也可以从 `ui` 发行包导入 ESM 模块。"
---

# 构建与渲染 API

浏览器通过 `SF.Composition` 提供 API，`ui` 发行包则提供 ESM 模块 `distr/core/js/composition/index.mjs`。模块的命名导出与 `SF.Composition` 相同，默认导出为对象本身。因此服务端产品无需引入框架的源码仓库。主要操作如下：

| 操作 | 用途 | 返回值 |
|:---|:---|:---|
| `resolveRecipe(recipe, context)` | 展开 Recipe | Promise，包含 `document`、`dependencyReceipt`、`trace`、`diagnostics` |
| `validate(document, registry, options)` | 同步校验 Document | `valid`、`diagnostics` |
| `normalize(document, registry, options)` | 校验并转换为规范形式 | Promise，包含 `document`、`digest`、`dependencies`（资源和绑定）、`diagnostics` |
| `render(document, context)` | 校验、规范化并渲染 | Promise，包含 `html`、`assets`、`hydration`、`digest`、`diagnostics` |
| `extendRegistry(manifests, renderers)` | 用内置类型和提供的类型组成注册表 | 注册表 |
| `createRegistry(manifests, renderers)` | 仅使用传入的清单创建注册表；该列表定义全部类型 | 注册表 |
| `BUILTIN_TYPE_MANIFESTS` | — | 内置类型的清单 |
| `checkPortValue(type, value)` | 按类型校验端口值，见[路由值类型](/zh-hans/guide/layouts/reference/value-types/) | 值的冻结副本，或抛出 `TypeError` |
| `VALUE_TYPES` | — | 值类型的封闭列表，每个条目包含 `summary`、`schema` 和 `check` |
| `checkFragmentDescriptor(descriptor)` | 校验片段描述，见[界面片段](/zh-hans/guide/layouts/building/interface-fragments/#校验描述) | 问题列表；空列表表示描述有效 |
| `publishEffects(effects, {origin})` | 将端口响应产生的效果发布到[页面宿主](/zh-hans/guide/layouts/building/interface-fragments/#页面宿主) `<sf-page-host>` 的输出端口 | `{published, refused}` |
| `compositionTypeFromSmartManifest(manifest)` | 根据智能组件清单生成类型清单，见[声明式契约](/zh-hans/guide/layouts/building/smart-component/#声明式契约) | 类型清单 |

在浏览器中，模块自动定义 `sf-composition-scope`、`sf-page-host` 和 `sf-fragment`。模块也导出负责定义它们的 `defineCompositionScope()`、`definePageHost()` 和 `defineFragmentBoundary()`（`SF.Composition` 中只包含第一个）。这些函数接收元素注册表，默认为 `customElements`，不会重复定义已有元素。

以下示例展示从 Recipe 到 HTML 的完整流程：

```js
const assembled = await SF.Composition.resolveRecipe(recipe, {
  trustedContext: {scope: 'example-site-17'}, // 产品提供的站点作用域
  inputs,            // 快照 simai.composition.inputs
  ports,             // {readReference, readInput} — 由产品实现的数据源读取
  registry,          // 使用自定义类型时提供类型注册表
  executionContract  // {contractDigest, registryDigest, rendererDigest}
});
if (!assembled.document) return showDiagnostics(assembled.diagnostics);
const result = await SF.Composition.render(assembled.document, {registry});
```

使用时注意：

- `ports` 表示**读取来源的端口**，由产品实现并检查访问权限。智能组件的宿主端口与路由端口另行处理，路由端口通过 `compositionPorts` 提供。
- 省略 `registry` 时，校验器只识别内置类型。含有自定义类型或智能节点的文档，应使用 `extendRegistry([...])` 生成的注册表进行校验和渲染。`createRegistry(list)` 仅使用传入列表，若未列入内置类型，`layout.page` 等类型将被判为未知（`type_unknown`）。内置清单位于 `SF.Composition.BUILTIN_TYPE_MANIFESTS`，`extendRegistry(list)` 相当于 `createRegistry([...BUILTIN_TYPE_MANIFESTS, ...list])`。
- `render()` 自动校验并规范化文档。文档无效时，`html` 为空，原因列在 `diagnostics` 中。无需预先单独调用 `validate()` 和 `normalize()`。
- `render()` 使用 `crypto.subtle` 计算 `digest`。浏览器仅在安全上下文（`https` 或 `localhost`）中提供该接口。在其他主机的普通 `http` 页面上，`render()` 会抛出 `composition_crypto_unavailable`。缺少节点渲染器时跳过该节点并记录 `renderer_unavailable`。只要存在诊断信息，结果就不应发布。
- `render()` 返回的 `assets` 列出生成 HTML 所需的资源：智能节点对应 `smart/<name>`，分栏对应 `composition/layout`。如果页面运行加载器，智能组件会按标签自动加载。没有加载器时，`smart/<name>` 对应发行包的 `distr/smart/<name>/` 目录。`composition/layout` 不是实际文件，列网格由 `core.css` 中的工具类生成（见[内置渲染器的输出](/zh-hans/guide/layouts/introduction/levels/#内置类型)）。
- `resolveRecipe()` 使用的 `ports` 由产品实现，在检查访问权限后读取输入和指定版本的模板。渲染器不会再次取数。

## `render()` 上下文

`render(document, context)` 的第二个参数为对象，支持以下键：

| 键 | 传入内容 |
|:---|:---|
| `registry` | 由 `extendRegistry()` 或 `createRegistry()` 生成的类型注册表。省略时仅识别内置类型 |
| `options` | 校验和规范化选项。`limits` 覆盖默认限制；`supportedExtensions` 列出处理器理解的必需扩展；`ports` 提供 `layout.scope` 的路由端口清单。`unknown` 控制如何处理未注册类型：默认 `'refuse'` 会以 `type_unknown` 判定文档无效；编辑器画布可使用 `'placeholder'`，将错误降为提示，渲染标有类型名的 `.sf-composition-unknown` 占位符，不显示节点数据和区域。如果页面已有主要区域（例如编辑器画布），可设置 `embedded: true`：`layout.page` 和主 `layout.region` 渲染为带 `data-sf-composition-landmark="main"` 的普通元素，确保页面只有一个 `<main>`。`embedded` 默认为 `false`，非布尔值会报错 |
| `resolveBinding` | 可选函数 `(binding, {document, node})`。其结果通过 `resolvedBindings` 提供给渲染器，以绑定的 `target` 字段为键 |
| `resolveSource` | 由自行托管图片的宿主提供的可选函数 `(src, {node})`。`content.figure` 和 `content.media` 存储宿主的资源名称（如 `media:<id>`），渲染时由函数返回地址。地址须符合文档地址规则，也可使用页面同源的 `blob:` 地址。不合法的地址不会渲染，并在 `diagnostics` 中记录 `unsafe_url` |
| `media` | 可选函数 `(ref, {node, field})`，解析文档端口的媒体引用。`content.figure` 和 `content.media` 的 `src` 以及 `content.file` 的 `href` 可保存 `media:<id>` 形式的引用，缺少函数时文档仍有效。渲染时函数返回地址，该地址按同一地址规则校验。未提供函数或地址时，块以占位符展示：图片为空白的等比例区域（无比例时为 16:9），文件显示为不带链接的名称行，没有名称的文件在页面上完全不渲染（在编辑器中显示为名称为空的一行）；引用本身不会代替名称显示。`diagnostics` 记录 `media_unresolved`，页面仍完整渲染 |

智能节点的语言由组件在页面上自行确定，无需通过上下文传入。`validate(document, registry, options)` 和 `normalize(document, registry, options)` 接受相同的 `registry` 和 `options`。

## 如何使用 `result.html`

内置渲染器和智能节点渲染器会转义文本及属性值。渲染前还会拒绝不安全的链接地址（`unsafe_url`）和 `html`、`script` 等字段。因此由内置类型及智能节点生成的 `result.html` 可以作为标记插入页面，例如使用 `innerHTML`。输出中不包含脚本，智能元素由加载器激活。

自定义类型的 HTML 来自项目的渲染器，转义节点数据是该渲染器的责任，见[自定义类型](/zh-hans/guide/layouts/reference/custom-type/)。页面的内容安全策略（CSP）也由项目负责。
