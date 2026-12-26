---
title: "界面片段"
description: "界面片段是放置在页面命名区域中的复合智能组件。其描述声明适用区域、宿主端口、输出、输入、访问权限、URL 键和性能预算。"
---

# 界面片段

可以用**界面片段**构建工作页面，例如文件列表、文件夹树、通知计数器或记录卡片。界面片段是放置在页面命名区域（例如 `content`）中的复合智能组件。它只有一个与应用通信的宿主端口，通过公开的组合端口与相邻片段通信。界面片段不同于页面、模板或具有自身行为的服务端嵌入内容。它也有别于 Recipe 片段，后者是构建计划中可复用的一部分（参见 [Recipe 术语](/zh-hans/guide/layouts/building/recipe-templates-and-variants/#recipe-术语)）。[`simai.interface-fragment`](/zh-hans/guide/standards/map/) 1.0.2 规定了界面片段的行为。

## 片段之间如何连接

各片段互不依赖：

- 片段不调用其他片段的方法，不访问对方的宿主端口，也不在 DOM 中查找对方。
- 片段通过已公开的输出端口发送消息，通过声明的输入端口接收消息。
- 页面作为一个 `layout.scope`，片段作为其中的端点。片段之间的端口路由由页面声明。
- 路由连接两个已有端点，两端的值类型必须一致（参见[路由值类型](/zh-hans/guide/layouts/reference/value-types/)）。

片段间传递的值说明发生了什么变化及其位置，本身不携带业务数据。例如，文件列表发送含标识符和文件夹信息的 `files-moved`；文件夹树接收事件后，按自己的权限，通过自己的宿主端口重新读取相关文件夹。应用响应中的后续影响也通过相同的路由机制，由[页面宿主](#页面宿主)传给片段。

```json
{
  "id": "files-page",
  "type": "layout.scope",
  "props": {"routes": [
    {"id": "moved-to-tree",
     "from": {"endpoint": "files", "port": "moved"},
     "to": {"endpoint": "folders", "port": "moved"}}
  ]}
}
```

## 页面宿主

应用可以在端口响应中返回**后续影响**（`effects`），说明执行意图后页面上还有哪些内容发生变化。例如，移动文件会同时影响文件列表、文件夹树和计数器。`<sf-page-host>` 元素负责发布这些影响。它是 `layout.scope` 中只有输出的端点，每种页面值类型对应一个输出。输出以不含版本的类型名命名：`record-changed`、`record-removed`、`collection-changed`、`files-moved`、`counter`、`navigation`、`preference-changed`。宿主不直接调用片段，后续影响通过页面声明的路由传递。

```html
<sf-composition-scope data-sf-routes='[{"id": "files-refresh",
    "from": {"endpoint": "host", "port": "collection-changed", "value": "collection-changed.v1"},
    "to": {"endpoint": "files", "port": "changed", "value": "collection-changed"}}]'>
  <sf-page-host data-sf-endpoint="host"></sf-page-host>
  <sf-fragment data-sf-fragment="shop.file-list">
    <shop-file-list data-sf-endpoint="files"></shop-file-list>
  </sf-fragment>
</sf-composition-scope>
```

服务器通常根据组合文档生成区域标记。此处展示生成后的标记。`<sf-page-host>` 隐藏且没有输入。路由两端按各自端口声明的形式填写类型：宿主的输出使用旧标记（`collection-changed.v1`），文件列表使用不含版本的名称。两者表示同一类型，因此路由有效（参见[类型名称](/zh-hans/guide/layouts/reference/value-types/#类型名称)）。

后续影响是由 `{type, value}` 组成的列表，其中 `type` 是不含版本的类型名（如 `record-changed`）。在 2026-12-01 之前仍支持旧标记（如 `record-changed.v1`），并将其发送到同一输出端口。通过 `SF.Composition.publishEffects(effects, {origin})` 发布影响。此函数会在 `origin` 所属的 `sf-composition-scope` 内查找宿主（`origin` 通常是收到响应的片段）；如果未提供 `origin` 或它不属于任何作用域，则使用页面上唯一的宿主。

```js
const answer = await host.raise('files.move', payload, {signal});
const {published, refused} = SF.Composition.publishEffects(answer.effects ?? [], {origin: fileList});
```

每项影响分别按自身类型进行校验。无效值或宿主未发布的类型会被拒绝，其他项仍会发送。函数返回 `{published, refused}`：`published` 列出已发布的类型，`refused` 是 `{type, reason}` 列表。`reason` 可以是 `type_not_published`、`value_invalid`（附有 `message`），或 `no_page_host`（没有宿主或存在多个宿主）。若有拒绝项，宿主会发送 `sf-page-host-refused` 事件，其 `detail` 为 `{refused}`。也可在 `<sf-page-host>` 元素上直接调用 `publish(effects)`。

## 片段描述

每个片段都发布一份 **JSON 描述**，其标记为 `"schema": "simai.interface-fragment.v1"`。片段交换的内容和所需资源必须全部声明。

```json
{
  "schema": "simai.interface-fragment.v1",
  "id": "shop.order-list",
  "element": "shop-order-list",
  "regions": ["content"],
  "port": {"standard": "simai.composite-host-port", "version": "1.0.4"},
  "outputs": {
    "changed": {"value": "record-changed", "summary": "列表中的订单已更改。"}
  },
  "inputs": {
    "removed": {"value": "record-removed", "summary": "从列表中移除订单。"}
  },
  "operation": "orders.read",
  "url_state": ["status", "page"],
  "budget": {"kb": 40, "first_answer_ms": 300}
}
```

| 字段 | 含义 | 规则 |
|:---|:---|:---|
| `schema` | 格式标记 | `simai.interface-fragment.v1`，或 `simai.interface-fragment` 与 `"schema_version": 1` |
| `id` | 片段名称 | 至少两段，以点分隔，由小写拉丁字母、数字和连字符组成，例如 `shop.order-list` |
| `element` | 元素标签 | 包含连字符的自定义元素名称，例如 `shop-order-list` |
| `regions` | 片段可放置的页面区域 | 1 至 8 个不重复的名称，以小写字母开头，后接最多 31 个小写字母、数字或连字符 |
| `port` | 宿主端口的标准与版本 | `{standard, version}`，须使用完整版本号，如 `1.0.4` |
| `outputs` | 输出端口 | 最多 16 个。各端口的 `value` 须为已登记的值类型，使用不含版本的名称（`record-changed`），或在 2026-12-01 之前使用旧标记（`record-changed.v1`）。`summary` 为最多 1000 个字符的说明 |
| `inputs` | 输入端口 | 与 `outputs` 相同 |
| `operation` | 显示片段所需的操作权限 | 以小写字母开头，后接最多 127 个小写字母、数字、点、下划线、冒号或连字符 |
| `url_state` | 片段拥有的 URL 键 | 最多 16 个不重复的键。以小写字母开头，后接最多 63 个小写字母、数字、下划线或连字符 |
| `budget` | 性能预算 | `kb` 为公共基础资源之外的额外千字节数，范围 0 至 2048。`first_answer_ms` 为首次响应所用的毫秒数，范围 0 至 10000 |

所有字段均为必填。表中没有的字段会触发错误，端口也只允许 `value` 和 `summary` 两个键。

## 校验描述

`SF.Composition.checkFragmentDescriptor(descriptor)` 返回问题列表，空列表表示描述有效。此函数不会修正输入或转换类型。`distr/core/js/composition/index.mjs` 提供同样的调用，因此包检查、页面和测试使用相同的规则。格式标记位于 `SF.Composition.FRAGMENT_DESCRIPTOR_SCHEMA`，1.2.0 版架构随 `ui` 包发布（`distr/core/contracts/interface-fragment.v1.schema.json`）。

```js
SF.Composition.checkFragmentDescriptor(descriptor); // []

SF.Composition.checkFragmentDescriptor({
  ...descriptor,
  regions: [],
  inputs: {removed: {value: 'files.v9', summary: '移除订单。'}},
  script: 'init.js'
});
// [
//   'script: undeclared',
//   'regions: one to eight region names',
//   'inputs.removed: unknown value type files.v9'
// ]
```

发布前，包检查会校验每份描述。只有描述有效的片段才可放入页面。

## 片段边界

在页面中，用 `<sf-fragment>` 包裹片段，形成**边界**，使单个片段发生故障时不影响其他片段：

```html
<sf-fragment data-sf-fragment="shop.order-list" load-timeout="10000">
  <shop-order-list data-sf-endpoint="orders"></shop-order-list>
</sf-fragment>
```

出现以下情况时，边界会在原位置以错误状态替换片段（`<sf-empty-state kind="error">` 及“重试”按钮）：

- 其中的智能组件渲染失败。组件会发送带有 `detail: {phase, message, element}` 的 `sf-component-error` 事件，并设置 `data-sf-error` 属性。错误也会写入控制台。
- 在 `load-timeout` 指定的时间（毫秒，默认 10000）内，浏览器仍未注册片段元素，即边界内第一个自定义元素。

失效的片段及其路由、监听器会一并断开，其他片段及其路由继续工作。边界获得 `data-sf-fragment-state="error"`，并发送 `sf-fragment-error`，其中 `detail: {fragment, phase, message}`。`fragment` 为 `data-sf-fragment` 的值，`phase` 为 `render` 或 `load`。点击“重试”将恢复原始标记并重新启动片段，同时触发含 `detail: {fragment}` 的 `sf-fragment-retry`。错误标题使用页面语言。

## 状态、访问与地址

- **五种状态。** 与其他智能组件一样，片段显示加载中、有数据、空、无权访问和错误五种状态。加载时在本区域显示[骨架屏](/zh-hans/guide/smart-components/first-paint/)。
- **限制故障范围。** 加载或渲染失败时，仅用可重试的错误状态替换当前片段（参见[片段边界](#片段边界)）。
- **放置前检查权限。** 用户无权执行 `operation` 时，不放置片段或显示“无权访问”状态。不要显示宿主会拒绝的操作控件。
- **在地址中保存状态。** 可分享或需要恢复的文件夹、筛选条件和选中记录等状态，通过 `url_state` 中的键保存在 URL 里。同一页面的两个片段不能拥有同一个键。
- **离开页面。** [页面区域导航](/zh-hans/guide/layouts/building/region-navigation/)替换区域时，其中的片段会断开，并释放路由、监听器和计时器。

## 预算与版本

包检查负责测量描述中声明的预算，超出预算的片段无法通过检查。区域只加载自身片段使用的资源，页面已加载的资源不会重复请求。

描述跟随端口版本。次版本只允许新增可选的输出、输入或 URL 键。删除、重命名或更改值类型需要新的主版本。

## 另请参阅

- [布局中的复合组件](/zh-hans/guide/layouts/building/composite-smart-component/) — 作为布局类型的复合组件。
- [路由值类型](/zh-hans/guide/layouts/reference/value-types/) — 类型列表与拒绝规则。
- [页面区域导航](/zh-hans/guide/layouts/building/region-navigation/) — 在不重新加载整个页面的情况下替换内容区域。
- [服务器数据](/zh-hans/guide/smart-components/data/) — 片段的宿主端口。
- [界面片段（`simai.interface-fragment`）](/zh-hans/guide/standards/map/) — 标准要求。
