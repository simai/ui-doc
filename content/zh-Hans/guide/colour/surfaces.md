---
title: "背景"
description: "了解如何为页面、区域、卡片、弹出层和工具提示选择背景，在背景上叠加半透明层，以及标记选中状态。"
---

# 背景

框架根据元素所处的位置来决定背景：它是在页面上、在旁边的区域、在卡片中，还是在弹出窗口内？每个位置都有独立角色，能适配浅色主题、深色主题及任何主题配色。叠在这些位置上的控件衬底、悬停高亮、禁用样式和窗口遮罩使用半透明色，因此无需为每种背景单独配色。

因此规则有两个：

- **位置 — 填充背景**，五种角色之一；
- **位于表面之上——半透明层**，来自[透明度刻度](/zh-hans/guide/colour/transparency/)的等级。

框架组件仅从这些角色中获取背景色。项目组件只需指定位置即可：命名位置后，背景、文本和阴影将随之出现。

## 五种背景位置

| 位置 | 角色 | 工具类 | 使用场景 | 阴影 |
|:---|:---|:---|:---|:---|
| 页面 | `--sf-surface-page` | `bg-surface-page` | 主要内容、工作区、抽屉的内容列 | 无 |
| 区域 | `--sf-surface-area` | `bg-surface-area` | 侧栏、工作区旁的列表、导航轨和页脚 | 无阴影；以线条分隔边缘 |
| 卡片 | `--sf-surface-card` | `bg-surface-card` | 卡片、瓦片、面板在页面流中 | 无阴影，以线条分隔边缘；悬停时使用 `--sf-shadow-raised` |
| 弹出 | `--sf-surface-popup` | `bg-surface-popup` | 菜单、下拉列表、弹出框、日历、通知、窗口和覆盖在页面上的抽屉 | `--sf-shadow-overlay`，窗口中 — `--sf-shadow-modal` |
| 反向 | `--sf-surface-inverse` | `bg-surface-inverse` | 短提示，深色背景板在浅色页面上 | 无 |

文本显示 — `--sf-on-surface`，淡化显示 — `--sf-on-surface-variant`；反向位置 — `--sf-on-surface-inverse`。

基本位置有两种细分。**略微浮起的表面** `--sf-surface-raised` 用于悬停的卡片、选中分段的色块和滑块手柄。**嵌套弹出表面** `--sf-surface-popup-nested` 用于从菜单中打开的子菜单。它们主要用于深色主题，因为表面每上升一级就会变亮。浅色主题中，这些表面与页面同色，依靠阴影与边框区分。

示例同时展示了两种主题中的五个位置：分区列表区域、卡片页面、菜单和提示。

:::example {id="guide/colour/surfaces-places" label="五种背景位置"}
:::

在浅色主题中，页面、卡片和弹出层的背景都是白色，依靠 `--sf-outline-variant` 边缘和阴影区分。深色主题中的阴影几乎不可见，因此背景随层级增高而逐渐变亮。位于页面上方的元素需要同时设置**所在层级的背景和阴影**（见[表面与阴影](/zh-hans/guide/colour/elevation/)）。

### 应避免的做法

- 不要用色板的等级来着色（`--sf-surface-2` … `--sf-surface-5`, `--sf-neutral-95`）：等级不知道自己处于什么位置，在其他主题中将显得不恰当。
- 请勿将具有独立背景的新卡片嵌入另一张卡片。嵌套卡片只用 `--sf-outline-variant` 绘制边缘，无需独立背景。
- 不要使用弹出位置的提示。短提示——反向位置；如果其中包含按钮和链接，那就属于弹出场景。

## 在背景上叠加半透明色

下方表面可以透过半透明层显现，因此同一角色适用于页面、卡片和弹出菜单。

