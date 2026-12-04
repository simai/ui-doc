---
title: "图标"
description: "输出 Material Symbols 符号，并将其大小、笔画和颜色与 Framework 的标尺对齐。"
profile: reference
---

# 图标

:badge[sf-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.4.2]{variant=outline scheme=on-surface size=1/2}

图标——一个小型符号，能帮助用户更快地识别操作或功能模块：删除操作旁用垃圾桶图标，设置操作旁用齿轮图标。可将其置于标签旁，或嵌入用户熟悉的带有符号的按钮中；在彩色背景上，通过[强调图标](/zh-hans/components/content/featured-icon/)突出显示。

## 示例

:::example {id="components/icons/overview" label="图标的意义"}
:::

## 标记结构

上方示例展示了最小的标记：`<i class="sf-icon" aria-hidden="true">favorite</i>`为具有 `sf-icon` 类名和内部符号名称的元素。

- 符号名称为来自 Material Symbols 目录，拉丁字母形式通过 `_`：`arrow_upward`，`check_circle`。
- 没有设置尺寸类时，图标会采用 `3`；在按钮、输入框及其他组件内部，尺寸由组件自身决定。
- 图标颜色继承自文本（`currentColor`）；对图标本身或其父元素的工具类可更改其颜色。
- `sf-icon-loaded` 类在字体准备就绪时加载 Framework 的图标加载器；在此之前图标不可见，且不会闪烁其名称。此类不应手动写入布局中。

## 变体

### 系列

