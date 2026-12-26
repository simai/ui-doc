---
title: "布局"
description: "直接在标记中使用布局工具类，将元素排成行、列或网格。"
---

# 布局

本节介绍如何在标记中使用弹性布局、网格和页面容器，设置元素间距并控制可见性。

## 在标记中排列组件的各部分

**组件 CSS 设置各部分的样式，布局工具类决定它们的位置。** 组件提供颜色、尺寸、边框和圆角。要在弹性容器中排列这些部分，请将工具类添加到标记中。

同一部分可以出现在不同组合中。组件定义其外观，编写页面的人决定如何排列。

缺少类名不会报错。但如果缺少容器类或对齐类，各部分可能挤在角落里。

```html
<span class="sf-radio-button-box flex">…</span>
<span class="sf-radio-button-box flex content-main-center items-cross-center">…</span>
```

第一行中，单选按钮的圆点位于圆环的一角。第二行添加对齐类后，圆点居中。

智能组件会生成自己的标记，详见[标记与模板](/zh-hans/guide/smart-components/markup/)。在自行编写标记的地方，例如项目模板、示例和页面中，请检查布局类。

**源码中的提示。** 组件 CSS 规则上方的 `utility-hint` 注释列出设计所需的工具类。默认值如 `flex-row`、`flex-nowrap` 和 `justify-start` 可以省略；`flex` 本身，以及启用纵向排列、换行或非起点对齐的类则需要写明。提示中的 `.items-center` 表示交叉轴居中。组件标记中请参照参考示例，使用 `items-cross-center`。`items-center` 实际会通过 `place-items: center` 同时设置两个轴。

```css
/* utility-hint: display/flex (.flex) flex-direction/row (.flex-row)
   flex-wrap/nowrap (.flex-nowrap) justify-content/center (.justify-center)
   align-items/center (.items-center) */
.sf-radio-button .sf-radio-button-box { … }
```

**检查渲染后的页面。** 布局值可能来自工具类、项目 CSS、内联样式或组件修饰符，发行包的 CSS 还嵌套使用 `@supports`、`@layer` 和 `:where()`。最终值由浏览器计算。可以加载文档中提供的脚本进行检查：

```html
<script src="/zh-Hans/assets/tools/layout-check.js"></script>
```

也可以将文件内容粘贴到浏览器控制台。检查器在控制台输出表格，`sfLayoutCheck()` 将结果作为数组返回。传入根元素即可只检查页面的一部分。脚本不会修改最终页面或发送数据，仅供开发使用，请勿加入生产构建。

检查器可从渲染结果中识别两种情况：

- 元素是容器，但对齐方式仍为默认值，缺少设计所需的对齐设置。
- 元素有 `gap`，但自身不是布局容器，因此各部分之间没有相应间距。

组件修饰符也可以提供预期布局。例如，`sf-menu--horizontal` 将菜单项横向排列。检查器会临时移除某一部分的修饰符，观察计算值是否变化；如果变化，该值便来自修饰符。页面还可能通过 `text-align`、间距或父级网格实现预期布局。检查器会跳过隐藏元素和没有子元素的标签。

## 弹性布局的行与列

使用弹性容器，沿一条轴排列元素。

| 任务 | 工具类 |
|:---|:---|
| 启用弹性布局 | `flex`、`inline-flex` |
| 设置方向 | `flex-row`、`flex-col`、`flex-row-reverse`、`flex-col-reverse` |
| 设置换行 | `flex-wrap`、`flex-nowrap`、`flex-wrap-reverse` |
| 设置子项间距 | `gap-*`、`gap-x-*`、`gap-y-*` |
| 沿主轴对齐 | `justify-start`、`justify-center`、`justify-between` 等 |
| 沿交叉轴对齐 | `items-cross-start`、`items-cross-center`、`items-cross-stretch` 等 |
| 同时沿两个轴对齐 | `center-center`、`start-center`、`end-end` 等 |
| 设置子项的尺寸变化方式 | `flex-1`、`flex-none`、`grow`、`shrink-none`、`basis-1/3` |
| 单独对齐一个子项 | `self-cross-center`、`self-main-end` |

```html
<div class="flex items-cross-center content-main-between gap-1">
  <span>标题</span>
  <button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
    <span class="sf-button-text-container">操作</span>
  </button>
</div>
```

**主轴与交叉轴。** 主轴（`main`）沿子项排列方向延伸，交叉轴（`cross`）与其垂直。`flex-col` 的主轴是纵向的，因此 `justify-center` 会使子项垂直居中。`items-cross-*` 和 `self-cross-*` 的名称明确指向交叉轴。

使用 `justify-*` 工具类设置主轴对齐方式。

`center-center` 等双轴简写按“主轴、交叉轴”的顺序读取。例如，`start-center` 表示在主轴起点排列，并沿交叉轴居中。

## 网格

元素需要在两个轴上对齐时，使用网格。

