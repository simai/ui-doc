---
title: "网站顶栏"
description: "同一行内显示品牌、栏目、链接和工具，窄屏上使用侧栏。"
---

# 网站顶栏

:badge[sf-header-site]{variant=outline scheme=on-surface size=1/2} :badge[1.17.1]{variant=outline scheme=on-surface size=1/2}

网站顶栏在容器宽度内将品牌、栏目、链接与工具排成一行。在窄屏上，栏目和链接移入侧栏，可通过菜单按钮打开。SIMAI 的效果目录、文档站和门户均可使用同一顶栏。

顶栏提供布局，网站通过插槽放入由 SIMAI Framework 组件构建的标志、栏目、搜索、语言、主题和颜色控件。

## 示例

:::example {id="smart-components/site-header/overview" label="网站顶栏" preview=sandbox}
:::

## 标记结构

将品牌放入 `brand`，导航放入默认插槽，链接放入 `actions`，工具放入 `tools`。顶栏移动原有内容，不复制节点：页面只有一套导航，事件处理器和状态均保留。

```html
<sf-header-site>
  <a slot="brand" href="/"><span>SIMAI</span></a>
  <nav aria-label="栏目">
    <a href="/framework/">Framework</a>
    <a href="/docara/">Docara</a>
  </nav>
  <a slot="actions" href="https://github.com/simai">GitHub</a>
  <sf-segmented slot="tools" appearance="track" theme-switch size="1/2" aria-label="主题"></sf-segmented>
</sf-header-site>
```

| 插槽 | 宽布局 | 窄布局 |
|:---|:---|:---|
| `brand` | 行首 | 保留在顶栏中 |
| 默认插槽（`nav`） | 品牌之后，占用剩余空间；设置 `navigation-align="center"` 后在顶栏中居中 | 在侧栏中纵向排列 |
| `actions` | 行末，工具之前 | 在侧栏内，位于栏目下方 |
| `tools` | 行末 | 搜索、个人资料及其他工具留在顶栏；语言（`sf-language`）和主题（`theme-switch`）移入栏目下方的“设置”组 |
| `sheet` | 不显示 | 侧栏末尾 |

- 导航可使用页面自己的 `<nav aria-label>` 或带 `orientation="horizontal" collapse="none"` 的[菜单](/zh-hans/smart/navigation/menu/)。在窄屏上，顶栏通过 `orientation` 将菜单切换为纵向排列。
- 在 `tools` 中放置搜索、个人资料、语言、主题（`<sf-segmented theme-switch>`）和颜色等工具。收起后，菜单按钮、品牌、搜索和个人资料留在顶栏；语言和主题移至侧栏栏目下方的“设置”组，各占一行，带“语言”或“主题”标签及切换控件。顶栏展开或收起时会移动原元素，保留原有状态。次要操作放入 `actions`，窄屏时会移入侧栏。
- `sheet` 插槽用于仅在侧栏显示的内容，如文档树。网站可在 `sf-header-site-opened` 事件触发时填充它。

## 变体

### 收起宽度

`collapse` 指定顶栏自身的宽度断点：`sm`（32rem）、`md`（44rem）、`lg`（60rem，默认）或 `xl`（72rem）。低于断点时顶栏收起。`always` 始终使用侧栏，`none` 始终展开。即使窗口很宽，狭窄的栏、卡片或示例框中的顶栏仍会随容器一起收起，菜单按钮不会盖住语言选择器或工具。占满窗口时也使用同一组断点。组件样式使用容器查询，因此没有脚本也能正确完成首屏渲染。

`auto` 测量顶栏并依次腾出空间：先将支持缩小的工具（带 `shrink="icon"` 的 `sf-button`）缩为图标，再将导航栏目逐一移入“更多”。只有连一个栏目和“更多”都放不下时，才显示菜单按钮并启用侧栏。代码加载前，样式将 `auto` 按 `md` 处理。

:::example {id="smart-components/site-header/collapse" label="收起宽度" preview=sandbox}
:::

### 菜单按钮的位置