`sf-icon--rounded`、`sf-icon--sharp` · [参考](#类名)

无类时图标使用 Outlined 样式。`sf-icon--rounded` 使用 Rounded 风格，带有圆角末端，`sf-icon--sharp` 使用 Sharp 风格，带有锐角。整个界面中需保持一致的样式家族。

:::example {id="components/icons/families" label="图标家族"}
:::

### 视图

`sf-icon--weight-thin` · [参考](#类名)

线条的粗细由 `sf-icon--weight-thin`、`-extra-light`、`-light`、`-regular`（默认值）、`-medium`、`-semi-bold` 和 `-bold` 设置。请选用与邻近文本字形相近的字形。

:::example {id="components/icons/weights" label="图标轮廓"}
:::

### 填充

`sf-icon--filled` · [参考](#类名)

`sf-icon--filled` 填充符号。通过填充显示所选状态，位于未选中轮廓旁边，例如标记出的选定状态。

:::example {id="components/icons/fill" label="轮廓图标和填充图标"}
:::

### 尺寸

无尺寸时，图标样式与按钮一致，尺寸为 1:24 px，手机端为 20。类名 `sf-icon--size-1/4` … `sf-icon--size-7`为旧图标尺寸比例：`1`–`4`为各尺寸按钮图标（1/3、1/2、1 和 2）尺寸（电脑端分别为 16、20、24、28 px），其余尺寸在手机端步长减半。这些编号默认有效至 2027-01-01。

:::example {id="components/icons/sizes" label="图标尺寸按旧标尺"}
:::

新的尺寸为控件系列的阶梯。通过区域或 `data-sf-icon-scale="ladder"` 的属性 `<html>` 来设置：`sf-icon--size-1/3`、`1/2`、`1`、`2` 和 `3` 分别对应 16、20、24、28 和 36 px，而在手机端和紧凑区域中，每个阶梯减小 2 px（即 12、16、20、24、28），不出现相同尺寸的两个阶梯。图标视觉尺寸跟随该尺寸。

:::example {id="components/icons/ladder" label="尺寸系列"}
:::

文本行中的图标位于行中央且不会拉伸整行。图标与文本标签之间间距为 12 px（`gap-1/2`；在手机端及紧凑区域为 8 px），图标在文本内距单词为 4 px。

### 颜色

图标通过颜色工具进行着色：`color-on-surface`为主色，`color-on-surface-variant`为次要色，`color-primary`为强调色，`color-success`、`color-warning` 和 `color-error`为状态色。

:::example {id="components/icons/color" label="图标颜色"}
:::

### 旋转

`sf-icon--rotate-315` · [参考](#类名)

`sf-icon--rotate-45` … `sf-icon--rotate-315` 绕中心顺时针旋转符号 45°：任一箭头代表任意方向。

:::example {id="components/icons/rotation" label="图标旋转"}
:::

## 无障碍

- 在文本旁隐藏图标：`aria-hidden="true"`。
- 带有显著图标且无标签的图标获得 `role="img"` 和短的 `aria-label`；位于按钮内的图标保持隐藏，名称则由按钮提供。
- 状态不应仅通过图标颜色来传达：需要伴随文字说明或无障碍名称。
- 在邮件页面中，从右到左时，Framework 会自动反转方向指示符——箭头、V形符号、“发送”、“取消”。图标上的属性 `data-mirror="off"`、`"on"` 或 `"auto"` 会更改此规则。
- 在深色主题中，图标会略微变细（GRAD 轴为 -25），以免在深色背景上显得亮线过粗。

## JavaScript

图标由 Loader 加载：它会在页面上查找图标，并仅请求服务中包含所需符号的字体。每个请求都会返回一个包含到当前为止已找到所有图标的字体，因此，随着数据一同出现的图标——如树形节点图标、来自服务器的菜单项——将在第二次请求中加载。页面稍后绘制的图标会预先声明，它们将被包含在第一次请求中：

```html
<script>
  window.SF_BOOT_CONFIG = {
    icons: {preload: ['article', 'library_books', {icon: 'star', filled: true}]},
  };
</script>
```

记录为图标或对象的名称 `{icon, weight, filled, grade, opticalSize, type}`。组件在运行时识别图标，并将相同的记录传递给 `SF.Loader.preloadIcons([...])`。

在字体加载期间，页面根节点上会显示 `data-sf-icons="subset-pending"`，且图标不会被绘制；该属性和类 `sf-icon-loaded` 是 Loader 状态的表示，不会手动设置。

### 无图标服务

图标服务仅能加快加载速度，并非必需。四个设置可替代它；Loader 在启动时会读取它们，因此应在 `core.js` 之前设置：

```html
<script>
  window.sfPath = '/fw/';
  window.SF_BOOT_CONFIG = {icons: {enabled: false}};
</script>
```

- `icons.enabled = false`为无子集：既无查询，也无期待 `subset-pending`。图标样式表会加载自带的完整 Material Symbols 字体（`<sfPath>/component/icons/fonts/`），因此页面会从自身文件中绘制图标。此设置适用于无网络访问的应用程序；完整字体大小约为 409 KB。图标获取 `sf-icon-loaded` 并在字体加载完成后显示，因此连字文本（`error`，`upload_file`）不会闪烁。同样也会标记之后添加的图标以及 `<sf-icon>`。
- `icons.subsetHost = 'https://icons.example.com'`为同一个机制针对其子服务的反向操作。
- `icons.fallbackFonts = {outlined, rounded, sharp}`（或 `icons.fallbackFontUrl` 对于单个字体）—— 如果完整字体不在 `<sfPath>/component/icons/fonts/` 中，应从何处获取？
- `icons.staticSubset = {icons: [...], weights, fill, grade, optical_size, type}`为已知组件包的图标列表：一次仅请求这些图标，而非页面搜索。请求仍会发送至服务端，因此是提速，而非无网络操作。

该交付物包含指向本地路径的字体：`component/icons/fonts/MaterialSymbols-Outlined.woff2` 和两个用于字形的 OTF 文件 `rounded` 以及 `sharp`。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-icon` |
| 组成部分 | `sf-icon-bold`, `sf-icon-extra-light`, `sf-icon-filled`, `sf-icon-light`, `sf-icon-loaded`, `sf-icon-medium`, `sf-icon-regular`, `sf-icon-rounded`, `sf-icon-semi-bold`, `sf-icon-shape`, `sf-icon-solid`, `sf-icon-thin` |
| 修饰类 | `sf-icon--filled`, `sf-icon--rotate-135`, `sf-icon--rotate-180`, `sf-icon--rotate-225`, `sf-icon--rotate-270`, `sf-icon--rotate-315`, `sf-icon--rotate-90`, `sf-icon--rounded`, `sf-icon--sharp`, `sf-icon--weight-bold`, `sf-icon--weight-extra-light`, `sf-icon--weight-light`, `sf-icon--weight-medium`, `sf-icon--weight-regular`, `sf-icon--weight-semi-bold`, `sf-icon--weight-thin` |
| 尺寸 | `sf-icon--size-1`, `sf-icon--size-1/2`, `sf-icon--size-1/3`, `sf-icon--size-1/4`, `sf-icon--size-2`, `sf-icon--size-3`, `sf-icon--size-4`, `sf-icon--size-5`, `sf-icon--size-6`, `sf-icon--size-7` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-icon`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-icon-color` | 符号的颜色在周围组件未指定时确定（按钮、字段和菜单通过其图标指定颜色）；否则 `currentColor`。 | `currentColor` |
| `--sf-icon-glyph-size` | 字体大小、字符的宽度和高度一起。 | `var(--sf-icon-size-3)`；取决于尺寸。 |
| `--sf-icon-weight` | 字体粗细轴（wght），范围从 100 到 700。 | `var(--sf-weight--regular)`；取决于 weight |
| `--sf-icon-fill` | 填充描边（FILL）：0：轮廓，1：填充。 | `0`；取决于 filled |
| `--sf-icon-line-height` | 字符块。 | `1` |

```css
.sf-icon {
  --sf-icon-color: currentColor;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-icon`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-icon--fill` | `0` | `font-variation-settings` |
| `--sf-icon--font-family` | 未指定，由修饰类设置，例如 `:root[data-sf-icons=subset-pending] .sf-icon`：`"Material Symbols Outlined Subset"` | `font-family` |
| `--sf-icon--font-size` | 未指定，由修饰类设置，例如 `.sf-icon--size-1/4`：`var(--sf-icon-size-1/4)` | `font-size`, `width`, `inline-size` |
| `--sf-icon--grade` | 未指定，由修饰类设置，例如 `.theme-dark`：`-25` | `font-variation-settings` |
| `--sf-icon--height` | 未指定，由修饰类设置，例如 `.sf-icon--size-1/4`：`var(--sf-icon-size-1/4)` | `height`, `vertical-align` |
| `--sf-icon--ladder-1` | 未指定，由修饰类设置，例如 `[data-sf-icon-scale=ladder]`：`var(--sf-c0)` | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--ladder-2` | 未指定，由修饰类设置，例如 `[data-sf-icon-scale=ladder]`：`var(--sf-c2)` | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--ladder-3` | 未指定，由修饰类设置，例如 `[data-sf-icon-scale=ladder]`：`var(--sf-c4)` | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--line-height` | `1` | `line-height` |
| `--sf-icon--optical-size` | 未指定，由修饰类设置，例如 `.sf-icon--size-1/4`：`20` | `font-variation-settings` |
| `--sf-icon--text-middle` | 未指定，由修饰类设置，例如 `:where(:has(> .sf-icon))`：`var(--sf-text--middle)` | `vertical-align` |
| `--sf-icon--weight` | 未指定，由修饰类设置，例如 `.sf-icon--weight-thin`：`var(--sf-weight--thin)` | `font-weight` |
| `--sf-icon--width` | 未指定，由修饰类设置，例如 `.sf-icon--size-1/4`：`var(--sf-icon-size-1/4)` | `width` |

## 另请参阅

- [强调图标](/zh-hans/components/content/featured-icon/)
- [图标按钮](/zh-hans/components/actions/icon-buttons/)
- [图标为智能组件](/zh-hans/smart/content/icons/)
