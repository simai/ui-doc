---
title: "手风琴"
description: "展开和隐藏其标题下的内容区域。"
profile: reference
---

# 手风琴

:badge[sf-accordion]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

accordion 展开和收起其标题下的内容区域。使用它来简化包含独立区域的长页面——如问题与答案、详情、设置等——同时保持标题结构的清晰。不要隐藏关键提示和唯一的下一步操作。

## 示例

:::example {id="components/accordion/overview" label="两个部分的Accordion"}
:::

## 标记结构

上方示例展示了最简标记。各部分嵌套关系如下：`article.sf-accordion` → 标题 `sf-accordion-heading` → 按钮 `sf-accordion-trigger`（带有标签 `sf-accordion-title` 和图标 `sf-icon`），随后是面板 `sf-accordion-content`。

- 标题为实际的 `<h2>`…`<h6>` 该级别的内容，与页面结构所需相符；CSS 会移除其边距和字体样式。
- 按钮为一个原生 `<button type="button">` 与 `aria-expanded`。脚本将其与面板关联：设置 `id`、`aria-controls`，并将面板与 `role="region"`为`aria-labelledby`。
- 闭合面板获得属性 `hidden` 和类 `hidden`；打开时则不具有这些属性。初始状态决定布局，之后由脚本控制。
- 图标 `sf-icon` 由脚本自行填充：`chevron_right` 或者，对于带加号的版本，`add` 和 `remove`。
- 脚本在页面加载及之后插入时会初始化accordion组件。

## 变体

### 表面

