---
title: "边框、圆角与层级"
description: "边框可标明控件的位置，也可界定区域的边缘。"
---

# 边框、圆角与层级

边框、圆角和悬浮层级决定元素的形状及其在页面上的位置。本章介绍它们的等级、角色和选择方法。

## 边框

边框可标明控件的位置，也可界定区域的边缘。本节介绍边框角色、粗细，以及边框在控件高度中占据的空间。

### 边框的两种用途

界面边框有两种用途：**帮助用户识别控件**，或者**勾勒区域轮廓并分隔内容**。应根据用途选择角色：

| 用途 | 角色 |
|:---|:---|
| 控件边框：输入框、描边按钮、复选框、单选框和开关 | `--sf-outline` |
| 用于识别元素的实线：滚动条滑块、标签、徽章和提醒的边框 | `--sf-outline` |
| 区域外缘：面板、卡片和表格 | `--sf-outline-variant` |
| 区域内部的分隔线：表格行、列表项 | `--sf-outline-variant` |
| 禁用控件的边框 | `--sf-outline-disabled` |
| 错误、成功、警告等状态 | `--sf-error-outline` 等 |

控件边框与表面的对比度为 3:1（WCAG 1.4.11）。区域边缘更淡，禁用控件的边框也比普通边框弱。悬停、按下或聚焦时，边框使用相应的状态颜色。两类角色的取值、对比度及主题行为见[边框](/zh-hans/guide/colour/colour-roles/#边框)和[对比度](/zh-hans/guide/colour/contrast/)。

工具类沿用这些角色的颜色：

```html
<div class="border border-outline-variant radius-surface">…</div>
<input class="border border-outline radius-ui">
<ul class="divide-y-1 divide-outline-variant">…</ul>
```

单独使用核心类 `border` 会得到 1 px 的区域边框（`--sf-outline-variant`）。界面中需要边缘的区域通常多于带边框的控件。使用 `border-error` 等类设置状态颜色。`divide-y-1` 指定水平分隔线的粗细，`divide-x-1` 指定垂直分隔线的粗细，颜色另用一个类设置。完整列表见[边框宽度](/zh-hans/utilities/border/border-width/)、[边框颜色](/zh-hans/utilities/border/border-color/)和[分隔线](/zh-hans/utilities/divider/)。

### 粗细

发丝线使用 `--sf-px`，宽度恰好为一个像素（见[特殊值](/zh-hans/guide/size-and-type/scales/#特殊值)）。

- 避免用 `rem` 指定边框宽度，否则增大字号时，这条边框会变粗，而相邻以像素为单位的边框保持原状。

需要明确指定其他宽度时，可使用 `border-0`、`border-1` 等工具类。

控件边框计入总高度（见[高度如何计算](/zh-hans/guide/size-and-type/size-ladder/#高度如何计算)），并占用垂直内边距（见[控件内边距与对齐轴](/zh-hans/guide/size-and-type/spacing/#控件内边距与对齐轴)）。

### 相关内容

- [边框](/zh-hans/guide/colour/colour-roles/#边框)和[对比度](/zh-hans/guide/colour/contrast/)说明边框颜色、对比度及主题。
- [特殊值](/zh-hans/guide/size-and-type/scales/#特殊值)介绍 `--sf-px`。
- [控件内边距与对齐轴](/zh-hans/guide/size-and-type/spacing/#控件内边距与对齐轴)说明垂直内边距与边框的关系。

## 圆角

圆角有一套自适应半径等级，以及分别用于控件和内容块的两个角色。将圆角与内边距搭配使用，可清楚体现内容块之间的嵌套关系。

### 圆角半径等级

圆角使用自适应等级 `--sf-radius-*`：

| 等级 | 移动端 | 桌面端 |
|:---|---:|---:|
| `0` | 0 | 0 |
| `1/3` | 2 px | 2 px |
| `1/2` | 4 px | 4 px |
| `1` | 8 px | 8 px |
| `2` | 12 px | 16 px |
| `3` | 16 px | 24 px |
| `4` | 24 px | 32 px |

圆形和胶囊形有两个值均为 1000 px 的令牌：

- `--sf-radius-circle` 是一个半径等级，大多数组件都读取它；
- `--sf-radius-rounded` 是工具类 `radius-rounded` 使用的值。

要统一更改界面中的胶囊形状，请同时覆盖这两个令牌。

### 两个角色

在应用代码中按角色选择圆角：

- `--sf-radius--ui` 用于输入框、按钮、复选框和提示框等小控件。对应 `1/2` 级，即 4 px。
- `--sf-radius--surface` 用于卡片、面板、对话框、菜单、下拉列表、日历和提醒等较大的内容块。对应 `1` 级，即 8 px。

在 CSS 中，分数等级的斜杠必须转义，例如 `var(--sf-radius-1\/2)`。省略反斜杠会使声明失效。

内容块的圆角半径是控件的两倍。内层圆角应小于外层圆角，这样才能看出嵌套关系。菜单和下拉列表虽然会弹出，但属于表面；提示框属于标签。

工具类沿用这些角色：`radius-ui`、`radius-surface`、`radius-N`（语法见[工具类命名](/zh-hans/guide/utilities/naming/)）。

**引用等级的角色会随视口变化。** 桌面端的媒体查询在 `:root` 上覆盖等级值，因此 `:root` 上的角色始终取得当前等级的值。如果项目设置 `--sf-radius--surface: var(--sf-radius-2)`，内容块的圆角在窄屏上为 12 px，在宽屏上为 16 px。直接填写数值（如 `8px`）会取消这种自适应行为。

**角色不会改变圆形部件。** 本身需要保持圆形的组件部件使用 `--sf-radius-circle`，包括徽章、浮动按钮、开关轨道和滑块、单选框等。覆盖 `--sf-radius--ui` 不会影响这些部件。

**有些部件使用固定等级。** 以下部件直接使用半径等级，覆盖角色不会改变其圆角：

- `sf-featured-icon` 的方形外观根据图标大小使用 `1/2`、`1` 或 `2` 级；
- `sf-quantity` 的按钮使用 `1/2` 级；
- 滑块指示点边框 `sf-slider-dots--framed` 使用 `3` 级；
- 智能组件 `sf-input-color` 的色块（`sf-color-chip`、`sf-color-preset`）使用 `1` 级；
- `sf-editor-overlay` 的标签、面板和文本操作按钮，以及 `sf-editor-inline` 的面板使用 `1` 级；悬停和选中时的覆盖层边框没有圆角。

覆盖 `:root` 上的某一级会影响所有读取它的元素，包括 `radius-N` 工具类。

### 嵌套时让内边距和圆角使用同一等级

一个内容块的内边距和圆角使用**同一等级**，例如 `p-3` 搭配 `radius-3`。嵌套的内容块使用较低等级。

| 层级 | 类 | 内边距（移动端 / 桌面端） | 圆角（移动端 / 桌面端） |
|:---|:---|---:|---:|
| 外层 | `p-4 radius-4` | 24 / 32 | 24 / 32 |
| | `p-3 radius-3` | 16 / 24 | 16 / 24 |
| | `p-2 radius-2` | 16 / 20 | 12 / 16 |
| 内层 | `p-1 radius-1` | 12 / 16 | 8 / 8 |

每一级的圆角半径都不超过该级的内边距。内容可贴合内角，`p-N radius-N` 就能作为一组设置使用。

这套嵌套规则到 `radius-1` 为止，也就是内容块的默认圆角。更小的元素属于控件。

示例展示四层嵌套结构，最内层包含一个按钮：

:::example {id="guide/fundamentals/nesting" label="嵌套"}
:::

从哪一级开始取决于布局深度。没有嵌套的卡片使用 `p-2 radius-2` 即可。若卡片内还有卡片，请从更高等级开始，为内层留出空间。

- **控件不参与嵌套等级。** 无论所在层级如何，输入框、按钮和复选框都从 `--sf-radius--ui` 读取圆角。其尺寸由高度阶梯决定（见[统一的尺寸阶梯](/zh-hans/guide/size-and-type/size-ladder/)）。在上例中，最内层的按钮仍保持自身的圆角。

### 相关内容

- [内容块内边距](/zh-hans/guide/size-and-type/spacing/#内容块内边距)介绍如何设置块内空间。
- [统一的尺寸阶梯](/zh-hans/guide/size-and-type/size-ladder/)介绍控件尺寸等级。
- [工具类命名](/zh-hans/guide/utilities/naming/)介绍 `radius-*` 工具类的语法。

## 悬浮层级

悬浮层级表示元素位于页面内容之上，如菜单、对话框和抽屉。本节介绍如何为元素选择层级。

悬浮元素使用对应层级的表面和阴影，两者需搭配使用。有关这种组合、深色主题下的行为和各组件的层级，见[表面与阴影](/zh-hans/guide/colour/elevation/)。

| 层级 | 阴影 | 用途 |
|:---|:---|:---|
| 页面 | `--sf-shadow-flat` | 文档流中的卡片和区域，以边线标出边缘，无阴影 |
| 轻微抬升 | `--sf-shadow-raised` | 悬停的链接卡片、滚动时的页头、拖动手柄和浮动标签 |
| 弹出层 | `--sf-shadow-overlay` | 菜单、上下文菜单、下拉列表、日历、提示框和通知 |
| 窗口 | `--sf-shadow-modal` | 遮罩上方的对话框和抽屉 |

```html
<div class="bg-surface-popup shadow-overlay radius-surface">上下文菜单</div>
```

位于文档流中且带边框的卡片使用所在区域的表面和边缘即可。

### 应避免的做法

- 控件边框不应使用区域边缘的角色，其对比度达不到 3:1。
- 表格内部线条不应使用控件边框角色，否则整个页面会变成由同等醒目的方框组成的网格。
- 使用角色来适配两种主题，避免直接使用调色板中的原始颜色。
- 单靠阴影无法在深色主题中表达抬升，自定义阴影也无法随主题调整。请选择四种层级阴影之一，并搭配相应的表面。
- 面板的层级背景类已经按表面设置了次要文本颜色，无需手动指定。

### 相关内容

- [表面与阴影](/zh-hans/guide/colour/elevation/)介绍四种层级、对应的阴影与表面，以及 `shadow-*` 和 `bg-surface-*` 工具类。
- [边框的两种用途](#边框的两种用途)介绍区域边缘。
