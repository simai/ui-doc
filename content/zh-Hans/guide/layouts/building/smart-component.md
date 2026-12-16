---
title: "布局中的智能组件"
description: "智能组件通过声明式契约，以节点类型的形式加入布局。"
---

# 布局中的智能组件

本节介绍如何将智能组件作为布局节点使用，以及该节点在渲染时如何转换为 HTML。

## 布局中的智能组件和复合组件

智能组件通过声明式契约，以节点类型的形式加入布局。本节介绍接入方式。智能组件的行为、事件、状态和宿主端口，见[组件组合](/zh-hans/guide/smart-components/assemblies/)和[服务器数据](/zh-hans/guide/smart-components/data/)。

组件即使列在参考手册中，也不一定能放入布局插槽。它须先发布经过校验的声明式契约。

## 声明式契约

智能组件只有**发布声明式契约**后才能放入布局。其清单须包含 `composition.declarative`，列出类型名称、允许的设置、插槽、渲染器和资源。Framework 通过 `compositionTypeFromSmartManifest` 从这一节生成组合类型清单。

必填项包括 `standard`、`type`、`mode`、`profiles`、`props`、`slots`、`renderer` 和 `assets`。可选项包括 `presentation`、`data`、`events`、`persistence` 和 `host_port`（与应用连接的端口，参见[端口与测试套件](/zh-hans/guide/standards/ports/)）。

契约规则如下：

- `props` 只接受 `composition.declarative.props` 列出的设置。每项设置还须在组件清单的 `inputs` 中声明。即使组件在标记中支持某项设置，只要未列入契约，也会以 `schema_additional_property` 报错。
- 设置值必须与清单中对应属性的类型一致。字符串应写成字符串（如 `"size": "1"`，传数字 `1` 会返回 `schema_enum`），布尔值应为 `true` 或 `false`。
- 应用提供的数据（如表格的行和列）使用组件自己的数据契约描述，不通过属性传递。
- 明确列出支持的事件，事件名取自清单的 `events` 部分。

Framework 发行包中的按钮（`smart.button`）发布了声明式契约。产品包中的组件在各自的清单中发布契约。例如，`pro` 包中的表格类型为 `smart.data-view`，数据为 `columns` 和 `rows`。最新内容以清单的 `composition.declarative` 为准（`ui` 发行包中的 `distr/smart/<目录>/smart.manifest.json`，或产品包中的 `src/smart/<目录>/smart.manifest.json`）。

`smart.button` 节点在文档中接受以下设置：`template`、`size`、`height`、`appearance`、`scheme`、`status`、`text-position`、`text`、`segment`、`icon`、`icon-start`、`icon-end`、`icon-position`、`spacing`、`radius`、`loading`、`disabled`、`native-type`、`form`、`name`、`value`、`href`、`target`、`rel`、`shortcut`、`shortcut-listen`、`expanded`、`pressed`、`text-pressed`、`theme-cycle`、`aria-label`。取值与[按钮](/zh-hans/smart/actions/buttons/)属性一致。使用 `appearance` 设置按钮外观。旧名称 `type` 不在允许列表内，布局文档中请使用新名称。

## 智能节点如何转换为 HTML

以下示例是一个按钮节点：

```json
{
  "id": "contact",
  "type": "smart.button",
  "props": {"text": "联系我们", "native-type": "button"}
}
```

此类型使用自定义元素渲染器（`custom-element`）。节点会生成 `<sf-button native-type="button" text="联系我们">` 标签，设置则转换为属性，并对属性值进行转义。`render()` 将已声明的资源（`smart/button`）加入资源列表，同时在 `hydration` 列表中记录需要在浏览器中激活的节点。Loader 将它们与页面中的其他智能组件一并激活。

`smart.button` 不是内置类型，须先将其加入注册表。可使用 `extendRegistry` 创建同时包含内置类型和按钮类型的注册表。按钮清单随发行包提供，与按钮代码位于同一目录：

