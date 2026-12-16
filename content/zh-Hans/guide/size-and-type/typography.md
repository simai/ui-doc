---
title: "排版"
description: "按用途选择文本角色，让角色统一提供字号、行高、字体和字重。"
---

# 排版

框架通过文本角色组织排版。标记只需说明文本用途，角色会提供字号、行高和字体样式，因此整个界面的字体和尺寸可通过变量集中修改。

## 按用途选择角色

排版将**文本用途**与具体尺寸分开。标记可选择标题、正文或标签等角色。角色定义字号、行高、字体族和字体样式，并随显示模式调整。项目修改角色后，更改会应用到所有使用它的文本。

角色分为四个系列：

| 角色 | 用途 | 等级名称 | 类 | 对应尺寸等级 |
|:---|:---|:---|:---|:---|
| Label（标签） | 控件标签、标记和辅助文字 | small、medium、large | `.sf-label-small` … `.sf-label-large` | 1/4、1/3、1/2（固定，见[标签与正文的行为差异](#标签与正文的行为差异)） |
| Body（正文） | 段落 | small、medium、large | `.sf-body-small` … `.sf-body-large` | 1/2、1、2 |
| Heading（标题） | 文章标题 | 1–6 | `.sf-h-1` … `.sf-h-6` 及 `h1`–`h6` | 6、5、3、2、1、1（见[标题等级](#标题等级)） |
| Display（展示文本） | 简短的大字或数字 | 1–6 | `.sf-display-1` … `.sf-display-6` | 12、11、10、9、8、7 |

标签和正文用文字命名大小，以避免与标题编号混淆。标题的编号与尺寸相反：`h1` 最大，对应 `6` 级。

## 标题等级

下一级标题的字号始终不大于上一级。前两级较大，之后逐渐缩小级差。`h5` 和 `h6` 与正文一样大，仅通过字体样式区分。

| 标题 | 等级 | 桌面端字号 / 行高 | 移动端字号 / 行高 |
|:---|:---|---:|---:|
| `h1`, `.sf-h-1` | `6` | 36 / 40 | 24 / 28 |
| `h2`, `.sf-h-2` | `5` | 32 / 36 | 22 / 26 |
| `h3`, `.sf-h-3` | `3` | 24 / 28 | 18 / 24 |
| `h4`, `.sf-h-4` | `2` | 20 / 24 | 16 / 18 |
| `h5`, `.sf-h-5` | `1` | 16 / 18 | 14 / 16 |
| `h6`, `.sf-h-6` | `1` | 16 / 18 | 14 / 16 |

标题的行高取自 `title` 系列。在移动端，`h3` 的字号使用第 3 级，行高使用第 4 级（见[行高](#行高)）。标题前后间距与尺寸等级无关，分别由 `--sf-heading--space-top` 和 `--sf-heading--space-bottom` 设置（见[默认文本](/zh-hans/guide/size-and-type/default-text/)）。

:::example {id="guide/fundamentals/heading-ladder" label="h1 至 h6 标题"}
:::

根据文档结构选择标题层级。如需改变视觉尺寸，可另加类（见[标题尺寸](/zh-hans/utilities/typography/title-size/)）。

下面的标记使用三种角色：

```html
<h2 class="sf-h-2">章节标题</h2>
<p class="sf-body-medium">界面正文.</p>
<span class="sf-label-small">辅助标签</span>
```

如需精细控制，可使用数字类 `.sf-text-1/4` … `.sf-text-12`，或工具类 `text-N`（见[界面等级 `0`、`1/4`、`1/3`、`1/2`、`1` … `8`](/zh-hans/guide/utilities/values/#界面间距等级)）。每个类同时设置相应等级的字号和行高。

## 字号等级

字号可在 `1/4` 到 `12` 之间自适应。按桌面端的步长可分为三段：

| 范围 | 等级 | 步长 | 桌面端示例 |
|:---|:---|---:|:---|
| 小 | `1/4`–`1/2` | 2 px | 10、12、14 |
| 常规 | `1`–`6` | 4 px | 16、20 … 36 |
| 大 | `7`–`12` | 8 px | 40、48 … 80 |

在移动端，常规和大字号的步长减半，大字号也明显缩小（如 `12` 级为 48 px，桌面端为 80 px）。小字号段在移动端为 10、12、12 px。

各等级在两种视口下的字号和行高见[垂直尺寸值](/zh-hans/guide/size-and-type/vertical-sizing/)。

文本的最小等级是 `1/4`。`--sf-text--size-1/5`、`1/6` 和 `1/7` 已逐步退出：它们没有对应的行高和文本角色，新代码应避免使用（时间安排见[旧变量名](/zh-hans/guide/connection/updating/#旧变量名)）。

框架不直接使用 13 px 字号。基础值确有 `b3` 级，但没有文本角色使用它。

## 行高

文本有两个行高系列：

- **正文**使用 `--sf-text--height-*`，约为字号的 1.5 倍；
- **标题**使用 `--sf-title--height-*`，约为字号的 1.2 倍。

结果**向下**取整至 4 px 的倍数，从 80 px 起则取 8 px 的倍数。标题有三个例外保留原始等级值：较小标题的 18 px（桌面端 `--sf-title--height-1` 和手机端 `--sf-title--height-2`），以及手机端 `--sf-title--height-5` 的 26 px。例如，桌面端 `6` 级字号为 36 px，正文行高为 36 × 1.5 = 54 → 52 px，标题行高为 36 × 1.2 = 43.2 → 40 px。长段落需要行间留白，而双行标题如果间距相同，会显得分散。

标题和展示文本从 `title` 系列取行高，标签和正文从 `text` 系列取行高。数字类 `text-N` 默认使用正文行高，添加 `.heading` 修饰类可在保持字号的同时切换到标题行高：

```html
<div class="text-6 heading">分为两行的展示文本</div>
```

行高工具类还支持相对值：`line-none`（1）、`line-tight`（1.25）、`line-snug`（1.375）、`line-normal`（1.5）、`line-relaxed`（1.625）、`line-loose`（2），见[行高](/zh-hans/utilities/typography/line-height/)。

## 标签与正文的行为差异

部分标签和正文字号相同，应按行为选择：

| | `body` | `label` |
|:---|:---|:---|
| 宽屏时变大 | 是 | 否 |
| 带有段落下边距 | 是 | 否 |

段落会随阅读栏宽度变大，与下一段之间也会保留间距。标签和控件关联，同一尺寸控件无需让标签随屏幕增大。因此三种标签在两种模式下数值相同：`small` 为 10/12、`medium` 为 12/16、`large` 为 14/20。相比之下，`.sf-body-small` 在窄屏为 12/16，在宽屏为 14/20。

- 需要随视口增大的文本时，使用 `body` 角色。

## 字体族和字重

字体族通过三个变量分别设置：`--sf-text--family`、`--sf-heading--family`、`--sf-display--family`。它们默认均使用 **Inter Variable** 及同一组后备字体：

```css
--sf-text--family: "Inter Variable", "Inter Fallback", system-ui, -apple-system,
  Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif, "Segoe UI", sans-serif;
```

字体随框架提供，无需从外部服务加载。文件按书写系统拆分（`unicode-range`），浏览器只下载页面文本需要的部分，例如俄语页面通常只需拉丁和西里尔字符。

在 Inter 加载前，浏览器可使用本地 `Inter Fallback`，即经过度量调整的 Arial。该后备字体提供常规（Arial，字重 100–549）和粗体（Arial Bold，字重 550–1000），所以粗体在回退时仍保持粗体。Inter 使用 `font-display: optional`，首次访问未及时加载时会保留后备字体，避免延迟替换导致页面跳动；再次访问时可直接使用缓存中的 Inter。项目无需预留高度或预加载字体。

使用字重令牌指定字形粗细：

| 令牌 | 字重 | 令牌 | 字重 |
|:---|---:|:---|---:|
| `--sf-weight--thin` | 100 | `--sf-weight--semi-bold` | 600 |
| `--sf-weight--extra-light` | 200 | `--sf-weight--bold` | 700 |
| `--sf-weight--light` | 300 | `--sf-weight--extra-bold` | 800 |
| `--sf-weight--regular` | 400 | `--sf-weight--black` | 900 |
| `--sf-weight--medium` | 500 | | |

工具类和基础元素也可使用短名称：`--sf-font-weight-light`（300）、`--sf-font-weight-regular`（400）、`--sf-font-weight-medium`（500）、`--sf-font-weight-bold`（700）。默认正文为 400，标题为 700，展示文本为 300。组件标签、按钮与字段通常使用 400 和 500，部分位置使用 600 或 700，`sf-display-*` 大标题使用 300。项目字体应提供 300、400、500、600 和 700 这五种字重或可变字重轴；缺少字重时浏览器会使用最近的字形模拟，结果可能与设计不同。系统字体栈还包括等宽 `--sf-mono`、无衬线 `--sf-sans` 和衬线 `--sf-serif`。代码使用 `--sf-mono`。

内置 Inter 支持拉丁字符及其扩展、西里尔字母、希腊字母和越南语。它不包含阿拉伯文、希伯来文及其他亚洲文字；浏览器会使用字体栈中的系统字体。项目可为这些语言引入自己的字体，见下例。

控件没有单独的字体族。输入框、按钮、列表和智能组件等都读取 `--sf-text--family`，更改它也会改变这些控件的字体。

项目可覆盖字体族和字重变量，同时保留角色、自适应行为和排版节奏。下面的示例加载项目字体，并为三个字体族指定它：

```css
@font-face {
  font-family: "Project Sans";
  src: url("/assets/fonts/project-sans.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}

@layer project {
  :root {
    --sf-text--family: "Project Sans", system-ui, sans-serif;
    --sf-heading--family: "Project Sans", system-ui, sans-serif;
    --sf-display--family: "Project Sans", system-ui, sans-serif;
  }
}
```

`core.css` 中仍包含 Inter 的 `@font-face` 规则，但只有页面文本实际使用字体时浏览器才下载对应文件。如果三个字体族均不再使用 Inter，则其文件不会下载。

若要保留 Inter 并补充它没有的文字，请将补充字体放在 Inter 之后。浏览器只从每种字体取其包含的字形，因此拉丁和西里尔字母仍用 Inter，阿拉伯文则用第二种字体：

```css
@font-face {
  font-family: "Project Arabic";
  src: url("/assets/fonts/project-arabic.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}

@layer project {
  :root {
    --sf-text--family: "Inter Variable", "Project Arabic", "Inter Fallback", system-ui, sans-serif;
  }
}
```

关于核心如何为未添加类的段落、列表和标题设置样式，以及它们使用哪些变量，请参阅[默认文本](/zh-hans/guide/size-and-type/default-text/)。

## 行长

文本宽度以字符为单位，提供 `--sf-measure-20`、`-28`、`-36`、`-44`、`-52`、`-64`、`-80` 和 `-96` 八级。一个单位相当于正文字号的一半（`--sf-measure--char`），N 级即 N 个单位。字号为 16 时，这些宽度分别为 160、224、288、352、416、512、640 和 768 px。紧凑密度、手机布局与浏览器字号会让宽度随文本同步变化，从而保持相同的标称字符数。

| 等级 | 用途 |
|:---|:---|
| `--sf-measure-20` | 最窄菜单；日期、数字和代码等短值 |
| `--sf-measure-28` | 名称、电话等中等长度值 |
| `--sf-measure-36` | 最宽菜单 |
| `--sf-measure-44` | 弹出列表、面板、表单、提示、帮助、标签、`1/2` 级面板，以及路径、电子邮件和地址等长值 |
| `--sf-measure-52` | 宽弹出表单、询问对话框、通知区域和 `1` 级面板 |
| `--sf-measure-64` | `2` 级面板、聊天欢迎语 |
| `--sf-measure-80` | 表单窗口、阅读栏 |
| `--sf-measure-96` | 宽窗口、宽阅读栏 |

`measure-narrow`、`measure` 和 `measure-wide` 分别将阅读栏限制为 52、80 和 96 个字符（见[行长](/zh-hans/utilities/typography/text-max-width/)）。任一级宽度均可通过 `w-measure-*` 和 `max-w-measure-*` 设置（见[宽度](/zh-hans/utilities/sizes/width/)）。字段按内容选择：`short` 为 20 个字符、`medium` 为 28 个、`long` 为 44 个（见[文本输入框](/zh-hans/components/forms/inputs/#宽度)）。

## 链接

未添加类的文本链接使用 `--sf-link`，悬停、按下和已访问状态分别使用 `--sf-link-hover`、`--sf-link-active` 和 `--sf-link-visited`（见[功能角色](/zh-hans/guide/colour/colour-roles/#辅助角色)）。下划线与文字相距 `--sf-a3`。链接保留焦点轮廓，可用键盘导航（见[焦点](/zh-hans/guide/size-and-type/focus/)）。

## 变量名

文本基础等级的变量名使用双连字符：`--sf-text--size-*`、`--sf-text--height-*` 和 `--sf-title--height-*`。请在代码中使用这些名称。

## 相关内容

- [功能角色](/zh-hans/guide/colour/colour-roles/#辅助角色)介绍链接与焦点颜色。
- [文本流](/zh-hans/guide/size-and-type/spacing/#文本流)介绍内容间距。
- [界面等级 `0`、`1/4`、`1/3`、`1/2`、`1` … `8`](/zh-hans/guide/utilities/values/#界面间距等级)介绍 `text-N` 工具类。
- [默认文本](/zh-hans/guide/size-and-type/default-text/)介绍未添加类时的文本样式。
- [垂直尺寸值](/zh-hans/guide/size-and-type/vertical-sizing/)列出每一级的字号和行高。
