---
title: "编辑器覆盖层"
description: "在已渲染的页面上方显示边框、标签、操作栏、插入点和结构树，供页面编辑器使用。"
---

# 编辑器覆盖层

:badge[sf-editor-overlay]{variant=outline scheme=on-surface size=1/2} :badge[1.12.12]{variant=outline scheme=on-surface size=1/2}

编辑器覆盖层支持直接在页面上编辑。它在根据 Composition Document 渲染的页面上显示悬停和选中边框、区块名称和徽标、操作栏、区块之间的插入点，以及可用键盘操作的结构树。覆盖层不会修改页面，打开和关闭编辑器时发布内容一致。

## 示例

:::example {id="smart-components/composition-overlay/overview" label="选择区块"}
:::

## 标记

把覆盖层放在画布前面，用 `for` 指向画布：

```html
<sf-editor-overlay for="canvas" label="页面结构"></sf-editor-overlay>
<div id="canvas">
  <section data-sf-composition-id="page">
    <h3 data-sf-composition-id="title">关于我们</h3>
  </section>
</div>
```

画布元素包含 `SF.Composition.render` 生成的 HTML，每个 Document 节点都有 `data-sf-composition-id` 属性。可用 `for` 指定画布的 `id`，也可用 `attach({canvas})` 显式传入画布。SIMAI Framework 加载器只在页面含有 `sf-editor-overlay` 标签时按需加载覆盖层，因此调用方法前须等待 `customElements.whenDefined('sf-editor-overlay')`。

将覆盖层放在同一滚动区域内、画布之前。结构树在 Tab 顺序中位于最前，边框和操作栏随内容滚动。覆盖层本身不占空间，但在设置了 `gap` 的 flex 或 grid 容器中会多出一个间距，因此建议用普通块元素作为父容器。

用 `setDocument({document, options: {describe}})` 传入 Document。`describe(node)` 返回节点的名称和徽标 `{label, badges}`。例如，多页共用的区块可返回 `{label: '页眉', badges: ['共享']}`。未指定名称时显示节点的 `id`，最多显示四个徽标。

## 行为

### 操作

用 `setActions({actions})` 为选中节点设置操作，最多 16 个。只有 `id` 和 `label` 必填，`id` 须匹配 `^[a-z][a-z0-9-]{0,63}$`。

操作栏开头显示选中区块的图标和名称，由 `describe(node)` 返回的 `{label, icon}` 提供，过长的名称以省略号截断。边框上方没有标签；应用通过“设置”等操作打开侧栏以编辑区块属性。随后显示分组的图标操作。相邻且 `priority` 相同的操作为一组，`drag_indicator` 拖动手柄单独成组。按钮间距为 4 px，组间分隔线宽 1 px。单行最多显示五个图标操作，其余操作以及没有图标的操作收进末尾的 ⋯“更多”菜单。应用可给常用操作配上图标并排在前面。

- `icon` 指定图标名称。按钮使用尺寸为 `1/2` 的 `sf-icon-button`（32 px，手机上 44 px）。`label` 同时提供无障碍名称和工具提示文本，提示中还显示快捷键。没有图标的操作显示在“更多”菜单内。
- `priority` 决定空间不足时整组收起的顺序。未指定优先级的组最先进入“更多”，其余组按数字从大到小依次收起。设置为 `"pin"` 的组和拖动手柄始终保留。
- `shortcut` 指定提示中显示的快捷键，如 `⌥↑`、`⌥↓`、`⌘D`、`⌫` 或 `Enter`。焦点在树、操作栏或框架内时，快捷键对选中节点执行与按钮相同的操作。`⌘` 表示 Command 或 Control，`⌫` 表示 Backspace 或 Delete。
- `disabled` 将按钮原地置灰，旁边的按钮不会移动，快捷键也随之停用。
- `tone: 'danger'` 只改变悬停时的颜色。
- 图标为 `drag_indicator` 的操作用作区块的拖动手柄，见“插入与移动”。

在手机上（宽度小于 `sm`，即 32rem），操作栏固定在屏幕底部，按钮尺寸为 44 px。“+”在选中区块之后添加区块。手机布局不显示拖动手柄。

点击按钮发送 `sf-editor-overlay-apply`，数据为 `{action, scope: 'entry', ids}`。由应用决定如何处理节点。操作栏按 `id` 原地更新按钮，重复调用 `setActions` 会保留焦点和工具提示，因此每次状态变化都可以调用。

