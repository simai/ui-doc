---
title: "工具类生效条件"
description: "通过视口宽度、元素状态或容器宽度指定工具类何时生效。"
---

# 工具类生效条件

条件决定工具类**何时**生效。条件可以取决于视口宽度、元素状态或容器宽度。将条件写在类名前，两者之间用冒号分隔。没有条件的类在所有宽度和状态下均生效，除非被其他规则覆盖。

## 视口断点

响应式条件在视口宽度**达到或超过**指定值时生效。先为窄屏编写无条件的基础类，再为较宽屏幕添加条件类，这就是移动优先布局。

| 条件 | 最小宽度 | 尺寸等级 | 常见视口 |
|:---|---:|:---|:---|
| 无 | 0 | — | 手机，基础布局 |
| `sm:` | 32rem | `--sf-g6` | 大屏手机或窄窗口 |
| `md:` | 44rem | `--sf-h1` | 平板电脑 |
| `lg:` | 60rem | `--sf-h5` | 笔记本或桌面显示器 |
| `xl:` | 72rem | `--sf-h8` | 宽屏桌面显示器 |
| `xxl:` | 80rem | `--sf-i0` | 超宽屏 |

断点取自[尺寸等级](/zh-hans/guide/size-and-type/scales/)，单位为 `rem`，因此会随用户在浏览器中设置的字号变化。`--sf-breakpoint-sm` 至 `--sf-breakpoint-xxl` 引用同一组等级，可用于需要对齐断点的宽度。自行编写 CSS 媒体查询时，直接填写表中的数值，因为媒体查询无法读取这些变量。

```html
<div class="flex flex-col md:flex-row gap-2 lg:gap-4">
  <aside class="w-full md:w-1/3">…</aside>
  <main class="w-full md:w-2/3">…</main>
</div>
```

小于 `md` 时，两个区块纵向排列；达到 `md` 时改为横排；达到 `lg` 时加大间距。

使用断点时请注意：

