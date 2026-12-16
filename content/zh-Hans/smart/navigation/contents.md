---
title: "目录"
description: "通过链接列出当前页的各节，随滚动标记当前节。可显示为纵栏、可折叠的导航行、短线或锚点选项卡。"
---

# 目录

:badge[sf-contents]{variant=outline scheme=on-surface size=1/2} :badge[1.9.0]{variant=outline scheme=on-surface size=1/2}

目录用链接列出单页内的各节，读者滚动时会标记当前节。四种样式分别适合文档、帮助页面、长文和较长的设置表单。若要前往相邻页面，请用[前后翻页](/zh-hans/smart/navigation/pager/)；若要在站点栏目间导航，请用[菜单](/zh-hans/smart/navigation/menu/)。

## 示例

:::example {id="smart-components/contents/overview" label="柱状组件" preview=sandbox}
:::

## HTML 标记

在标记中：一个标签：

```html
<sf-contents target="#article"></sf-contents>
```

默认从页面的 `<main>` 中收集 `h2` 和 `h3` 标题；没有该元素时改用 `<body>`。可通过 `target` 提供 CSS 选择器，指定其他容器。文章旁的目录放在网格单元格中，布局方法见[粘性侧栏需要足够的高度](#粘性柱体需要高度)。

- `levels`为哪些级别的标题会被纳入列表：一级（`2`）或范围（`2-3`，默认）。更深层的级别会缩进。
- 没有 `id` 的标题从其内容中获取。位于 `[hidden]` 或 `[data-sf-contents-skip]` 内部列表中的标题不会获得它。
- `label` 同时提供列表标题和导航的无障碍名称，默认值是页面语言中的“本页内容”。

已准备好的章节列表通过属性 `items` 或元素内的链接传递——参见 [章节来源](#目录项的来源)。

## 变体

`layout` 控制列表的外观。各样式的内容和交互方式相同。

| `layout` | 用途 | 哪里 |
| :--- | :--- | :--- |
| `column` | 标题和列表在一条线上，当前分区——条带；粘附 | 大屏文档和帮助说明 |
| `sheet` | 一个带有当前分区的按钮及其下方已读行；打开列表 | 手机，窄扬声器 |
| `rail` | 每个部分边缘有一个短条形标记，当前项的更长；名称在悬停和聚焦时显示 | 文章和落地页，其中目录不应分散注意力 |
| `bar` | 锚点标签粘连行，当前项已加下划线 | 长表单和设置页面 |
| `auto` | `column` 从第 `collapse` 阶段及更早，`sheet`为已经 | 任何宽度的文档页面 |

柱状显示 [示例](#示例) 位于页面顶部。

### 折叠字符串

`layout` · 默认值 `auto` · [参考](#属性)

`layout="sheet"` 显示一个按钮，按钮文字为当前分区名，下方的线条表示阅读进度。点击按钮打开完整列表，选择分区、按 `Escape` 或点击外部即可关闭。

:::example {id="smart-components/contents/sheet" label="按钮"}
:::

### 边缘笔触

`layout` · 默认值 `auto` · [参考](#属性)

`layout="rail"` 用短线代表各分区，当前分区的线更长。悬停或获得焦点时显示名称；屏幕阅读器始终可读出链接名称。

:::example {id="smart-components/contents/rail" label="边缘笔触"}
:::

### 锚定标签

`layout` · 默认值 `auto` · [参考](#属性)

`layout="bar"` 在各分区上方显示一行页内链接，当前项带下划线。滚动时整行吸附在顶部，适用于所有分区都在同一页的长表单。

:::example {id="smart-components/contents/bar" label="锚定标签"}
:::

放不下的分区会按原有顺序整项移入行末的“更多 (n)”菜单。当前分区始终留在行内，与[选项卡](/zh-hans/smart/navigation/tabs/)一致。设置 `overflow="scroll"` 可改用横向滚动。

:::example {id="smart-components/contents/bar-narrow" label="带“更多”菜单的窄横条"}
:::

### 按宽度选择

`layout`、`collapse` · [参考](#属性)

`layout="auto"`（默认）在宽度达到 `collapse` 时显示纵向目录，更窄时折叠为一行。`collapse`为SIMAI Framework 的网格断点：`sm`（32rem）、`md`（44rem）、`lg`（60rem，默认）或 `xl`（72rem）。组件样式通过 `@media` 切换，因此即使脚本尚未运行，首屏布局也正确。本例使用 `collapse="sm"`，缩窄预览窗口即可看到目录折叠为按钮。

:::example {id="smart-components/contents/auto" label="柱状组件" preview=sandbox}
:::

### 尺寸

`size` · 默认值 `1/2` · [参考](#属性)

`size`为文本和折叠行按钮的层级：`1/2`（默认）或 `1`。

:::example {id="smart-components/contents/sizes" label="两个尺寸等级"}
:::

### 线路

`line` · 默认值 `own` · [参考](#属性)

纵向目录沿一条细线排列，并用较粗的线段标记当前分区。使用 `own` 时目录绘制自己的基线。`edge` 借用所在列的分隔线，当前分区的指示条直接覆盖分隔线，因此目录须紧靠它。`none` 不绘制基线，仅用颜色突出当前项。

:::example {id="smart-components/contents/line" label="独立基线、列分隔线和无基线"}
:::

### 嵌套条目

`expand` · 默认值 `all` · [参考](#属性)

`expand="all"` 显示所有层级。`expand="current"` 仅展开正在阅读的分支，其他分区折叠至顶层项目，便于在长文档中查看目录。刻度栏和横条始终显示全部项目。

:::example {id="smart-components/contents/expand" label="所有层级，仅当前分支"}
:::

## 行为

### 粘性柱体需要高度

粘性元素只能在父容器范围内吸附和移动。要让纵向目录、刻度栏或横向链接在滚动时保持可见，其容器必须与旁边的内容等高。网格单元格默认会拉伸到这一高度。在单元格上设置 `align-items: start` 或 `align-self: start` 后，它只与目录列表等高，目录便会随页面滚走。

```html
<style>
  .page { display: grid; grid-template-columns: minmax(0, 1fr) 14rem; gap: 1.5rem; }
  /* 无 align-items: start: aside 延伸至文章高度 */
</style>
<div class="page">
  <article id="article">…</article>
  <aside><sf-contents target="#article"></sf-contents></aside>
</div>
```

`flex` 行也遵循这条规则：为 `aside` 保留 `align-self: stretch`。纵向目录停在距窗口顶部 `--sf-contents-inset-block-start` 的位置（默认为 `--sf-space-1`）。页面使用粘性页头时，可将此偏移设为页头高度。`sticky="false"` 关闭吸附。

### 目录项的来源

目录从第一个存在的来源中提取章节：

1. 服务器已知分区时（例如由 Docara 输出），可用 `items` 提供 `[{id, text, level?}]` 列表。此列表不能放入 HTML 属性，请使用元素属性或元素内的 JSON 数据块传入。`level` 表示标题级别，默认为 `2`。
2. 元素内的链接为`<a href="#id">文本</a>`，来自 `data-level="3"`（或 `aria-level`）以实现更深层次。它们仅读取一次，并以列表形式绘制。
3. 否则为范围 `levels` 中块 `target` 的标题。

```html
<sf-contents layout="auto">
  <script type="application/json" data-sf-settings>{"items": [
    {"id": "intro", "text": "引言", "level": 2},
    {"id": "cdn", "text": "通过 CDN", "level": 3}
  ]}</script>
</sf-contents>
```

渲染后的列表包含普通链接（`<a href="#intro">`），即使脚本未运行，浏览器也能跳到对应分区。服务器根据元素快照（`static/default/*.html`）输出首屏的标签、数据块以及带 `data-sf-static` 标记的列表。

### 当前分区

当前分区是起始位置已到达或越过滚动区域顶部的最后一个分区。滚动到底时，使用最后一个可见分区。顶部位置由 `scroll-padding-top` 决定；带粘性页头的页面可设置 `html { scroll-padding-top: … }`，跳转和高亮都会采用该偏移。若各分区位于可滚动容器中，目录会监听最近的可滚动祖先，本页示例便是如此。

- 当前部分的链接包含 `aria-current="location"`。
- 属性 `current`为其 `id`。
- `sf-contents-change` 当当前分区发生变更（通过滚动或选择）时触发为从 `detail: {id, previous}`。 对分区的首次确定不会触发该事件。

```js
const contents = document.querySelector('sf-contents');
contents.addEventListener('sf-contents-change', ({detail}) => {
  analytics.track('section', detail.id);
});
```

示例中，各部分在其区块内滚动，其下方的行会汇总已读部分按 `sf-contents-change`为这正是分析系统所获取的方式。

:::example {id="smart-components/contents/change" label="切换分区" preview=sandbox log="sf-contents-change" log_open=false}
:::

### 转至部分及地址

激活链接会平滑滚动到对应分区并将焦点移入；如果用户偏好减少动态效果，则直接定位。没有 `tabindex` 的分区会获得 `tabindex="-1"`。启用 `hash`（默认）时，目录通过 `history.replaceState` 将 `#id` 写入地址，无需添加浏览历史条目；滚动到其他分区时也会写入其 `id`。`hash="false"` 保持地址不变，本页示例采用此设置。按住修饰键点击仍遵循浏览器的默认行为。

### 动作

- `refresh()`为重新收集标题：页面内容在目录渲染后发生变更。
- `toggle()`为展开和收起折叠行的列表；其他情况下返回拒绝。

### 外观

| 变量 | 什么改变了 | 默认值 |
| :--- | :--- | :--- |
| `--sf-contents-color` | 链接颜色 | `--sf-on-surface-variant` |
| `--sf-contents-current-color` | 当前链接、其条带、条形或下划线以及已读线条 | `--sf-primary` |
| `--sf-contents-line-color` | 柱线、锚点行边缘、已读行轨迹 | `--sf-outline-variant` |
| `--sf-contents-background-color` | 填充行锚点和开放列表折叠行的填充 | `--sf-surface-page` / `--sf-surface-popup` |
| `--sf-contents-indent` | 更深层次的缩进 | `--sf-space-1/2` |
| `--sf-contents-gap` | 链接间距离 | `0`（纵栏）、`--sf-space-1/2`（短线）、`--sf-space-1/4`（锚点） |
| `--sf-contents-inset-block-start` | 粘性立柱、条纹和锚点行的停止位置 | `--sf-space-1` |
| `--sf-contents-z-index` | 锚点行和页面上方的开放列表 | `--sf-z-index-5` |

## 无障碍

- 元素绘制 `<nav>`，名称来自 `label`为导航参考点。不要将其包裹在第二个 `<nav>` 中。
- `Tab` 在每个链接处停止。当前部分的链接携带 `aria-current="location"`。
- 折叠时按钮的名称为“标题：分区”，并报告 `aria-expanded` 状态。按 `Enter` 或 `空格` 打开列表，按 `Escape` 关闭并使焦点回到按钮。点击外部或选择分区也会关闭列表。
- 以虚线形式显示名称，直到悬停或聚焦时才显现，但链接名称仍保留。
- 可读线条——作为装饰且对辅助技术不可见。
- 焦点转移至分区后，`Tab` 将继续其内容。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 作用 |
| :--- | :--- | :--- | :--- | :--- |
| `layout` | 字符串 | `auto` | `auto`, `column`, `sheet`, `rail`, `bar` | 目录布局。column 为侧边列表，用标线指示当前节。sheet 以一个按钮显示当前节和阅读进度，点击可展开列表。rail 在页面边缘显示短线，悬停或聚焦时显示名称，不支持悬停的设备可轻触查看。bar 为适合长表单的吸顶锚点选项卡行，放不下的项目收入“更多 (n)”。auto 在宽度达到折叠断点时使用 column，较窄时使用 sheet；媒体查询可确保脚本加载前的首屏布局正确。小于 md（44rem）时，sheet 列表在底部抽屉中打开。对于手机上的文章，在正文前使用带 sticky="false" 的 column 即可让目录就地出现一次。旧值 compact 在 2027-01-01 之前仍渲染为 sheet；compact 只表示密度，请在 SF.deprecations 中设置。 |
| `collapse` | 字符串 | `lg` | `sm`, `md`, `lg`, `xl` | 在 layout auto 模式下：框架点（sm 32rem，md 44rem，lg 60rem，xl 72rem），在此尺寸下列将转换为遮挡板。 |
| `target` | 字符串 | 空 | — | 当未设置 `items` 时，指定一个 CSS 选择器，从匹配容器的标题生成目录。省略时先使用页面的 `main`，若不存在则使用 `body`。没有 `id` 的标题会自动获得一个。 |
| `levels` | 字符串 | `2-3` | — | 标题层级来自区块：一个层级（`2`）或范围（`2-3`）。更深层级需缩进。 |
| `size` | 字符串 | `1/2` | `1/2`, `1` | 文本与 sheet 视图元素的层级。 |
| `sticky` | 是/否 | 是 | — | 所有布局均可在页面滚动时保持可见（使用 position: sticky，顶部偏移为 --sf-contents-inset-block-start），包括纵向目录、刻度栏、横条和折叠面板按钮。按钮采用与页面表面相同的背景，避免下方内容透出。 |
| `line` | 字符串 | `own` | `own`, `edge`, `none` | 决定纵向列表和横条的基线由谁绘制。own（默认）让元素绘制 1 px 基线。edge 使用宿主的分隔线：元素只在起始边缘（横条为底边）绘制 2 px 的当前分区指示条，覆盖分隔线的一个像素。因此宿主需将元素紧贴分隔线，例如在带内阴影或边框的列中将其作为第一个子元素。none 隐藏基线和指示条，仅通过文字颜色和字重标记当前分区。文字到基线的距离由 --sf-contents-inset-inline 控制。 |
| `expand` | 字符串 | `all` | `all`, `current` | 纵向目录和折叠面板中的嵌套项。all（默认）显示所有层级。current 仅展开当前分支，即正在阅读的顶层分区及其子项；其他分支收起至顶层，适合较长的文档。刻度栏与横条始终显示所有项目。 |
| `overflow` | 字符串 | `more` | `more`, `scroll` | 使用 layout bar 时的溢出行为。more（默认）将放不下的分区按原顺序整项移入行末的“更多 (n)”菜单，当前分区仍留在行内，与 sf-tabs 一致。scroll 允许横向滚动，隐藏滚动条。 |
| `hash` | 字符串 | `choose` | `choose`, `scroll`, `false` | 决定何时通过 history.replaceState 在地址中反映当前分区，无需新增浏览历史。choose（默认）在选择分区时写入 #id。scroll 还会在滚动至分区时更新地址。false 始终保留原地址。true 和空属性按 choose 处理。 |
| `label` | 字符串 | — | — | 列表标题和导航的无障碍名称；若未指定，则为页面语言的「本页」或「On this page」。 |
| `heading-level` | 整数 | `2` | 从 2；到 6 | 列表标题层级（role heading, aria-level）在显示该标题的列中；无论何种布局，均通过该名称进行导航。 |
| `items` | 列表 | `[]` | 例如 `[{"id":"intro","text":"引言","level":2},{"id":"cdn","text":"通过 CDN","level":3,"count":2,"status":"error"}]` | 服务器已知分区时可传入 [{id, text, level?, count?, status?}]，此时组件直接跟踪这些 id 对应的元素，无需自行收集。level 是标题级别，默认为 2。count 为大于 0 的数量，status为error、warning 或 success；两者让项目所在行显示与文字同尺寸的徽标（sf-badge line="text"），并在无障碍名称中读出，例如“联系方式：2 个错误”。跳转到有错误的分区时，焦点落在首个无效字段。手写的子链接用 data-count 和 data-status 提供相同信息。 |

#### 所有组件的通用属性

| 属性 | 类型 | 默认值 | 值 | 作用 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板的名称。`default` 为内置模板。 |
| `root-class` | 字符串 | 空 | — | 为渲染后的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染后的元素设置自定义样式，例如 `max-width: 20rem`。 |

每个 HTML 属性都有对应的驼峰式元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 作用 |
| :--- | :--- | :--- |
| `refresh()` | 对象 | 重新收集区块标题：用于页面内容在目录渲染后发生变更的情况。 |
| `toggle()` | 对象 | 切换 sheet 布局的列表，关闭时打开，打开时关闭。如果当前布局不是 sheet，请求将被拒绝，原因为 not-compact（沿用旧名称）。 |

### 事件

事件在元素本身触发并冒泡，名称中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-contents-change` | `{ id: any, previous: any }` | 当前区域已更替——通过滚动或选择：事实，发送为 `sf-contents-change`，但在首次确定区域时不会。 |

### 组件信息

| | |
| :--- | :--- |
| 标签 | `<sf-contents>`，契约 `smart.contents`，版本 `1.9.0` |
| 发行版本 | Framework 发行版本 `ui-22467e65a6a9` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：未来版本可能调整。已提供文档并通过专用场景测试，尚未在实际产品中验证。 |
| 脚本加载前 | 在加载代码时，智能组件位置显示为“块”模板（服务器输出 `data-sf-skeleton="block"`）。详情请参见 [代码加载前的盒装结构](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其读作导航，组件自动提供名称。按 `Tab` 依次浏览分区链接，在链接上按 `Enter` 滚动到分区并将焦点移入。折叠面板按钮支持 Enter 或空格打开列表；Escape 关闭并将焦点移回按钮。 |
| 源码 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/contents` |
| CSS 类规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-contents` |

## 另请参阅

- [翻页](/zh-hans/smart/navigation/pager/)为跳转到相邻页面。
- [菜单](/zh-hans/smart/navigation/menu/)为网站板块。
- [选项卡](/zh-hans/smart/navigation/tabs/)为页面上的面板而非锚点。
