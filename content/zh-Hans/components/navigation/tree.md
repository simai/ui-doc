---
title: "树形导航"
description: "展示可展开分支的嵌套项目、文件夹或类别列表。"
profile: reference
---

# 树形导航

:badge[sf-tree]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

树形导航通过可展开、可折叠的分支呈现文件夹、分区或类别等层级。站点页面的多级导航可使用[菜单](/zh-hans/components/navigation/menu/)，只有两层时通常使用[列表](/zh-hans/smart/content/list-item/)即可。

## 示例

:::example {id="components/tree/overview" label="文件树"}
:::

## 标记结构

上方示例展示了最小的结构。各部分嵌套关系如下：`sf-tree` → 节点 `sf-tree-item` → 行 `sf-tree-item-container` 和子节点组 `sf-tree-group`。

- 根节点 `sf-tree` 与 `aria-label`。根节点和节点本身以列形式排列：行间间距为 4 px，分支相对于其组的间距为 4 px。`tree` 的作用由脚本定义。
- `sf-tree-item` 节点是根或分组的直接子元素。其 `sf-tree-item-container` 行使用 `flex items-cross-center` 工具类，包含展开开关、类型图标 `sf-tree-node-icon` 和标签 `sf-tree-item-name`。
- 子节点位于 `sf-tree-group` 内部，处于父级之下：组提供层级缩进和 `role="group"`。直接位于父级内部的节点，脚本会自动将其归入一组。
- 分支切换器——行中的第一个元素：按钮 `sf-icon-button` 或箭头 `sf-tree-chevron` 带箭头 `chevron_right` 或 `keyboard_arrow_down`；在叶子处则为 `sf-tree-toggle-spacer`。
- 节点文字可以是 `<a href>` 链接，此时在节点上按 Enter 会打开该链接。

### 树形节点

`sf-tree-item` 节点在树中占一行，包含分支开关、图标和文字。若为分支，其后紧跟 `sf-tree-group` 子节点组。节点需要在树中使用，展开行为、无障碍角色和键盘操作均由 `sf-tree` 根元素提供。

节点属性：`open`为节点展开，`data-value`为树事件值，`data-open-icon` 和 `data-closed-icon`为展开和收起节点的图标（默认为 `folder_open` 和 `folder`），`aria-disabled="true"`为节点不可用。

:::example {id="components/tree-item/overview" label="分支和叶子"}
:::

#### 节点图标

