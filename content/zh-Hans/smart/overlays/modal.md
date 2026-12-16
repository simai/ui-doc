---
title: "模态对话框"
description: "在页面上方集中处理一个任务，关闭后让用户回到原来的位置。"
profile: reference
---

# 模态对话框

:badge[sf-modal]{variant=outline scheme=on-surface size=1/2} :badge[1.11.4]{variant=outline scheme=on-surface size=1/2}

模态对话框在页面上方呈现一个范围明确的任务，如确认操作、填写短表单或查看详情。打开时背景页面不可操作，焦点保留在对话框中，关闭后返回原处。具体操作和数据由应用定义。耗时较长的独立流程宜使用单独页面。

基于 CSS 类的[模态对话框](/zh-hans/components/overlays-media/modal/)由组件脚本根据参数构建，无需 `<sf-modal>` 标签。

## 示例

:::example {id="components/modal/smart-overview" label="效果"}
:::

## 标记

为对话框设置 `modal-id`、标题和插槽内容。按钮可以直接打开对话框，无需另写脚本：

```html
<button type="button" data-sf-modal-open="confirm">删除</button>
<sf-modal modal-id="confirm" heading="删除项目吗？" size="question">
  <p slot="content">项目将永久删除，无法恢复。</p>
  <button slot="footer" type="button" data-sf-modal-close>取消</button>
</sf-modal>
```

触发按钮的 `data-sf-modal-open` 应与目标对话框的 `modal-id` 一致。框内按钮通过 `data-sf-modal-close` 关闭指定实例。`header`、`content` 和 `footer` 分别提供标题栏、内容和底部操作区，默认标题由 `heading` 指定。底部按钮从行首排列，主操作在前，低强调度的“取消”放在最后。打印、删除记录等独立操作可添加 `data-apart` 放到行末。手机上两个操作均分一行，主操作仍在前。间距由 `--sf-modal-footer-gap` 控制，默认 `--sf-space-1/3`。`footer-class` 中的工具类可覆盖默认排列。

## 变体

### 位置

