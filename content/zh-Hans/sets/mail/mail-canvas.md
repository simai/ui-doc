---
title: "邮件画布"
description: "在禁用脚本的内嵌框架中预览邮件、切换宽度、查看提示，并通过编辑层选择内容块。"
---

# 邮件画布

:badge[sf-mail-canvas]{variant=outline scheme=on-surface size=1/2} :badge[1.1.10]{variant=outline scheme=on-surface size=1/2}

在邮件编辑器中，画布按收件人看到的样式显示邮件。邮件位于禁用脚本的内嵌框架中，上方可切换预览宽度。画布会在预览过期或邮件过大时显示提示。编辑层（`sf-editor-overlay`）提供块边框、操作栏和支持键盘操作的树。宿主应用负责渲染邮件，将 HTML 和相关数据交给 `<sf-mail-canvas>`；画布通过事件把用户操作通知应用。

**本组件属于 `mail` 组件集。** [SIMAI Mail](/zh-hans/sets/mail/)（`simai/ui-mail`，npm 包名为 `@simai-studio/mail`）独立于 SIMAI Framework 发布，采用 [Pro 许可证](/zh-hans/sets/licence/)。各组件的版本见[组件集发行信息](/zh-hans/sets/mail/#组件集发行信息)。

## 示例

:::example {id="smart-components/mail-canvas/overview" label="预览 600 像素宽的邮件"}
:::

本页示例在文档沙箱中运行。沙箱限制了对嵌套框架内邮件文档的访问，因此示例无法显示块的选中状态和编辑层边框。在应用中，画布会自动显示这些效果。

## 标记

标记只需声明元素及其属性。脚本通过元素的 JavaScript 属性传入数据，并提供用户能读懂的标签。

## 变体

### 手机宽度

:::example {id="smart-components/mail-canvas/phone" label="以手机宽度预览"}
:::

### 预览过期和邮件大小提示

:::example {id="smart-components/mail-canvas/notes" label="预览过期和邮件大小提示"}
:::

## 行为

### 数据

```js
canvas.setAttribute('mark-attribute', 'data-ui-mail-block');
canvas.setAttribute('box-attribute', 'data-ui-mail-box');
canvas.setAttribute('paper', '.email');
canvas.widths = [
  {value: '600', label: '桌面 600', icon: 'desktop_windows', frame: 680},
  {value: '375', label: '手机 375', icon: 'smartphone'},
  {value: '320', label: '窄屏 320', icon: 'phone_iphone'},
];
canvas.setAttribute('width', '600');
canvas.items = [
  {id: 'b1', label: '页眉 · 标志'},
  {id: 'b2', label: '标题'},
];
canvas.actions = [{id: 'up', label: '上移'}, {id: 'remove', label: '删除'}];
canvas.setAttribute('selected', 'b2');
canvas.html = renderedLetter;
```

| 设置 | 含义 |
|:---|:---|
| `html` | 邮件 HTML 字符串。在首次写入 JavaScript 属性前，组件读取同名 HTML 属性。 |
| `mark-attribute` | 标识邮件中各块的属性名，默认为 `data-block`；属性值为对应条目的 `id`。 |
| `box-attribute` | 标识块内边框元素的属性名。编辑层沿该元素绘制边框；留空时沿块本身绘制。 |
| `paper` | 选择框架内邮件纸张元素的选择器。框架比邮件宽时，阴影落在纸张边缘。 |
| `widths`、`width` | 可选宽度列表 `{value, label, icon, frame, icon-only, aria-label}` 和当前宽度。如果框架宽度与 `value` 不同，可通过 `frame` 指定。 |
| `selected` | 选中块的 ID。空值表示未选择任何块。 |
| `stale` | 显示预览过期提示，保留当前预览。 |
| `weight` | 邮件大小信息 `{bytes, max}`，单位为 KB。留空时不显示大小提示。 |
| `items` | 编辑层可用的邮件节点：`{id, label, kind, parent, editable, rect}`。 |
| `actions` | 选中块操作栏中的操作：`{id, label, icon, shortcut, disabled, tone}`，最多 16 项，详见 `sf-editor-overlay` 文档。 |
| `accepts` | 允许拖放到邮件中的 `sf-sortable` 分组，以空格分隔。 |
| `overlay-target` | 宿主在页面其他位置放置的编辑层的 `id`。 |

宿主提供 `widths` 及其标签，也可以用 `icon-only` 让手机宽度按钮只显示图标。框架、提示和编辑层使用组件 `lang/` 目录中与页面语言对应的文案。

### 将邮件视为不受信任的内容

框架的沙箱只启用 `sandbox="allow-same-origin"`。邮件中的脚本无法运行，也无法访问宿主页面。宿主页面可以读取邮件，测量并标记其中的块。组件探针会验证这一行为。只有 `id` 出现在 `items` 中的标记才被视为块，因此邮件无法让宿主选中列表之外的项。

邮件的样式由宿主通过 `html` 提供，包括各块的背景和内边距。组件只向框架文档添加一份样式表，用于设置块上方的鼠标指针和纸张阴影。编辑层用边框表示悬停和选中状态，使邮件本身保持原有颜色。选中块时不会重新加载邮件。

### 按块更新邮件

收到新的 `html` 后，画布根据 `mark-attribute` 找到各块，在框架文档中就地更新。需要调整位置的块平滑移动，未变化的块保持原样。框架无需重新加载，页面不会闪烁，滚动位置也得以保留。只有邮件的 doctype、`<html>` 的属性或 `<head>` 发生变化时，才需要重写整个文档。正在编辑的文本不会被覆盖。

### 保留上一次成功的预览

空的 `html` 不会清空框架。完整重写文档时，元素会带有 `data-sf-drawing`，旧预览会一直显示到新文档加载完毕。`stale` 只控制过期提示：如果邮件渲染失败，宿主可以保留上一次传入的 `html`。重新绘制和切换宽度都会保留滚动位置。要清空画布，请传入表示空文档的 HTML 字符串。

### 事件

| 事件 | 触发时机 | `detail` |
|:---|:---|:---|
| `sf-mail-canvas-select` | 点击块、点击块外区域，或在编辑层的树中选择节点。空 `id` 表示没有选中块。 | `{ids, id}` |
| `sf-mail-canvas-hover` | 指针移到另一个块上；空 `id` 表示指针下没有块。 | `{id}` |
| `change` | 宽度切换后触发，组件已应用新宽度。 | `{value, previous}` |
| `sf-mail-canvas-apply` | 用户选择操作栏中的操作。 | `{action, scope, ids}` |
| `sf-mail-canvas-insert` | 点击邮件上的“+”或拖入来自 `accepts` 分组的项。 | `{parent, slot, index, item, from, mode}` |
| `sf-mail-canvas-move` | 通过编辑层的拖动手柄移动节点。 | `{ids, id, parent, position, slot}` |
| `sf-mail-canvas-edit` | 直接编辑邮件中的文本；可取消此事件以恢复原文。 | `{id, value, previous}` |
| `sf-mail-canvas-draw` | 新邮件已加载或已就地更新，框架尚未测量。 | `{}` |

收到 `draw` 时，宿主可以通过 `canvas.frameDocument` 调整文档。画布随后才计算框架高度。编辑层自己的事件也会冒泡，集成时应监听画布元素的事件。

### 操作

| 操作 | 作用 | 结果 |
|:---|:---|:---|
| `select {id}` | 相当于点击块。省略 `id` 可取消选择。 | `applied`；`refused unknown` |
| `set-width {value}` | 相当于点击宽度按钮。 | `applied`；`refused unknown`、`unchanged` |
| `reveal {id}` | 让指定块出现在画布视口内。省略 `id` 时使用选中块。 | `applied`；`refused unknown`、`unchanged` |
| `refresh` | 重新测量框架并更新编辑层，例如在祖先元素应用 `transform` 之后。 | `applied` |

通过只读属性 `canvas.frame` 可访问框架，`canvas.frameDocument` 可访问框架内的文档。`canvas.overlay` 返回编辑层，可在其上调用 `setDropFilter`、`setMessages`、`setInsertionTarget` 和 `edit`。

### 编辑层的位置

内置编辑层位于可滚动区域内、框架之前。块边框和操作栏随邮件一起滚动。画布在邮件上方留出空间，因此即使选中第一个块，操作栏也能放在块的上方。祖先元素的 `contain: layout` 不影响这种布局。

也可以把编辑层放在页面的其他位置。位于滚动区域外时，它通过脚本跟随滚动，会有一帧的延迟。只有当编辑层确实需要放在组件外部时，才应设置 `overlay-target`：

```html
<main>
  <sf-mail-canvas overlay-target="canvas-overlay"></sf-mail-canvas>
</main>
<section aria-label="邮件上方的编辑层">
  <sf-editor-overlay id="canvas-overlay" label="预览"></sf-editor-overlay>
</section>
```

设置 `overlay-target` 后，组件不会创建内置编辑层。它将宿主提供的编辑层连接到框架，向其传入节点、操作及选中状态，并以画布自己的事件转发编辑层事件。如果页面中没有对应的 `id`，组件会在控制台输出警告，并在下次渲染时再次查找。

## 无障碍

按 Tab 键时，焦点先经过宽度切换器，再进入编辑层的树。框架和邮件内的链接不参与 Tab 顺序。树和操作栏沿用 `sf-editor-overlay` 的键盘操作（详见该组件文档）：方向键、Home 和 End 用于导航，Enter 进入操作栏或开始编辑，Escape 退出。点击邮件后，在框架内也能使用这些按键。邮件大小提示作为状态消息播报。框架和编辑层的无障碍名称跟随页面语言。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 可选值 | 说明 |
|:---|:---|:---|:---|:---|
| `html` | 字符串 | 空 | — | 框架中显示的完整邮件 HTML 字符串。空字符串保留上一次成功的预览。 |
| `selected` | 字符串 | 空 | — | 选中块的 ID；空值表示没有选中块。 |
| `width` | 字符串 | 空 | — | 以 `value` 指定当前宽度。为空或无法识别时，使用 `widths` 中的第一项。用户点击宽度按钮时，组件会自行更新此值。 |
| `stale` | 布尔值 | 否 | — | 提示预览已过期，保留原预览。 |
| `accepts` | 字符串 | 空 | — | 允许拖入邮件的 sf-sortable 分组，以空格分隔；对应编辑层的 `accepts`。 |
| `mark-attribute` | 字符串 | `data-block` | — | 标识邮件块的属性名，以 `data-` 开头；其值为条目 ID。 |
| `box-attribute` | 字符串 | 空 | — | 标识块内边框元素的属性名，以 `data-` 开头。编辑层沿该元素绘制边框，留空时沿块本身绘制。 |
| `paper` | 字符串 | 空 | — | 指定框架内纸张元素的选择器。框架比邮件宽时，纸张显示阴影；否则由框架显示阴影。 |
| `overlay-target` | 字符串 | 空 | — | 宿主放在页面其他位置、带有 contain 的祖先元素之外的 sf-editor-overlay 的 ID（simai/ui-source#58）。留空时使用画布内置的编辑层。 |
| `widths` | 对象列表 | `[]` | — | 使用 `sf-segmented` 格式指定可选宽度：`{value, label, icon, icon-only, aria-label}`。`value` 指定邮件宽度；框架宽度与邮件宽度不同时，通过 `frame` 指定像素值。列表为空时隐藏切换器，框架占满可用空间。 |
| `weight` | 对象 | `{}` | — | 当邮件 HTML 接近截断阈值时，提供大小信息 `{bytes, max}`，单位为 KB。留空时隐藏提示。 |
| `items` | 对象列表 | `[]` | — | 编辑层可识别的邮件块：`{id, label, kind, parent, editable, rect}`。邮件中未列入此处的 ID 不会被视为块。 |
| `actions` | 对象列表 | `[]` | — | 选中块的操作栏，最多包含 16 项 `{id, label, icon, shortcut, disabled, tone}`。编辑层自行校验这些操作。 |

#### 所有组件共有的属性

| 属性 | 类型 | 默认值 | 可选值 | 说明 |
|:---|:---|:---|:---|:---|
| `template` | 字符串 | `default` | — | 渲染模板名称。使用 `default` 选择内置模板。 |
| `root-class` | 字符串 | 空 | — | 添加到渲染元素上的自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 应用于渲染元素的自定义样式，例如 `max-width: 20rem`。 |

每个 HTML 属性都对应一个采用 camelCase 命名的 JavaScript 属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的 JavaScript 属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 作用 |
|:---|:---|:---|
| `select(id: any)` | 对象 | 选中指定块，相当于点击该块。省略 id 可取消选择；若块不在 items 中，则返回 `refused unknown`。 |
| `setWidth(value: string)` | 对象 | 相当于点击相应的宽度按钮。未提供该宽度时返回 `refused unknown`；已选中该宽度时返回 `unchanged`。 |
| `reveal(id: any)` | 对象 | 将指定块滚动到可见位置；省略 id 时使用选中块。无法识别该块时返回 `refused unknown`，该块已可见时返回 `unchanged`。 |
| `refresh()` | 对象 | 在祖先元素应用 transform 等无法自动检测的变化发生后，重新测量框架并更新编辑层。 |

### 事件

事件由画布元素发出并冒泡。事件名称中的动词遵循[通用词汇表](/zh-hans/guide/smart-components/names/)。基类提供的事件见[组件模型中的基础接口](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `sf-mail-canvas-select` | `{ ids: array, id: any }` | 选中块发生变化：{ids, id}。id 为空表示没有选中块。 |
| `sf-mail-canvas-hover` | `{ id: any }` | 指针指向某个块：{id}。id 为空表示指针未指向任何块。 |
| `change` | `{ value: string, previous: string }` | 宽度已切换：{value, previous}。 |
| `sf-mail-canvas-apply` | `{ action: string, scope: any, ids: array }` | 用户为该块选择了操作栏中的操作：{action, scope, ids}。 |
| `sf-mail-canvas-insert` | `{ parent: any, slot: string, index: integer, item?: string, from?: string, mode?: "move" \| "copy" }` | 请求在指定位置插入块：{parent, slot, index, item, from, mode}。 |
| `sf-mail-canvas-move` | `{ ids: array, id: any, parent: any, position: number, slot: string }` | 请求将块移动到指定位置：{ids, id, parent, position, slot}。 |
| `sf-mail-canvas-edit` | `{ id: any, value: string, previous: string }` | 节点文本已编辑：{id, value, previous}。取消事件可恢复原文。 |
| `sf-mail-canvas-draw` | 空对象 | 框架中已有新邮件，尚未完成测量。 |

### 关于组件

| | |
|:---|:---|
| 标签 | `<sf-mail-canvas>`，契约 `smart.mail-canvas`，版本 `1.1.10` |
| 分发 | `mail` 包（`SF_BOOT_CONFIG.packages.mail`） |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 实验性。需要通过端口连接宿主应用，后续发行版可能会发生变化。 |
| 无障碍 | 屏幕阅读器将组件播报为页面区域，组件会提供名称。支持的按键为 `Tab`、`↑`、`↓`、`←`、`→`、`Home`、`End`、`Enter` 和 `Esc`。 |
| 源码 | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-canvas` |
| 类名规则 | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-canvas/rule.js#name=cl-mail-canvas` |
