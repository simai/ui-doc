---
title: "弹出层"
description: "在按钮旁弹出筛选器、设置或列表，关闭后将焦点返回按钮。"
---

# 弹出层

:badge[sf-popover]{variant=outline scheme=on-surface size=1/2} :badge[1.12.0]{variant=outline scheme=on-surface size=1/2}

弹出层在按钮旁打开，可放置筛选器、字段设置或可添加的项目列表。按 `Escape` 或点击外部即可关闭，焦点随即返回按钮。若要对某个对象执行操作，使用[上下文菜单](/zh-hans/smart/navigation/context-menu/)；若要选择字段值，使用[下拉列表](/zh-hans/smart/navigation/dropdown/)；需要用户专注于单一任务时，使用[模态对话框](/zh-hans/smart/overlays/modal/)。

## 示例

:::example {id="smart-components/popover/overview" label="效果"}
:::

## 标记

在 `<sf-popover>` 中放置触发按钮和内容面板：

```html
<sf-popover label="按状态筛选">
  <sf-button slot="trigger" text="状态"></sf-button>
  <div slot="content" class="p-2">…</div>
</sf-popover>
```

按钮设置 `slot="trigger"`，内容面板设置 `slot="content"`。组件不会移动这些元素，任何模板都可以在原位置渲染它们。点击按钮的任意位置可打开或关闭面板。面板内部的点击则由其中的内容处理。

面板自带背景、圆角和阴影，内容超过可用高度时可独立滚动。内边距由内容设置。面板仅保留 `--sf-focus-room`（4 px）的空间，防止最外侧控件的焦点环被裁切，滚动时也会保留这段距离。

## 变体

### 选择合适的浮层

工具提示、问号帮助和可交互的弹出层使用相同的定位机制，都贴近触发元素、避开视口边缘，并可通过 `Escape` 关闭。选择哪一种取决于触发方式及内容。

| 需求 | 组件 | 打开方式 |
|:---|:---|:---|
| 为图标按钮或数字添加简短说明，如名称、快捷键 | [工具提示](/zh-hans/smart/feedback/tooltip/) | 悬停或聚焦半秒后显示，手机上长按显示 |
| 解释字段标签或设置 | [问号帮助](/zh-hans/smart/feedback/help-mark/) | 点击位于标签旁边的独立“？”按钮，不将按钮嵌进标签 |
| 筛选器、设置、列表或包含多个字段的表单 | 弹出层 `sf-popover` | 点击按钮打开，可将焦点移入面板，关闭后焦点返回 |

工具提示不包含链接或按钮。需要可点击的内容时，使用问号帮助或弹出层。

:::example {id="smart-components/popover/which" label="工具提示、问号帮助与弹出层"}
:::

### 位置

通过 `placement` 设置面板从按钮哪一侧展开，可选 `bottom-end`（默认）、`bottom-start`、`top-start`、`top-end`、`inline-start` 或 `inline-end`。采用从右到左的书写方向时，逻辑位置会随之镜像。

:::example {id="smart-components/popover/placement" label="六种展开位置"}
:::

面板保留在按钮附近的页面流中，不会移入页面顶层。使用 `overflow: hidden` 的祖先元素可能将其裁切。请为按钮下方留出空间，或改向其他方向展开。

### 宽度

不指定 `width` 时，面板会按最长一行内容确定宽度。如果其中的列表项长短不一，可指定固定宽度，如 `width="20rem"`。

:::example {id="smart-components/popover/width" label="宽度"}
:::

## 行为

### 打开与关闭

可读取或设置 `open` 来获取或改变面板的打开状态。也可通过 `show()`、`close()`、`toggle(force)` 控制面板，用 `returnFocus()` 将焦点返回按钮。打开前触发可取消的 `sf-popover-open`，关闭前触发可取消的 `sf-popover-close`，后者携带 `{reason, unsaved}`。打开后触发 `sf-popover-opened`，关闭后触发带 `{reason}` 的 `sf-popover-closed`。原因可以是 `escape`、`outside`、`close`（再次点击触发按钮）或 `api`。

默认可按 `Escape` 或点击面板外部关闭。设置 `dismissible="false"` 会禁用这两种方式，由页面决定何时调用 `close()`，例如在向导的一步完成后关闭。

```js
const popover = document.querySelector('sf-popover');

popover.addEventListener('sf-popover-opened', () => {
  popover.querySelector('[slot="content"] input')?.focus();
});
popover.addEventListener('sf-popover-closed', () => {
  applyFilter();
});
```

本例在面板打开时聚焦搜索框，并在面板关闭时按输入内容筛选列表。

:::example {id="smart-components/popover/focus-field" label="打开时聚焦输入框" preview=sandbox log="sf-popover-opened sf-popover-closed" log_open=false}
:::

## 无障碍

- 给面板提供无障碍名称。组件会将 `<sf-popover>` 上的 `label` 传给面板作为 `aria-label`。使用 `surface-role` 设置角色，可选 `dialog`（默认）、`menu`、`listbox` 或 `group`。如果直接在 `<sf-popover>` 上设置 `role`，组件会将其移至面板并在控制台发出警告。
- 给按钮提供无障碍名称。组件根据面板状态和角色自动设置按钮的 `aria-expanded` 和 `aria-haspopup`。
- 默认打开时焦点仍在按钮上。如果用户应立即使用键盘操作面板，请将焦点移到第一个字段。关闭时焦点返回按钮。
- 按 `Escape` 可关闭面板。如果面板内还有打开的日历或列表，第一次按键只关闭最内层。如果设置 `dismissible="false"`，需在面板中提供关闭按钮。

