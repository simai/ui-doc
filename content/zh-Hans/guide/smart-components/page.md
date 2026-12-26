---
title: "在页面中使用组件"
description: "了解智能组件接口在页面的 HTML 和 JavaScript 中如何使用：HTML 属性、JavaScript 属性、change 事件、请求与事实事件、可拒绝的请求，以及 data-sf-action 按钮。"
---

# 在页面中使用组件

本页介绍如何直接在页面的标记和代码中使用单个组件。设置对应元素的 HTML 属性和 JavaScript 属性，值从元素上读取，事件是普通的 DOM 事件，动作则通过元素的方法或带有 `data-sf-action` 的按钮触发。

## 在页面上加载组件

智能组件随 `ui` 发布，位于 `distr/smart/`。加载器根据 `window.sfPath` 查找组件；项目模板应在引入 `core.js` 前设置一次该路径。详见[加载顺序](/zh-hans/guide/connection/project-setup/#加载顺序)和[全局设置](/zh-hans/guide/connection/project-setup/#全局设置)。页面头部包含以下三行：

```html
<link rel="stylesheet" href="/assets/simai-framework/ui/distr/core/css/core.min.css">
<script>window.sfPath = '/assets/simai-framework/ui/distr/';</script>
<script src="/assets/simai-framework/ui/distr/core/js/core.min.js"></script>
```

此后在页面上写入标签即可：

:::internal_preview {size="tall" title="交互示例"}
[打开演示](/zh-hans/demos/guide/smart-button/)
:::

:::code {src="../../../../examples/guide/smart-button/index.zh-Hans.html" lang="html" title="index.html"}
:::

加载器发现 `<sf-button>` 后，会加载智能按钮及其所有依赖。无需逐个引入组件文件。对于稍后才插入页面的元素，例如收到服务器响应后插入的元素，加载器也会自动处理。

- 页面在加载第一个组件时会同时加载一份智能元素共享运行时，详见[加载与共享运行时](/zh-hans/guide/smart-components/runtime/)。
- 项目应将 Core 和智能组件锁定到同一发行版本，避免混用不同版本的文件，详见[发行版本与版本记录](/zh-hans/guide/connection/delivery/#发行版本与发行记录)。
- 软件包中的组件同样通过标签引入，但页面必须先在 `SF_BOOT_CONFIG.packages` 中声明对应的软件包，再引入 Core。如果没有声明软件包，加载器会跳过组件，并在控制台注明标签和原因。`pro` 包中的 `<sf-view-table>`、`<sf-view>`、`<sf-view-properties>`、`<sf-admin-menu>` 等组件均采用这种方式。详见[`pro` 软件包构建产物](/zh-hans/guide/introduction/structure/#pro-组件包的预构建版本)和[合作伙伴与项目包](/zh-hans/guide/smart-components/packages/)。

## 等待组件就绪

如果代码需要在元素出现在页面后立即使用它，应先等待标签完成定义：

```js
await SF.whenDefined('button'); // 等同于 customElements.whenDefined('sf-button')
const button = document.querySelector('sf-button');
```

- 即使组件脚本已经下载，也需要等待：只有共享运行时就绪，标签才会完成定义。
- 标签完成定义后，便可读取元素的设置和当前值。
- `SF.whenDefined()` 本身不触发加载。如果页面上没有该标签，返回的 Promise 不会兑现。要创建新元素，请使用 `await SF.createAsync('button')`，详见[加载器事件](/zh-hans/guide/connection/loader/#加载器事件)。
- 每次渲染时，元素都会发出基类事件 `sf-after-render`，详见[基础接口](/zh-hans/guide/smart-components/model/#基础接口)。

## 示例

```html
<sf-switch id="notify" label="通知" name="notify"></sf-switch>

<sf-modal id="confirm" heading="删除记录?">…</sf-modal>
<button type="button" data-sf-action="confirm.open">删除</button>

<script>
  document.querySelector('#notify')
    .addEventListener('change', (event) => console.log(event.currentTarget.checked));
</script>
```

| 类别 | 页面中的用法 |
|:---|:---|
| 设置 | 标签的 HTML 属性（`label`、`size`）；列表和对象通过 JavaScript 属性（`element.items = [...]`）传入。 |
| 值 | 元素上的只读属性：`element.checked`、`element.selected`。 |
| 事件 | 在元素上监听 `addEventListener`。 |
| 动作 | `element.open()` 方法或 `data-sf-action="<id>.<动作>"` 按钮。 |

## 事件名称

事件名称和携带的内容取自共享词汇表，详见[名称与共享词汇](/zh-hans/guide/smart-components/names/)。在清单中用**动词**声明事件（`close`、`saved`、`change`），构建过程根据它生成 DOM 事件名：

| 外观 | 模板 | 示例 |
|:---|:---|:---|
| 请求 | `<标签>-<动词>` | `sf-view-properties-close` |
| 已发生的事实 | `<标签>-<动词>ed` | `sf-view-properties-saved` |
| 共用特征的事件 | `sf-<线>-<动词>`，在 `detail` 中携带 `tag`。 | `sf-field-reset` |
| 原生浏览器事件 | 在 `"carries": "native"` 时沿用自身名称。 | `change`, `input` |
| 合作伙伴包中的组件事件 | 带包前缀的 `<标签>-<动词>`。 | `acme-map-pick` |

组合规则以 `<角色>.<动词>` 的形式监听事件。清单的 `events` 列表中不可写入 `sf-…` 形式的名称，这个名称应由构建生成。组件专用的动词以 `"own-verb": true` 标记，相应的用户文案位于词典的 `events.<名称>.label`。

- `detail` 始终为对象，例如 `select {ids}` 或 `delete {ids, revisions}`。
- `detail` 只携带标识符和数据，不包含页面元素。
- 名称中不含冒号或 `-intent` 后缀。原先带冒号的事件（`sf-accordion:toggle`、`sf-menu:navigate`、`sf-field:reset`、`sf-code-input:complete` 等）按新模式命名，旧名保留为带有效期限的别名。
- 一个动作只对应一个事件，由拥有该动作的组件发出。组合组件不会将部件的事件作为自己的事件转发。`emit` 步骤会为组合组件创建新的事件。

## `change` 事件

`change` 报告**用户执行的操作**：用户直接更改了值，或者点击按钮触发重置等动作。

- 从外部通过设置、动作或表单重置写入的值不会被作为用户操作再次报告，这与原生 HTML 字段一致。
- 如果组合规则也要响应这类变更，请监听该值所绑定数据键的 `data.<键>`。
- 对表单字段而言，`input` 和 `change` 可以是原生浏览器事件（`"carries": "native"`）。它们必须到达宿主元素，监听器应从宿主而非 `event.target` 读取值。

```js
const quantity = document.querySelector('#amount');
quantity.addEventListener('change', () => {
  // 从宿主读取: 内部 event.target 内部可能使用 input.
  console.log(quantity.value);
});
```

## 可拒绝的请求

组件在行动**之前**发出并等待决定的事件，应声明 `"cancelable": true`。

| 可以拒绝请求的一方 | 方式 |
|:---|:---|
| 页面 | `event.preventDefault()` |
| 组合规则 | 使用 `refuse` 步骤，详见[规则](/zh-hans/guide/smart-components/rules/)。 |

请求被拒绝后，组件动作返回 `refused`。将字段重置为继承值和关闭对话框都遵循这个流程。

```js
const editor = document.querySelector('#editor');
editor.addEventListener('sf-modal-close', (event) => {
  if (event.detail.unsaved && event.detail.reason !== 'api') {
    event.preventDefault(); // 窗口保持打开
  }
});
```

## `data-sf-action` 按钮

在页面按钮上设置 `data-sf-action="<id 元素>.<动作>"` 属性，无需编写额外脚本即可触发动作。构建过程根据组件的 `actions` 列表生成对该属性的支持。

```html
<sf-drawer id="filters" label="筛选条件">…</sf-drawer>
<button type="button" data-sf-action="filters.open">筛选条件</button>
<button type="button" data-sf-action="orders.refresh">刷新列表</button>
```

普通插槽中的内容也只能通过这一属性向组合组件请求动作，详见[插槽](/zh-hans/guide/smart-components/slots/)。

## 测量组件尺寸

许多智能组件的标签本身不占像素，因为它采用 `display: contents` 布局，实际尺寸属于内部元素。因此，对 `<sf-button>` 标签调用 `offsetHeight` 会得到 `0`，即使按钮可见且可以操作。自动化测试和 AI 工具不能据此判定组件不可见。应测量其内容，例如 `element.querySelector('button')`，或第一个子元素。

在标签上指定的样式仍会传到内部标记。标签在 `display: contents` 之外保留可继承的属性（颜色、字体属性但不含字号、文本对齐与换行、`direction`）和所有 `--sf-…` 自定义属性。因此，组件内部标记可以继承标签上的 `style` 属性以及 `element.style.color` 和 `element.style.setProperty('--sf-…', …)`。标签不保留字号，以防相对字号被重复计算。

## 页面无法访问的内容

- 不提供专用的读取方法：页面需要读取的信息都通过值公开。
- 不能直接访问组合组件的内部部件：页面只能看到组合组件自身发出的事件。
- 不使用脚本添加状态类。应直接从标记读取状态，详见[标记与模板](/zh-hans/guide/smart-components/markup/)。

## 另请参阅

- [组件模型](/zh-hans/guide/smart-components/model/)介绍接口的四个部分。
- [加载与共享运行时](/zh-hans/guide/smart-components/runtime/)介绍加载顺序。
- [对话框与面板](/zh-hans/guide/smart-components/layers/)介绍关闭原因及 `<标签>-close` 事件。
- [名称与共享词汇](/zh-hans/guide/smart-components/names/)介绍动词及其携带的内容。