```js
const buttonManifest = await fetch(window.sfPath + 'smart/button/smart.manifest.json')
  .then((response) => response.json());
const registry = SF.Composition.extendRegistry([
  SF.Composition.compositionTypeFromSmartManifest(buttonManifest),
]);
const result = await SF.Composition.render(doc, { registry });
```

此例中的文档 `doc` 是一个带有标题和两列内容的分区。第一列包含段落，第二列包含上例中的按钮节点。

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "about-page",
  "profile": "ui-layout",
  "locale": "ru",
  "root": {"id": "page", "type": "layout.page", "slots": {"default": [
    {"id": "intro", "type": "layout.section", "slots": {"default": [
      {"id": "title", "type": "content.heading",
       "data": {"level": 1, "content": [{"type": "text", "value": "关于公司"}]}},
      {"id": "grid", "type": "layout.columns", "props": {"columns": 2}, "slots": {"columns": [
        {"id": "col-left", "type": "content.paragraph",
         "data": {"content": [{"type": "text", "value": "我们开发用户界面。"}]}},
        {"id": "contact", "type": "smart.button",
         "props": {"text": "联系我们", "native-type": "button"}}
      ]}}
    ]}}
  ]}}
}
```

该文档生成的 `result.html` 如下：

```html
<main data-sf-composition-id="page"><section class="p-y-8" data-sf-composition-id="intro"><div class="container m-inline-auto" data-sf-composition-part="frame"><div class="gap-y-3" data-sf-composition-part="content"><h1 data-sf-composition-id="title">关于公司</h1><div class="sf-composition-columns grid gap-4 grid-col-2" data-sf-composition-id="grid" data-composition-columns="2"><div class="sf-composition-column"><p data-sf-composition-id="col-left">我们开发用户界面。</p></div><div class="sf-composition-column"><sf-button native-type="button" text="联系我们"></sf-button></div></div></div></div></section></main>
```

智能节点的属性按字母顺序输出。节点属性会被转换为键已排序的规范形式，因此无论文档中的书写顺序如何，`native-type` 都位于 `text` 前面。显式设置的属性即使等于默认值，也会保留在标记中。

`result.assets` — `["composition/layout", "smart/button"]`,
`result.hydration` — `[{"id": "contact", "type": "smart.button", "element": "sf-button"}]`.

将 `result.html` 插入页面后，Loader 会找到 `<sf-button>` 并加载按钮。在组合文档中，按钮始终是智能节点：内置类型中没有仅使用 CSS 类的按钮，因此此类页面需要 Loader。只有自定义类型的渲染器才会输出基于类的按钮（`<button class="sf-button …">`，参见[自定义类型](/zh-hans/guide/layouts/reference/custom-type/)）。如果代码需要等待元素就绪，可使用 `SF.whenDefined('sf-button')` 或 `customElements.whenDefined('sf-button')`（参见 [Loader 事件](/zh-hans/guide/connection/loader/#加载器事件)）。按钮不定义自己的事件。鼠标和键盘激活都会触发普通的 `click`，可以将事件处理委托给公共父元素。

`createRegistry(列表)` 会将传入的列表视为整个注册表。仅包含按钮类型的注册表无法识别 `layout.page`，校验文档时会返回 `type_unknown`。要在内置类型的基础上添加自定义类型，请使用 `extendRegistry`。

文档中不包含 JavaScript 处理程序。组件通过事件报告操作，具体响应由项目决定（参见[智能组件](/zh-hans/guide/smart-components/)）。

## 另请参阅

- [组件组合](/zh-hans/guide/smart-components/assemblies/)和[服务器数据](/zh-hans/guide/smart-components/data/) — 复合组件、路由和宿主端口。
- [内置类型](/zh-hans/guide/layouts/introduction/levels/#内置类型) — 内置类型中的 `layout.scope`。
- [获取规范](/zh-hans/guide/layouts/reference/specification/) — Composition Routing 规范包。