`position` · 默认 `center` · [属性参考](#属性)

对话框可居中（`center`）或靠近顶部（`top`）。从边缘滑出的侧栏和底部面板由[侧栏](/zh-hans/smart/overlays/drawer/)组件提供。

:::example {id="components/modal/smart-positions" label="居中和顶部"}
:::

### 尺寸

`size` · 默认 `form` · [属性参考](#属性)

根据内容选择尺寸：`question` 用于一个问题，`form` 用于最多约五到七个字段的短表单，`wide` 用于表格、对照或长文，`full` 使用全屏。指定 `width` 可覆盖预设宽度。在手机上，居中且不超过 `form` 的小对话框显示为等宽底部面板；`wide` 以及超过三个字段的表单使用全屏。

:::example {id="components/modal/smart-sizes" label="question、form 和 wide 的尺寸比较"}
:::

### 遮罩

`overlay-preset="default"` 提供稳定的暗色遮罩。`focus` 在遮罩基础上模糊背景。`fullscreen` 适用于确实需要整个视口才能完成的任务。

:::example {id="components/modal/smart-overlay" label="效果"}
:::

### 文档流中的对话框

`display="inline"` 将面板保留在正常文档流中。它不会创建独立浮层、阻止页面交互、锁定焦点或恢复焦点。

内嵌对话框默认可见，无需设置 `open`。调用 `close()` 将它隐藏，`open()` 在原位置重新显示，`toggle()` 切换状态。自带的关闭按钮同样可以隐藏它。下例没有设置 `open`。

:::example {id="components/modal/smart-inline" label="效果"}
:::

## 状态

### 最小化

`minimizable` 添加最小化操作。最小化后实例仍处于打开状态，但不再是可见的交互层。由于框内元素无法访问，需在外部设置带 `data-sf-modal-show` 的按钮来恢复。

:::example {id="components/modal/smart-minimized" label="效果"}
:::

## 行为

### 关闭

默认可按 `Escape`、点击遮罩或关闭按钮退出。对于必须作出决定的对话框，设置 `dismissible="false"` 可禁用这些方式，但务必保留清晰的操作按钮。多个对话框打开时，只有最上层处理 `Escape`、`Tab` 和页面锁定。

### 内容来源

默认的 `mode="inline"` 使用插槽内容。`mode="ajax"` 的 `src` 可指定 URL 或页内节点选择器，后者无需网络请求。`mode="iframe"` 使用独立文档。加载期间显示三级[加载指示器](/zh-hans/smart/feedback/spinner/)，下方显示当前页面语言的加载文字，如英文“Loading…”。加载区域设置 `role="status"`，并用相同文字设置 `aria-label`，让屏幕阅读器宣读等待状态。若在 `preload` 尚未完成时打开对话框，也会显示此状态。

请求失败时，优先显示请求返回的错误信息。没有错误文本时，显示“无法加载内容”；内嵌文档则显示“无法加载内嵌页面”。这些文字随[页面语言](/zh-hans/guide/size-and-type/language/)变化，产品可通过 `SF.language.register('sf-modal', …)` 注册语言。

:::example {id="components/modal/smart-local-content" label="效果"}
:::

放在 `<sf-modal>` 内且没有 `slot` 的元素也会成为内容，紧接在 `content` 插槽之后，与 `sf-drawer` 一致。例如 `<sf-modal modal-id="about" heading="关于项目"><p>…</p></sf-modal>` 会在框内显示段落。

使用远程内容时，由应用负责权限、CSP、错误处理和内容可信性。内嵌文档占一个 `Tab` 焦点位置。对话框不读取外部文档，并保留自身的关闭按钮。

### 插槽内容以副本显示

连接到页面时，`<sf-modal>` 读取具名插槽及未指定插槽的内容，然后显示它们的副本。普通对话框将副本渲染到 `body` 末尾的 `[data-sf-modal-portal]`，内嵌对话框则渲染到元素内部。重新渲染时可能产生新的副本。渲染前取得的插槽元素引用将指向脱离文档的原节点，注册在它上面的 `addEventListener` 不会收到副本的事件。

用事件委托处理对话框交互：在 `document` 上监听 `submit` 或 `click`，并检查 `event.target`。如需直接访问显示的元素，请在 `await modal.whenRendered()` 之后查找。

:::example {id="components/modal/smart-form" label="效果"}
:::

字段校验采用同样的方式：在 `document` 上监听 `focusout` 和 `submit`，从事件中取得实际字段。用 `SF.Input.setState` 更新显示中的副本。在处理程序中调用 `close()` 后，焦点返回触发元素。

### 校验对话框中的表单

:::example {id="smart-components/modal/validation" label="效果"}
:::

### 配置外观

`show-header`、`show-close`、`show-footer`、`close-on-esc`、`close-on-overlay`、`overlay`、`position`、`fullscreen`、`width` 和 `height` 可独立配置。通过 `root-class`、`overlay-class`、`surface-class`、`panel-class`、`header-class`、`body-class`、`content-class` 和 `footer-class` 定制外观。尺寸优先使用 SIMAI Framework 令牌。表面圆角使用大型区块的 `--sf-radius--surface`，关闭和最小化按钮使用紧凑图标按钮自身的圆角。

### 限制在区块内的对话框

通常对话框渲染在 `body` 末尾并覆盖整个视口。如果 `<sf-modal>` 位于带 `data-sf-overlay-container` 的元素中，遮罩和面板会渲染在该元素内，只覆盖此区域。容器获得 `contain: layout`，背景页面仍可滚动。这样可以让编辑器或文档示例拥有独立的对话框。此页的表单、内容来源和表单校验示例都采用该方式。此属性也适用于[限制在区块内的侧栏](/zh-hans/smart/overlays/drawer/#限制在区块内的面板)。

```html
<div data-sf-overlay-container class="h-e6">
  <sf-modal modal-id="preview" heading="示例">…</sf-modal>
</div>
```

区块高度由页面设置，对话框覆盖范围以区块边界为准。

### 方法与事件

`open()`、`close()`、`toggle()`、`hide()`、`show()`、`setSrc()` 和 `reloadContent()` 管理同一个实例。`sf-modal-open`、`sf-modal-close`、`sf-modal-minimize` 和 `sf-modal-expand` 可取消。只有接受并完成状态切换后才会触发相应的 `sf-modal-opened`、`sf-modal-closed`、`sf-modal-minimized` 或 `sf-modal-expanded`。内容加载事件为 `sf-modal-content-upload` 和 `sf-modal-content-uploaded`。

与 `sf-drawer` 一样，这些事件会冒泡到 `document`。`event.detail.modalId` 标识来源对话框，`modal:ready` 和 `modal:update` 报告渲染状态。`onBeforeOpen()`、`onAfterOpen()` 等辅助方法以及传给 `SF.create` 的处理程序只接收当前实例的事件。注册在外层对话框上的普通监听器也会收到内层事件，应检查 `event.detail.modalId`。辅助方法的第二个参数接受 `addEventListener` 选项，例如 `modal.onAfterClose(handler, {once: true})` 仅处理本实例下一次关闭。

```js
const modal = await SF.createAsync('modal', {
  modalId: 'confirm-delete',
  heading: '删除项目吗？',
  html: '<p slot="content">项目及其文件将永久删除，无法恢复。</p>',
  onAfterClose: () => refreshList(),
});
document.body.append(modal);
await modal.whenRendered();
modal.open();
```

## 无障碍

- 通过可见的 `heading` 或 `aria-label` 为对话框命名。若均未设置，会使用当前页面语言的通用名称，如英文“Dialog”。
- 打开的模态对话框具有 `dialog` 角色和 `aria-modal="true"`。`Tab` 与 `Shift+Tab` 将焦点保留在对话框内，其他页面内容不可操作。聚焦面板时，第一次按 `Tab` 可移到第一个字段。使用按钮、`Escape` 或 `close()` 关闭后，焦点返回触发元素。初始目标可通过下表中的 `initial-focus` 指定。
- 如果没有设置 `dismissible="false"` 或 `close-on-esc="false"`，按 `Escape` 可关闭顶层对话框。若其中还有打开的 `sf-popover`、日历、列表或工具提示，第一次只关闭最内层浮层。禁用默认关闭方式时，应提供可见按钮来完成任务。
- 关闭与最小化按钮使用当前页面语言提供相应的无障碍名称。
- 内嵌模式（`display="inline"`）使用 `region` 角色，不限制焦点。
- 对于使用 `data-sf-modal-open` 的触发按钮，SIMAI Framework 不会自动添加 `aria-haspopup`、`aria-expanded` 或 `aria-controls`。请根据需要设置，例如 `aria-haspopup="dialog"`。

## API 参考

### 属性

| 属性 | 类型 | 默认值 | 可选值 | 说明 |
|:---|:---|:---|:---|:---|
| `modal-id` | 字符串 | 空 | — | 对话框的 `id`，供带 `data-sf-modal-close` 或 `data-sf-modal-hide` 的按钮定位实例。留空时使用标签的 `id`，若仍为空则按页面中的位置生成名称。 |
| `heading` | 字符串 | — | — | 默认标题栏中的标题。留空时使用当前页面语言的通用名称，英语为“Dialog”。 |
| `text` | 字符串 | 空 | — | 未提供内容时显示的纯文本。 |
| `autoload` | 布尔值 | 否 | — | 首次渲染后立即打开一次，不播放动画。 |
| `minimizable` | 布尔值 | 否 | — | 在标题栏中显示最小化按钮（内嵌模式除外）。`minimize()` 和 `minimized` 使对话框保持打开，但不再可见。 |
| `hide-modifier` | 字符串 | 空 | — | 最小化按钮的 CSS 类。 |
| `overlay` | 布尔值 | 是 | — | 在面板后显示遮罩。内嵌模式始终不显示遮罩。 |
| `show-header` | 布尔值 | 是 | — | 显示标题栏，包括标题或标题插槽和相关按钮。 |
| `show-close` | 布尔值 | 是 | — | 允许关闭时，在标题栏中显示关闭按钮。 |
| `show-footer` | 布尔值 | 是 | — | 显示底部操作区的插槽内容。 |
| `close-on-esc` | 布尔值 | 是 | — | 允许按 Escape 关闭最上层对话框。 |
| `close-on-overlay` | 布尔值 | 是 | — | 允许点击遮罩关闭最上层对话框，但带输入字段的对话框不会因此关闭（C159 (6)）。 |
| `initial-focus` | 字符串 | `auto` | `auto`, `safe`, `first`, `panel` | 打开时的焦点（C25、C39）。`auto` 优先选择页面设置的 `[autofocus]`；确认对话框（含危险操作或 sf-confirm）优先聚焦安全选项“取消”；带字段的对话框优先聚焦第一个字段（C159 (9)），否则聚焦面板。`safe` 选择存在的安全选项，`first` 选择内容中的第一个元素（不含标题栏的 ×），`panel` 选择面板。 |
| `preserve-scroll-gap` | 布尔值 | 是 | — | 锁定页面时，在页面末端内边距上补偿滚动条宽度以防布局移动。`false` 表示不调整内边距。 |
| `position` | 字符串 | `center` | `center`, `left`, `right`, `inline-start`, `inline-end`, `top`, `bottom` | 对话框位置：`center` 或 `top`。侧边面板（`inline-start`、`inline-end`，物理方向为 `left` 和 `right`）和底部面板由 sf-drawer 提供（C157 (1)）。旧名称在 2027-01-01 前仍可用，会记录到 `SF.deprecations` 并按面板显示。侧栏采用尺寸 `1`（24rem），底部面板使用通用样式（最大 44rem，带手柄，向下滑动关闭）。 |
| `size` | 字符串 | `form` | `form`, `question`, `wide`, `full`, `auto` | 按用途指定宽度（C159 (1)，确认框见 C39）。默认 `form` 为 36rem（紧凑时 32rem），适合约五到七个字段。`question` 为 28rem（紧凑时 26rem），边框内的标题、正文和底部操作区沿同一侧对齐，× 位于角落，按钮从行首排列。`wide` 为 48rem（紧凑时 44rem），适合阅读、表格和比较。`full` 为全屏。`auto` 是默认值的旧名称。小于 `sm`（32rem）时，居中对话框变为等宽底部面板，最高比视口少一个间距等级，按钮均分一行。`wide`、`full` 和超过三个字段的表单占满屏幕（C159 (2)）。显式 `width` 优先。侧边面板（`position` 为 `inline-*`）沿用 sf-drawer 的宽度。 |
| `mode` | 字符串 | `inline` | `inline`, `ajax`, `iframe` | 内容来源：`inline` 使用元素自身的内容，`ajax` 从 `src` 的地址或 `#id` 节点加载，`iframe` 在内嵌文档中显示 `src`。 |
| `display` | 字符串 | `modal` | `modal`, `inline` | `modal` 覆盖页面。`inline` 在文档流中显示，不需设置 `open`。 |
| `src` | 字符串 | 空 | — | 在 `ajax` 模式下指定 URL 或要读取内容的元素 `#id`；在 `iframe` 模式下指定框架地址。 |
| `preload` | 布尔值 | 是 | — | 打开前预加载 `src`。设为 `false` 时在首次打开时加载。 |
| `fullscreen` | 布尔值 | 否 | — | 占满整个视口。 |
| `width` | 字符串 | 空 | — | 面板宽度，CSS 长度（设置 `--sf-modal-width`）。 |
| `height` | 字符串 | 空 | — | 面板高度，CSS 长度（设置 `--sf-modal-height`）。 |
| `backdrop-blur` | 字符串 | 空 | — | 模糊遮罩后的页面。属性无值或为 `true` 时使用 `blur-type` 的强度，也可直接指定 `none`、`small`、`medium`、`large`。 |
| `blur-type` | 字符串 | `medium` | `none`, `small`, `medium`, `large` | `backdrop-blur` 使用的模糊强度。 |
| `overlay-preset` | 字符串 | `default` | `default`, `focus` | 遮罩预设。default 使用通用的 64 级黑色遮罩，focus 在此基础上轻微模糊背景。 |
| `overlay-class` | 字符串 | 空 | — | 遮罩的 CSS 类。最后应用，可覆盖预设样式。 |
| `close-class` | 字符串 | 空 | — | 关闭按钮的 CSS 类。 |
| `surface-class` | 字符串 | 空 | — | 对话框表面的 CSS 类。 |
| `surface-padding` | 字符串 | 空 | — | 表面的内边距，CSS 长度（设置 `--sf-modal-surface-padding`）。 |
| `panel-class` | 字符串 | 空 | — | 承载表面的面板容器所用的 CSS 类。 |
| `header-class` | 字符串 | 空 | — | 标题栏的 CSS 类。 |
| `body-class` | 字符串 | 空 | — | 可滚动正文区域的 CSS 类。 |
| `content-class` | 字符串 | 空 | — | 插槽内容包裹层的 CSS 类。 |
| `footer-class` | 字符串 | 空 | — | 底部区域的 CSS 类。默认按钮间保留小间距，使用自定义类可覆盖默认对齐和间距。 |
| `unsaved` | 布尔值 | 否 | — | 标记对话框含未保存更改。用户编辑字段时也会自动设置。关闭请求 `sf-modal-close` 通过 `detail.unsaved` 提供此标记。如果处理程序没有取消请求，带字段的对话框在通过 Escape、×、“取消”或外部点击关闭前会询问“放弃更改并关闭吗？”（C159 (6)）。排在首位的红色“放弃更改”关闭对话框，初始聚焦的低强调度“继续编辑”保留对话框。主操作、已确认的回答和脚本调用 `close()` 不会再次询问。 |
| `dismissible` | 布尔值 | 是 | — | `false` 表示 Escape、遮罩和关闭按钮均无法关闭；页面仍可使用自己的操作按钮或 `close()` 关闭。 |
| `open` | 布尔值 | 否 | — | — |
| `minimized` | 布尔值 | 否 | — | — |
| `aria-label` | 字符串 | 空 | — | — |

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
| `open(args?: object\|boolean)` | 对象 | 打开对话框；若已打开则移至最前。先触发可取消的 sf-modal-open，投影完成后触发 sf-modal-opened。如果指定 src，则加载远程内容。options.animate 或布尔参数控制动画。返回元素本身。 |
| `close(args?: object)` | 对象 | 发出可取消的 sf-modal-close 后播放关闭动画、恢复焦点并触发 sf-modal-closed。两个事件均携带 options.reason（close、escape、outside、cancelled 或 api，默认 api）。返回元素本身。 |
| `minimize()` | 对象 | 执行 minimize 操作。 |
| `expand()` | 对象 | 执行 expand 操作。 |
| `toggle()` | 对象 | 如果已打开则调用 close()，否则调用 open()。返回元素本身。 |
| `reloadContent()` | 对象 | 清除远程内容并重新加载 src，即使对话框已关闭且未启用 preload 也会执行。返回元素本身。 |
| `confirm(args?: object)` | 对象 | 执行 confirm 操作。 |
| `getSlotHtml(name: string)` | 字符串 | 返回已捕获的具名插槽内容的 HTML，仅供读取。对话框会放置页面自身的节点，不依赖返回的 HTML 渲染。 |
| `hide()` | 对象 | 发出可取消的 sf-modal-minimize 后最小化打开的浮层，然后触发 sf-modal-minimized。内嵌模式不执行此操作。返回元素本身。 |
| `show()` | 对象 | 发出可取消的 sf-modal-expand 后恢复最小化的对话框，并触发 sf-modal-expanded。返回元素本身。 |
| `setSrc(src: string)` | 对象 | 设置 src，中止当前请求并清除远程内容。如果允许加载，则加载新来源。返回元素本身。 |
| `getModalRoot()` | 对象或空值 | 返回已渲染的 .sf-modal 元素，渲染前返回 null。 |
| `onKeyDown(event: KeyboardEvent)` | 空 | 组件注册在文档上的 keydown 处理程序。close-on-esc 允许时，Escape 关闭顶层对话框，Tab 保留在其中。应用无需直接调用。 |
| `resetRemoteContent()` | 空 | 清除已加载的远程 HTML、错误和加载状态，中止正在进行的请求。 |
| `clearPortal()` | 空 | 卸载渲染结果，并移除承载对话框的 portal 根节点（如果存在）。 |
| `onBeforeOpen(handler: function, options?: object\|boolean)` | 对象 | 在元素上订阅 `sf-modal-open`，只接收本实例事件。返回元素本身。 |
| `onAfterOpen(handler: function, options?: object\|boolean)` | 对象 | 在元素上订阅 `sf-modal-opened`，只接收本实例事件。返回元素本身。 |
| `onBeforeClose(handler: function, options?: object\|boolean)` | 对象 | 在元素上订阅 `sf-modal-close`，只接收本实例事件。返回元素本身。 |
| `onAfterClose(handler: function, options?: object\|boolean)` | 对象 | 在元素上订阅 `sf-modal-closed`，只接收本实例事件。返回元素本身。 |
| `onBeforeHide(handler: function, options?: object\|boolean)` | 对象 | 在元素上订阅 `sf-modal-minimize`，只接收本实例事件。返回元素本身。 |
| `onAfterHide(handler: function, options?: object\|boolean)` | 对象 | 在元素上订阅 `sf-modal-minimized`，只接收本实例事件。返回元素本身。 |
| `onBeforeShow(handler: function, options?: object\|boolean)` | 对象 | 在元素上订阅 `sf-modal-expand`，只接收本实例事件。返回元素本身。 |
| `onAfterShow(handler: function, options?: object\|boolean)` | 对象 | 在元素上订阅 `sf-modal-expanded`，只接收本实例事件。返回元素本身。 |
| `onModalReady(handler: function, options?: object\|boolean)` | 对象 | 如果已渲染，立即用 modal:ready 事件调用处理程序；否则订阅本实例的 modal:ready。返回元素本身。 |
| `onModalUpdate(handler: function, options?: object\|boolean)` | 对象 | 在元素上订阅 `modal:update`，只接收本实例事件。返回元素本身。 |

### 事件

事件在元素本身触发并向上冒泡，命名中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `sf-modal-open` | `{ modalId: string, phase: string }` | — |
| `sf-modal-opened` | `{ modalId: string, phase: string }` | — |
| `sf-modal-close` | `{ modalId: string, phase: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | — |
| `sf-modal-closed` | `{ modalId: string, phase: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", accepted: boolean }` | — |
| `sf-modal-minimize` | `{ modalId: string, phase: string }` | — |
| `sf-modal-minimized` | `{ modalId: string, phase: string }` | — |
| `sf-modal-expand` | `{ modalId: string, phase: string }` | — |
| `sf-modal-expanded` | `{ modalId: string, phase: string }` | — |
| `sf-modal-content-upload` | `{ modalId: string, src: string, remote: object }` | — |
| `sf-modal-content-uploaded` | `{ modalId: string, src: string, remote: object }` | — |
| `modal:ready` | `{ component?: any, modal?: any, modalId?: string, root?: any }` | 对话框首次完成渲染。事件冒泡，composed 为 true；detail.modal 是发出事件的 sf-modal。 |
| `modal:update` | `{ component?: any, modal?: any, modalId?: string, root?: any }` | 对话框在首次渲染之后又完成一次渲染。事件冒泡，composed 为 true；detail.modal 是发出事件的 sf-modal。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-modal>`，契约 `smart.modal`，版本 `1.11.4` |
| 发行版本 | Framework 版本 `ui-22467e65a6a9` |
| [可用程度](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已编写文档并通过专门的场景检查，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 没有占位视图。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 作为对话框朗读。需要提供标签或 `aria-label`，支持 `Tab`、`Shift+Tab` 和 `Esc`。 |
| 来源 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/modal` |
| CSS 类命名规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-modal` |

## 另请参阅

- [侧栏](/zh-hans/smart/overlays/drawer/)用于带遮罩的侧边面板、非模态面板、固定栏和底部面板。
- [弹出层](/zh-hans/smart/overlays/popover/)用于按钮旁的小面板。
- [基于 CSS 类的模态对话框](/zh-hans/components/overlays-media/modal/)无需使用 `<sf-modal>` 标签。
- 场景示例：[选择行与批量操作](/zh-hans/recipes/remove/bulk-actions/)、[含表单的对话框](/zh-hans/recipes/edit/dialog-form/)、[删除](/zh-hans/recipes/remove/delete/)