类型图标 `sf-icon sf-tree-node-icon` 放在展开开关和名称之间。分支显示文件夹图标，叶节点则显示相应的页面、文件或图片图标。默认使用次要文字色，悬停或选中时与标签同色。如需其他颜色，可使用 `--sf-tree-item-icon-color`（见[变量](#变量)）。若树中没有类型图标，行首只显示展开箭头。

:::example {id="components/tree-item/icon" label="带有图标节点"}
:::

#### 标签文字-链接

如果节点指向页面，标签则为链接 `<a class="sf-tree-item-name">`：在节点上按 Enter 键将跳转至该链接。从顺序中移除链接 `Tab`（`tabindex="-1"`）：焦点将由节点自身获取。

:::example {id="components/tree-item/link" label="可点击的标签文字"}
:::

## 变体

### 分支切换器

展开开关为箭头：脚本会向 `sf-icon-button` 按钮或 `sf-tree-chevron` 箭头写入图标，分支展开时使用 `keyboard_arrow_down`，折叠时使用 `chevron_right`。点击任一开关可展开或折叠分支。点击行的其他位置会移入焦点；在未启用选择的树中，还会展开分支或打开叶节点。分支类型图标也会随状态切换，展开时为 `folder_open`，折叠时为 `folder`。若需使用复选框进行选择，请使用[智能树](/zh-hans/smart/navigation/tree/)。

:::example {id="components/tree/toggle" label="按钮和箭头"}
:::

### 尺寸

`sf-tree--size-1/2`、`sf-tree--size-2` · [参考](#类名)

行高、箭头和图标的列宽，以及标签的文字大小均采用同一控件尺寸级别。默认尺寸 1 的行高为 40 像素（手机上为 36 像素）。`sf-tree--size-1/2` 适合窄面板，`sf-tree--size-2` 更大。每个下级向内缩进一个箭头列宽和一段间距，因此子节点图标与父节点文字对齐。

:::example {id="components/tree/sizes" label="尺寸 1/2、1 和 2"}
:::

### 静态树

`sf-tree--static` · [参考](#类名)

`sf-tree--static` 用来在正文中展示项目文件、文档分区等静态结构。用 `ul`/`li` 列表表示 `sf-tree-group` 分组，无展开箭头、点击交互、Tab 停靠点或高亮。每行按普通正文排列，名称使用等宽字体。在较窄的行内，标签后的 `sf-tree-item-note` 说明会换到下方。组件脚本不会处理这种树。

:::example {id="components/tree/static" label="项目结构"}
:::

### 叶子对齐

`sf-tree-toggle-spacer` 占据了面板的切换器位置，且面板与分支的标签对齐在同一行。如果树中没有任何节点展开，则根节点的属性 `data-sf-tree-flat="true"` 会移除这些缩进。

:::example {id="components/tree/alignment" label="叶子对齐"}
:::

## 状态

悬停仅会高亮指针下方的行，颜色为 `--sf-surface-container-hover`，其父级不会被高亮；该组件自身会显示此状态。

### 已公开

节点的类或属性`open`表示其分组。脚本会保持它们一致，设置分支`aria-expanded`并更新切换按钮图标；对于叶节点`open`则会移除该设置。

:::example {id="components/tree/states" label="封闭分支和开放分支"}
:::

### 选中

在根元素上设置 `data-selection` 以启用选择。`single` 允许选择一个节点；`multiple` 允许多选，并在根元素上设置 `aria-multiselectable`。按空格或点击行即可选择。选中节点设置 `aria-selected="true"` 和 `active` 类，并使用柔和主色 `--sf-primary-container` 高亮。悬停时保留同一色相，但加深一个色阶。未设置 `data-selection` 时，空格仅激活节点，与在叶节点上按 Enter 相同。

:::example {id="components/tree/state-selected" label="所选节点"}
:::

### 当前页面

若使用树进行页面导航，请对当前页面设置 `aria-current="page"`。该行将显示主色背景，标签使用半粗体，箭头与图标与文字同色。包含当前页的折叠分支使用半粗体标签，但不添加背景，即使分支未展开也能辨认当前位置。

:::example {id="components/tree/current" label="当前页面及其包含的折叠分支"}
:::

### 禁用

`aria-disabled="true"` 鼠标悬停时会静音节点并关闭高亮；Enter 键不会激活该列表。

:::example {id="components/tree/state-disabled" label="不可用的节点"}
:::

### 焦点

焦点节点在字符串内获得一个环形装饰，依据 `:focus-visible`。在示例中，焦点通过类 `focus-visible` 表示，该类由组件的 CSS 读取，与伪类同等对待。

:::example {id="components/tree/state-focus" label="焦点处的节点"}
:::

## 无障碍

脚本将根节点设置为 `role="tree"`，节点设置为 `role="treeitem"`，组设置为 `role="group"`，分支设置为 `aria-expanded`，并保留一个节点的 Tab 顺序。作者为根节点指定 `aria-label` 或 `aria-labelledby`。

上下方向键移至相邻可见节点，Home 和 End 分别移至首节点和末节点。右方向键展开分支，或在已展开时移到第一个子节点；左方向键折叠分支，或移到父节点。Enter 展开分支或激活叶节点；空格键选择节点。输入字母可将焦点移至名称以这些字母开头的节点。

展开按钮为鼠标用户提供与方向键相同的操作，而节点的 `aria-expanded` 已经声明分支状态。因此应为按钮设置 `tabindex="-1"` 和 `aria-hidden="true"`，以免 Tab 在每个分支上单独停靠，也避免节点名称重复播报按钮文字。

## JavaScript

脚本会自动连接并处理每个 `.sf-tree`，包括之后添加的项。对于智能组件 `<sf-tree>` 内部的根节点，它将直接跳过。

| 函数 | 行为 |
| :--- | :--- |
| `SF.Tree.init(target)` | 连接 `target` 内的树形结构 |
| `SF.Tree.sync(root)` | 修改标记后，重新计算角色、分组和图标 |
| `SF.Tree.open(item)`, `SF.Tree.close(item)`, `SF.Tree.toggle(item)` | 展开、折叠或切换分支；对叶节点返回 `false` |

事件均可冒泡，名称与 `<sf-tree>` 智能组件相同：

| 事件 | 在哪里，何时 | `event.detail` |
| :--- | :--- | :--- |
| `sf-tree-toggle` | 在节点处：分支已展开或已折叠 | `id`, `open`, `value` |
| `sf-tree-open` | 在节点处：Enter 操作，当该标签页的注释不是链接时 | `id`, `value` |
| `sf-tree-select` | 根本上：选择已更改 | `ids`, `id`, `selected` |

`id` 和 `value`为节点的 `data-value` 属性。`detail` 仅包含数据；节点本身是 `event.target`（在 `sf-tree-select` 中，根节点通过 `id` 查找）。选择仍包含 `data-selection`，其值为 `single` 和 `multiple`。

组件注册类 `Tree`：`SF.Loader` 在事件 `sf-loader-init` 发生于 `window` 时出现，而 `SF.Loader.ready('Tree', callback)` 在脚本加载时调用 `callback`。

在按钮示例中，会展开和折叠代码分支，而按文件上的 Enter 键将发送 `sf-tree-open`，页面会命名已打开的文件。

:::example {id="components/tree/open" label="代码的树状结构" preview=sandbox log="sf-tree-toggle sf-tree-open" log_open=true}
:::

## 类名

**`sf-tree`**

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-tree` |
| 组成部分 | `sf-tree-check`, `sf-tree-chevron`, `sf-tree-group`, `sf-tree-node-icon`, `sf-tree-toggle-spacer` |
| 修饰类 | `sf-tree--static` |
| 尺寸 | `sf-tree--size-1/2`, `sf-tree--size-2` |

**`sf-tree-item`**

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-tree-item` |
| 组成部分 | `sf-tree-item-container`, `sf-tree-item-name`, `sf-tree-item-note`, `sf-tree-item-retry`, `sf-tree-item-spinner` |
| 修饰类 | `sf-tree-item--error`, `sf-tree-item--hidden`, `sf-tree-item--holds-current`, `sf-tree-item--loading`, `sf-tree-item--mark`, `sf-tree-item--more` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`sf-tree-item, .sf-tree-item`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-tree-item-gap` | 徽标、旗帜、图标与名称之间的间距；级别 sf-tree 的步长紧跟其后。 | `var(--sf-space-1\/2)` |
| `--sf-tree-item-name-color` | 节点名称位于树外时的颜色；在树内使用所在行的文字颜色。 | `var(--sf-primary)` |
| `--sf-tree-item-icon-color` | 条纹和徽标的颜色。 | `var(--sf-on-surface-variant)` |
| `--sf-tree-item-drop-background-color` | 落点节点的填充。{0} | `var(--sf-primary-container)` |
| `--sf-tree-item-drop-outline-color` | 节点的虚线圈，拖动时落点处的节点。 | `var(--sf-primary)` |

```css
sf-tree-item, .sf-tree-item {
  --sf-tree-item-gap: var(--sf-space-1\/2);
}
```

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`sf-tree, .sf-tree`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-tree-gap` | 行间距：4，如同菜单栏中的间距。 | `var(--sf-space-1\/4)` |
| `--sf-tree-padding-inline` | 在树形结构内，从行的两侧留出间距。 | `var(--sf-space-1)` |
| `--sf-tree-indent` | 每个级别的偏移量相对于前一级别的程度。默认情况下是第一列及其行内间隔，因此子元素的第一列将位于父元素的第二列之下。 | `calc(var(--sf-icon-size-3) + var(--sf-tree-item-gap))` |
| `--sf-tree-radius` | 条目圆角。 | `var(--sf-radius--ui)` |
| `--sf-tree-color` | 行文本的颜色。 | `var(--sf-on-surface)` |
| `--sf-tree-selected-background-color` | 填充选定或当前行。 | `var(--sf-primary-container)` |

```css
sf-tree, .sf-tree {
  --sf-tree-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类设置、由组件各部分读取。变量名称和结构可能随版本变化，项目不应直接赋值。默认值来自区块的基础规则（`.sf-tree`、`.sf-tree-item`），没有默认值的变量只由修饰类设置。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-tree--code-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-tree--column` | `var(--sf-icon-size-3)` | `--sf-tree--indent`, `padding-top`, `padding-bottom`, `padding-block`, `flex`, `width`, `inline-size`, `height`, `block-size`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height`, `font-size`, `--sf-loader-svg-width`, `--sf-loader-svg-height` |
| `--sf-tree--indent` | `var(--sf-tree-indent, var(--sf-tree-item--nested-padding-inline-start, calc(var(--sf-tree--column) + var(--sf-tree--part-gap))))` | `margin-inline-start`, `padding-inline-start` |
| `--sf-tree--inset` | `var(--sf-space-1)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-tree--part-gap` | `var(--sf-tree-item-gap, var(--sf-space-1/2))` | `--sf-tree--indent`, `-moz-column-gap`, `column-gap` |
| `--sf-tree--row` | `var(--sf-ui-1--control-height)` | `min-height`, `min-block-size`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-tree--text-height` | `var(--sf-text-height-1)` | `line-height`, `min-height`, `min-block-size`, `--sf-icon--height` |
| `--sf-tree--text-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-tree-item-icon--color` | 未指定，由修饰类设置，例如 `.sf-tree:not(.sf-tree--static) .sf-tree-item:not([aria-disabled=true]):not([aria-current=page]):not(.active):not([aria-selected=true]) > .sf-tree-item-container:hover`：`currentColor` | — |

## 另请参阅

- [菜单](/zh-hans/components/navigation/menu/)
- [树形结构为智能组件](/zh-hans/smart/navigation/tree/)