`placement` 指定操作栏的位置。默认值 `top` 将其放在区块上方并右对齐，适用于各种宽度，也不会遮住区块。为使第一个区块上方也有空间，滚动区域的上内边距至少须容纳操作栏高度（40 px）和间距，否则操作栏会移到区块下方。`side` 适用于区块一侧通常留有空间的应用。空间不足时操作栏回到上方。如果区块高于视口，只要区块仍可见，操作栏就会吸附在滚动区域边缘。

选择一个段落，然后用操作栏移动、复制或删除它。键盘上对应的快捷键为 `⌥↑`、`⌥↓`、`⌘D` 和 `⌫`。段落到达边界时，无法继续移动的按钮会原地置灰。

:::example {id="smart-components/composition-overlay/actions" label="选中区块的操作栏" preview=sandbox log="sf-editor-overlay-apply" log_console=true log_open=false}
:::

### 选择节点

使用鼠标、键盘或 `select({id})` 选择节点会发送 `sf-editor-overlay-select`，包含 `{ids, id}`；组合宿主还会收到 `node_id`。`null` 表示已取消选择。`select({id, options: {emit: false}})` 可静默选择节点，例如与应用侧栏的选中项同步。悬停边框宽 1 px，选中边框宽 2 px。两者都不添加填充色，内容保持发布时的外观。

再次点击选中节点、双击节点，或在树中的选中节点上按 `Enter`，都会发送 `sf-editor-overlay-open`。`trigger` 分别为 `click`、`dblclick` 或 `enter`。应用据此打开节点属性或开始编辑。

