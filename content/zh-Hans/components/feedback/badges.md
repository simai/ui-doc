---
title: "徽标"
description: "在对象旁边显示短状态、类别或计数器。"
profile: reference
---

# 徽标

:badge[sf-badge]{value=1.15.1 variant=outline scheme=on-surface size=1/2}

徽标在对象旁边显示简短状态、类别或计数器。它补充了主要内容，但不会替代按钮、过滤器或[通知](/zh-hans/components/feedback/alerts/)；对于无文本状态，可使用[状态点](/zh-hans/components/feedback/dot/)。

## 示例

:::example {id="components/badges/basic" label="状态徽标"}
:::

## 标记结构

上方示例展示了最小的布局。各部分嵌套关系为：`sf-badge` → `sf-badge-text-container` → `sf-badge-text`；图标位于 `sf-icon` 中的 `sf-badge-icon-container`。

- 在 `sf-badge` 区域，一个类型类，一个颜色和尺寸类。若没有类型类和颜色类，则徽标填充文本辅助色，若没有尺寸类，则采用 `1/3` 级别。
- 文本为在 `sf-badge-text`：它不进行断行，且在徽标空间不足时会被截断并用省略号表示。
- 图标可选，并可放置在文本前或后。

其他更改徽标的类：

- `sf-badge--line-text`为行内邻接文本的徽标：高度为该文本的行高，数值为其字号，无自身尺寸。一位数字为圆形，高度等于行高。
- `sf-badge--disabled`为位于元素内部的徽标，表示当前无法使用的状态（选择卡片、菜单行）：它在任何情况下均采用不可用状态的颜色。
- `sf-badge--dot`为无编号的锚牌：锚级点。
- `sf-badge-spinner`为在处理过程中，用加载指示器图标替代徽标图标；此时徽标大小保持不变。

## 变体

### 外观