| 层 | 等级 | 角色 | 这是什么 |
|:---|:---|:---|:---|
| 控件衬底 | 16 / 20 / 24 | `--sf-surface-container`, `-hover`, `-active` | 已填充的字段，无强调的色调按钮，标签 |
| 状态层 | 4 / 8 / 12 | `--sf-surface-state-hover`, `-select`, `-active` | 悬停，标记在集合中，未填充元素的点击：菜单项，表格行 |
| 禁用状态 | 12，文本 80 / 48 | `--sf-surface-disabled`, `--sf-on-surface-disabled` | 禁用控件的填充和文本样式 |
| 遮罩 | 64 | `--sf-scrim-color` | 窗口或抽屉下方的页面 |
| 照片上的毛玻璃层 | 48 / 64 / 80 | `--sf-surface-media`、`-hover`、`-active`；对应的类为 `sf-surface-media` | 照片和视频上的说明文字与按钮 |

衬底和状态层可以叠加。例如，悬停在带衬底的菜单项上时，悬停层叠在衬底上方。衬底上或状态层下方的辅助文字使用 `--sf-on-surface-container-variant`：深色卡片叠加状态层后，普通 `--sf-on-surface-variant` 的对比度会低于 4.5:1（见[对比度](/zh-hans/guide/colour/contrast/)）。

:::example {id="guide/colour/surfaces-layers" label="三个位置"}
:::

所有位置和两种主题中的层级均相同；仅色调有所变化——浅色主题为灰色，深色主题接近白色。因此，在页面、卡片和菜单中，行的视觉效果都显得同样平静。

### 遮罩与毛玻璃效果

窗口和抽屉打开时，下方页面暂时不可交互。页面由**遮罩** `--sf-scrim-color` 覆盖，两种主题均使用黑色、64% 不透明度；对应的工具类为 `bg-scrim`。遮罩之上的窗口使用弹出表面和 `--sf-shadow-modal` 阴影。

照片上的说明和按钮放在**毛玻璃层**上。`sf-surface-media` 类提供 48% 不透明度的黑色背景、模糊效果、白色文字和专用状态层。照片不随主题变化，因此两种主题使用相同的毛玻璃层。

:::example {id="guide/colour/surfaces-scrim-glass" label="遮罩与毛玻璃效果"}
:::

没有其他遮罩了：暗色遮罩对窗口、侧拉栏、手机顶部菜单和搜索框窗口使用同一个样式。轻量遮罩 `--sf-surface-veil`（8%）不作用于窗口，也不叠加在窗口上。

## 选中项与当前项

在所有位置，选中项和当前项都使用 **`--sf-primary-container`** 作为背景，文字使用 `--sf-on-primary-container`。例如列表中的当前分区、选中的菜单项、胶囊形标签页、标签和日历日期。该角色随主题配色变化，在页面、区域、卡片和弹出层上都可辨认，见本页第一个示例。

`--sf-surface-state-select` 状态层（8%）较淡，适用于用户手动标记的元素，如勾选后的行或可拖动项目。深色主题中的选中填充与悬停填充差异较小，因此当前导航项还需在颜色之外用半粗体文字、指示条或勾号标出。

## 状态与颜色

七种色彩角色——`primary`，`secondary`，`tertiary`，`info`，`success`，`warning`，`error`——结构相同：

| 强度 | 背景 | 文本 | 边框 | 状态 |
|:---|:---|:---|:---|:---|
| 柔和的 | `--sf-{role}-container`（以及 `-hover`、`-active`） | `--sf-on-{role}-container` | `--sf-{role}-outline` | `--sf-{role}-state-hover`、`-select`、`-active` |
| 强大的 | `--sf-{role}`（以及 `-hover`、`-active`） | `--sf-on-{role}` | — | — |

柔和彩色背景本身也是一个位置。其上的控件使用该位置的颜色：边框用 `--sf-{role}-outline`，文字用 `--sf-on-{role}-container`，悬停用 `--sf-{role}-state-hover`。中性灰边框在彩色色块上容易失去对比度，角色对应的彩色边框则可维持对比度。