`sf-accordion--outline`、`sf-accordion--flush` · [参考](#类名)

无修饰的折叠面板——独立的卡片带有填充。`sf-accordion--outline` 保持背景透明，并为分区添加轮廓线——在已设定的表面上实现折叠面板效果。`sf-accordion--flush` 移除背景和圆角，仅保留底部的分隔线——适用于在通用容器内嵌套的密集列表。

:::example {id="components/accordion/appearance" label="手风琴的表面"}
:::

### 尺寸

`sf-accordion--size-1/3`、`sf-accordion--size-1/2`、`sf-accordion--size-1` · [参考](#类名)

没有尺寸类时，标题会拥有用于文本页面的宽敞边距。在紧凑界面中——如属性面板或侧边栏——请将折叠面板按尺寸类 `sf-accordion--size-1/3`、`sf-accordion--size-1/2`、`sf-accordion--size-1`、`sf-accordion--size-2` 或 `sf-accordion--size-3` 设置为每 `.sf-accordion` 一个层级：

- 标题恰好等于该尺寸控件的高度：旁边配字段或按钮：且仅当长标题需要换行时才会增长；
- 标题获取自身大小的字号和行高，箭头高度为行高；
- 水平标题内边距等于尺寸边距，内容从标题下方开始。

大小不继承：没有指定大小类的嵌套accordion将保持默认状态。大小类用于设置外边距，因此请在该类之后设置外边距的变量值。

:::example {id="components/accordion/sizes" label="竖琴的尺寸"}
:::

### 图标

`sf-accordion--plus-minus` · [参考](#类名)

箭头——帽子的最后一个图标，其末端：在关闭的分区中朝下，在打开的分区中朝上；“向右”保持在树形结构中。在标题前的图标通过类 `sf-accordion-lead` 进行标记：它不会发生旋转。帽子末尾、箭头前的简要摘要为 `sf-accordion-summary`（“已选择 2”，“快递员”），以提示文字颜色显示。箭头适用于菜单、层级结构和连续步骤。`sf-accordion--plus-minus` 在关闭的分区中显示加号，在打开的分区中显示减号——用于问题和详情场景，其中含义是显示或隐藏文本。

:::example {id="components/accordion/icon" label="箭头与加减号"}
:::

### 一个打开的分区

默认情况下，各部分独立打开。容器 `.sf-accordion-group` 与 `data-mode="single"` 会保留一个部分处于打开状态：打开下一个会关闭前一个。accordion 作为容器的直接子元素。

:::example {id="components/accordion/single" label="一个打开的分区"}
:::

### accordion 在分区中

插槽内的accordion始终以线条形式绘制——不填充、无边框，也不具有侧边间距，无论其样式如何：其标题和文本内容直接接在外部分区文本之后。仅嵌套一层；更深的层级——[树形结构](/zh-hans/components/navigation/tree/)。示例中，外部分区的标题前有图标，标题末尾有汇总信息。

:::example {id="components/accordion/nested" label="带嵌套手风琴、图标和摘要的章节"}
:::

### 一个部分

`sf-accordion--static` · [参考](#类名)

无需展开单个部分。唯一在 `.sf-accordion` 中的 `.sf-accordion-group` 或具有类名 `sf-accordion--single` 的部分显示为普通部分：内容始终可见，标题仅作为标题。取而代之的是元素 `span.sf-accordion-trigger`，带有属性 `data-sf-accordion-static`，根元素获得属性 `sf-accordion--static`。没有箭头、悬停或停止行为 `Tab`；标题下方的线和页眉高度保持原样。当组中添加第二个部分时，按钮会重新出现，且该部分保持展开状态；当部分数量再次变为一个时，它将恢复为普通部分。需要始终仅保留一个展开部分的组（例如稍后将填充的列表）获得属性 `data-single-section="toggle"`。

:::example {id="components/accordion/single-section" label="一个部分"}
:::

## 状态

悬停和点击标题会显示自身。

### 已打开

开放区域：在 `aria-expanded="true"` 处按钮，面板中没有 `hidden`。脚本会为accordion自身添加类 `active`，翻转箭头，并在标题与面板之间绘制分隔线。

:::example {id="components/accordion/state-open" label="封闭和开放的分区"}
:::

### 焦点

按 Tab 键切换时，焦点环会从内部覆盖标题，并在与面板接壤处不会被截断；面板与标题整体不会被高亮。示例中焦点由类 `focus-visible` 表示，CSS 会像 `:focus-visible` 一样读取该类。

:::example {id="components/accordion/state-focus" label="聚焦状态下的 accordions 标题"}
:::

## 无障碍

- 标题内的按钮提供分区的角色、名称和状态 `aria-expanded`；通过 Enter 和空格键切换该分区。
- 标题的副标简要说明该部分的内容。
- `role="region"` 当分区较少时，将面板放置在面板上：每个这样的面板都成为页面的参考点。
- 每个标题对应一个 Tab 点；无法通过箭头进行切换。
- 在从右向左书写时，箭头会反射。在系统设置中，若启用了运动减缓，则图标旋转将不会动画化；在高对比度模式下，焦点环将使用文本颜色绘制。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-accordion` |
| 组成部分 | `sf-accordion-content`, `sf-accordion-group`, `sf-accordion-heading`, `sf-accordion-lead`, `sf-accordion-summary`, `sf-accordion-title`, `sf-accordion-trigger` |
| 修饰类 | `sf-accordion--flush`, `sf-accordion--legacy`, `sf-accordion--outline`, `sf-accordion--plus-minus`, `sf-accordion--single`, `sf-accordion--static` |
| 尺寸 | `sf-accordion--size-1`, `sf-accordion--size-1/2`, `sf-accordion--size-1/3`, `sf-accordion--size-2`, `sf-accordion--size-3` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-accordion`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-accordion-background-color` | 填充区的普通样式；在 outline 和 flush 中没有，而悬停和点击状态则保留。 | `var(--sf-surface-container)`；取决于外观。 |
| `--sf-accordion-border-color` | 边框颜色为 outline，节段下方线条为 flush。 | `var(--sf-outline-variant)`；取决于外观。 |
| `--sf-accordion-border-width` | 该边框和线条以及开区标题栏分隔线的厚度。 | `var(--sf-px)`；取决于外观。 |
| `--sf-accordion-radius` | 截角处理；flush形状的截面保持为矩形。 | `var(--sf-radius--surface)`；取决于外观。 |
| `--sf-accordion-title-color` | 其标题区域的标题颜色。 | `var(--sf-on-surface)` |
| `--sf-accordion-content-color` | 节内文本的颜色。 | `var(--sf-on-surface)` |
| `--sf-accordion-icon-color` | 标签（徽标或加减号）及标题前图标的颜色；在不可用部分的样式属性。 | `var(--sf-on-surface-icon)` |
| `--sf-accordion-divider-color` | 打开区和单区标题栏线的颜色。 | `var(--sf-outline-variant)` |

```css
.sf-accordion {
  --sf-accordion-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-accordion`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-accordion--background-color` | `var(--sf-accordion-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-accordion--border-color` | `var(--sf-accordion-border-color, var(--sf-outline-variant))` | `border`, `border-bottom`, `border-block-end` |
| `--sf-accordion--border-width` | `var(--sf-accordion-border-width, var(--sf-px))` | `--sf-accordion--frame-block`, `border`, `border-bottom`, `border-block-end`, `height` |
| `--sf-accordion--content-padding` | `var(--sf-accordion--trigger-padding-inline)` | `padding`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-accordion--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition` |
| `--sf-accordion--easing` | `var(--sf-ease-move)` | `transition` |
| `--sf-accordion--frame-block` | 未指定，由修饰类设置，例如 `.sf-accordion.sf-accordion--outline`：`calc(var(--sf-accordion--border-width) * 2)` | `min-height`, `min-block-size`, `padding` |
| `--sf-accordion--icon-size` | `var(--sf-text-height-1)` | `font-size`, `height`, `width` |
| `--sf-accordion--radius` | `var(--sf-accordion-radius, var(--sf-radius--surface))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-accordion--text-height` | `var(--sf-text--height)` | `--sf-accordion--trigger-padding-block`, `line-height` |
| `--sf-accordion--text-size` | `var(--sf-text--size)` | `font-size` |
| `--sf-accordion--trigger-min-block-size` | `var(--sf-ui-3--control-height)` | `min-height`, `min-block-size` |
| `--sf-accordion--trigger-padding-block` | `max(calc(var(--sf-px) * 0), calc((var(--sf-ui-3--control-height) - var(--sf-accordion--text-height)) / 2))` | `padding` |
| `--sf-accordion--trigger-padding-inline` | `var(--sf-space-3)` | `--sf-accordion--content-padding`, `padding` |

## 另请参阅

- [内容分隔符](/zh-hans/components/content/content-divider/)