## API 参考

### 属性

| 属性 | 类型 | 默认值 | 可选值 | 说明 |
|:---|:---|:---|:---|:---|
| `placement` | 字符串 | `bottom-end` | `bottom-start`, `bottom-end`, `top-start`, `top-end`, `inline-start`, `inline-end`, `bottom`, `top`, `start`, `start-start`, `start-end`, `end`, `end-start`, `end-end` | 面板相对于按钮的位置。top、bottom、start、end 与按钮中心对齐；加上 -start 或 -end 可与相应边缘对齐。inline-start 和 inline-end 分别等同于 start-start 和 end-start。start 和 end 遵循书写方向。接近视口边沿时，面板会沿按钮边缘移动或翻转到另一侧。 |
| `label` | 字符串 | 空 | — | 面板的无障碍名称。只有角色而未提供名称时，屏幕阅读器会将其读作无名称的面板。 |
| `width` | 字符串 | 空 | — | 指定面板宽度。省略时按最长一行确定，长短不一的姓名可能会把列表撑得过宽。 |
| `offset` | 字符串 | 空 | — | 按钮与面板之间的距离，取设计令牌（如 var(--sf-space-1\/3)）或 CSS 长度。留空时面板紧贴按钮；带箭头时，距离等于箭头伸出的长度。 |
| `arrow` | 布尔值 | 否 | — | 显示指向按钮的箭头，默认隐藏。面板和箭头通过同一个滤镜绘制阴影。带箭头的面板本身不滚动，默认间距等于箭头伸出的长度（space 1/2），可通过 offset 覆盖。 |
| `dismissible` | 布尔值 | 是 | — | 允许按 Esc 或点击外部关闭。需要自行处理这些交互时，将此项关闭，并在适当时机调用 close()。 |
| `surface-role` | 字符串 | `dialog` | `dialog`, `menu`, `listbox`, `group` | 面板对辅助技术呈现的角色，可以是 dialog、menu、listbox 或 group。在 sf-popover 上设置，组件会为面板设置 role，并为触发按钮设置 aria-haspopup。 |
| `unsaved` | 布尔值 | 否 | — | — |
| `open` | 布尔值 | 否 | — | 面板是否可见。此状态反映在 HTML 属性上，页面可读取或设置。 |
| `anchor` | 对象 | `null` | — | 以指定元素为锚点，如标签、列标题、单元格或其他控件。关闭时焦点返回锚点；打开时再次点击锚点会关闭面板（`reason` 为 `close`）。若未指定，面板定位在宿主和触发按钮旁。仅支持通过 JavaScript 属性设置。 |

#### 各组件共有的属性

| 属性 | 类型 | 默认值 | 可选值 | 说明 |
|:---|:---|:---|:---|:---|
| `template` | 字符串 | `default` | — | 渲染模板的名称，`default` 为内置模板。 |
| `root-class` | 字符串 | 空 | — | 为渲染的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染的元素添加自定义样式，例如 `max-width: 20rem`。 |

HTML 属性对应同名的驼峰式 JavaScript 属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 说明 |
|:---|:---|:---|
| `toggle(args?: object\|boolean)` | 布尔值 | 切换打开状态。传入布尔值可强制打开或关闭。 |
| `show()` | 布尔值 | 打开。 |
| `close(args?: object)` | 布尔值 | 关闭。 |
| `returnFocus()` | 空 | 将焦点返回触发按钮。 |

### 事件

事件在元素本身触发并向上冒泡，命名中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `sf-popover-open` | 空对象 | 打开前的请求，由 show()、toggle() 或触发按钮发起。可调用 `preventDefault()` 取消，此时面板保持关闭，调用返回 `refused`。成功打开后触发 `sf-popover-opened`。 |
| `sf-popover-opened` | 空对象 | 面板已打开。当 `show()` 或页面直接赋值使 `open` 变为 `true` 后触发。 |
| `sf-popover-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | 关闭前的请求，可由 `close()`、`toggle()`、触发按钮、Escape 或点击外部发起。调用 `preventDefault()` 可让面板保持打开。`detail.reason` 指明原因。关闭完成后触发 `sf-popover-closed`。 |
| `sf-popover-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | 面板已关闭，在 `open` 变为 `false` 后触发。`detail.reason` 指明原因，页面直接修改属性时为 `api`。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-popover>`，契约 `smart.popover`，版本 `1.12.0` |
| 发行版本 | Framework 版本 `ui-22467e65a6a9` |
| [可用程度](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已编写文档并通过专门的场景检查，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 没有占位视图。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 来源 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/popover` |
| CSS 类命名规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-popover` |

## 另请参阅

- [上下文菜单](/zh-hans/smart/navigation/context-menu/)用于对对象执行操作。
- [侧栏](/zh-hans/smart/overlays/drawer/)用于工作区内的侧边面板。
- 场景示例：[通知列表](/zh-hans/recipes/notify/notifications/)