:::example {id="guide/colour/surfaces-colour" label="状态与颜色"}
:::

## 镂空区域的背景

一些细节通过周围背景色模拟“镂空”，如徽标或在线状态圆点的外环、成组头像之间的间隙、开关滑钮边缘的空隙和表格边框的底色。它们读取 **`--sf-surface-place`**，即当前位置的背景。默认值是页面背景。`bg-surface-page`、`bg-surface-area`、`bg-surface-card`、`bg-surface-popup`、`bg-surface-popup-nested` 等位置工具类以及 `bg-{role}`、`bg-{role}-container` 等彩色工具类都声明自己的位置；框架的弹出组件也如此。

示例会自动绘制缺口：三个圆环重叠，每个圆环的边框宽度为 `3px solid var(--sf-surface-place)`。在边框任何位置，边框与背景匹配，看起来就像一个缺口，而不是白色圆环。

:::example {id="guide/colour/surfaces-place-cutout" label="镂空区域与所在位置的背景保持一致"}
:::

如果自定义组件未通过工具类设置背景，应自行声明所在位置：

```css
.project-panel {
  background-color: var(--sf-surface-card);
  --sf-surface-place: var(--sf-surface-card);
}
```

## 组件中的背景

组件和页面采用相同的背景规则：所在位置使用不透明色，叠在其上的元素则使用半透明色。因此，同一输入框、标签或按钮在页面、侧栏区域、卡片和弹出窗口中都会自动适配，使用者无需额外设置。

| 检查对象 | 背景 | 为什么这样 |
|:---|:---|:---|
| 带边框的字段，列表选择按钮，多行输入框 | 无背景 | 边框保持形状，背景——从位置获取 |
| 带填充的字段 | 衬底使用 `--sf-surface-container`，悬停时使用 `--sf-surface-container-hover` | 半透明，适用于任何位置 |
| 分段选择器轨道、进度条、骨架屏 | 底衬 | 同样的 |
| 分段选择器的滑块 | 浅色主题：带阴影的浮起表面；深色主题：在轨道上叠加 `--sf-surface-container-active` | 滑块始终比轨道更亮 |
| 标签、色调按钮、徽章 | 底衬；状态类——柔和的背景色调 | — |
| 选中的选项卡（“标签”）、按下按钮、选中的列表项 | `--sf-primary-container` | 选中状态共用一个角色 |
| 当前导航菜单项 | 更粗：`--sf-primary-container-active` 和粗体标签 | 与面板和悬停状态不同 |
| 鼠标悬停时菜单或列表中的行 | 层 `--sf-surface-state-select` | 在各种背景上均可见，视觉强度低于选中状态 |
| 表格行：条带与悬停 | 使用 `--sf-surface-state-hover` 状态层；勾选的行使用 `--sf-surface-state-select` | — |
| 复选框、开关和单选按钮的外框 | 位置颜色 `--sf-surface-place` | 镂空处与背景色一致 |
| 代码，折叠面板，中性提示，卡片内衬 | 底衬 | 内部色块统一使用同一角色 |
| 卡片 | 卡片背景；卡片内部和窗口内部——无背景，仅边框 `--sf-outline-variant` | 卡片上方的背景不会扩展 |
| 可扩展列表、菜单、弹出层、通知、窗口 | 弹出位置 `--sf-surface-popup` | — |
| 列表或菜单，从窗口或菜单中打开 | 嵌套弹出 `--sf-surface-popup-nested` | 深色主题中比父级更亮 |
| 简短提示 | 反向位置 `--sf-surface-inverse` | — |
| 禁用内容 | `--sf-surface-disabled` | — |

### 卡片内的衬底

