---
title: "设计令牌"
description: "设计令牌是具有名称的样式值，框架中的组件和工具类都以这些值为基础。"
---

# 设计令牌

设计令牌——是命名的样式值，所有框架组件和工具类均基于这些值构建。它们使得可以整体更改界面外观，而无需修改任何一个组件。

## 什么是设计令牌

**设计令牌** — 是一个命名的样式值，以 CSS 变量形式表示，前缀为 `--sf-`: `--sf-primary`, `--sf-surface-page`, `--sf-space-2`, `--sf-focus--width`。

令牌用名称回答“这里应该使用什么值”。按钮无需知道背景的具体色值是 `#005bbe`，只需引用表示“主强调色”的 `--sf-primary`。角色最终使用的颜色由主题和项目调色板决定。

令牌提供三个优势：

- **一次变更，整个界面更新。** 修改令牌的值将影响所有使用该令牌的部分，而无需修改组件代码。
- **数值的含义。** 通过名称 `--sf-on-error-container` 可以明确知道该颜色的使用场景，即使没有具体数值。
- **无主题重复。** 一套布局，一组名称；仅名称对应的值会发生变化。

## 值的两个来源

在框架中，只有**两个位置**的值被定义为数字：

1. **色彩基础值** — 色调阶梯及其半透明等级（`--sf-neutral-50`，`--sf-primary-50--alfa-12`）。
2. **尺寸刻度**包含各个刻度等级以及一个物理像素，详见[基本单位与基础值刻度](/zh-hans/guide/size-and-type/scales/#基本单位与基础值等级)和[成比例的刻度等级](/zh-hans/guide/size-and-type/scales/#相对等级)。

所有其他令牌——角色令牌、组件令牌、工具类令牌——本身不包含具体数值。它们引用这两个来源。因此，更换配色方案或尺寸刻度将整体改变界面，而不会仅局部修改。

以下情况可以使用字面量，因为它们没有引入独立的设计值：

- `var()` 的回退值，如 `var(--sf-black, #000)`：这里仍然引用变量，只在变量缺失时使用备用颜色；
- 零 — 它在任何系统中都相同；
- 胶囊圆角 `1000px`：有意使用远大于任何控件的数值，以得到全圆角效果。

`token-derivation` 契约检查这条规则。除基础值外，直接声明独立颜色或长度的令牌无法通过检查。

## 三个层级：基础值、角色与组件令牌

令牌按链式结构组织。每个后续等级都引用前一个等级。

| 等级 | 存储了什么 | 示例 | 取决于主题 |
|:---|:---|:---|:---|
| 基础值 | 具体的颜色或尺寸 | `--sf-primary-40`, `--sf-neutral-50--alfa-80` | 否 |
| 角色（语义令牌） | 颜色或尺寸的用途 | `--sf-primary`, `--sf-on-surface`, `--sf-outline` | 是 |
| 组件令牌 | 组件部分的属性 | `--sf-button--background-color`, `--sf-icon--color` | 通过角色 |

以下示例展示了强调色填充按钮的级联效果：

```css
/* 基础值：在 :root 上声明 */
--sf-primary-40: #005bbe;

/* 角色：在主题类上声明，同时列出两种主题的值 */
--sf-primary: light-dark(var(--sf-primary-40), var(--sf-primary-80));

/* 组件令牌：按钮样式 */
.sf-button.sf-button--default.sf-button--primary {
  --sf-button--background-color: var(--sf-primary);
}
```

请注意：该组件仅引用角色，角色仅引用基础值。每个等级负责其特定任务：

- **基础值** 负责颜色本身——品牌变更时会进行调整；
- **角色** 负责语义和主题——当规则变更时（“字段边框应更柔和”）会随之调整；
- **组件令牌** — 组件的内部连接：通过它，不同选项和状态会改变某一部分的外观。这并非配置表面，项目不会定义它。

**级别选择规则：**

- 在界面和样式中使用**角色**；
- 基础值直接使用——仅用于主题设置或用于明确不应随主题变化的颜色；
- 请不要在项目中为组件设置令牌：设计通过通用令牌进行变更，而智能组件外观的深度修改则通过其模板实现（参见 [如何更改设计](/zh-hans/guide/colour/themes/#调整设计)）。

## 命名规则

令牌名称根据若干稳定规则构建。了解这些规则后，无需查阅手册即可读出令牌名称。

**前缀。** 框架令牌统一以 `--sf-` 开头。项目自己的令牌采用其他前缀（例如 `--project-…`），这样既能与框架令牌区分，也不会在更新框架时发生冲突。

**单连字符**连接名称中的词，例如 `--sf-surface-container` 和 `--sf-on-primary-container`。

**双连字符** 用于分隔所有者与其属性或变体。

| 名称 | 拥有者 | 属性 |
|:---|:---|:---|
| `--sf-focus--color` | 焦点环 | 颜色 |
| `--sf-primary-50--alfa-12` | primary 调色板的色调 50 | 透明度等级 12% |
| `--sf-button--background-color` | 按钮 | 背景色 |
| `--sf-input-field--border-color` | 输入控件的 field 部分 | 边框颜色 |

**名称中的数字表示等级，不是像素。** 在颜色名中，数字表示调色板色调（`-40`）或不透明度百分比（`--alfa-12`）。在尺寸名中，数字表示刻度等级（`--sf-space-2`、`--sf-radius-1\/2`）。分数等级包含斜杠，引用时须转义，如 `var(--sf-space-1\/2)`。如果省略反斜杠，浏览器无法识别引用，会直接忽略整条声明。

**角色修饰词** 在所有颜色家族中重复出现：

| 名称部分 | 值 | 示例 |
|:---|:---|:---|
| `on-` | 内容（文本、图标）在角色背景表面的色调 | `--sf-on-primary` |
| `-container` | 以角色色调柔和填充小区域 | `--sf-error-container` |
| `-hover`, `-active` | 角色在悬停和按下时的颜色 | `--sf-primary-hover` |
| `-state-…` | 半透明状态层位于表面之上：`-hover`，`-select`，`-active` | `--sf-primary-state-select` |
| `-strong` | 采用角色色调的强薄罩 | `--sf-primary-container-strong` |
| `-variant` | 此角色对比度较低的变体 | `--sf-on-surface-variant`, `--sf-outline-variant` |
| `surface-<place>` | 用途背景色：`page`，`area`，`card`，`raised`，`popup`，`popup-nested`（[背景](/zh-hans/guide/colour/surfaces/)） | `--sf-surface-card` |
| `-inverse` | 反向配对：深色搭配浅色及相反情况 | `--sf-surface-inverse` |
| `-fixed` | 不会随主题变化的值 | `--sf-on-surface-fixed` |
| `-outline` | 采用角色色调的边框 | `--sf-error-outline` |
| `-disabled` | 禁用元素 | `--sf-surface-disabled`, `--sf-on-surface-disabled` |

半透明基础值的名称采用拼写 `alfa`，例如 `--sf-primary-50--alfa-12`；中性半透明刻度则使用 `--sf-alpha-*`（见[中性半透明刻度](/zh-hans/guide/colour/transparency/#中性半透明刻度)）。

## 令牌的声明位置

核心令牌随 `core.css` 提供。颜色基础值与角色、各类刻度、阴影和透明度声明在 `sf.base` 层；视口辅助变量位于 `sf.tokens` 层。尺寸刻度的基本单位（`--sf-px`、`--sf-a0` 至 `--sf-i9`）和 `z-index` 等级则声明在所有层之外的 `:root` 上（见[层叠层](/zh-hans/guide/colour/cascade-layers/)）：

- **颜色基础值** — 于 `:root`，仅一次，与主题无关；
- **色彩角色** — 适用于主题类 `.theme-light` 和 `.theme-dark`（参见 [主题](/zh-hans/guide/colour/themes/#主题)）；
- **组件令牌** — 在组件样式中，其根选择器或部分选择器上。

**颜色角色只在具有主题类的元素及其子元素中生效。** 通常由核心脚本在 `<html>` 上设置主题类（见[页面如何选择主题](/zh-hans/guide/colour/themes/#页面如何选择主题)）。如果没有加载核心脚本或已将其禁用，请在标记中显式添加主题类，否则角色不会被声明，组件便无法获得所需颜色。

核心变量及默认值见[所有变量](/zh-hans/guide/colour/all-tokens/)；调色板、尺寸刻度和透明度的基础值分别记录在各自的页面中。变量参考由构建后的核心自动生成。要查看某一发行版本中令牌的精确值，也可以直接打开发行包中的 `distr/core/css/core.css`。响应式令牌的桌面值位于该文件中匹配桌面宽度的媒体查询内。

## 图标尺寸

图标有两套尺寸规则，根据所在位置选择。

阶梯 `--sf-icon-size-*` — 用于独立存在的图标：状态标志、标记、装饰元素。其中值为固定不变，不随屏幕宽度变化。

| 令牌 | 尺寸 | 令牌 | 尺寸 |
|:---|---:|:---|---:|
| `--sf-icon-size-1/4` | 10 px | `--sf-icon-size-2` | 20 px |
| `--sf-icon-size-1/3` | 12 px | `--sf-icon-size-3` | 24 px |
| `--sf-icon-size-1/2` | 14 px | `--sf-icon-size-4` | 28 px |
| `--sf-icon-size-1` | 16 px | `--sf-icon-size-5` | 32 px |
| | | `--sf-icon-size-6` | 36 px |
| | | `--sf-icon-size-7` | 40 px |

**控件内的图标**（例如按钮、字段、标签或列表项中的图标）跟随行高，而非独立图标的尺寸刻度。图标的容器和图形均等于控件行高，恰好占一行，也不会撑高该行。以下示例展示尺寸为 `1` 的按钮：

```css
.sf-button.sf-button--size-1 .sf-icon {
  --sf-icon--font-size: var(--sf-text-height-1);
  --sf-icon--height: var(--sf-text-height-1);
  --sf-icon--width: var(--sf-text-height-1);
}
```

在宽屏上，`1` 级图标恰好与字号相同，两者的区别不明显。但文字尺寸具有响应性（见[响应式尺寸](/zh-hans/guide/size-and-type/adaptive-sizing/)），独立图标的尺寸刻度则固定。在窄屏上，`1` 级对应 14 px 的字号和 20 px 的行高，而 `--sf-icon-size-1` 仍为 16 px。因此，控件内的图标跟随行高，才能随文字一同缩小。

| 等级 `1` | 大屏幕 | 窄屏 |
|:---|---:|---:|
| 文本 | 16 px | 14 px |
| 行高，也就是控件中的图标高度 | 24 px | 20 px |
| `--sf-icon-size-1` 用于单独的图标 | 16 px | 16 px |

图标颜色——单独的规则（[图标颜色：三个角色](/zh-hans/guide/colour/colour-roles/#图标颜色的三种角色)）。

## 其他核心令牌

除颜色和尺寸外，核心还声明了其他几个令牌系列，具体值见[所有变量](/zh-hans/guide/colour/all-tokens/)：

- **容器宽度** — `--sf-container-1--size-max` … `--sf-container-8--size-max`，范围为 60 到 112 rem；以 `lg` 为基准控制点；
- **元素的透明度** — `--sf-opacity-10` … `--sf-opacity-90`，范围为10到90%，步长为10；
- **层叠顺序** — `--sf-z-index--1` (`-1`)，`--sf-z-index-0` (`0`) 和 `--sf-z-index-1` … `--sf-z-index-9`（从 `10` 到 `90`，步长为 `10`）。

等级 `z-index` 定义了相对顺序，而非用途。在项目中建议将其与角色关联，例如 `--project-layer-modal: var(--sf-z-index-8)`。

## 如何在项目中使用令牌

**不要选择数字或基础值，而应选择角色。** 示例展示了仅使用角色来呈现的笔记区块：

```css
.project-note {
  background: var(--sf-surface-container);
  color: var(--sf-on-surface);
  border: var(--sf-px) solid var(--sf-outline-variant);
}
```

无需添加其他样式，这种提示块在两种主题和各种背景上都能正常显示。

**给项目角色起自己的名称，但从框架令牌取值：**

```css
:root {
  --project-card-radius: var(--sf-radius--surface);
  --project-card-gap: var(--sf-space-3);
}
```

项目自己的令牌名称说明该值在项目界面中的用途。令牌引用框架的值，因此框架配置变化时，它也会随之更新。

**使用现有刻度。** 如果没有找到所需颜色，请先根据用途寻找合适的角色。需要透明度时，从刻度中选择（见[透明度](/zh-hans/guide/colour/transparency/)）。目测得到的任意值既无法通过契约检查，也无法通过名称说明含义。

**在哪里重写：**

- 基础值和尺寸角色 — 于 `:root`；
- 色彩角色 — 适用于主题类（参见 [项目主题](/zh-hans/guide/colour/themes/#自定义项目主题)）。

这些声明都应写在 `core.css` 之后加载的项目 CSS 中。[层叠层](/zh-hans/guide/colour/cascade-layers/)的顺序保证项目样式优先于框架样式。有关改变外观时应调整哪些令牌，见[调整设计](/zh-hans/guide/colour/themes/#调整设计)。

## 另请参阅

- [层叠层](/zh-hans/guide/colour/cascade-layers/)：各类令牌所属的层。
- [所有变量](/zh-hans/guide/colour/all-tokens/) — 内核中的所有变量及其默认值；
- [颜色基础值与调色板](/zh-hans/guide/colour/palettes/)和[颜色角色](/zh-hans/guide/colour/colour-roles/)：颜色基础值与语义角色。
- [基础单位和基础值的刻度](/zh-hans/guide/size-and-type/scales/#基本单位与基础值等级) 和 [等比等级](/zh-hans/guide/size-and-type/scales/#相对等级) — 尺寸阶梯；
- [检查](/zh-hans/guide/colour/themes/#检查)：令牌的契约测试。
- [如何更改设计](/zh-hans/guide/colour/themes/#调整设计) — 在项目中需要修改哪些内容才能更改设计。