| 任务 | 工具类 |
|:---|:---|
| 启用网格 | `grid`、`inline-grid` |
| 设置列数 | `grid-col-1` 至 `grid-col-12`、`grid-col-none`、`grid-col-subgrid` |
| 放置子项 | `col-span-2`、`col-span-full`、`col-start-3`、`row-span-2` |
| 设置自动轨道及排列方向 | `auto-cols-fr`、`auto-rows-min`、`grid-flow-*` |
| 设置间距 | `gap-*`、`col-gap-*`、`row-gap-*` |

`grid-col-3` 通过 `repeat(3, minmax(0, 1fr))` 创建三个等宽列。内容不会迫使某一列超出其应占宽度。`subgrid` 可让嵌套网格与父网格的列对齐。

```html
<ul class="grid grid-col-1 md:grid-col-2 lg:grid-col-3 gap-3">
  <li>…</li>
  <li class="md:col-span-2">…</li>
</ul>
```

## 页面容器

`container` 占满可用宽度，并自带两侧内边距。随断点增大，它的最大宽度和两侧内边距逐级增大。用它包裹页面主体；容器本身不设置外边距，若要居中，请添加 `m-inline-auto`。

`sm:container`、`md:container` 等类在指定断点以下占满可用宽度。达到断点时，宽度上限固定为该断点对应的等级，之后即使屏幕继续变宽也保持这一上限。

在桌面模式下，祖先元素上的 `max-container-1` 至 `max-container-8` 可以限制其内部所有 `container` 的宽度。上限取自 `--sf-h5` 至 `--sf-i4`，因此只需给外层元素添加一个类，就能控制整个分区的内容宽度。

```html
<body class="max-container-3">
  <main class="container m-inline-auto">…</main>
</body>
```

有关带页眉、侧栏和内容区域的完整页面，请参阅[布局与组合](/zh-hans/guide/layouts/)和[页面区域](/zh-hans/guide/layouts/building/slots/#页面区域)。布局工具类是这些结构的基础。

### 示例：页眉、主视觉区与卡片

简单页面可直接使用工具类与现有组件构建，无须组合文档：

```html
<header class="border-bottom-1 border-outline-variant">
  <div class="container m-inline-auto p-y-2 flex flex-wrap items-cross-center content-main-between gap-2">
    <a href="/">项目名称</a>
    <nav aria-label="主菜单">
      <ul class="list-none m-0 p-0 flex flex-wrap gap-2">
        <li><a href="/catalog/">目录</a></li>
        <li><a href="/contacts/">联系我们</a></li>
      </ul>
    </nav>
  </div>
</header>

<main class="container m-inline-auto flex flex-col gap-4 p-y-4">
  <section class="flex flex-col gap-2 md:w-2/3">
    <h1 class="sf-h-1 m-0">主标题</h1>
    <p class="sf-body-large m-0 color-on-surface-variant">用一句话说明访客可以获得什么。</p>
    <a href="/start/" class="sf-button sf-button--default sf-button--primary sf-button--size-2 self-cross-start">
      <span class="sf-button-text-container">开始使用</span>
    </a>
  </section>

  <ul class="list-none m-0 p-0 grid grid-col-1 md:grid-col-2 lg:grid-col-3 gap-3">
    <li class="p-2 radius-surface bg-surface-container flex flex-col gap-1">
      <h2 class="sf-h-4 m-0">第一张卡片</h2>
      <p class="m-0 color-on-surface-variant">简短说明。</p>
    </li>
    <!-- 其余卡片 -->
  </ul>
</main>
```

居中的容器包住页面内容。窄屏上，页眉中的菜单可换行。达到 `md` 时，主视觉区占可用宽度的三分之二。卡片网格在手机上为一列，从 `md` 起为两列，从 `lg` 起为三列。内边距和间距使用界面等级，因此在桌面上会自动增大。行动按钮通向另一页面，所以标记使用带按钮样式的链接。详见[组件无障碍](/zh-hans/guide/components/surfaces-and-accessibility/)。

若要在窄屏上将菜单折叠为按钮，需要交互行为。可以使用组件或项目脚本，例如将菜单放在[抽屉组件](/zh-hans/smart/overlays/drawer/)中。

## 用 `gap`、`space` 和外边距调整间距

根据间距应由哪个元素控制来选择工具类：

- **`gap-*`** 适用于弹性布局和网格。在容器上设置 `gap-*`、`gap-x-*` 或 `gap-y-*`，指定子项间距。
- **`space-x-*` 和 `space-y-*`** 适用于弹性布局和网格以外的普通文档流，给除第一个子元素之外的每个子元素添加外边距。
- **`m-*`** 用于给单个元素设置外边距，适合仅与该元素相关的间距。

## 可见性与打印

`hidden` 将元素从布局中移除。`invisible` 隐藏元素但保留它占据的空间。可以将显示工具类与断点组合，例如 `hidden lg:block` 只在桌面上显示元素。

`sr-only` 在视觉上隐藏元素，但仍允许屏幕阅读器读取；`not-sr-only` 恢复其可见性。打印时可使用 `print-hidden`、`print-block` 或 `print-flex`。

**另请参阅：** [组件结构](/zh-hans/guide/components/what-is/#组件结构-根-部件-修饰类与状态)、[标记与模板](/zh-hans/guide/smart-components/markup/)和[页面区域](/zh-hans/guide/layouts/building/slots/#页面区域)。