`menu-placement` · 默认 `inline-start` · [属性参考](#属性)

收起后的菜单按钮与滑出的侧栏始终位于同侧。`inline-start` 将按钮放在品牌之前，侧栏从行首滑入；`inline-end` 将按钮放在工具之后，侧栏从行末滑入。RTL 页面会同时镜像翻转按钮和侧栏。

:::example {id="smart-components/site-header/menu-placement" label="行首和行末的菜单按钮" preview=sandbox}
:::

### 自定义菜单按钮

`data-header-site`、`aria-controls` · [方法参考](#方法)

页面自己的按钮也可以打开侧栏，例如顶栏下方的“目录”。给按钮设置 `data-header-site="toggle"`，并用 `aria-controls` 引用顶栏的 `id`。点击按钮会切换侧栏，顶栏会更新按钮的 `aria-expanded`。`data-header-site="open"` 只打开侧栏，`"close"` 只关闭。

只要自定义按钮可见且位于侧栏外，顶栏便隐藏内置菜单按钮，页面上只保留一个入口。

:::example {id="smart-components/site-header/own-toggle" label="通过页面按钮打开顶栏侧栏" preview=sandbox}
:::

### 尺寸和吸顶

`size` 设置顶栏控件的规格：`1`（默认）或 `1/2`。顶栏高度由控件高度、上下各 `--sf-space-1` 的内边距和 1 px 边框共同决定。网站应为插槽中的按钮设置相同的 `size`。`sticky` 可在滚动时将顶栏固定在窗口顶部。

:::example {id="smart-components/site-header/compact" label="尺寸和吸顶" preview=sandbox}
:::

### 居中导航

`navigation-align` 设置宽顶栏中栏目的位置。默认 `start` 紧跟品牌；`center` 则如 Docara 顶栏一样在品牌和工具之间居中。空间充足时各栏目位于顶栏正中央；一侧较宽时会适当偏移，避免与品牌和工具重叠。若有 `actions` 插槽，栏目在品牌和操作链接之间居中。此布局由 CSS 完成，首次渲染即可居中。为[菜单](/zh-hans/smart/navigation/menu/#页眉中的导航)设置 `appearance="navigation"` 可获得 Docara 的导航样式。

:::example {id="smart-components/site-header/center" label="在顶栏中居中显示栏目" preview=sandbox}
:::

## 行为

### 侧栏及其事件

侧栏从行首边缘打开，浮在遮罩上。它与[抽屉](/zh-hans/smart/overlays/drawer/)和[模态对话框](/zh-hans/smart/overlays/modal/)共用 SIMAI Framework 的浮层堆栈。只有最上层接收 Escape 和 Tab；侧栏打开时页面不能滚动。

`open()`、`close({reason})` 和 `toggle()` 与菜单按钮执行相应的操作。取消 `sf-header-site-open` 事件可阻止打开。`sf-header-site-close` 提供原因：`close`、`escape`、`outside`、`cancelled` 或 `api`。

在下面的示例中，页面在侧栏首次打开时才在 `sheet` 插槽中构建文档树。

:::example {id="smart-components/site-header/sheet" label="打开时填充侧栏" preview=sandbox log="sf-header-site-open sf-header-site-opened sf-header-site-close" log_open=true}
:::

点击遮罩或关闭按钮、选择侧栏内的链接，或将窗口扩大到超过 `collapse` 断点，都会关闭侧栏。

### 边距与页面布局

顶栏的水平内边距与 `.container` 相同。网站只需为整个页面设置一次 `--sf-container-gutter`。顶栏公开的变量包括 `--sf-site-header-background-color`、`--sf-site-header-color`、`--sf-site-header-border-color`、`--sf-site-header-block-size`、`--sf-site-header-gap`、`--sf-site-header-tools-gap`（工具间距，颜色选择器也用它设置色样和重置按钮之间的距离）、`--sf-site-header-brand-size`、`--sf-site-header-sheet-inline-size` 和 `--sf-site-header-z-index`。

## 用法

### 搜索、语言、主题和用户菜单

所有网站工具均放入 `tools`。顶栏收起时，搜索和个人资料保留在顶栏中，语言和主题移入侧栏栏目下方的“设置”组。此示例从左到右依次为[搜索](/zh-hans/smart/composite/search/)图标、语言菜单、[主题](/zh-hans/components/tools/theme/)按钮和带用户菜单的[头像](/zh-hans/smart/content/avatar/#用户菜单)。它们与顶栏一样使用 `1/2` 尺寸。缩窄预览窗口即可查看侧栏。

:::example {id="smart-components/site-header/tools" label="顶栏" preview=sandbox}
:::

## 无障碍

- 组件渲染为 `<header>`。当它位于 `main`、`article`、`aside`、`nav` 和 `section` 之外时，会成为页面的横幅地标。
- 导航地标由页面自己的 `<nav>` 及其 `aria-label` 提供，顶栏不会再添加一层导航。
- 菜单按钮带有 `aria-haspopup="dialog"`、`aria-controls` 和 `aria-expanded`；展开的侧栏是一个对话框，以其标题（`label`）命名。
- `Tab` 依次遍历品牌、栏目、链接和工具；侧栏打开后只在其内部移动。菜单按钮获得焦点时，按 `Enter` 或空格打开侧栏并聚焦当前页面的链接，若没有则聚焦第一个链接。`Escape` 关闭侧栏并将焦点还给菜单按钮。

## API 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `collapse` | 字符串 | `lg` | `none`, `sm`, `md`, `lg`, `xl`, `auto`, `always` | 低于指定的顶栏自身宽度时（`sm` 32rem、`md` 44rem、`lg` 60rem、`xl` 72rem），导航和操作会移入侧栏并显示菜单按钮。`always` 始终收起，`none` 始终展开。CSS 容器查询保证无脚本时首次渲染也正确。使用 `auto` 时，顶栏会测量实际空间。首先将支持的工具缩为图标（`sf-button` 的 `shrink="icon"`），然后导航 `sf-menu`（`overflow="more"`）依次将栏目移入“更多”。连一个栏目和“更多”都容不下时，再启用菜单按钮和侧栏。每次宽度变化都会在绘制前一次完成计算。脚本加载前，`auto` 按 `md` 渲染；脚本加载后，顶栏在首次绘制前完成测量，并以宿主状态 `data-fitted` 标记。 |
| `fit` | 布尔值 | 否 | — | 与指定的 collapse 断点（sm、md、lg、xl）配合使用。达到断点时按 collapse auto 的顺序排布（C371、C372）：先收缩支持的工具（sf-button shrink="icon"、sf-language shrink="code"），再由导航 sf-menu（overflow more）将栏目移入“更多”；只有一个栏目和“更多”都放不下时，才显示菜单按钮和侧栏。断点以下始终收起，与未启用 fit 时相同。断点由 CSS 容器查询决定，因此无脚本时窄屏首次渲染也正确；断点以上会在首次绘制前测量（data-fitted）。collapse 取 auto、always 或 none 时忽略此项。 |
| `menu-placement` | 字符串 | `inline-start` | `inline-start`, `inline-end` | 收起后的菜单按钮和侧栏的位置：inline-start 将按钮置于行首，侧栏从行首打开；inline-end 将按钮置于工具之后，侧栏从行末打开。两者始终同侧，RTL 页面会一起镜像翻转。 |
| `sticky` | 布尔值 | 否 | — | 滚动时将顶栏固定在窗口顶部。页面位于顶端时顶栏无阴影；内容滚入其下方时应用 raised 阴影（data-scrolled）。 |
| `size` | 字符串 | `1` | `1/2`, `1` | 顶栏尺寸，决定栏高以及菜单和关闭按钮的大小。页面应为插槽内自己的按钮指定相同尺寸。 |
| `navigation-align` | 字符串 | `start` | `start`, `center` | 宽顶栏内的导航位置。`start` 紧跟品牌名称；`center` 在品牌名称和操作间居中，空间充足时居于顶栏正中央，否则在剩余空间内居中，不会覆盖两侧。收起后的导航一律位于侧栏中。 |
| `label` | 字符串 | — | — | 侧栏标题及无障碍名称。省略时使用页面语言的“菜单”（英文为 Menu）。在手机上此侧栏就是菜单。 |
| `menu-label` | 字符串 | — | — | 菜单按钮的名称。省略时使用页面语言的“打开菜单”（英文为 Open menu）。 |
| `close-label` | 字符串 | — | — | 关闭侧栏按钮的名称。省略时使用页面语言的“关闭菜单”（英文为 Close menu）。 |

#### 各组件共有的属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

HTML 属性对应同名的驼峰式 JavaScript 属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 说明 |
|:---|:---|:---|
| `open()` | 对象 | 打开侧栏。顶栏未收起或页面取消 `sf-header-site-open` 时不打开。 |
| `close(args: object)` | 对象 | 关闭侧栏。侧栏已关闭或页面取消 `sf-header-site-close` 时不执行。 |
| `toggle()` | 对象 | 侧栏关闭时打开，打开时关闭。 |

### 事件

事件在元素本身触发并向上冒泡，命名中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `sf-header-site-open` | 空对象 | 侧栏即将打开；页面可取消此次请求。 |
| `sf-header-site-opened` | 空对象 | 侧栏已打开。延迟填充 `sheet` 插槽的页面在此时填充内容。 |
| `sf-header-site-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | 侧栏即将关闭，并报告原因：关闭按钮、Escape、点击遮罩或 API 操作。在侧栏中选择链接或窗口宽度超过断点时，原因记为 `api`。 |
| `sf-header-site-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | 侧栏已关闭，并报告关闭原因。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-header-site>`，契约 `smart.header-site`，版本 `1.17.1` |
| 分发 | Framework 版本 `ui-22467e65a6a9` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已编写文档并通过专门的场景检查，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 代码加载期间，服务器通过 `data-sf-skeleton="block"` 显示区块占位。见[代码加载前的占位](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 作为网站顶栏朗读，由组件命名。`Tab` 依次移过标志、栏目、链接和工具。在菜单按钮上按 `Enter` 或空格打开侧栏；按 `Esc` 关闭并将焦点还给按钮。 |
| 源码 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/header-site` |
| 类名规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-header-site` |

## 相关内容

- [菜单](/zh-hans/smart/navigation/menu/)：将网站栏目排成一行或一列。
- [抽屉面板](/zh-hans/smart/overlays/drawer/)：共用同一浮层堆栈。
- [页面标题栏](/zh-hans/smart/composite/page-header/)：显示在页面内容上方的标题行。
- 实用教程：[网站顶栏](/zh-hans/recipes/navigate/site-header/)
