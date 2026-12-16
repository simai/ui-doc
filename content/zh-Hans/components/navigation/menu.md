---
title: "菜单"
description: "按网站栏目进行导航：垂直显示在侧边栏或作为页面顶部的一行，带有子菜单。"
profile: reference
---

# 菜单

:badge[sf-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.10.8]{variant=outline scheme=on-surface size=1/2}

菜单按网站板块、板块或个人中心的结构组织，并展开嵌套板块的分组。一个组件以垂直布局显示在侧边栏，或作为页面顶部的一行，或以文档树形式展示。对选定对象的操作请使用 [上下文菜单](/zh-hans/components/navigation/context-menu/)。由数据、当前页面及分支状态构成的菜单聚合为智能组件 [菜单](/zh-hans/smart/navigation/menu/)：其生成的结构标记不会被类菜单脚本修改。

## 示例

:::example {id="components/menu/overview" label="垂直菜单"}
:::

## 标记结构

上方示例展示了最简标记：列表 `<ul class="sf-menu">` 内部位于 `<nav>`，带有 `aria-label`，条目为 `<li class="sf-menu-item">`。

- 普通条目包含链接 `<a class="sf-menu-element">`。
- 分支为包含嵌套 `<ul class="sf-menu">` 和标签文字文本直接位于 `<li>` 的节点。脚本将标签文字转换为带有箭头的展开按钮 `sf-menu-element`，通过 `aria-expanded` 和 `aria-controls` 与下拉菜单关联，并隐藏已关闭的下拉菜单。每个下拉菜单拥有自己的 `id`，而 `aria-controls` 正是其名称。
- 带有子项的链接（`<a class="sf-menu-element" href>` 和嵌套列表）在启动时会拆分为链接和一个带箭头的独立按钮：链接指向页面，按钮展开该分支。
- 脚本会将 `sf-menu-element-wrap` 和 `sf-menu-element-text` 的标签文字包裹起来，并设置级别为 `sf-menu-element--level-1` … `--level-4`；无需手动编写这些类。
- 项目属性：`icon="名称"`为标签文字前图标，`trailing-icon="名称"`为替代分支箭头的自定义图标，`text="文本"`为若在布局中未定义，则显示标签文字。
- Loader 根据类 `sf-menu` 绑定菜单，并附带图标和带有图标的按钮。该组件没有公开方法和事件：其状态决定了布局。

## 变体

### 外观