总计、相关字段组和条款等内容可以放在卡片内部的色块上。使用 `--sf-surface-container` 作为衬底，搭配 `--sf-radius--ui` 圆角。衬底以 8% 的不透明度混入中性色，在两种主题下都能与外层表面区分。其上的输入框应带边框，因为填充式字段在衬底上几乎不可见。避免使用实色区域背景作为卡片衬底：它在侧栏中会消失，在深色卡片中又会显得像凹槽。

### 有色背景上的内容

柔和的彩色背景（`bg-primary-container` 及其他柔和角色）会根据自身颜色重新设置衬底和叠加层。上面的填充式字段、标签及分段选择器轨道采用同一色相，只是填充更浓。强彩色背景（例如使用 `bg-primary` 的品牌色页眉）还会调整中性色和强调色角色：填充按钮、选中的复选框和开启的开关使用该位置的文字颜色，例如蓝色页眉上的白色按钮。彩色区域内的不透明卡片、菜单或通知则恢复为主题的常规文字颜色。

### 密度

紧凑密度会改变尺寸，但不会影响背景色：在常规和紧凑版本中，所有组件的颜色保持一致。

## 如何选择背景

1. **这是主要内容吗？** — 页面 `--sf-surface-page`。
2. **这是一侧与主要内容并列的栏位**（列表、导航、轨道）？—— 区域 `--sf-surface-area`，由一条线 `--sf-outline-variant` 与页面分隔。
3. **这是页面流中的独立区块吗？** — 卡片 `--sf-surface-card` 带边框 `--sf-outline-variant`；阴影仅出现在鼠标悬停时的卡片链接上。
4. **元素会在页面上方打开，然后关闭吗？** 使用弹出表面 `--sf-surface-popup` 和阴影 `--sf-shadow-overlay`。若打开的是会阻止操作底层页面的窗口或抽屉，则使用 `--sf-shadow-modal` 阴影与 `--sf-scrim-color` 遮罩。
5. **这是简短的提示吗？** — 反向位置 `--sf-surface-inverse`。
6. **这是控件，还是对指针操作的反馈？** 使用半透明层来表现衬底、状态层或禁用状态。
7. **这是选定的还是当前的？** — `--sf-primary-container`。
8. **这是状态消息吗？** 使用角色的柔和背景 `--sf-{role}-container`；其中的控件也采用角色颜色。

如果没有任何答案匹配，就不应创建新的背景：这种情况应要求框架提供新的位置，而不是自行选择色调。

## 命名

背景名称遵循一种规则：**角色-变体-状态**，每个词都描述其用途，而非具体等级编号：

| 部分 | 示例 |
|:---|:---|
| 位置角色 | `--sf-surface-page`, `--sf-surface-card`, `--sf-surface-popup` |
| 选项 | `--sf-surface-popup-nested`, `--sf-on-surface-card-variant`, `--sf-primary-container-strong` |
| 状态 | `--sf-surface-state-hover`, `--sf-surface-container-active`, `--sf-surface-disabled` |
| 采用角色色调的边框 | `--sf-primary-outline`, `--sf-error-outline` |

旧的刻度编号与层级名称（如 `surface-0` 和悬浮层级类）、`-transparent-*` 后缀、`outline-{role}` 及 `disable` 在 2027-01-01 之前仍是新名称的别名。`elevation-N` 可替换为一对位置类，见[如何更新项目](/zh-hans/guide/connection/updating/#新的阴影名称)。根据变更日志整理的完整对照表见[旧变量名称](/zh-hans/guide/connection/updating/#旧变量名)。

## 另请参阅

- [表面与阴影](/zh-hans/guide/colour/elevation/) — 每个元素的阴影和暗化；
- [透明度](/zh-hans/guide/colour/transparency/)：统一刻度与三个系列。
- [色彩角色](/zh-hans/guide/colour/colour-roles/) — 所有颜色角色及其运作；
- [对比度](/zh-hans/guide/colour/contrast/)：辅助文字的阈值和测量值。
- [背景色](/zh-hans/utilities/background/background-color/)：工具类目录中的 `bg-*`。
