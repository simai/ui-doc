---
title: "抽屉面板"
description: "从屏幕边缘滑出的面板，包括带遮罩的抽屉、非模态面板、固定侧栏和底部面板。"
profile: reference
---

# 抽屉面板

:badge[sf-drawer]{variant=outline scheme=on-surface size=1/2} :badge[1.22.2]{variant=outline scheme=on-surface size=1/2}

抽屉面板从屏幕边缘滑入。默认情况下，它显示在页面上方并带有遮罩。也可以把它设为非模态面板（`modal="false"`）、固定侧栏（`docked`）或底部面板（`placement="bottom"`）。常见用途包括筛选条件、记录详情、表单提示，以及页面编辑器中的区块库和属性面板。`modal` 是面板的一个配置项。

带有 `position="inline-start"`、`"inline-end"` 或 `"bottom"` 的 `sf-modal` 是抽屉及底部面板的旧写法。兼容支持持续到 2027-01-01，使用记录可在 `SF.deprecations.list()` 中查看。新建抽屉请使用 `sf-drawer`。

## 示例

:::example {id="smart-components/drawer/overview" label="非模态面板" preview=sandbox}
:::

## 标记

为面板设置 `id`、标题和模式，按钮即可打开面板，无需单独编写脚本：

```html
<button type="button" data-drawer="toggle" aria-controls="help">帮助</button>
<sf-drawer id="help" modal="false" placement="inline-end" heading="帮助">
  <p>名称显示在浏览器标签页中。</p>
</sf-drawer>
```

在按钮上将 `data-drawer` 设为 `toggle`、`open` 或 `close`，并用 `aria-controls` 引用面板的 `id`。在 `<sf-drawer>` 上设置 `open` 即可让它初始展开。面板会自动在顶栏绘制关闭按钮。`show-close="false"` 隐藏按钮，`close-placement="outside"` 将其移到面板边缘外，`close-label` 设置其名称。`close-on-esc` 和 `close-on-overlay` 分别控制按 `Escape` 或点击遮罩时是否关闭。

默认面板是模态面板：它使页面变暗，将焦点限制在面板内，锁定页面滚动，关闭时将焦点还给触发元素。打开时，焦点优先落到带 `autofocus` 的元素，其次是内容中的第一个表单字段，最后是面板本身，由标题提供名称。只读记录、带复制按钮的值或链接列表等没有字段的内容不会让第一个按钮自动获得焦点。`modal="false"` 可取消遮罩、滚动锁定和焦点限制；模态面板上的 `overlay="false"` 只隐藏遮罩。

关闭控件使用[关闭按钮](/zh-hans/smart/actions/close/) `sf-button-close`。

`heading` 设置可见标题。没有可见标题时，用 `label` 提供无障碍名称。

## 变体

### 打开方向