[页首示例](#示例)演示了如何选择节点和取消选择。

### 插入与移动

同一时间只显示一个插入点。指针接近两个区块的交界时会出现细线和 24 px 的“+”按钮，指针移开后保留 140 毫秒，以便移到按钮上。只有按钮接收指针事件，线下方的区块仍可点击。键盘导航时，操作栏之后有一个插入点，位于选中区块之后。选择插入点会发送 `sf-editor-overlay-insert`，包含 `{parent, slot, index}`（组合宿主还会收到 `parent_id`）。从素材库拖入时还会携带 `{item, from, mode}`，分别表示拖入的项目、来源列表和操作模式。`accepts` 列出允许拖到画布上的 [`sf-sortable` 分组](/zh-hans/smart/editor/sortable/)。通过 `drag_indicator` 手柄拖动区块时，区块会变淡，细线标出目标位置，画布靠近边缘时自动滚动；按 `Escape` 取消。未设置手柄时，在通过 `for` 连接的画布上可拖动选中节点的标签。移动发送 `sf-editor-overlay-move`，包含 `{ids, id, parent, position, slot}`。其中 `position` 是排除区块本身后在同级节点中的位置。组合宿主还会收到 `node_id`、`parent_id` 和 `index`。只点击而未移动不会触发此事件。

新的 Document 或节点列表改变顺序、添加或删除节点时，区块和边框会在 180 毫秒内移到新位置。启用 `prefers-reduced-motion` 时没有移动动画。

`setDropFilter({filter: (place, item) => boolean})` 隐藏应用不会接受的放置位置，最终由 Document 验证。`setInsertionTarget({target: {parent_id, slot, index}})` 在画布上标出应用将要插入区块的位置，传入 `{target: null}` 可清除标记。

将指针移到两个段落之间，点击“+”插入段落；也可以选中段落后拖动手柄。日志会显示插入位置和移动结果。

:::example {id="smart-components/composition-overlay/insert-move" label="插入和移动段落" preview=sandbox log="sf-editor-overlay-insert sf-editor-overlay-move" log_console=true log_open=false}
:::

### 框架内的画布

如果编辑画布位于同源 iframe 中，用 `frame` 代替 `for` 指定其 `id`，或调用 `attachFrame({iframe})`。覆盖层不会读取框架中的 Document。应用用 `setNodes({nodes, options: {describe}})` 传入扁平节点列表，`describe(node)` 返回节点名称和徽标。边框、操作栏、插入点和支持键盘操作的树都和普通画布一样绘制在框架上方。对于顶层列表，`sf-editor-overlay-insert` 的 `parent_id` 为空，`slot` 为 `default`。

标记为可编辑的节点支持就地编辑。可在树中按 `Enter` 或调用 `edit({id})` 开始编辑纯文本。按 `Enter` 保存，按 `Escape` 取消。保存后，`sf-editor-overlay-change` 携带 `id`、`value` 和 `previous`；取消该事件会恢复旧文本。如果应用直接更新框架文档，应在更新后调用 `setNodes`，这样节点会平滑移动到新位置，无须重新加载框架。在框架内按空格不会启动移动，应使用应用设置的操作快捷键（如 `⌥↑`、`⌥↓`）。

文档中的示例在隔离框架中运行，覆盖层无法访问其中嵌套的框架，因此本页没有可操作的框架画布示例。除访问框架外，其余交互与上面的示例一致。

### 由应用执行更改

事件只表达操作意图。应用更新 Document、按预期修订版本保存、验证并重新渲染画布，然后将新的 Document 传回覆盖层。

加载后，`SF.CompositionOverlay` 提供事件名称常量 `OVERLAY_EVENTS`、按文档顺序返回节点的 `overlayNodes(document)`，以及在传入覆盖层前验证操作的 `checkOverlayActions(actions)`。

### 界面标签

覆盖层根据页面语言（俄语或英语）设置树、操作栏和播报文本。使用 `setMessages({messages})` 可以覆盖这些文本。

```js
await customElements.whenDefined('sf-editor-overlay');
overlay.attach({canvas});
overlay.setDocument({document, options: {
  describe: (node) => ({label: titleOf(node), badges: node.shared ? ['共享'] : []}),
}});
overlay.setActions({actions: [
  {id: 'move', label: '移动', icon: 'drag_indicator'},
  {id: 'move-up', label: '上移', icon: 'arrow_upward', shortcut: '⌥↑'},
  {id: 'remove', label: '删除', icon: 'delete', shortcut: '⌫', tone: 'danger'},
]});
overlay.setDropFilter({filter: (place, item) => place.slot === 'default'});
overlay.addEventListener('sf-editor-overlay-apply', (event) => {
  applyAction(event.detail.action, event.detail.ids[0]);
});
```

## 无障碍

- 结构树（`role="tree"`）提供键盘操作画布的方式。用 `label` 为树命名，例如“页面结构”。
- 上下方向键按文档顺序切换节点，左方向键移到父节点，右方向键移到第一个子节点，`Home` 和 `End` 分别移到开头和末尾。`Enter` 打开操作栏，`Escape` 返回或取消选择。
- `Space` 开始移动选中节点，用方向键选择位置，`Enter` 放置，`Escape` 取消。选择和移动的每一步都会播报。
- 操作栏在 Tab 顺序中只占一站。再次按 `Tab` 进入时会回到上次聚焦的操作，`Home` 和 `End` 跳到两端，方向键在栏内移动。
- 操作快捷键（`shortcut`）优先于上述按键处理。
- 覆盖层位于抽屉和模态窗口下方，颜色取自主题令牌；启用 `prefers-reduced-motion` 时会关闭动画。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `for` | 字符串 | 空 | — | 覆盖层所对应的画布元素的 id。 |
| `frame` | 字符串 | 空 | — | 同源 iframe 画布的 id（框架模式通过 `setNodes` 提供节点）。 |
| `accepts` | 字符串 | 空 | — | 允许拖到画布上的 `sf-sortable` 组名，以空格分隔。 |
| `label` | 字符串 | 空 | — | 结构树的名称；默认使用语言文件中的 `runtime.tree`。 |
| `placement` | 字符串 | `top` | `top`, `side` | 操作栏的位置。默认值 `top` 表示在区块上方右对齐；`side` 表示在区块一侧，空间不足时移到上方。 |
| `passive` | 是/否 | 否 | — | 启用后，覆盖层停止处理画布输入。点击、双击、键盘、悬停和拖动操作会传给页面，也会传给应用放入选中区块的编辑器。选中状态和边框保留，操作栏、插入点和拖动手柄隐藏，结构树退出 Tab 顺序。关闭后覆盖层恢复接收输入。 |
| `actions` | 列表 | `[]` | — | 选中节点的操作，最多 16 条 `{id, label}`，可选字段为 `icon`、`shortcut`、`disabled`、`tone` 和 `priority`，验证规则与 `setActions` 相同。操作栏分组显示最多五个图标操作。相邻且优先级相同的操作属于同组，`drag_indicator` 手柄单独成组。其余操作以及没有图标的操作放在 ⋯“更多”中。按 C155，`priority` 可以是从 1 开始的整数（数字越大越早收起，未设置的最先收起），也可以是 `"pin"`（始终保留）。 |
| `messages` | 对象 | `{}` | — | 覆盖语言文件的应用文案，通过 `setMessages` 设置。 |
| `insertion-target` | 对象 | `{}` | — | 应用保持标记的插入位置 `{parent_id, slot, index}`，通过 `setInsertionTarget` 设置。 |

#### 通用属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 说明 |
| :--- | :--- | :--- |
| `attach(args: object)` | — | 在画布元素上方绘制，保留画布本身的内容。 |
| `attachFrame(args: object)` | — | 在通过 `set-nodes` 提供节点的同源 iframe 画布上方绘制。 |
| `setDocument(args: object)` | — | 读取页面文档的区块。 |
| `setNodes(args: object)` | — | 读取扁平节点列表（框架模式）。 |
| `setDropFilter(args: object)` | — | `filter({parent_id, slot, index}, item)` 隐藏不可放置的位置。 |
| `setActions(args: object)` | — | 设置选中节点的操作（actions）。 |
| `setMessages(args: object)` | — | 设置应用自定义文案（messages）。 |
| `setInsertionTarget(args: object)` | — | 设置要标记的插入点（insertion-target）。 |
| `select(args: object)` | — | 选择节点，支持 `{focus, emit}`。 |
| `edit(args: object)` | 是/否 | 开始编辑可编辑节点中的纯文本。 |
| `refresh()` | — | 重新测量画布。 |

### 事件

事件在元素自身触发并冒泡。事件名中的动词遵循[公共词汇表](/zh-hans/guide/smart-components/names/)。基础元素的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-editor-overlay-select` | `{ ids: array, id: any, node_id: any }` | 选中节点或取消选择；`detail` 中包含 `node_id`。 |
| `sf-editor-overlay-apply` | `{ action: string, scope: any, ids: array }` | 选中节点的工具栏操作被触发，应用执行相应的自定义操作。 |
| `sf-editor-overlay-insert` | `{ parent: any, slot: string, index: integer, item?: string, from?: string, mode?: "move" \| "copy", parent_id: any }` | 选定插入点或将素材库项目拖到画布上；事件包含位置 `{parent, slot, index}`，拖入时还包含项目。`detail` 中含有 `parent_id`。 |
| `sf-editor-overlay-move` | `{ ids: array, id: any, parent: any, position: number, slot: string, node_id: any, parent_id: any, index: integer }` | 用鼠标或键盘移动了节点。位置为 `{id, parent, position}`，`detail` 中还包含 `node_id`、`parent_id` 和 `index`。 |
| `sf-editor-overlay-change` | `{ id: any, value: string, previous: string }` | 已接受纯文本更改；取消事件将恢复编辑前的文本。 |
| `sf-editor-overlay-open` | `{ ids: array, id: any, node: any, point: object\|null, trigger: "click" \| "dblclick" \| "enter" }` | 用户请求打开节点：再次点击选中节点、双击节点，或在树中的选中节点上按 Enter。每个手势只发送一次，被动模式下不会发送；框架画布中的可编辑节点会打开自带的纯文本编辑器。 |

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-editor-overlay>`，契约 `smart.editor-overlay`，版本 `1.12.12` |
| 发行版本 | Framework 发行版 `ui-da57c86bfa12` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：后续版本可能变更。已在 Studio 中运行，尚未经产品验证。 |
| 代码加载前 | 没有占位元素。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 读屏软件将其识别为树。建议提供标签或 `aria-label`。支持的按键有 `↑`、`↓`、`←`、`→`、`Home`、`End`、`Enter`、空格和 `Esc`。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/editor-overlay` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-editor-overlay` |

## 另请参阅

- [拖放排序](/zh-hans/smart/editor/sortable/)：从区块素材库向画布拖入项目。
- [行内编辑器](/zh-hans/smart/editor/inline-editor/)：编辑选中节点的文本。
- [页面编辑器的工作原理](/zh-hans/guide/layouts/editor/overview/)：编辑器各部分如何协作。