- 条件只适用于所在的类名。一个类上的 `md:` 不会影响相邻的类。
- 规则按基础、`sm`、`md`、`lg`、`xl`、`xxl` 的顺序加载。较宽断点生效时会覆盖较窄断点，与名称在 `class` 属性中的顺序无关。
- 显示方式、布局、尺寸、间距、对齐和定位支持响应式变体。文字颜色与背景色没有视口宽度变体。各工具类支持哪些条件，见[参考页中的条件说明](#参考页中的条件说明)。

## 移动模式与桌面模式

除五个断点之外，框架还有两种尺寸模式。视口小于 60rem 时采用**移动模式**，从 60rem（即 `lg` 断点）起采用**桌面模式**。模式改变的是**令牌值**：桌面上的间距、字号和控件高度更大。类名没有 `mobile:` 或 `desktop:` 前缀。

同样的 `p-2 gap-1 text-3` 在手机上紧凑，在桌面上宽松。要改变**结构**，例如将纵排改为横排或显示先前隐藏的元素，请使用宽度条件。尺寸如何自动调整，见[自适应尺寸](/zh-hans/guide/size-and-type/adaptive-sizing/)。

## 元素状态

使用状态条件，可以让工具类只在元素处于相应状态时生效。

| 条件 | 生效时机 |
|:---|:---|
| `hover:` | 指针悬停在元素上方。 |
| `focus-visible:` | 元素获得键盘焦点。 |
| `focus:` | 元素获得焦点，包括鼠标点击后获得焦点。 |
| `active:` | 正在按下元素。 |

```html
<button class="bg-primary color-on-primary hover:bg-primary active:bg-primary
               focus-visible:ring-2 focus-visible:ring-primary">
  保存
</button>
```

`bg-primary hover:bg-primary` 中的两个类作用不同。带状态的背景工具类使用该颜色角色的**状态令牌**：`hover:bg-primary` 使用 `var(--sf-primary-hover)`，`active:bg-primary` 使用 `var(--sf-primary-active)`。悬停和按下时的颜色由主题提供。文字和边框颜色在这些状态下仍使用原有令牌：`hover:color-primary` 使用 `var(--sf-primary)`，`hover:border-primary` 使用 `var(--sf-primary-outline)`。

支持状态变体的家族包括文字、背景与边框颜色、SVG 填充与描边、阴影、不透明度、滤镜、变换、字重、轮廓和焦点环。有些只支持 `hover:`，另一些还支持 `focus:`、`focus-visible:` 和 `active:`。间距、尺寸与布局没有状态变体，因此悬停不会改变元素尺寸或推开相邻元素。

**焦点指示器请使用 `focus-visible:`。** 框架组件在键盘操作时显示焦点环。`focus:` 在鼠标点击后也会生效。焦点环和轮廓可使用 `focus-visible:ring-2`、`focus-visible:outline-primary` 等类。详见[焦点](/zh-hans/guide/size-and-type/focus/)。

请确保触摸屏用户无须悬停也能获取重要信息。用颜色表示状态时，同时提供文字、形状或图标。

## 容器宽度

视口断点衡量的是**窗口宽度**。同一区块可能放在宽阔的主区域，也可能放在狭窄的侧栏。使用**容器宽度**条件，区块就能根据实际可用空间调整布局。

在容器上添加 `query-container`，其后代元素即可使用 `cq-sm:`、`cq-md:`、`cq-lg:` 和 `cq-xl:`。阈值分别对应 `sm`、`md`、`lg`、`xl`，但测量对象是容器。

```html
<section class="query-container">
  <div class="flex flex-col cq-md:flex-row gap-2">…</div>
</section>
```

容器嵌套时可以按名称指定测量对象。例如，声明 `query-container/sidebar` 后，`cq-md/sidebar:flex-row` 将使用最近的名为 `sidebar` 的容器。目前框架约定支持的名称只有 `sidebar`。

容器条件可用于显示方式、弹性布局方向及换行、间距、网格列数、`justify-*` 和 `items-cross-*`。标记中写作 `cq-sm:justify-between`，Loader 会映射到样式表中的 `cq-sm:content-main-between`。这些工具类让区块适应它所占的空间。

相邻面板允许调整宽度时，容器查询也适用，例如带[拖动调整宽度的手柄](/zh-hans/smart/overlays/resizer/)的菜单。拖动面板不会改变视口宽度，因此 `md:` 无法察觉内容空间变窄。将内容区域本身设为容器（`<main class="query-container">`），并在内部使用 `cq-*` 条件。

## 参考页中的条件说明

各工具类参考页会在类名表下方的**条件**一行列出该家族支持的条件：

```text
条件：视口宽度：sm:, md:, lg:, xl:, xxl:；状态：无。示例：sm:svg-1/4.
条件：视口宽度：无；状态：active:, hover:。示例：active:bg-surface-container.
```

- **视口宽度**列出支持的[视口断点](#视口断点)。若列出从 `sm:` 到 `xxl:`，即可使用 `md:p-2`、`xl:hidden` 等形式。“无”表示该类适用于所有宽度，没有 `md:bg-primary` 之类的响应式变体。
- **状态**列出支持的[元素状态](#元素状态)。若只列出 `hover:`，该家族就没有 `focus:` 或 `active:` 变体。
- **示例**展示为该家族的类添加受支持条件的写法。

[容器查询参考页](/zh-hans/utilities/layout/query-layout/)的条件说明列出容器宽度条件 `cq-sm:` 至 `cq-xl:`，以及带名称的 `/sidebar` 变体，详见[容器宽度](#容器宽度)。

未列出的条件在样式表中没有对应的类，Loader 找不到匹配模块，类也不会生效。详见[精确匹配](/zh-hans/guide/utilities/loading/#精确匹配)。

## 每个类使用一个条件

每个类只接受一个条件。Loader 无法识别 `md:hover:bg-primary` 或 `cq-sm:hover:flex-row` 等组合。若悬停样式只应在宽屏上生效，请使用组件或项目 CSS。详见[工具类与组件](/zh-hans/guide/utilities/utilities-and-components/#何时使用工具类或组件)。

## 主题与书写方向

主题和书写方向都无须添加条件前缀。

**主题。** 在页面根元素或容器上设置 `theme-light` 或 `theme-dark`，内部的颜色角色就会自动切换。同一个 `bg-surface-container` 可用于两种主题，没有 `dark:bg-…` 变体。详见[主题](/zh-hans/guide/colour/themes/#主题)。

**书写方向。** 边和对齐方式使用逻辑名称（`inline-start`、`inline-end`、`start`、`end`）。在文档或容器上设置 `dir` 后，同一组类会自动镜像。构建时会为旧浏览器添加遵循 `dir` 的物理方向回退规则，无须 `rtl:…` 前缀。

若确实需要指向屏幕的某一物理边，例如处理坐标或拖动手势，请使用项目 CSS。

**另请参阅：** [主题](/zh-hans/guide/colour/themes/#主题)、[自适应尺寸](/zh-hans/guide/size-and-type/adaptive-sizing/)、[焦点](/zh-hans/guide/size-and-type/focus/)和[工具类与组件](/zh-hans/guide/utilities/utilities-and-components/#何时使用工具类或组件)。
