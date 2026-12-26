---
title: "工作区"
description: "由导航栏、列表、主区域和面板组成的应用界面，随所在区块的宽度调整布局。"
---

# 工作区

**工作区**是一种由导航栏、列表、主区域和面板组成的应用布局，例如同时显示会话列表、当前会话和来源预览。它根据自身容器的宽度调整，因此也适用于嵌入其他页面或侧栏。样式已包含在 `core.css` 中，脚本已包含在 `core.js` 中，无须单独加载。

## 示例

:::example {id="guide/workspace/overview" label="列表、会话和面板"}
:::

## 标记

以下区域依次作为 `.sf-workspace` 的直接子元素，每个区域均可省略。标记中的顺序同时决定阅读和 `Tab` 导航顺序。工作区占满父容器的高度，各区域可独立滚动。

- `.sf-workspace-rail` — 导航栏。
- `.sf-workspace-list` — 列表。
- `.sf-workspace-main` — 主区域，其中包含 `.sf-workspace-back` 按钮。
- `.sf-workspace-panel` — 面板。

## 如何响应宽度变化

| 区块宽度 | 显示内容 |
|:---|:---|
| 达到宽布局阈值（64rem） | 导航栏、列表、主区域和已打开的面板并排显示 |
| 达到中等阈值（40rem） | 导航栏、列表和主区域并排显示。打开的面板浮在上方 |
| 更窄 | 显示带导航栏的列表或主区域。打开的面板浮在上方 |

容器查询不能读取变量，因此阈值通过类指定。中等阈值由 `sf-workspace--split-g6`、`-h0`、`-h2`、`-h4` 控制（分别为 32、40、48、56rem，默认 `h0`）；宽布局阈值由 `sf-workspace--wide-h4`、`-h6`、`-h8`、`-i0`、`-i2` 控制（分别为 56、64、72、80、96rem，默认 `h6`）。中等阈值必须小于宽布局阈值。

区域宽度通过以下公开变量设置：

| 变量 | 默认值 | 含义 |
|:---|:---|:---|
| `--sf-workspace-rail` | `auto` | 导航栏宽度，默认由内容决定 |
| `--sf-workspace-list` | `var(--sf-g0)`，20rem | 与主区域并排时的列表宽度 |
| `--sf-workspace-panel` | `var(--sf-g1)`，22rem | 并排或浮层布局中的面板宽度 |
| `--sf-workspace-gap` | `var(--sf-0)` | 区域之间的间距 |
| `--sf-workspace-divider-color` | `var(--sf-outline-variant)` | 区域间分隔线的颜色 |
| `--sf-workspace-drawer-background-color` | `var(--sf-surface-popup)` | 浮层面板的背景色 |

主区域占用剩余空间。文档从右向左书写时，导航栏位于右侧，面板从左侧滑出。

## 状态

在 `.sf-workspace` 上使用以下属性设置状态：

- `data-sf-workspace-view="list"` 或 `"main"` 指定窄布局中显示列表还是主区域，默认显示列表。达到中等阈值后该属性不再生效。
- `data-sf-workspace-panel="open"` 表示面板已打开。省略时，任何宽度下都不显示面板。宽度变化时，已打开的面板保持打开。
- `data-sf-workspace-list="hidden"` 表示在任何宽度下都隐藏列表，例如侧栏中只打开了一个会话时。此时也不显示“返回”按钮。

## 窄布局与返回按钮

`.sf-workspace-back` 只在窄布局中显示，且须满足主区域已打开并有列表可返回。单击后会自动显示列表，无需调用其他方法。若需自行处理点击，请调用 `preventDefault()`。

通过 `aria-current` 标记列表中已打开的行，返回列表时焦点会回到该行。转到主区域时，焦点将移至“返回”按钮。只有原焦点所在区域被隐藏时才会移动焦点。

## 浮层面板

宽度低于宽布局阈值时，已打开的面板会滑出并覆盖主区域，工作区的其余部分变暗。此时它的行为与[抽屉面板](/zh-hans/smart/overlays/drawer/)相同：

- 焦点移入面板。
- 其他区域暂时不可交互（`inert`），`Tab` 导航限制在面板内。
- 当面板是最上层时，可按 `Escape` 关闭；点击遮罩也会关闭面板。
- 关闭时，焦点回到打开面板的元素。

启用 `prefers-reduced-motion: reduce` 时，面板直接显示，无滑动动画。

## 脚本

```js
const workspace = SF.workspace(element);
workspace.show('main');   // 或 'list'
workspace.panel(true);    // 打开； panel(false) 关闭， panel() 切换
workspace.view;           // 'list' 或 'main'
workspace.panelOpen;      // true 或 false
workspace.layout;         // 'narrow', 'split' 或 'wide'
```

也可以直接更改属性，核心会观察每个 `.sf-workspace`。如果之后插入的工作区已打开面板，首次属性变化、首次点击或调用 `SF.workspace(element)` 时才会初始化，此时建议主动调用该方法。核心不会观察影子 DOM 中的工作区。

无论通过哪种方式更改状态，元素都会发出以下冒泡事件：

- `sf-workspace-view` — 显示的视图发生变化时触发，`detail: {view}`。
- `sf-workspace-panel` — 面板打开或关闭时触发，`detail: {open}`。仅在并排和浮层模式之间转换时不触发。

在以下示例中，按钮调用 `show()` 和 `panel()`，工作区下方一行显示 `view`、`panelOpen` 和 `layout` 的值，日志列出事件。使用尺寸按钮缩窄示例后，每次仅显示一个视图，面板会浮在上方。

:::example {id="guide/workspace/script" label="通过脚本控制工作区" preview=sandbox log="sf-workspace-view sf-workspace-panel" log_open=true}
:::