`sf-badge--main`、`sf-badge--tonal`、`sf-badge--outline` · [参考](#类名)

默认徽标为灰调：平静的填充色 `neutral`为无类型类别的徽标即为此样式。`sf-badge--tonal` 根据角色或状态进行着色。`sf-badge--outline`为仅边框，用于与标题旁标注：版本、类型。`sf-badge--main`为全填充，仅用于错误状态的注意力计数器（`sf-badge--main sf-badge--error`）；其他颜色则以灰调呈现 `main`。

:::example {id="components/badges/types" label="徽标类型"}
:::

### 颜色

`sf-badge--neutral`、`sf-badge--primary`、`sf-badge--secondary` · [参考](#类名)

颜色来自主题的角色：`sf-badge--neutral`, `sf-badge--primary`, `sf-badge--secondary`, `sf-badge--tertiary`, `sf-badge--on-surface`，以及状态 `sf-badge--info`, `sf-badge--success`, `sf-badge--warning`, `sf-badge--error`。请根据语义选择状态，而非期望的颜色。`on-surface` 没有情感类型。

:::example {id="components/badges/overview" label="徽标各版本的颜色"}
:::

### 调色板中的颜色

`sf-badge--<色调>` · [参考](#类名)

来自数据的颜色（如目录分组、项目标签）只能从[静态色板](/zh-hans/guide/colour/palettes/#静态调色板)中取，并使用色调类：`sf-badge--teal`、`sf-badge--pink`、`sf-badge--violet`，适用于从 `red` 到 `gray` 的十六个名称中的任意一个。该类自行设置填充——50 色调、填充级 24（`--sf-teal-50--alfa-24`）——以及文字颜色 `--sf-on-surface`，因此徽标在浅色和深色主题下显示一致。不要在徽标中使用自定义颜色代码（`#00838f`）；状态（成功、错误）请交给状态类：设置状态类时色调不生效。标记见 HTML 选项卡。

:::example {id="components/badges/palette" label="配色板中的颜色徽标"}
:::

### 尺寸

`sf-badge--size-1/3`、`sf-badge--size-1/2`、`sf-badge--size-1` · [参考](#类名)

三个层级为`sf-badge--size-1/3`、`sf-badge--size-1/2` 和 `sf-badge--size-1`为在电脑和手机上的高度分别为 24、28 和 32 px，字号、边距和图标会同步变化。相同高度的徽标尺寸一致，因此 `tonal`、`outline` 和 `main` 并列时保持对齐。采用周围控件的层级结构。单数字计数器始终为圆形：添加 `sf-badge--figure` 后，徽标宽度将等于高度。

:::example {id="components/badges/sizes" label="徽标尺寸"}
:::

文本与边距距离为`--sf-space-1/2`：在电脑上为 12 px，手机上为 8 px，与整个系列间距保持一致；紧密 `sf-badge--tight`为该间距为尺寸间距。

:::example {id="components/badges/tight" label="紧邻普通徽标的徽标"}
:::

### 行内

`sf-badge--line-1/2`、`sf-badge--line-1`、`sf-badge--line-2` · [参考](#类名)

类 `sf-badge--line-1/2`、`sf-badge--line-1` 和 `sf-badge--line-2` 将徽标置于同级文本行中：徽标获取行的高度，而文字则使用更小一级的行高且不添加垂直间距。因此表格的行或字段的行保持原有高度。

:::example {id="components/badges/line" label="文本行中的徽标"}
:::

### 图标

图标在`sf-badge-icon-container`处位于徽标的逻辑起始或结尾，并继承徽标的颜色和尺寸。单图标徽标及简化的计数器在`sr-only`处获取完整文本。`sf-badge--icon-only`保留一个图标：徽标变为正方形，文本保持为隐藏的副本——即徽标名称。

:::example {id="components/badges/icons" label="带有图标徽标"}
:::

### 锚状徽标

计数器或点被放置在锚点内部，框架会自动将其定位到正确位置：无需使用定位工具。锚点——是`sf-avatar`，图标按钮`sf-icon-button`或包裹图标或其他任意元素的`sf-badge-anchor`。徽标——是锚点的直接子元素：

```html
<span class="sf-badge sf-badge--anchored" data-count="3"></span>
```

徽标中心位于锚点的顶端（从右至左书写时为左侧）。对于圆形锚点，该点位于45°方向的圆周上；对于圆角锚点，位于相同角度弧线的对应点；对于方形锚点，则为该角的顶点。徽标覆盖锚点，并且超出部分不得超过其自身尺寸的一半。头像状态指示器保持在底部末端。

:::example {id="components/badges/anchored" label="锚状徽标"}
:::

图标被包裹在 `sf-badge-anchor`：文本为字形的连写形式，因此徽标不会置于内部 `sf-icon`。包裹步长为 `sf-badge-anchor--size-1/3`、`--size-1/2`、`--size-1`、`--size-2` 或 `--size-3`（无类时为 `1`）；形状为 `sf-badge-anchor--square`（默认）、`--rounded`（控件元素半径）或 `--round`。此外，包裹层还作为包元素的锚点。

:::example {id="components/badges/anchor-wrapper" label="图标周围的包装层"}
:::

| 属性 | 行为 |
| :--- | :--- |
| `data-count` | 整数。`0`，空值或负值会隐藏徽标。 |
| `data-dot` | 无数字的点：有新内容。在 `data-count` 未指定时显示。 |
| `data-cap` | 阈值，默认值 `99`：数值大于阈值时显示为 `99+`。 |
| `data-label` | 自定义播报文字。对于状态点，请提供相同含义的文字；对于计数，通过 `\|` 指定复数形式，用 `{count}` 代表数字，例如 `{count} 申请\|{count} 申请单\|{count} 申请`。 |

组件脚本`SF.AnchoredBadge`会自行监控这些徽标，包括后续添加和修改的徽标：页面只需更改属性即可。`SF.AnchoredBadge.init(scope)`会直接处理整个子树，`update(badge)`则处理单个徽标。页面上仅运行一个此类脚本，无论连接了多少个元素：仅在变更时才会写入拥有者名称，且不会重复添加第二遍。

徽标的大小设定锚点的步长：

| 锚点步长 | 计数器 | 点 | 环 |
| :--- | :--- | :--- | :--- |
| `1/4`, `1/3` | 以点绘制 | 6px | 1px |
| `1/2` | 以点绘制 | 8px | 2px |
| `1` | 高度 16px | 12px | 2px |
| `2` | 高度 16px | 12px | 2px |
| `3` | 高度 16px | 16px | 2px |

值为在基础字体大小为 16px 时。图标按钮及其容器的间距为 `--size-N`。头像 `1/4` 和 `1/3`，以及文本行中的头像 `--line-1/2` 和 `--line-1`，获得间距 `1/3`；头像 `1/2` 和 `--line-2` 获得间距 `1/2`。锚点上的数字 `1/3` 和 `1/2` 以点的形式绘制，并保留在无障碍名称和弹出提示中。数字形式：一个字符为圆形，两个或三个字符为徽标横向扩展。

计数器和锚点始终以错误角色着色为填充 `--sf-error`，数字 `--sf-on-error`，在浅色和深色主题中：锚点上的数字是重点。锚点徽标的颜色类别不会改变。

徽标的锚点处通过锚点表面颜色的环进行分隔。环的颜色为 `--sf-badge-ring-color`，如果页面已指定该颜色；否则为框架中弹出式列表、上下文菜单、子菜单、管理菜单面板、遮罩、弹出层、模态框或提示条的表面颜色；否则为页面表面颜色 `--sf-surface-page`。该环在浅色和深色主题下均正确显示。

智能元素 [头像](/zh-hans/smart/content/avatar/)、[图标](/zh-hans/smart/content/icons/) 和 [带图标的按钮](/zh-hans/smart/actions/icon-buttons/) 根据输入 `badge-count`、`badge-dot`、`badge-cap` 和 `badge-label` 绘制该徽标。在 [顶部菜单栏](/zh-hans/components/navigation/menu/#计数器和滑块) 中，行计数器将切换到其图标。

## 无障碍

- 徽标：非交互性文本：它不会获得焦点，也没有角色。
- 含义传递文本；其颜色仅作辅助。
- 通过 `aria-hidden="true"` 隐藏装饰性图标。对于仅包含一个图标或类似「99+」的缩写徽标，完整文本位于 `sr-only`，而可见部分被屏幕阅读器屏蔽。
- 计数器需要上下文：“3 条新消息”，而不是“3”。请通过 `sr-only` 或相邻文本提供该上下文。
- 附着在其他元素上的徽标会自动提供无障碍名称。数字和圆点对屏幕阅读器隐藏，说明被追加至宿主元素或外层链接、按钮的 `aria-label`，例如“林安，3 条未读消息”。圆点表示“有新内容”，在英文页面中对应“3 unread”和“new”。即使数字显示为 `99+`，无障碍名称仍会给出确切数量。
- 如果值在用户眼前发生变化，则公告会设置周围区域为 `aria-live` 或 `role="status"`。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-badge` |
| 组成部分 | `sf-badge-anchor`, `sf-badge-anchor--round`, `sf-badge-anchor--rounded`, `sf-badge-anchor--size-1`, `sf-badge-anchor--size-1/2`, `sf-badge-anchor--size-1/3`, `sf-badge-anchor--size-2`, `sf-badge-anchor--size-3`, `sf-badge-anchor--square`, `sf-badge-anchored-text`, `sf-badge-divider`, `sf-badge-icon-container`, `sf-badge-spinner`, `sf-badge-text`, `sf-badge-text-container`, `sf-badge-value`, `sf-badge-value-label` |
| 修饰类 | `sf-badge--anchored`, `sf-badge--disabled`, `sf-badge--dot`, `sf-badge--error`, `sf-badge--figure`, `sf-badge--icon-only`, `sf-badge--info`, `sf-badge--line-1`, `sf-badge--line-1/2`, `sf-badge--line-2`, `sf-badge--line-text`, `sf-badge--main`, `sf-badge--neutral`, `sf-badge--on-surface`, `sf-badge--outline`, `sf-badge--primary`, `sf-badge--secondary`, `sf-badge--success`, `sf-badge--tertiary`, `sf-badge--tight`, `sf-badge--tonal`, `sf-badge--warning` |
| 尺寸 | `sf-badge--size-1`, `sf-badge--size-1/2`, `sf-badge--size-1/3` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-badge`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-badge-background-color` | 徽标填充；它更强烈，且具有色调等级 sf-badge--<色调>（等级在填充步长24时绘制色调50）。 | `var(--sf-surface-container)`；取决于类型、方案、状态、色调 |
| `--sf-badge-color` | 文本和图标颜色；它更强烈，属于色调类 sf-badge--<色调>（类绘制 --sf-on-surface）。 | `var(--sf-on-surface)`；取决于类型、方案、状态、色调 |
| `--sf-badge-border-color` | 边框颜色；在设置了边框宽度时可见。默认状态下静止时为色调边的图形颜色：它仅在边框需要位置处绘制（反向位置），当默认宽度为 0 时不可见。 | `var(--sf-on-neutral-container-graphic)`；取决于类型、结构和状态 |
| `--sf-badge-border-width` | 四边框的厚度，长度。边框绘制在徽标尺寸内部：边距会主动让出自己的宽度，因此徽标的尺寸与边框相同，且高度一致。 | `0`；取决于外观。 |
| `--sf-badge-radius` | 圆角半径。 | `var(--sf-radius-circle)` |
| `--sf-badge-padding-inline` | 文字前后的内边距：所有尺寸默认为 --sf-space-1/2；sf-badge--tight（sf-badge tight）使用 --sf-space-1/3。单个数字和由类生成的计数使用 --sf-space-1/4，以使单个数字保持圆形。仅含图标的徽标（sf-badge--icon-only）使用与垂直内边距相同的值，因而保持正方形。 | `var(--sf-space-1/2)`；取决于尺寸，紧致 |
| `--sf-badge-padding-block` | 文字上下两侧的内边距。 | `var(--sf-ui-1/3--space-y-tightness-low)`；取决于尺寸。 |
| `--sf-badge-gap` | 图标与文本之间的间距；对于具有名称和值的图标，其与分隔符左右两侧的间距，参见 `--sf-space-1/3`。 | `var(--sf-space-1/4)` |
| `--sf-badge-ring-color` | 环绕徽标、图标或图标按钮与锚点之间的环形区域：锚点所处表面的配色。框架组件（菜单、列表、抽屉、模态框、提示）会设定其自身配色；请在页面绘制自定义表面的位置进行设置。 | `var(--sf-surface-place)` |
| `--sf-badge-divider-color` | 一个像素厚度的分隔符，位于标签和值之间（“sf-wizard | 1.5.3”）：带边框图标时，图标边框颜色，`--sf-outline`，填充色。 | `var(--sf-outline)`；取决于类型、结构和状态 |

```css
.sf-badge {
  --sf-badge-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-badge`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-badge--anchor-border` | 未指定，由修饰类设置，例如 `.sf-avatar > .sf-badge--anchored`：`var(--sf-avatar--border-top-width, var(--sf-a0))` | `--sf-badge--anchored-inset`, `top`, `inset-block-start`, `inset-inline-start` |
| `--sf-badge--anchor-radius` | 未指定，由修饰类设置，例如 `.sf-avatar > .sf-badge--anchored`：`var(--sf-avatar--border-top-right-radius, var(--sf-avatar-radius, var(--sf-radius-circle)))` | `--sf-badge--anchored-inset` |
| `--sf-badge--anchored-count` | 未指定，由修饰类设置，例如 `.sf-badge.sf-badge--anchored`：`var(--sf-micro--count-1)` | `--sf-badge--anchored-size` |
| `--sf-badge--anchored-dot` | 未指定，由修饰类设置，例如 `.sf-badge.sf-badge--anchored`：`var(--sf-micro--point-1)` | `--sf-badge--anchored-size`, `--sf-badge--anchored-max`, `--sf-dot-item--size` |
| `--sf-badge--anchored-font-size` | 未指定，由修饰类设置，例如 `.sf-badge.sf-badge--anchored`：`var(--sf-text-size-1/4)` | `font-size` |
| `--sf-badge--anchored-inset` | 未指定，由修饰类设置，例如 `.sf-badge.sf-badge--anchored`：`calc(min(var(--sf-badge--anchor-radius), 50% + var(--sf-badge--anchor-border)) * 0.29289)` | `top`, `inset-block-start`, `inset-inline-start` |
| `--sf-badge--anchored-max` | 未指定，由修饰类设置，例如 `.sf-badge.sf-badge--anchored`：`none` | `max-width`, `max-inline-size` |
| `--sf-badge--anchored-padding` | 未指定，由修饰类设置，例如 `.sf-badge.sf-badge--anchored`：`var(--sf-a4)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-badge--anchored-size` | 未指定，由修饰类设置，例如 `.sf-badge.sf-badge--anchored`：`var(--sf-badge--anchored-count)` | `height`, `block-size`, `min-height`, `min-block-size`, `min-width`, `min-inline-size`, `line-height` |
| `--sf-badge--background-color` | `var(--sf-badge-background-color, var(--sf-surface-container))` | `background-image`, `background-color`, `--sf-dot-item--background-color` |
| `--sf-badge--border-bottom-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-bottom`, `padding-block-end`, `border-bottom-width`, `--sf-badge--line-box` |
| `--sf-badge--border-color` | `var(--sf-badge-border-color, transparent)` | `--sf-badge--divider-color`, `border-color` |
| `--sf-badge--border-inline-end-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-inline-end`, `border-inline-end-width` |
| `--sf-badge--border-inline-start-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-badge--border-style` | 未指定，由修饰类设置，例如 `.sf-badge--outline`：`solid` | `border-style` |
| `--sf-badge--border-top-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-top`, `padding-block-start`, `border-top-width`, `--sf-badge--line-box` |
| `--sf-badge--color` | `var(--sf-badge-color, var(--sf-on-surface))` | `--sf-badge--value-color`, `--sf-icon--color`, `--sf-badge-text--color`, `--sf-badge--divider-color`, `color` |
| `--sf-badge--divider-color` | `var(--sf-badge-divider-color, var(--sf-outline))` | `background-color` |
| `--sf-badge--font-size` | `var(--sf-text-size-1/3)` | `font-size`, `--sf-icon--font-size`, `--sf-badge-text--font-size` |
| `--sf-badge--gap` | `var(--sf-badge-gap, var(--sf-space-1/4))` | `gap` |
| `--sf-badge--line-1` | `var(--sf-c2)` | `--sf-badge--line-height` |
| `--sf-badge--line-box` | `calc(var(--sf-badge--line-height) - max(var(--sf-a0), calc(var(--sf-badge--border-top-width) - var(--sf-badge--padding-block))) - max(var(--sf-a0), calc(var(--sf-badge--border-bottom-width) - var(--sf-badge--padding-block))))` | `line-height`, `--sf-badge-text--line-height` |
| `--sf-badge--line-height` | `var(--sf-badge--line-1/3)` | `--sf-badge--min-size`, `--sf-badge--line-box`, `--sf-badge-spinner--size` |
| `--sf-badge--min-size` | `calc(var(--sf-badge--line-height) + 2 * var(--sf-badge--padding-block))` | `min-height`, `min-block-size`, `min-width`, `min-inline-size` |
| `--sf-badge--padding-block` | `var(--sf-badge-padding-block, var(--sf-badge--space-y-1/3))` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `--sf-badge--min-size`, `--sf-badge--line-box`, `--sf-badge--padding-inline-start`, `--sf-badge--padding-inline-end` |
| `--sf-badge--padding-inline-end` | `var(--sf-badge-padding-inline, var(--sf-badge--side-room))` | `padding-inline-end` |
| `--sf-badge--padding-inline-start` | `var(--sf-badge-padding-inline, var(--sf-badge--side-room))` | `padding-inline-start` |
| `--sf-badge--ring` | 未指定，由修饰类设置，例如 `.sf-badge.sf-badge--anchored`：`var(--sf-badge-ring-color, var(--sf-badge--surface, var(--sf-surface-place)))` | `box-shadow`, `outline` |
| `--sf-badge--ring-fill` | 未指定，由修饰类设置，例如 `.sf-badge.sf-badge--anchored`：`var(--sf-surface-place-fill, transparent)` | `box-shadow` |
| `--sf-badge--ring-width` | 未指定，由修饰类设置，例如 `.sf-badge.sf-badge--anchored`：`var(--sf-micro--ring-1)` | `box-shadow`, `outline` |
| `--sf-badge--side-room` | `var(--sf-space-1/2)` | `--sf-badge--padding-inline-end`, `--sf-badge--padding-inline-start` |
| `--sf-badge--side-tight` | `var(--sf-space-1/3)` | `--sf-badge--side-room` |
| `--sf-badge--space-y-1` | `var(--sf-a4)` | `--sf-badge--padding-block` |
| `--sf-badge--text-max` | 未指定，由修饰类设置，例如 `.sf-badge:has(> .sf-badge-divider)`：`var(--sf-measure-28)` | `max-width`, `max-inline-size` |
| `--sf-badge--tonal-edge` | 未指定，由修饰类设置，例如 `.sf-badge:where(.sf-badge--tonal, .sf-badge--main:not(.sf-badge--error):not(.sf-badge--danger), :not(.sf-badge--main):not(.sf-badge--tonal):not(.sf-badge--outline)):is(.sf-badge--neutral, .sf-badge--on-surface)`：`var(--sf-on-neutral-container-graphic)` | `--sf-badge--border-color` |
| `--sf-badge--value-color` | `var(--sf-badge-color, var(--sf-badge--color))` | `color` |
| `--sf-badge-anchor--radius` | 未指定，由修饰类设置，例如 `.sf-badge-anchor`：`var(--sf-radius-square)` | `--sf-badge--anchor-radius` |
| `--sf-badge-spinner--size` | `var(--sf-text-size-1/3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-badge-text--color` | 未指定，由修饰类设置，例如 `.sf-badge.sf-badge--tonal .sf-badge-text`：`var(--sf-badge-color, var(--sf-badge--color))` | `color` |
| `--sf-badge-text--font-size` | 未指定，由修饰类设置，例如 `.sf-badge--size-1 .sf-badge-text`：`var(--sf-badge--font-size)` | `font-size` |
| `--sf-badge-text--line-height` | 未指定，由修饰类设置，例如 `.sf-badge--size-1 .sf-badge-text`：`var(--sf-badge--line-box)` | `line-height` |

## 另请参阅

- [状态点](/zh-hans/components/feedback/dot/)
- [通知](/zh-hans/components/feedback/alerts/)
- [徽标为智能组件](/zh-hans/smart/feedback/badges/)
