---
title: "菜单"
description: "从数据或链接列表生成站点导航，支持带可展开分支的纵栏，也可横向排列并显示面板。"
---

# 菜单

:badge[sf-menu]{value=1.18.0 variant=outline scheme=on-surface size=1/2}

菜单用于在网站、栏目或用户中心中导航。它支持嵌套栏目、标记当前页及展开或折叠分支。可以通过数据或嵌套的链接列表定义项目，适用于页头、侧栏和目录。针对选中对象执行操作时使用[上下文菜单](/zh-hans/smart/navigation/context-menu/)；后台应用的导航使用[后台菜单](/zh-hans/sets/admin/admin-menu/)。

无需 JavaScript 的静态标记见[基于 CSS 类的菜单](/zh-hans/components/navigation/menu/)。

## 示例

:::example {id="smart-components/menu/overview" label="网站横向导航：用线条标记当前栏目，溢出项收进“更多”"}
:::

菜单标记当前页面。网站中点击链接会打开目标页，由菜单标记该页。本页示例取消了跳转，由示例代码更新当前项，见[跳转和事件](#过渡与事件)。

## HTML 标记

通过 `items` 提供 `{id, label, href, icon, badge, current, disabled, open, children}` 数组。作为元素属性时直接传数组，作为 HTML 属性时使用相同数组的 JSON 表示。`children` 是子项，有子项的记录称为分支。`label` 为导航提供无障碍名称（其 `<nav>` 的 `aria-label`）。

```html
<sf-menu label="栏目" items='[{"id":"about","label":"关于我们","href":"/about/"}]'></sf-menu>
```

省略 `items` 时，菜单读取内部嵌套的 `<ul><li><a>` 列表。在 `<sf-menu>` 内编写嵌套链接列表，即使没有脚本也能导航。组件增加分支展开和键盘操作。在当前页面的链接上设置 `aria-current="page"` 以标记当前位置。

:::example {id="smart-components/menu/markup" label="使用链接列表的菜单，“联系方式”为当前页"}
:::

## 变体

### 行

`orientation="horizontal"` 将第一层排成一行。分支在下方展开，更深层的分支向侧面展开。横向空间不足时可折叠为“菜单”按钮，将同一组链接改为纵向展开。由 `collapse` 控制，可取 `auto`、`always`、`narrow` 或 `none`。使用 `overflow="more"` 后，放不下的末尾项目会移入“更多”分支。分支默认悬停打开（`open-on="hover"`），也可改为仅点击打开（`open-on="click"`）。使用触控或键盘时始终通过箭头按钮打开。

手机上，横向菜单放在[站点页头](/zh-hans/smart/composite/site-header/) `sf-header-site` 中。页头将栏目收入滑出面板，菜单在面板内显示为树（见[手机布局](#电话)）。所以下方示例为页头设置 `collapse="md"`，为菜单设置 `collapse="none"`，由页头处理折叠。目前不支持在窄屏上始终保持横排的菜单。

第二级面板在栏目下方展开，第三级和第四级在侧面展开，靠近窗口边缘时会反向展开。面板左边缘的 2 px 主色线条和半粗体标签标明当前页面所在路径；› 箭头仅表示有子栏目。本例通过 `open(id)` 方法预先展开路径，便于查看各级面板。

:::example {id="smart-components/menu/horizontal" label="横向菜单的面板：“目录”向下展开，更深层级在侧面展开"}
:::

### 巨菜单

横向菜单顶层项中的 `region` · [参考](#属性)

大型栏目可展开铺满整个页头宽度的大型菜单。带 `region: "名称"` 的项目会显示菜单内声明的 `<template slot="region-名称">` 内容。若未提供模板，则将其子栏目排列为多列：每列以子栏目为标题，下方列出页面，没有嵌套页面的子栏目在底部排成一行。与其他分支一样，可点击箭头展开，鼠标悬停需稍久（0.5 秒）。

:::example {id="smart-components/menu/mega" label="按子栏目分列的“目录”大型菜单"}
:::

### 网站栏目

`bordered`、`search` · [参考](#属性)

同一 `appearance="navigation"` 省略 `orientation="horizontal"` 后，会显示最多四级的纵向栏目。每级缩进一档，当前页的路径默认展开，当前页用色块突出。通过 `bordered` 可为侧栏添加边框。当包含当前页的分支被收起时，边框上的 2 px 主色线条标记该分支。`search` 在侧栏上方添加搜索框。

:::example {id="smart-components/menu/column" label="带边框和搜索框的四级网站侧栏"}
:::

### 简洁后台

后台或个人中心可使用相同的纵向布局：顶层有图标，两级导航，外层用 `data-sf-density="compact"` 设置紧凑密度。第二级的文字起点与第一级标签对齐，组标题与标签同字号但使用弱化颜色。

:::example {id="smart-components/menu/admin" label="简单后台：紧凑的两级菜单，顶层显示图标"}
:::

### 电话

手机上，[站点页头](/zh-hans/smart/composite/site-header/) `sf-header-site` 将原横向栏目移入滑出面板。菜单在面板中改为纵向树，自动展开当前页所在的路径。在示例中点击“菜单”即可查看。

面板中各行高 44 px，方便触摸操作。当前页所在路径上的分支会自动展开。

:::example {id="smart-components/menu/phone" label="手机网站页头：滑出面板内的菜单"}
:::

### 文档树

`appearance="documentation-tree"` 为无边框树，每层均缩进，适合文档目录。

:::example {id="smart-components/menu/documentation-tree" label="文档树"}
:::

### 图标条

`appearance="rail"` 仅显示顶层图标，链接名称仍包含文字，分支不会展开。

:::example {id="smart-components/menu/rail" label="图标条"}
:::

### 页眉中的导航

`appearance="navigation"` 是上方所有示例采用的站点栏目外观。项目默认无边框或填充，悬停时出现轻微的状态色，当前页用主色底色和半粗体文字突出。行高、内边距、字体和圆角与普通菜单行一致，并使用通用焦点环。与 `default` 一样，`orientation` 控制纵排或横排，分支、面板、“菜单”按钮和键盘操作一致。

横向排列时，包含当前页的栏目以页头底边的 2 px 线条和半粗体标签标记（`indicator="line"`，默认）。在图片上方或透明的无底边页头中，使用 `indicator="fill"` 改为色块。展开但未选中的栏目使用中性灰底色。

:::example {id="smart-components/menu/navigation" label="用页头边缘的线条或背景填充标记栏目"}
:::

| 状态 | 填充 |
| :--- | :--- |
| 静止 | 透明的 |
| 悬停 | `--sf-surface-state-hover` (4 %) |
| 点击 | `--sf-surface-state-active` (12 %) |
| 字符串中的开放分支 | `--sf-surface-state-select` (8 %) |
| 当前页面 | `--sf-primary-container-active`（主色在浅色主题中占 20%，在深色主题中占 32%） |

悬停时当前页的底色保持不变。强制颜色模式下，当前页带边框。除非 `--sf-menu-gap` 另行指定，各行的间距为 `--sf-space-1/4`。

### 分区组

`items` 项目中的 `group`、`collapsible`、`open` · [参考](#属性)

网站、记录或设置页的侧栏可分成带标题的组。含 `group: true` 的顶层项是一组，其标题下通过 `items` 或 `children` 提供项目。组内项目按普通顶层行显示，不增加缩进，组标题与行内文字对齐。标题与普通行等高、同字号，但使用弱化颜色。

默认展开分组，除非设置 `open: false`。带 `collapsible: true` 的组可折叠：标题变为按钮，`Enter` 和 `空格` 控制收起或展开，触发携带组 `id` 的 `sf-menu-toggle` 事件。未设置 `collapsible` 的组不能折叠。包含当前栏目的组自动展开。在标记中，为 `<li>` 设置 `data-group` 来定义分组，`data-collapsible` 允许折叠。

横排（`orientation="horizontal"`）和图标栏不显示分组标题，各组的项目直接显示在原组的位置。

:::example {id="smart-components/menu/groups" label="两组" preview=sandbox log_console=true log_open=false}
:::

### 状态点和计数器

`items` 项目中的 `status`、`count` · [参考](#属性)

`status` 在行尾添加彩色状态点：`success`、`warning`、`error`、`info` 或 `neutral`。屏幕阅读器会随标签播报隐藏文字：“正常”、“注意”、“错误”、“有更新”或“无数据”。`count` 在标签后显示计数，与数值型 `badge` 相同；超过 99 显示 `99+`，零不显示。若两者都有，状态点位于计数前。

:::example {id="smart-components/menu/status" label="五个状态点"}
:::

## 状态

### 当前条目

`current` 指定当前页项目的 `id`，其链接会获得 `aria-current="page"`。`current-from-location` 根据页面地址找到当前项。

包含当前页的路径项使用中等字重。横向菜单中，包含当前页的顶层栏目会在页头底边显示 2 px 的主色下划线（`indicator="line"`，默认）；没有底边的页头可用 `indicator="fill"` 显示背景色块。带独立边框的纵向菜单（`bordered`）以及横向菜单的下拉面板中，路径上的每一项均在边框上显示 2 px 标线。通过 `search` 可在纵向菜单上方启用搜索。

:::example {id="smart-components/menu/state-current" label="当前项为“笔记本电脑”"}
:::

菜单标记当前页面。网站中点击链接会打开目标页，由菜单标记该页。本页示例取消了跳转，由示例代码更新当前项，见[跳转和事件](#过渡与事件)。

### 禁用项

`disabled: true` 禁用项目。

:::example {id="smart-components/menu/state-disabled" label="禁用项"}
:::

## 行为

### 来自数据源的数据

`data-sf-source` • `data-sf-fields`

带 `data-sf-source` 属性时，菜单会自行从服务器上的数据源读取菜单项。加载期间，菜单位置显示带加载指示器的一行“正在加载菜单”并带 `aria-busy`；折叠为按钮的菜单将这一行显示在按钮的面板中。读取失败时显示“无法加载菜单”及“重试”、“无访问权限”或服务器返回的文字。没有数据源时，可通过 `loading` 设置和 `loadFailed()` 方法实现相同效果。详见[页面数据](/zh-hans/guide/smart-components/data/#页面数据-data-sf-source)。

```html
<sf-menu label="分区" data-sf-source="navigation" data-sf-endpoint="/data"></sf-menu>
```

### 过渡与事件

打开链接前会发出 `sf-menu-navigate`，携带 `id`、`href` 和 `item`。可调用 `preventDefault()` 取消浏览器跳转，由应用自行显示目标页。按住修饰键点击或使用鼠标中键不会触发此事件。`sf-menu-toggle` 报告分支已展开或收起。

:::example {id="smart-components/menu/navigate" label="点击后更新当前页标记" log="sf-menu-navigate sf-menu-toggle" log_console=false log_open=true}
:::

```js
const menu = document.querySelector('sf-menu');
menu.addEventListener('sf-menu-navigate', (event) => {
  event.preventDefault();
  router.go(event.detail.href);
});
```

### 分支管理

通过 `open(id)`、`close(id)`、`toggle(id)`、`isOpen(id)` 和 `closeAll()` 从代码中控制分支。也可传入对象来打开、关闭和切换分支：`open({id})`。状态更改时返回 `{outcome: 'applied'}`，否则返回 `{outcome: 'refused', reason}`。`unknown` 表示没有此分支，`compact` 表示图标栏（`rail`）不会展开分支，`disabled` 表示项目被禁用，`already` 表示已经处于目标状态，`fixed` 表示没有 `collapsible` 的组不能折叠。

## 无障碍

- 菜单使用 `<nav>` 和普通链接，名称由 `label` 提供。每个分支带有设置 `aria-expanded` 和 `aria-controls` 的按钮。如果分支本身也代表页面，则并排显示链接与按钮。
- `Tab` 按顺序访问链接和按钮；`Enter` 和 `Space` 展开或收起分支；`Escape` 关闭已展开的最深层面板，并将焦点返回其触发按钮。纵向菜单没有这些面板，其中的组不响应 `Escape` 关闭，该按键可供页面处理。
- 组件使用 WAI-ARIA 导航模式，因此没有用于应用程序菜单的 `menu` 角色。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 作用 |
| :--- | :--- | :--- | :--- | :--- |
| `loading` | 是/否 | 否 | — | 首次读取进行中：代替空菜单显示一行加载指示器和“正在加载菜单”（sf-empty-state processing inline，`loading-text`），并带 `aria-busy`。`items` 和 `load-failed` 会结束该状态；sf.data 数据源（`data-sf-source`）会自行设置它。菜单折叠为按钮时，这一行显示在按钮打开的面板中。 |
| `orientation` | 字符串 | `vertical` | `vertical`, `horizontal` | vertical 将菜单显示为纵向列表，分支在原位展开；horizontal 将顶层排成一行，分支在下方展开为面板，更深的层级在侧面展开，位置由 Framework 计算。 |
| `appearance` | 字符串 | `default` | `default`, `documentation-tree`, `rail`, `navigation`, `framed` | `default` 将站点菜单显示为无边框的导航行。纵向菜单用底色标记当前页面，页头横向菜单用 2 px 线条标记。`documentation-tree` 显示无边框的树形菜单，并按层级缩进。`rail` 是 `first-level="rail"` 的旧名称，有效至 2027-01-01。它显示第一级图标和带名称的工具提示，并在浮动面板中打开分支。`SF.deprecations` 将其记为 `value-menu-appearance-rail-to-first-level`。`navigation` 根据 `orientation` 横向或纵向排列页头的站点分区。静止时无边框和底色，指针悬停时显示状态层底色，并标记当前页。`framed` 保留旧默认外观：每行带 1 px 边框，不标记当前页。该值有效至 2027-01-01，生成的 `sf-menu--framed` 类记为 `class-c238-menu-default-navigation`。旧值 `compact` 在 2027-01-01 前仍可作为 `rail` 的别名，记为 `value-menu-appearance-compact-to-rail`。现在 `compact` 只表示显示密度。 |
| `first-level` | 字符串 | `expanded` | `expanded`, `overlay`, `rail` | 设置桌面端第一级菜单的外观。`expanded` 在正常布局中显示名称和图标。`overlay` 显示图标栏。指针悬停 300 毫秒或键盘焦点进入图标栏后，第一级菜单在内容上方的顶层展开。指针移出 150 毫秒后关闭。`rail` 只显示图标，名称和数量显示在工具提示中，第二级菜单在浮动面板中打开。平板在 md 到 xl 的宽度范围内，`adapt="auto"` 会将 `expanded` 显示为 `overlay`（R10）。手机上的纵向菜单由“菜单”按钮打开为抽屉，`collapse="none"` 时除外（R11）。触屏上，`overlay` 与 `rail` 的行为相同（R14）。`data-first-level` 表示实际模式（`expanded`、`overlay`、`rail` 或 `drawer`），`data-resolved` 列出改变配置的规则。 |
| `panels` | 字符串 | `one` | `one`, `two` | `one` 将第一、第二级菜单放在同一个面板中。`two` 用于管理菜单 `sf-admin-menu`。在 `sf-menu` 中设置该值时，仍以 `one` 方式呈现（R1）。 |
| `branches` | 字符串 | `inline` | `inline`, `flyout`, `drill` | 控制单面板中第二级及更深层级的展开方式。`inline` 像手风琴一样就地展开。`flyout` 在分支根项旁打开面板，仅适用于窄图标栏（R7），在 `expanded` 和 `overlay` 下会变为 `inline`（R8）。`drill` 进入分支内部，可通过“返回”行回到上一级。在手机上，`flyout` 会变为 `drill`（R12）。横向菜单忽略此属性（R6）。 |
| `side` | 字符串 | `start` | `start`, `end` | 纵向菜单所在的页面逻辑边缘。从右向左书写时，位置会镜像。叠加层和浮动面板从该边缘朝页面内侧打开，手机抽屉从该边缘滑出。该值反映在 `data-side` 中，横向菜单忽略它（R6）。 |
| `adapt` | 字符串 | `auto` | `auto`, `none` | `auto` 在 md 到 xl 宽度的平板上把 `expanded` 显示为 `overlay`，为内容留出空间（R10）。`none` 在切换到手机布局前保留指定模式。手机规则（R11）适用于两种取值。 |
| `remember` | 字符串 | 空 | — | 用于保存当前用户通过 Cmd/Ctrl+B 或固定按钮设置的状态。SF.Preferences 键为 `sf-menu/<remember>`，值为 `{v: 1, collapsed, from}`。首次渲染前读取。如果 `from` 与设置的 `first-level` 不同，则丢弃保存的值。留空时，快捷键仍有效，但不会保存状态。 |
| `current-from-location` | 是/否 | 否 | — | 省略 `current` 时，目标地址与当前页面匹配的项目视为当前项。对于页内链接（`#地址`），在相应分区打开时标记为当前项。浏览器历史跳转后也会更新。 |
| `collapse` | 字符串 | `auto` | `auto`, `always`, `narrow`, `none` | `auto` 在横向空间不足时将整行替换为按钮，点击后纵向显示相同链接（默认配合 `overflow="collapse"`）；宽度恢复后重新显示整行。`always` 在任意方向均显示按钮。`narrow` 在页面窄于断点 `md`（手机）时显示按钮，并使用当前项的文字和图标作为选择器。`none` 禁止折叠。 |
| `overflow` | 字符串 | `collapse` | `more`, `collapse`, `none` | 当横向菜单的顶层项目放不下时的行为。与 sf-tabs 的 overflow 含义一致时取值也相同。more 采用 priority+ 模式，从行尾开始将溢出项移入末尾的“更多”分支（more-label），只要空间允许就保留包含当前页的栏目。若所有项目均已收起，“更多”改用“菜单”的名称（toggle-label）。collapse（默认）在宽于 md 时使用“更多”，在窄于 md 的手机上使用“菜单”按钮（collapse auto）。none 保留完整的一行。sf-menu-overflow 报告哪些项目已被收起。 |
| `more-label` | 字符串 | — | — | 启用 `overflow="more"` 时，横向菜单“更多”分支的文字。省略时采用页面语言，英文为“More”。 |
| `keep-current` | 是/否 | 是 | — | 横排菜单使用“更多”时（`overflow="more"`，或宽于 `md` 时的默认横排），只要空间允许，包含当前页的栏目就与最后一个可见栏目换位，保留在“更多”旁。`false` 允许该栏目按原顺序被收起；此时“更多”承担当前项标记，并在名称中说明“更多，包含当前页面”。 |
| `open-on` | 字符串 | `hover` | `click`, `hover` | 横向菜单的分支可用鼠标打开。`hover`（默认）在悬停 300 毫秒后打开分支（区域面板为 500 毫秒），鼠标离开分支和面板 500 毫秒后关闭。`click` 需要点击。触摸、触控笔和键盘均通过箭头按钮打开分支。如果栏目本身也是页面，此项包含两个目标：栏目名是链接，旁边的箭头是“<分区>：子栏目”按钮。 |
| `indicator` | 字符串 | `line` | `line`, `fill` | 横向菜单中，当顶层栏目为当前页或包含当前页时，`line`（默认）使用半粗体标签，并在页头底边绘制与整项等宽的 2 px 主色线条，类似选项卡（`sf-header-site` 提供此边界）。`fill` 改用背景填充，适合图片上方或透明的无底边页头。仅展开的栏目使用中性背景。 |
| `label` | 字符串 | 空 | — | 导航名称，用作其 `<nav>` 的 aria-label。省略时使用宿主或内部 `<nav>` 的 aria-label。 |
| `toggle-label` | 字符串 | — | — | 折叠菜单的触发按钮文字。省略时采用页面语言中的“菜单”，英文为“Menu”。 |
| `sticky` | 是/否 | 否 | — | 页面滚动时保持菜单可见。菜单高于视口时可在其内部滚动，适用于长页面旁的栏目导航。 |
| `bordered` | 是/否 | 否 | — | 为纵向菜单添加颜色为 `outline-variant` 的细边框和表面圆角，项目四周与边框间隔四分之一个步长。包含当前页的分支收起时，在起始边框显示 2 px 主色线条，并将标签设为半粗体。无边框时只通过标签标记路径。此设置对横向菜单无效，其面板始终带线条。 |
| `search` | 是/否 | 否 | — | 在纵向菜单上方显示搜索字段。默认关闭，项目较多也不会自动启用。输入时按项目文字和分组标题筛选，不区分大小写，俄语字母 ё 和 е 视作相同。匹配项的上级保持展开，匹配项自己的子项收起，标题匹配时保留整组。匹配词高亮显示（`::highlight(sf-menu-match)`、`--sf-mark`）。在字段中按向下键进入结果，使用上下键浏览；在第一个结果按向上键返回字段。Escape 可清空字段或从结果返回字段。礼貌型实时区域播报匹配数量，没有结果时播报“未找到结果”。应用限制菜单高度时，搜索字段固定，菜单行可滚动。在横向菜单中此设置无效。 |
| `search-placeholder` | 字符串 | — | — | 搜索框的提示文字和名称。省略时采用页面语言中的“搜索”，英文为“Search”。 |
| `current` | 字符串 | 空 | — | 当前页面项目的 id。启用 `current-from-location` 时根据页面地址确定。 |
| `aria-label` | 字符串 | 空 | — | — |
| `items` | 列表：对象 | `[]` | 例如 `[{"id":"about","label":"关于我们","href":"/about/"},{"id":"catalog","label":"目录","children":[{"id":"solutions","label":"解决方案","href":"/catalog/solutions/"}]},{"id":"contacts","label":"端口","href":"/contacts/","badge":"3"}]`, `[{"id":"site","label":"网站","group":true,"items":[{"id":"address","label":"地址","href":"#address","icon":"language","status":"warning"},{"id":"code","label":"代码","href":"#code","icon":"code"}]},{"id":"data","label":"数据","group":true,"collapsible":true,"items":[{"id":"tables","label":"表格","href":"#tables","count":12}]}]` | 项目 `[{id, label, href?, icon?, badge?, count?, status?, current?, disabled?, open?, region?, target?, external?, children?}]` 和顶层分组 `{group: true, label, collapsible?, open?, items}` 以数组形式传给元素属性，或作为同一数组的 JSON 表示传给 HTML 属性。省略 `items` 时，元素读取内部嵌套的 `<ul><li><a>`（`<li>` 上的 `data-group`、`data-collapsible` 和 `data-status`）。 |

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
| `open(args: object\|string)` | 对象 | 展开指定 id 的分支。横向模式下同时关闭与该分支及其上级无关的面板。每个改变状态的分支触发一次 `sf-menu-toggle`。成功返回 `applied`，否则返回拒绝原因。 |
| `close(args: object\|string)` | 对象 | 收起指定 id 的分支。在横向模式下同时关闭其内的面板。成功返回 `applied`，否则返回拒绝原因。 |
| `toggle(args: object\|string)` | 对象 | 切换分支的展开状态。成功返回 `applied`，否则返回拒绝原因。 |
| `closeAll()` | 对象 | 关闭横排中所有已打开的面板和折叠菜单的按钮面板。纵向菜单的组保留其状态。若关闭了任何面板，则返回 applied；否则返回 refused，原因为 already。 |
| `isOpen(id: string)` | 是/否 | 返回指定 id 的分支是否展开。 |
| `loadFailed(args: object)` | 对象 | 首次读取失败且没有可显示的内容：代替空菜单显示一行错误，与 sf-search 相同（sf-empty-state inline）。`error`：数据源不可用，显示“无法加载菜单”和发送 `retry` 的“重试”；`no-access`：无访问权限；`refused`：宿主的文字（`text`），没有可点击的按钮。后续的 `items` 会清除错误。sf.data 数据源（`data-sf-source`）会自行调用它。 |
| `toggleCollapsed()` | 对象 | 执行与 Cmd/Ctrl+B 相同的操作。在 `expanded` 与 `rail` 之间切换，或将 `overlay` 展开后固定在文档流中，也可解除固定。通过 `remember` 保存状态。成功时返回 `applied`，拒绝时返回相应原因：手机抽屉为 `drawer`，横向菜单为 `row`，文档树为 `fixed`。 |

### 事件

事件在元素本身触发并冒泡，名称中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-menu-navigate` | `{ id: any, href: string, item: object }` | 用户点击在当前浏览器标签页中打开本站页面的菜单链接时触发，携带该链接的 id、href 和 item。若页面自行处理跳转，可取消事件以阻止浏览器默认导航。打开新窗口或新标签页的点击不触发此事件。 |
| `sf-menu-toggle` | `{ id: any, open: boolean, source: "user" \| "method" \| "adapt", item: object\|null, layer?: "overlay" \| "drawer" \| "flyout" \| "panel" \| "inline" }` | 分支打开或关闭时触发。携带分支的 `id` 和 `item`（折叠菜单通过按钮打开面板时为 `null`）、`open` 和 `source`。`user` 表示由点击、按键、指针停留或移出、焦点离开菜单触发。`method` 表示调用了 `open`、`close`、`toggle` 或 `closeAll`。每个发生变化的分支触发一次。`layer` 表示打开的内容：`overlay` 和 `drawer` 的 `id` 与 `item` 均为 `null`，`flyout` 携带根项 ID，`panel` 是横向菜单面板或按钮打开的面板，`inline` 是纵向分支或在 `drill` 模式下进入的分支。 |
| `sf-menu-retry` | 空对象 | 错误中的“重试”（`load-failed error`；词表 §5，`retry`）：组件显示加载标志，宿主重复同一请求（sf.data 数据源会自行完成）。取消该事件会保留错误。 |
| `sf-menu-overflow` | `{ hidden: array, fits: boolean }` | 启用 `overflow="more"` 的菜单行所显示的顶层项已变化。`hidden` 按顺序列出收入“更多”的项目标识，能全部放下时为空。若“更多”旁已没有其他项，则 `fits`为`false`，表示连一项和“更多”都无法并排，宿主区域可折叠（`sf-header-site` 配合 `collapse="auto"` 时即如此）。 |
| `sf-menu-search` | `{ query: string, count: number }` | 搜索字段的文字已改变。`query` 是移除首尾空白的搜索文字，字段清空时为空；`count` 表示项目文字和组标题中的匹配数量。 |
| `sf-menu-layout` | `{ firstLevel: "expanded" \| "overlay" \| "rail" \| "drawer", branches: "inline" \| "flyout" \| "drill" \| "column" \| "row", panels: "one" \| "two", side: "start" \| "end", collapsed: boolean, resolved: array, source: "user" \| "adapt" \| "method" }` | 菜单的实际布局改变时触发。携带 `firstLevel`、`branches`、`panels`、`side`、`collapsed` 和 `resolved`（改变配置值的规则 ID 数组）。`source` 为 `user` 时表示使用 Cmd/Ctrl+B 或固定按钮，为 `adapt` 时表示宽度级别或输入方式发生变化，为 `method` 时表示调用了 `toggleCollapsed()`。首次渲染时不触发。 |

### 组件信息

| | |
| :--- | :--- |
| 标签 | `<sf-menu>`，契约 `smart.menu`，版本 `1.18.0` |
| 发行版本 | Framework 发行版本 `ui-87018fb0417e` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：后续版本可能调整。已在 Studio 中使用，尚待在产品中验证。 |
| 脚本加载前 | 在加载代码时，智能组件位置显示为“块”模板（服务器输出 `data-sf-skeleton="block"`）。详情请参见 [代码加载前的盒装结构](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其读作导航，建议提供标签或 `aria-label`。支持 `Tab`、`Enter`、`空格`、`Esc`。 |
| 源码 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/menu` |
| CSS 类规则 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-menu` |

## 另请参阅

- [基于 CSS 类的菜单](/zh-hans/components/navigation/menu/)用静态标记实现相同菜单。
- [上下文菜单](/zh-hans/smart/navigation/context-menu/)显示对选中对象可执行的操作。
- 相关做法：[后台页面框架](/zh-hans/recipes/navigate/admin-frame/)、[页面首帧](/zh-hans/recipes/progress/first-paint/)、[站点页头](/zh-hans/recipes/navigate/site-header/)
