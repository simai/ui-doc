---
title: "容器"
description: "根据视口断点限定页面内容宽度，并设置水平内边距。"
---

# 容器

`container` 将元素扩展到可用宽度，按当前视口断点限制最大宽度，并在两侧添加内边距。适用于页面主栏、页头和页脚：宽屏时内容不会过度拉伸，窄屏时也不会贴住边缘。

## 示例

### 容器与居中

虚线表示可用宽度，浅色区域是含内边距的容器，深色区域是内容。调整视口宽度可观察各断点的最大宽度和内边距。容器默认靠行首对齐，添加 `m-inline-auto` 后才会居中。

:::example {id="utilities/layout/container" label="container 和 m-inline-auto"}
:::

### 从指定视口宽度启用容器

宽度前缀从指定断点起生效。调整视口：小于 `md` 时元素没有内边距或最大宽度限制，从 `md` 起成为容器。

:::example {id="utilities/layout/container-responsive" label="md:container"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `container` | `width: 100%; padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-1))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-1))); 从视口宽度 sm: width: 100%; max-width: var(--sf-breakpoint-sm); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-2))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-2))); 从视口宽度 md: width: 100%; max-width: var(--sf-breakpoint-md); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-3))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-3))); 从视口宽度 lg: width: 100%; max-width: var(--sf-breakpoint-lg); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-4))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-4))); 从视口宽度 xl: width: 100%; max-width: var(--sf-breakpoint-xl); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-5))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-5))); 从视口宽度 xxl: width: 100%; max-width: var(--sf-breakpoint-xxl); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-6))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-6)))` | — |
| `container-flush` | `--sf-container--inset: 0px` | — |
| `container-breakout` | `width: auto; max-width: none; margin-inline-start: calc(50% - var(--sf-container-breakout-page, var(--sf-container-breakout--page, 100vw)) / 2); margin-inline-end: calc(50% - var(--sf-container-breakout-page, var(--sf-container-breakout--page, 100vw)) / 2); html:has(.container-breakout) { container-type: inline-size }; html:has(.container-breakout) body { --sf-container-breakout--page: 100cqi }` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:container`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响引用它的类、组件及主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-container-gutter` | 由主题设置 |
| `--sf-space-1` | `var(--sf-b2); 从视口宽度 lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); 从视口宽度 lg: var(--sf-c0)` |
| `--sf-breakpoint-sm` | `从视口宽度 sm: var(--sf-g6)` |
| `--sf-space-3` | `var(--sf-b6); 从视口宽度 lg: var(--sf-c2)` |
| `--sf-breakpoint-md` | `从视口宽度 md: var(--sf-h1)` |
| `--sf-space-4` | `var(--sf-c2); 从视口宽度 lg: var(--sf-c6)` |
| `--sf-breakpoint-lg` | `从视口宽度 lg: var(--sf-h5)` |
| `--sf-space-5` | `var(--sf-c6); 从视口宽度 lg: var(--sf-d0)` |
| `--sf-breakpoint-xl` | `从视口宽度 xl: var(--sf-h8)` |
| `--sf-space-6` | `var(--sf-c6); 从视口宽度 lg: var(--sf-d2)` |
| `--sf-breakpoint-xxl` | `从视口宽度 xxl: var(--sf-i0)` |
| `--sf-container-breakout-page` | 由主题设置 |

## 用法

### 容器断点

`container` 始终使用 `width: 100%`，不会超过父元素宽度。其余设置由视口断点决定：

| 视口宽度 | 最大宽度 | 行首和行尾内边距 |
|:---|:---|:---|
| 小于 `sm` | 无 | `--sf-space-1` |
| 从 `sm` 起 | `--sf-breakpoint-sm` | `--sf-space-2` |
| 从 `md` 起 | `--sf-breakpoint-md` | `--sf-space-3` |
| 从 `lg` 起 | `--sf-breakpoint-lg` | `--sf-space-4` |
| 从 `xl` 起 | `--sf-breakpoint-xl` | `--sf-space-5` |
| 从 `xxl` 起 | `--sf-breakpoint-xxl` | `--sf-space-6` |

浏览器使用默认字号时，每级最大宽度不小于该断点的起始宽度。因此，刚进入断点时容器仍占满宽度，直到视口超过最大宽度才停止增长。

### 居中

容器不设置外边距。添加 `m-inline-auto` 即可居中：

```html
<main class="container m-inline-auto">
  <!-- 页面内容 -->
</main>
```

### 带视口宽度前缀的容器

`sm:container` … `xxl:container` 只从指定视口宽度起启用容器，并固定使用该级的最大宽度和内边距。此后不再跟随其他断点：例如，`md:container` 在 `xl` 仍使用 `--sf-breakpoint-md`。适用于窄屏时需贴边显示的块，如全屏图库。

```html
<section class="md:container m-inline-auto">
  <!-- 小于 md 时占满宽度 -->
</section>
```

### 自定义内边距

可在项目主题或共同祖先上设置 `--sf-container-gutter`，以统一全站容器内边距。包括带视口前缀的容器在内，所有容器都会使用它，使页头、正文和页脚对齐。未设置时，内边距按上表随断点变化。

```css
:root {
  --sf-container-gutter: var(--sf-space-4);
}
```

此变量默认在所有视口宽度下使用同一个值。若需要内边距随屏幕增大，请在各断点分别设置，或使用默认值。

### 嵌套容器

若外层容器已提供边缘留白，可为内层容器添加 `container-flush`，避免在内容块或通栏中重复留白。该类只移除当前容器的内边距，不影响更深层容器。

```html
<main class="container m-inline-auto">
  <section class="bg-surface-container">
    <div class="container container-flush m-inline-auto">
      <!-- 块内容与页面其余部分对齐 -->
    </div>
  </section>
</main>
```

### 自定义最大宽度

要为宽屏上的容器设置其他最大宽度，请在其祖先上添加 [`max-container-{1–8}`](/zh-hans/utilities/layout/max-container/)。

## 限制

- 容器使用逻辑内边距，在从右到左的布局中也会应用于行首和行尾。
- `container` 设置 `max-width` 和内边距。同一元素上的其他宽度或内边距类可能覆盖它们。
- 容器断点取决于窗口宽度。若要按组件所在区域的宽度调整布局，请使用[容器查询](/zh-hans/utilities/layout/query-container/)。

## 相关内容

- [容器最大宽度](/zh-hans/utilities/layout/max-container/)
- [容器查询](/zh-hans/utilities/layout/query-container/)
- [外边距](/zh-hans/utilities/indents/margin/)