`placement` 可取 `inline-start` 或 `inline-end`，方向会随从右向左的书写方式镜像翻转。`placement="bottom"` 打开[底部面板](#底部面板)。

:::example {id="smart-components/drawer/placement" label="打开方向" preview=sandbox}
:::

### 尺寸

宽度分为三级，另外支持全宽。`size="1/2"`、`"1"` 和 `"2"` 对应 44、52 和 64 个字符的宽度标记（`--sf-measure-44/52/64`）。字号为 16 px 时，宽度分别为 352、416 和 512 px，并随字号变化。`full` 占满宽度且取消圆角。默认值是 `1`。这些值表示面板的外部宽度，桌面端内容两侧各有 20 px 内边距。需要自定义宽度时在面板内放置[宽度调节手柄](/zh-hans/smart/overlays/resizer/)，调节范围为 `1/2` 至 `2`。对超出规格的 `width` 值，面板会继续渲染到 2027-01-01，并在控制台和 `SF.deprecations.list()` 中提示一次。

含目录或记录分区列表等辅助侧栏的面板通过 `aside-width` 声明侧栏宽度。侧栏宽度加在所选规格之上，字段仍保有原来的空间。例如，规格 `1` 加上 `aside-width="240px"` 后为 416 + 240 px。面板最大宽度为窗口宽度，在手机上侧栏不会增加宽度。

窗口窄于 44rem 时，任何尺寸的侧边面板均占满屏幕，取消边框和圆角。朝打开面板的一侧滑动即可关闭：面板跟随手指移动，滑过宽度的四分之一或快速轻扫就会关闭。手势不会拦截表单字段、按钮或支持横向滚动的内容。

以下示例使用 1280 px 的桌面宽度，可以在栏内水平滚动。窗口窄于 44rem 时，四种规格都会占满屏幕。

:::example {id="smart-components/drawer/sizes" label="尺寸" preview=sandbox viewport=desktop}
:::

### 固定面板

`docked` 将面板变为页面旁的 `role="region"` 栏，不显示遮罩，不锁定滚动，也不限制焦点。在页面容器上标记 `data-sf-drawer-dock-host`，SIMAI Framework 会分别合计左右两侧已打开的固定面板宽度，并同时为两侧预留空间。

:::example {id="smart-components/drawer/docked" label="固定面板" preview=sandbox}
:::

是否为页面预留空间取决于 `data-sf-drawer-dock-host` 容器的宽度：达到阈值后面板挤开页面；窄于阈值时面板浮在页面上。组件监测宿主宽度并在变化时重新计算。若无宿主，则以窗口宽度为准。本示例的宿主窄于阈值，因此面板浮在页面上。打开示例的响应式预览并切换到桌面宽度，可以看到页面让出空间。

### 底部面板

设置 `placement="bottom"` 后，面板从底部滑出，占满可用宽度，顶部有圆角和手柄。手柄横条在所有屏幕上均为 24 × 4。面板最大宽度为 44rem，水平居中。手机上的菜单、设置、弹出表单和对话框也使用同样的外观和向下滑动手势。

- `snap="auto|half|full"` 设置面板停留的高度：按内容高度（不超过应用顶栏下方空间）、占可用空间的一半，或占满顶栏下方空间。
- 手柄是一个按钮，高度与规格 1/2 的控件相同。点击或按 `Enter` 可在半高和全高之间切换。按上下方向键可在 `auto`、`half` 和 `full` 之间切换。每次变化都会触发 `sf-drawer-snapped`。通过代码设置高度请使用 `setSnap()`。
- 在手柄或顶栏向下滑动可关闭面板；若当前为 `full`，则降为 `half`。向上滑动会占满空间。面板随手指移动。
- 模态底部面板将焦点限制在内部，关闭时归还焦点。`Escape` 只关闭最上层。
- 底部保留屏幕安全区域。用户偏好减少动态效果时，面板直接出现。

底部面板始终浮在页面上，`docked` 对它无效。

:::example {id="smart-components/drawer/sheet" label="底部面板" preview=sandbox}
:::

## 行为

### 固定阈值

默认阈值为 48rem。使用面板属性 `dock-breakpoint`，或在根元素、宿主或其祖先上设置 `--sf-drawer-dock-breakpoint` 即可自定义阈值，属性优先于变量。支持 `rem`、`em` 和 `px`，每个面板的阈值单独计算。带正文栏和两侧面板的页面可使用较宽的阈值，以便窗口变窄时让面板浮在文字上，避免挤压正文。例如，在页面根元素上设置 `--sf-drawer-dock-breakpoint: 64rem` 可配置所有面板；在单个面板上设置 `dock-breakpoint="80rem"` 可单独覆盖。

固定栏使用页面背景色 `--sf-surface-page`，无阴影，通过边框与页面区分。空间不足时，面板改用浮层背景和阴影。面板根元素通过 `data-sf-drawer-column="true"` 或 `"false"` 标明当前形态。`--sf-drawer-background` 可为两种形态指定背景。

已打开面板的宽度通过 `--sf-drawer-dock-inline-start` 和 `--sf-drawer-dock-inline-end` 提供，`--sf-drawer-dock-block-start` 设置面板上方的顶栏高度。

### 在应用顶栏下方打开面板

默认情况下，面板从窗口顶部开始，会盖住应用顶栏的返回按钮、名称和操作。`--sf-drawer-block-start` 指定顶栏高度，使滑出面板、模态面板、底部面板和遮罩均从顶栏下方开始，顶栏仍可操作。`block-start` 设置单个面板的偏移量。固定面板上方的顶栏高度由 `--sf-drawer-dock-block-start` 指定，未设置时沿用 `--sf-drawer-block-start`。

```html
<html style="--sf-drawer-block-start: var(--app-bar-height)">
<sf-drawer id="structure" modal="false" placement="inline-start" heading="结构">…</sf-drawer>
<sf-drawer id="preview" block-start="4rem" placement="inline-end" heading="预览">…</sf-drawer>
```

### 使用外部开关控制面板

如果使用手机底部导航或顶栏按钮开关面板，可以省去内部关闭按钮。设置 `controlled` 后，只要屏幕上能看到通过 `aria-controls` 引用面板 `id` 的外部控件，面板就隐藏关闭按钮。控件随布局隐藏时，关闭按钮重新出现。`Escape` 仍可关闭面板。要始终隐藏关闭按钮，请设置 `show-close="false"`。

```html
<nav><button type="button" aria-controls="structure" data-drawer="toggle">结构</button></nav>
<sf-drawer id="structure" controlled modal="false" placement="inline-start" heading="结构">…</sf-drawer>
```

同一个开关也可以隐藏固定面板，让页面收回空间。面板展开时开关的 `aria-expanded` 为 `true`，收起时为 `false`。未设置 `controlled` 时，固定面板仍有自己的关闭按钮。

```html
<button type="button" data-drawer="toggle" aria-controls="chats">聊天</button>
<sf-drawer id="chats" docked open controlled placement="inline-start" label="聊天">…</sf-drawer>
```

### 底栏

将面板按钮放进 `slot="footer"`。底栏固定在面板底部，不随内容滚动。按钮从行首开始排列，主要操作在前，取消在后，间距为 8，紧凑模式为 4。此规则适用于所有对话框和面板。筛选面板先放“应用（N）”，再放“重置”。针对记录本身的操作（`data-apart`）位于另一端。在手机上两个按钮各占半行。只有在底栏下仍有内容时才显示上边框；只有内容滚入顶栏下方时才显示顶栏下边框。

```html
<sf-drawer id="filters" heading="筛选" size="1/2">
  …字段…
  <div slot="footer">
    <sf-button text="应用（3）"></sf-button>
    <sf-button text="重置" appearance="ghost" scheme="on-surface"></sf-button>
  </div>
</sf-drawer>
```

:::example {id="smart-components/drawer/footer" label="带底栏的筛选面板" preview=sandbox}
:::

### 顶栏与内容标题

面板标题（`heading`）使用对话框标题规格：桌面端字号为 20，手机上为 16，半粗体，不受密度设置影响。

面板内容中的各级标题在视觉上均比面板标题小一级。桌面端面板标题为 20，内容标题为 16；平板和手机上分别为 16 和 14。正文和底栏内的 `h1` 使用 `h5` 的显示规格，`h2` 至 `h4` 使用 `h6` 的规格。语义层级保持原样，屏幕阅读器仍按实际标记朗读。内容分区通过间距和顺序区分。页面显式设置的字号会保留。

除标题和关闭按钮外，顶栏可在 `slot="header-action"` 内放一个操作，例如记录详情的“编辑”。顶栏操作和 `edge` 插槽按钮均与关闭按钮同为 `1/3` 大小。请在页面上显式写出 `size="1/3"`，否则普通按钮会比关闭按钮高。多项操作应放到底栏。触摸屏上关闭、返回和操作按钮的点击区域均为 44。

### 边缘按钮

`edge` 插槽按钮（如“打开完整页面”“复制链接”）和关闭按钮（`close-placement="outside"`）排列在面板外侧，类似照片上的悬浮控件，两种主题中均为深色圆底配白色图标。只有面板旁空间充足时才这样排列。面板占满屏幕（手机或 `size="full"`）或侧边空间不足时，它们会变为顶栏中的普通图标按钮，关闭按钮排在最后。

```html
<sf-drawer id="record" heading="订单 1042" size="1" close-placement="outside">
  <sf-button-icon slot="header-action" icon="edit" size="1/3" appearance="ghost"
    scheme="on-surface" aria-label="编辑"></sf-button-icon>
  <sf-button-icon slot="edge" icon="open_in_full" size="1/3" appearance="tonal"
    scheme="on-surface" aria-label="打开完整页面"></sf-button-icon>
  …
</sf-drawer>
```

### 从面板打开另一面板

如果在面板中打开同侧的另一面板，新内容会替换当前面板的内容，顶栏显示返回箭头。“返回”和 `Escape` 可恢复上一层内容；关闭按钮、遮罩和滑动手势会关闭整个面板。始终只有一层遮罩。需要另开一层时，从另一侧打开，或使用[模态对话框](/zh-hans/smart/overlays/modal/)。

以下订单详情示例包含顶栏操作和边缘按钮。点击客户名称可在同一面板内打开客户详情。

:::example {id="smart-components/drawer/record" label="带边缘按钮和嵌套详情的记录面板" preview=sandbox}
:::

### 让关闭按钮与触发按钮对齐

如果通过 `aria-controls` 或 `data-drawer` 指向面板的触发按钮位于面板滑入的同侧，且处于行端（例如顶栏边缘的 ☰），面板顶栏的关闭按钮会与触发按钮对齐。面板从行首滑出时，先显示关闭按钮，再显示标题；RTL 布局会镜像翻转。若触发按钮在另一侧，或通过脚本 `open()`、列表行等方式打开，关闭按钮仍在顶栏末端。底部面板、嵌套面板、固定栏和外置关闭按钮不采用这一对齐规则。

```html
<header><sf-button-icon icon="menu" aria-label="栏目" aria-controls="nav" data-drawer="toggle"></sf-button-icon>…</header>
<sf-drawer id="nav" placement="inline-start" heading="栏目">…</sf-drawer>
```

### 顶栏和内容的内边距

顶栏与正文采用相同的内边距，使标题和内容在垂直方向上对齐。要增大内边距，可设置 `gutter` 属性，例如 `gutter="var(--sf-space-3)"`，或在主题中设置 `--sf-drawer-gutter`。仅为正文添加内边距会导致错位。用 `overlay-class`、`panel-class`、`header-class`、`body-class` 和 `close-class` 分别设置各部分的类，用 `panel-style` 设置面板自身的变量。

### 限制在区块内的面板

通常面板渲染在 `body` 末尾，浮在整个页面上。如果将 `<sf-drawer>` 放在带 `data-sf-overlay-container` 的元素内，面板会在该元素内渲染并以其边界定位。容器会获得 `contain: layout`，面板的高度等于容器高度。此时模态面板不会锁定外部页面的滚动。这样，编辑区域或文档示例内的抽屉只覆盖自身区域。本页的两个示例采用此方式。同一属性也适用于[区块内的模态对话框](/zh-hans/smart/overlays/modal/#限制在区块内的对话框)。

```html
<div data-sf-overlay-container class="h-e6">
  <sf-drawer id="preview" open modal="false" heading="帮助">…</sf-drawer>
</div>
```

区块高度由页面设置，面板恰好占满该高度。

### 方法与事件

`open()`、`close()`、`toggle()`、`getState()` 和 `setState(state)` 操作同一实例。`sf-drawer-open` 和 `sf-drawer-close` 可取消；过渡完成后触发 `sf-drawer-opened` 和 `sf-drawer-closed`。渲染后触发 `drawer:ready` 和 `drawer:update`。

与其他 `sf-*` 事件一样，面板事件会冒泡至 `document`。`event.detail.drawerId` 标明事件来源。`onBeforeOpen()`、`onAfterOpen()`、`onBeforeClose()` 和 `onAfterClose()` 只接收当前面板的事件。外层面板上的普通监听器也会收到嵌套面板的事件，可通过 `event.detail.drawerId` 区分。

以下面板用 `unsaved` 标记未保存的修改。`onBeforeClose()` 会阻止关闭按钮、Escape 或遮罩点击关闭面板，直到用户保存或撤销更改。示例下方的日志显示关闭请求及其原因。

:::example {id="smart-components/drawer/unsaved" label="含未保存修改的面板" preview=sandbox log="sf-drawer-close sf-drawer-closed" log_open=true}
:::

## 无障碍

- 面板需要无障碍名称：`heading` 同时提供可见标题和名称；没有可见标题时请设置 `label`。
- 模态面板将焦点限制在内部，锁定页面滚动，关闭后将焦点还给触发元素。
- 非模态和固定面板不限制焦点，也不阻止操作页面。`Tab` 可在面板与页面间移动。打开时焦点留在按钮上；关闭后返回打开前的位置。
- `Escape` 关闭最上层面板，但不会拦截编辑器或拖动操作已处理的按键。如果内部已打开 `sf-popover`，则先关闭它。每次按键只关闭最内层，例如面板中的日历、列表或提示，面板和字段中已输入的文字均保留。
- 关闭按钮提供本地化的无障碍名称，表示“关闭面板”。
- 面板位置遵循文本方向；启用 `prefers-reduced-motion` 时停用动画。

## API 参考

### 属性

| 属性 | 类型 | 默认值 | 可选值 | 说明 |
|:---|:---|:---|:---|:---|
| `placement` | 字符串 | `right` | `left`, `right`, `inline-start`, `inline-end`, `bottom` | 打开面板的边缘。优先使用随文本方向变化的 `inline-start` 或 `inline-end`。`left` 和 `right` 表示物理方向，默认的 `right` 在 RTL 页面仍位于右侧。`bottom` 打开底部面板。 |
| `snap` | 字符串 | `auto` | `auto`, `half`, `full` | 底部面板停留时的高度：随内容、应用顶栏下方空间的一半，或全部空间。 |
| `overlay` | 布尔值 | 是 | — | 在模态面板后绘制遮罩。非模态面板不显示遮罩。 |
| `modal` | 布尔值 | 是 | — | 默认启用模态行为：通过共用遮罩覆盖页面、限制焦点、锁定页面滚动，并在关闭后归还焦点。这是普通的配置项（C157 (1)：屏幕边缘面板均使用 sf-drawer）。设为 `false` 后，面板以非模态形式显示，页面仍可操作。空间充足时固定面板为非模态。 |
| `docked` | 布尔值 | 否 | — | 将面板变为布局中的一栏。当固定容器（无容器时为窗口）宽度达到 `dock-breakpoint` 时，布局为面板预留空间；较窄时，面板浮在页面上。 |
| `size` | 字符串 | `1` | `1/2`, `1`, `2`, `full` | 面板宽度分为三级并支持全屏：`1/2` 为 44 个字符，`1` 为 52（默认），`2` 为 64，`full` 为全屏。`--sf-measure-44/52/64` 随字号缩放，字号 16 时对应 352、416、512 px。这些是面板外部宽度。内容两侧有 `--sf-space-2` 内边距（桌面端各 20 px，紧凑模式及手机各 16 px），因此桌面端实际内容宽度为 312、376、472 px。自定义宽度可通过面板中的 sf-resizer 在 `1/2` 到 `2` 范围内调节。`width` 覆盖尺寸规格。 |
| `close-on-esc` | 布尔值 | 是 | — | 面板允许关闭时，Escape 会关闭最上层面板。 |
| `close-on-overlay` | 布尔值 | 是 | — | 面板允许关闭时，点击遮罩会关闭最上层面板。 |
| `preserve-scroll-gap` | 布尔值 | 是 | — | 模态面板锁定页面时，将滚动条宽度加到页面行末的内边距上以防内容移位。设为 `false` 时保留原内边距。 |
| `show-close` | 布尔值 | 是 | — | 显示关闭按钮。受外部开关控制的面板会在开关可见时隐藏按钮。若面板遮住触发开关，且内容中没有自己的关闭按钮，仍会显示关闭按钮（C104）。 |
| `controlled` | 布尔值 | 否 | — | 通过 `aria-controls` 引用面板的外部开关可打开和关闭面板。只要该开关仍可见且未被打开的面板遮住，面板就隐藏关闭按钮。 |
| `close-placement` | 字符串 | `inside` | `inside`, `outside` | 关闭按钮位于面板顶栏内，或位于外侧边缘的遮罩上。外置时使用 sf-button-close 的 `appearance="media"` 样式：深色圆底、白色叉号和白色焦点环。只有边缘空间充足时才外置；全屏面板或边缘空间不足时，边缘控件会作为普通图标按钮排入顶栏，关闭按钮最后（C14）。 |
| `heading` | 字符串 | 空 | — | 面板顶栏的标题，使用对话框标题规格（h4：桌面端 20，手机 16，粗体；C157 (7)，与 sf-modal 相同，见 C159 (5)），不随密度变化（C44）。若 `label` 为空，此标题还提供面板名称。 |
| `label` | 字符串 | 空 | — | 面板的无障碍名称（`aria-label`）。未设置时使用面板标题。 |
| `close-label` | 字符串 | — | — | 留空时使用页面语言的默认文本（英语为“Close drawer”）。 |
| `width` | 字符串 | 空 | — | 面板宽度，取 CSS 长度值，设置 `--sf-drawer-width`；留空时使用所选尺寸。超出 44、52、64 个字符或全屏规格的宽度可渲染至 2027-01-01，每个元素会在控制台和 `SF.deprecations.list()` 中提示一次。请使用尺寸规格，自定义宽度时配合 sf-resizer 在 `1/2` 至 `2` 范围内调节。 |
| `aside-width` | 字符串 | 空 | — | 辅助侧栏的宽度，取 CSS 长度值，有系统值时优先使用。该宽度添加在所选尺寸（或 `width`）之上，不会减少内容面板的空间。例如，规格 `1` 配 `aside-width` 240px，总宽为 416 + 240 px，内容面板仍为 52 个字符宽。规格指面板外部宽度，正文两侧留有 `--sf-space-2` 内边距（桌面端各 20 px，紧凑模式及手机各 16 px）。字号 16 时，352、416、512 px 的桌面面板分别有 312、376、472 px 的正文空间。该属性设置 `--sf-drawer-aside-width`。总宽度不超过窗口宽度；在手机上占满屏幕，侧栏不增加宽度，也不会触发宽度超出规格的提示。 |
| `stack-offset` | 字符串 | 空 | — | 为兼容性保留。同侧面板之间不再使用此值（C157 (6)）：从浮动面板打开同侧另一面板时，新内容显示在原面板中，顶栏提供返回操作。该值曾用于指定下层面板露出的宽度。 |
| `dock-breakpoint` | 字符串 | 空 | — | 固定容器达到此宽度（没有容器时按窗口宽度）后，面板成为页面布局栏。较窄时浮在页面上，以模态形式显示，除非设置了 `modal=false`。支持 rem、em 和 px。留空时使用面板处的 `--sf-drawer-dock-breakpoint`，否则默认 48rem。 |
| `block-start` | 字符串 | 空 | — | 面板距离顶部的偏移量（应用顶栏高度）；--sf-drawer-block-start 可为所有面板设置此值。 |
| `gutter` | 字符串 | 空 | — | 顶栏与正文共用的水平内边距，取长度值（例如 var(--sf-space-3)），使标题和正文对齐。留空时，从面板外边缘起使用 --sf-space-2（20，紧凑模式和手机为 16，包含面板边缘）。主题也可设置 --sf-drawer-gutter。 |
| `z-index` | 字符串 | 空 | — | 用指定的 `z-index` 覆盖公共层级。默认使用 `var(--sf-drawer-z-index)`，并按面板在堆栈中的深度递增。 |
| `overlay-class` | 字符串 | 空 | — | 遮罩的 CSS 类。 |
| `panel-class` | 字符串 | 空 | — | 面板的 CSS 类。 |
| `panel-style` | 字符串 | 空 | — | 直接应用于面板的样式声明，可设置面板读取的背景、圆角和阴影等自定义属性。如果只为内容设置了不同的颜色，标题和字段仍会保留原来的颜色。 |
| `header-class` | 字符串 | 空 | — | 面板顶栏的 CSS 类。 |
| `body-class` | 字符串 | 空 | — | 面板正文的 CSS 类。 |
| `close-class` | 字符串 | 空 | — | 关闭按钮的 CSS 类。 |
| `unsaved` | 布尔值 | 否 | — | 标记面板中存在未保存的修改。关闭请求（`sf-drawer-close`）会通过 `detail.unsaved` 携带此信息，页面可在关闭前询问用户。 |
| `dismissible` | 布尔值 | 是 | — | 设为 `false` 后，Escape 和点击遮罩均不能关闭面板。关闭按钮、`close()` 和页面按钮仍可关闭。 |
| `open` | 布尔值 | 否 | — | — |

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
| `open()` | 对象 | 打开面板；若已打开，将其移至最前。除非 options.emit 为 false，否则依次触发可取消的 sf-drawer-open 和 sf-drawer-opened。返回组件元素。 |
| `close(args?: object)` | 对象 | 关闭面板。若它位于最上层，将焦点还给触发元素；上面仍有其他层时不移动焦点。除非 options.emit 为 false，否则触发可取消的 sf-drawer-close 和随后的 sf-drawer-closed。options.reason 表明原因（close、escape、outside、cancelled、api；默认为 api）。返回组件元素。 |
| `toggle()` | 对象 | 如果已打开则调用 close()，否则调用 open()。返回元素本身。 |
| `setState(state?: object)` | 对象 | `open` 键控制面板打开或关闭，其他键会成为组件属性。返回组件元素。 |
| `getState()` | 对象 | 返回当前模板上下文以及面板展开状态。 |
| `onBeforeOpen(handler: function, options?: object\|boolean)` | 对象 | 在组件上订阅 `sf-drawer-open`，仅接收此面板的事件。返回组件元素。 |
| `onAfterOpen(handler: function, options?: object\|boolean)` | 对象 | 在组件上订阅 `sf-drawer-opened`，仅接收此面板的事件。返回组件元素。 |
| `onBeforeClose(handler: function, options?: object\|boolean)` | 对象 | 在组件上订阅 `sf-drawer-close`，仅接收此面板的事件。返回组件元素。 |
| `onAfterClose(handler: function, options?: object\|boolean)` | 对象 | 在组件上订阅 `sf-drawer-closed`，仅接收此面板的事件。返回组件元素。 |
| `setSnap(snap: string)` | 对象 | 设置底部面板停留的高度（auto、half 或 full），高度变化时触发 sf-drawer-snapped。返回组件元素。 |

### 事件

事件在元素本身触发并向上冒泡，命名中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `sf-drawer-open` | `{ drawerId: string }` | — |
| `sf-drawer-opened` | `{ drawerId: string }` | — |
| `sf-drawer-close` | `{ drawerId: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | — |
| `sf-drawer-closed` | `{ drawerId: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | — |
| `sf-drawer-snapped` | `{ drawerId: string, snap: "auto" \| "half" \| "full" }` | — |
| `drawer:ready` | `{ component?: any, drawer?: any, drawerId?: string, root?: any }` | 用于挂载面板的表面已就绪。事件会冒泡并可穿过 Shadow DOM（composed）；detail.drawer 为发出事件的面板。 |
| `drawer:update` | `{ component?: any, drawer?: any, drawerId?: string, root?: any }` | 用于挂载面板的表面已更新。事件会冒泡并可穿过 Shadow DOM（composed）；detail.drawer 为发出事件的面板。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-drawer>`，契约 `smart.drawer`，版本 `1.22.2` |
| 发行版本 | Framework 版本 `ui-da57c86bfa12` |
| [可用程度](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已用于产品，未来版本中可能调整。 |
| 代码加载前 | 没有占位视图。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 作为对话框朗读。需要提供标签或 `aria-label`，支持 `Tab`、`Shift+Tab` 和 `Esc`。 |
| 来源 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/drawer` |
| CSS 类命名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-drawer` |

## 另请参阅

- [模态对话框](/zh-hans/smart/overlays/modal/)：模态侧面板与对话框。
- [弹出层](/zh-hans/smart/overlays/popover/)用于按钮旁的小面板。
- 实用教程：[管理后台布局](/zh-hans/recipes/navigate/admin-frame/)、[在抽屉中筛选](/zh-hans/recipes/find/filter-drawer/)