`sf-menu--horizontal`、`sf-menu--documentation-tree` · [参考](#类名)

无菜单修饰时，垂直布局——用于侧边栏、目录、设置。其行以导航形式绘制（`sf-menu--navigation`，参见下文）：无边框，行间距离为 4，当前页面为导航标签。默认旧样式——每行有 1px 边框，行间距离为 8，无当前页面标记——称为 `sf-menu--framed`；此为截至 2027-01-01 的命名，Loader 在 `SF.deprecations` 中标记该名称。`sf-menu--horizontal` 用于构建第一级行——用于页面顶部的主要栏目；仅适用于根级列表。`sf-menu--documentation-tree`——无边框的紧凑树形结构，按层级缩进，用于文档导航。

:::example {id="components/menu/layouts" label="垂直菜单和水平菜单"}
:::

### 页眉中的导航

`sf-menu--navigation`、`sf-menu--horizontal` · [参考](#类名)

为根列表设置 `sf-menu--navigation`，可按页眉的方式展示站点分区。各行默认无边框和背景，悬停时使用轻微的 `--sf-surface-state-select` 填充（8%，所有列表和菜单共用），按下时使用 `--sf-surface-state-active`。展开的分支不添加填充，通过可见的子列表表示展开。当前页面（在条目或链接上设置 `aria-current="page"` 或 `"true"`）显示为导航色块：`--sf-primary-container-active` 使用主色，浅色主题为 20%，深色主题为 32%；文字和图标使用 `--sf-on-primary-container`，标签为中等字重。悬停时色块保持原样。行高、间距和字体与普通菜单行一致。无论是否设置 `sf-menu--horizontal` 都可使用；在强制颜色模式下，当前页以边框标出。

行内分组不换行。如果在窄屏上无法显示，可将其包裹在水平滚动块中（`overflow-x-auto`），如示例所示，或将其移至页眉菜单中。

:::example {id="components/menu/navigation" label="网站头部的栏目"}
:::

### 水平菜单的子菜单

水平菜单中，一级子菜单向下展开，后续层级向侧边展开；内部所有子菜单均为垂直布局。一级菜单的箭头向下（在菜单打开时向上），更深层的菜单始终显示为›：面板向有空间的方向展开，其后的箭头不会旋转。若子菜单无法贴至屏幕边缘，则向空闲方向偏移。子菜单面板圆角为8（`--sf-radius--surface`），向下偏移4个单位打开，横向面板则向父面板偏移4个单位；其行文本距面板边缘为16（在紧凑模式和手机端为12）。鼠标悬停行上，300毫秒后展开其子菜单，当鼠标移出该行及面板后500毫秒内关闭。带有子项的链接（`a.sf-menu-element[href]`，嵌套菜单）启动时将拆分为链接和一个带箭头的独立按钮：链接跳转至页面，按钮则展开子菜单。每个子菜单拥有独立的id（`<菜单>--submenu-1-2`，位置编号从根节点开始），因此每个`aria-controls`均会调用其对应的面板。打开一个顶层条目将关闭相邻的条目，点击菜单外部则关闭当前展开的分支。在从右向左书写时，展开方向自动切换：方向由逻辑方向决定。水平菜单项不会换行至下一行：在窄屏下，应以垂直菜单形式显示于可滑出的面板中。

:::example {id="components/menu/horizontal" label="水平的"}
:::

### 嵌套层级

下拉菜单为嵌套列表 `sf-menu`。脚本识别四个层级，第五层及更深层级以第四层形式呈现；若结构更深，请将其拆分到多个页面或菜单中。

:::example {id="components/menu/nesting" label="四个级别的菜单"}
:::

### 图标

`icon` 在条目或分支的标签文字前显示图标。`trailing-icon` 用图标替换分支中的箭头。

:::example {id="components/menu/icons" label="图标"}
:::

### 密度

在紧凑密度下（`data-sf-density="compact"` 在区域或在 `<html>` 上）菜单项会与文本一同下移：菜单项高度为 32px（原为 40px），文本为 14/20。紧凑密度并非窄列：`sf-menu--rail` 会绘制仅包含图标的一列（参见下文）。

:::example {id="components/menu/density" label="普通和紧凑的密度"}
:::

### 计数器和滑块

`sf-menu--rail` · [参考](#类名)

在 `sf-menu-element-wrap` 内的 `sf-menu-element-text` 之后放置带 `data-count` 的 `.sf-badge`，可为菜单行添加计数。计数位于行末，超过阈值时显示 `99+`，设置 `0` 时隐藏。其说明追加在链接名称之后，例如“收件箱，3 条未读消息”。

`sf-menu--rail` 在根级列表中将菜单转换为一级分类的窄侧边栏：在行中仅显示图标或头像，文字被隐藏，但仍保留在链接名称中。计数器移至图标上，并置于其顶部角落，与 [锚点徽标](/zh-hans/components/feedback/badges/#锚状徽标) 步骤 `1` 的样式相同，带有环形。分支在行内不会展开。紧凑版管理菜单 [管理员菜单](/zh-hans/sets/admin/admin-menu/) 也会将计数器移至其图标上。

:::example {id="components/menu/compact" label="计数器和滑块"}
:::

### 分区组

`sf-menu-item--group`、`sf-menu-group-heading`、`sf-menu-group-label` · [类名](#类名)

组：一级项目条目的标题，类似于网站栏目或设置页面中的栏目。其写法为：

```html
<li class="sf-menu-item sf-menu-item--group">
  <span class="sf-menu-group-heading" id="group-site">
    <span class="sf-menu-group-label">网站</span>
  </span>
  <ul class="sf-menu" aria-labelledby="group-site">
    <li class="sf-menu-item">…</li>
  </ul>
</li>
```

组项与一级标题项对齐，无缩进，标题文字与行内文字在同一行。列中标题高度与行高一致，字体大小和样式相同，但颜色变暗（`--sf-on-surface-variant`）；组之间留有较小间距。若组可折叠，则标题为按钮 `<button class="sf-menu-group-heading">`，带有 `aria-expanded`：鼠标悬停时有轻度填充，获得焦点时显示整体聚焦环。行尾可放置状态颜色点 `.sf-dot`，位于计数器前；其屏幕阅读器文本位于邻近的隐藏区域 `.sf-menu-element-status`。

类组类菜单脚本不会构建或收起：它将带有嵌套列表的项目视为分支。数据中的组由智能组件 [菜单](/zh-hans/smart/navigation/menu/#分区组) 绘制并收起，而这些类则赋予它们外观。

:::example {id="components/menu/groups" label="班级上的小组"}
:::

## 状态

### 当前条目

`sf-menu--documentation-tree`、`sf-menu--navigation`、`sf-menu-element--holds-current` · [参考](#类名)

在当前页面的链接中添加 `aria-current="page"`。文档树 `sf-menu--documentation-tree` 和导航 `sf-menu--navigation` 会通过导航标签牌（`--sf-primary-container-active`）和粗体样式突出显示该条目；而无这些修饰的垂直和水平菜单不会进行突出显示，该属性对屏幕阅读器至关重要。

用单一标记指示通向当前页面的路径。若一条折叠分支包含当前页面，但该分支本身不是当前页，则使用中等字重显示其名称。组件通过标记查找当前页；若列表尚未渲染，则依据 `sf-menu-element--holds-current` 类判断。如果菜单栏有自己的边框（根列表设置 `sf-menu--bordered`，使用 `--sf-outline-variant` 细线及表面圆角），该行位置的边框上会显示宽 2 像素、与行等高的 `--sf-primary` 指示线。分支箭头保持中性色，只说明该行有下级。在紧凑导航栏中，当前项使用色块，包含隐藏当前页的条目则在栏的起始边缘显示同一指示线。

在一级水平菜单中，当前页面或包含该页面的项目会获得中性字体样式，并在每个菜单项的底部添加 2px 的线条——位于页眉的底部边界，如同标签页；在根级列表中，`sf-menu--indicator-fill` 位置替换为导航栏，对于无底部边界的页眉情况适用。打开的分支会获得中性选择背景，但永远不会使用主色。在水平菜单面板中，路径中的每一行都会获得中性字体样式，并在面板起始边界处添加线条。

网站或文档的导航栏最多支持四个层级。

在示例中，当前页面「泵」位于「目录」节点的折叠状态中：列边框中的线条显示了它的位置。

:::example {id="components/menu/state-current" label="当前条目"}
:::

### 公开且不可访问的分支

类 `open` 在分支节点上加载时会打开子菜单；后续由脚本切换。在分支上设置属性或类 `disabled` 将禁止其展开并隐藏标签。建议将不可用的链接从导航中移除。

:::example {id="components/menu/states" label="公开且不可访问的分支"}
:::

## 无障碍

- 在 `<nav>` 之间切换 `aria-label` 或 `aria-labelledby`。不要使用 `role="menu"`：导航将保持为链接列表。
- 分支为带有 `aria-expanded` 和 `aria-controls` 的按钮；脚本会保持它们的最新状态。
- 当前页面为`aria-current="page"`。

| 按键 | 结果 |
| :--- | :--- |
| `Enter` 或 `空格` 在分支上 | 打开或关闭下拉菜单 |
| `Escape` 在水平菜单中 | 关闭当前分支并将焦点返回到其按钮 |
| `Tab` | 按顺序沿链接和分支传递 |

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-menu` |
| 组成部分 | `sf-menu-element`, `sf-menu-element--holds-current`, `sf-menu-element--level-1`, `sf-menu-element--level-2`, `sf-menu-element--level-3`, `sf-menu-element--level-4`, `sf-menu-element-external`, `sf-menu-element-icon`, `sf-menu-element-status`, `sf-menu-element-text`, `sf-menu-element-wrap`, `sf-menu-group-heading`, `sf-menu-group-label`, `sf-menu-item`, `sf-menu-item--group`, `sf-menu-item--has-submenu`, `sf-menu-region`, `sf-menu-region-column`, `sf-menu-region-columns`, `sf-menu-region-foot`, `sf-menu-region-head`, `sf-menu-region-link`, `sf-menu-region-list`, `sf-menu-region-list--small`, `sf-menu-region-small` |
| 修饰类 | `sf-menu--documentation-tree`, `sf-menu--horizontal`, `sf-menu--rail` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-menu`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-menu-background-color` | 填充整个列表；默认情况下没有。 | `transparent` |
| `--sf-menu-gap` | 列表行之间的间距。文档导航树使用更紧凑的间距。 | `var(--sf-space-1/3)`；取决于外观。 |
| `--sf-menu-item-color` | 默认状态下条目文字和图标的颜色。禁用条目使用独立颜色。 | `var(--sf-on-surface)` |
| `--sf-menu-item-background-color` | 条目的默认背景色。悬停状态和已展开分支使用各自的填充色。 | `var(--sf-transparent)` |
| `--sf-menu-item-border-color` | 条目默认细边框的颜色。悬停状态和已展开分支使用各自的边框色。 | `var(--sf-surface-container)` |
| `--sf-menu-item-radius` | 条目圆角。 | `var(--sf-radius--ui)` |
| `--sf-menu-submenu-background-color` | 水平菜单面板的背景色，也用于勾勒面板内的计数徽标。 | `var(--sf-surface-popup)`；取决于 orientation。 |
| `--sf-menu-submenu-border-color` | 水平菜单面板的边框颜色。 | `var(--sf-outline-variant)`；取决于 orientation。 |
| `--sf-menu-submenu-radius` | 水平菜单面板的圆角。 | `var(--sf-radius--surface)`；取决于 orientation。 |
| `--sf-menu-sticky-top` | 固定菜单（`sticky`）与窗口顶部的距离，即上方固定页眉的高度。 | `0` |

```css
.sf-menu {
  --sf-menu-item-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-menu`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-menu--border-width` | 未指定，由修饰类设置，例如 `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`：`var(--sf-px)` | `border-width`, `--sf-menu--line-border`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--gap` | 未指定，由修饰类设置，例如 `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu)))`：`var(--sf-menu-gap, var(--sf-space-1/4))` | `gap` |
| `--sf-menu--inset` | 未指定，由修饰类设置，例如 `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`：`var(--sf-menu-horizontal-submenu--padding, calc(var(--sf-space-1/4) - var(--sf-px)))` | `padding-top`, `padding-bottom`, `padding-block`, `padding-inline`, `padding-inline-end`, `inset-inline-start`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--inset-block` | 未指定，由修饰类设置，例如 `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`：`var(--sf-menu-horizontal-submenu--padding, var(--sf-space-1/4))` | `padding-top`, `padding-bottom`, `padding-block`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--line-border` | 未指定，由修饰类设置，例如 `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu)`：`var(--sf-menu--border-width, var(--sf-px))` | `inset-inline-start` |
| `--sf-menu--radius` | 未指定，由修饰类设置，例如 `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`：`var(--sf-menu-horizontal-submenu--radius, var(--sf-menu-submenu-radius, var(--sf-radius--surface)))` | `border-radius`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--row-padding` | 未指定，由修饰类设置，例如 `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))):not(.sf-menu--horizontal)`：`var(--sf-space-1/2)` | `--sf-menu-element--padding-inline-start`, `--sf-menu-element--padding-inline-end`, `padding-inline` |
| `--sf-menu--split-end` | 未指定，由修饰类设置，例如 `.sf-menu-element > button.sf-icon-button`：`min(var(--sf-menu--split-grow) / 2, var(--sf-menu-element--padding-right, var(--sf-menu-element--padding-inline-end, var(--sf-space-1))))` | `margin-inline-start`, `margin-inline-end`, `padding-inline-end`, `margin-inline` |
| `--sf-menu--split-grow` | 未指定，由修饰类设置，例如 `.sf-menu-element > button.sf-icon-button`：`calc(var(--sf-menu--split-plate) - var(--sf-menu-element--line-height, var(--sf-text-height-1)))` | `--sf-menu--split-end`, `margin-inline-start` |
| `--sf-menu--split-plate` | 未指定，由修饰类设置，例如 `.sf-menu-element > button.sf-icon-button`：`var(--sf-ui-1--control-height)` | `--sf-menu--split-grow`, `min-width`, `min-inline-size`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-menu--split-toggle` | 未指定，由修饰类设置，例如 `.sf-menu.sf-menu:not(.sf-menu--horizontal):not(.sf-menu--horizontal .sf-menu) > .sf-menu-item > .sf-menu-element > a.sf-menu-element-wrap + button.sf-icon-button`：`calc(var(--sf-menu-element--line-height, var(--sf-text-height-1)) + var(--sf-menu-element--padding-top, var(--sf-menu-element--padding-block, calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-menu-element--border-width)))) + var(--sf-menu-element--padding-bottom, var(--sf-menu-element--padding-block, calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-menu-element--border-width)))) + 2 * var(--sf-menu--wrap-padding-block, calc(var(--sf-px) * 0)) + 2 * var(--sf-menu-element--border-width, var(--sf-px)))` | `margin-left`, `margin-right`, `min-width`, `min-inline-size`, `margin-inline` |
| `--sf-menu--step-1` | 未指定，由修饰类设置，例如 `.sf-menu-item:has(> .sf-menu-element--level-1)`：`var(--sf-space-1)` | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--step-2` | 未指定，由修饰类设置，例如 `.sf-menu-item:has(> .sf-menu-element--level-2)`：`var(--sf-space-1)` | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--step-3` | 未指定，由修饰类设置，例如 `.sf-menu-item:has(> .sf-menu-element--level-3)`：`var(--sf-space-1)` | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--wrap-padding-block` | 未指定，由修饰类设置，例如 `.sf-menu.sf-menu--documentation-tree .sf-menu-element`：`calc((var(--sf-ui-1--control-height) - var(--sf-menu-element--line-height, var(--sf-text-height-1))) / 2)` | `padding-top`, `padding-bottom`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu--wrap-padding-inline` | 未指定，由修饰类设置，例如 `.sf-menu.sf-menu--documentation-tree .sf-menu-element`：`var(--sf-space-1/2)` | `padding-inline`, `padding-inline-start` |
| `--sf-menu-element--background-color` | 未指定，由修饰类设置，例如 `.sf-menu-element`：`var(--sf-menu-item-background-color, var(--sf-transparent))` | `background-color`, `--sf-surface-place-fill` |
| `--sf-menu-element--border-color` | 未指定，由修饰类设置，例如 `.sf-menu-element`：`var(--sf-menu-item-border-color, var(--sf-surface-container))` | `border-color` |
| `--sf-menu-element--border-width` | 未指定，由修饰类设置，例如 `.sf-menu-element`：`var(--sf-px)` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `padding-inline-end`, `padding-inline-start`, `border-top-width`, `border-block-start-width`, `border-bottom-width`, `border-block-end-width`, `border-inline-start-width`, `border-inline-end-width`, `margin-top`, `margin-block-start`, `margin-bottom`, `margin-block-end`, `height`, `block-size`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--color` | 未指定，由修饰类设置，例如 `.sf-menu-element`：`var(--sf-menu-item-color, var(--sf-on-surface))` | `--sf-icon--color`, `color` |
| `--sf-menu-element--font-size` | 未指定，由修饰类设置，例如 `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-small`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-menu-element--font-weight` | 未指定，由修饰类设置，例如 `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-head`：`var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-menu-element--gap` | 未指定，由修饰类设置，例如 `.sf-menu-element`：`var(--sf-space-1/3)` | `gap`, `margin-inline-start` |
| `--sf-menu-element--line-height` | 未指定，由修饰类设置，例如 `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-small`：`var(--sf-text-height-1/2)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `height`, `block-size`, `--sf-menu--split-grow`, `margin-top`, `margin-bottom`, `margin-block`, `--sf-menu-element--padding-right`, `--sf-menu--wrap-padding-block`, `margin-left`, `margin-right`, `--sf-menu--split-toggle`, `margin-inline` |
| `--sf-menu-element--padding-block` | 未指定，由修饰类设置，例如 `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-link`：`calc((var(--sf-ui-1/2--control-height) - var(--sf-text-height-1)) / 2)` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `margin-top`, `margin-block-start`, `margin-bottom`, `margin-block-end`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--padding-bottom` | 未指定，由修饰类设置，例如 `.sf-menu.sf-menu--documentation-tree .sf-menu-element`：`calc(var(--sf-px) * 0)` | `padding-bottom`, `padding-block-end`, `margin-bottom`, `margin-block-end`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--padding-inline-end` | 未指定，由修饰类设置，例如 `.sf-menu.sf-menu--horizontal .sf-menu .sf-menu-element`：`var(--sf-space-1/2)` | `padding-inline-end`, `--sf-menu--split-end`, `padding-inline` |
| `--sf-menu-element--padding-inline-start` | 未指定，由修饰类设置，例如 `.sf-menu-element--level-1`：`var(--sf-menu--row-padding, var(--sf-space-1))` | `padding-inline-start`, `margin-inline-start` |
| `--sf-menu-element--padding-right` | 未指定，由修饰类设置，例如 `.sf-menu.sf-menu--documentation-tree .sf-menu-element`：`calc((var(--sf-ui-1--control-height) - var(--sf-menu-element--line-height, var(--sf-text-height-1))) / 2)` | `padding-inline-end`, `--sf-menu--split-end` |
| `--sf-menu-element--padding-top` | 未指定，由修饰类设置，例如 `.sf-menu.sf-menu--documentation-tree .sf-menu-element`：`calc(var(--sf-px) * 0)` | `padding-top`, `padding-block-start`, `margin-top`, `margin-block-start`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--radius` | 未指定，由修饰类设置，例如 `.sf-menu-element`：`var(--sf-menu-item-radius, var(--sf-radius--ui))` | `border-start-start-radius`, `border-start-end-radius`, `border-end-start-radius`, `border-end-end-radius` |
| `--sf-menu-group-heading--border-width` | 未指定，由修饰类设置，例如 `.sf-menu-group-heading`：`var(--sf-px)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-menu-item--background-color` | 未指定，由修饰类设置，例如 `.sf-menu .sf-menu-item`：`transparent` | `background-color` |
| `--sf-menu-item--gap` | 未指定，由修饰类设置，例如 `.sf-menu .sf-menu-item`：`var(--sf-space-1/3)` | `gap` |
| `--sf-menu-path--block-end` | 未指定，由修饰类设置，例如 `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu) > .sf-menu-item:last-child > .sf-menu-element`：`max(calc(var(--sf-px) * 0), calc(var(--sf-menu--radius, calc(var(--sf-px) * 0)) - var(--sf-menu--inset-block, var(--sf-menu--inset, calc(var(--sf-px) * 0))) - var(--sf-menu--border-width, var(--sf-px))))` | `bottom`, `inset-block` |
| `--sf-menu-path--block-start` | 未指定，由修饰类设置，例如 `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu) > .sf-menu-item:first-child > .sf-menu-element`：`max(calc(var(--sf-px) * 0), calc(var(--sf-menu--radius-block-start, var(--sf-menu--radius, calc(var(--sf-px) * 0))) - var(--sf-menu--inset-block, var(--sf-menu--inset, calc(var(--sf-px) * 0))) - var(--sf-menu--border-width, var(--sf-px))))` | `top`, `inset-block` |

## 另请参阅

- [上下文菜单](/zh-hans/components/navigation/context-menu/)
- [面包屑导航](/zh-hans/components/navigation/breadcrumbs/)
- [菜单智能组件](/zh-hans/smart/navigation/menu/)
- [管理菜单智能组件](/zh-hans/sets/admin/admin-menu/)
