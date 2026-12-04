---
title: "内容滑块"
description: "每次展示一张同级幻灯片，支持箭头、指示点和缩略图。"
profile: reference
---

# 内容滑块

:badge[sf-slider]{variant=outline scheme=on-surface size=1/2} :badge[2.2.0]{variant=outline scheme=on-surface size=1/2}

内容滑块依次展示图片、卡片或其他同等地位的滑块，通过箭头和点位进行翻页。适用于不需要一次性查看所有滑块的场景；普通列表或网格无法替代此组件。

基于类的内容滑块适合静态标记和服务器模板。[智能滑块](/zh-hans/smart/content/slider/) `<sf-slider>` 能自行生成相同的标记，并提供带缩略图的图库。轮播 `sf-carousel` 是该滑块的[旧名称](/zh-hans/components/overlays-media/carousel/)。仅当自定义轨道不适合使用内置箭头和指示点时，才需要直接调用[滑动引擎](/zh-hans/components/tools/swiper/)。

## 示例

:::example {id="components/slider/overview" label="带有箭头的滑块"}
:::

## 标记结构

上方示例展示了最小的布局。各部分嵌套关系为：`sf-slider` → `sf-slider-main swiper` → `swiper-wrapper` → `swiper-slide` → `sf-slider-slide`；旁边是 `sf-slider-controls`，配有箭头 `sf-slider-arrows` 和点号 `sf-slider-dots`。

- 该组件脚本通过 `.sf-slider` 查找滑块，并在组件 `swiper` 的[翻页引擎](/zh-hans/components/tools/swiper/)上构建它们。引擎需要类 `swiper`、`swiper-wrapper` 和 `swiper-slide`。
- 箭头使用图标按钮（`sf-icon-button`），需设置 `sf-slider-button-prev` 和 `sf-slider-button-next` 类，并提供各自的 `aria-label`。
- 指示点容器最初是空的 `sf-slider-dots ... sf-slider-pagination`。脚本会按幻灯片数量添加 `sf-slider-dots-dot` 按钮。
- 可使用鼠标、手指或手写笔拖动轨道。移动超过幻灯片宽度的 15% 或快速滑动时，松开后切到相邻幻灯片，否则轨道返回原位。垂直拖动可滚动页面；拖动结束不会触发下方链接。幻灯片中的字段仍保留自身的键盘操作。`data-swiper-allow-touch-move="false"` 禁用所有拖动，`data-swiper-simulate-touch="false"` 仅禁用鼠标拖动。
- 不可见的幻灯片会被脚本禁用（`inert`）：其内部的链接和按钮不会获得焦点。
- 缩略图 `sf-slider-thumbnail` 在横幅 `sf-slider-thumbnails` 中为作为按钮：每张图片的名称取自 `alt`，被标记的图片为 `aria-current`。横幅通过按 Tab 键、箭头键、Home 和 End 键进行翻页。预设的带有缩略图的画廊由 [智能滑块](/zh-hans/smart/content/slider/) 绘制。
- `data-ratio` (`16/9`, `4/3`, `3/2`, `1/1`, `21/9`) 保持这一比例的幻灯片图片带状布局。
- 仅在提供 `sf-slider-rotation` 暂停按钮时，`data-autoplay` 才会自动播放。没有该按钮时，滑块不会自行切换。焦点位于滑块内时自动播放暂停；启用“减少动态效果”时，自动播放不会启动。按钮文字由 `data-pause-label` 和 `data-play-label` 设置。

## 变体

### 导航状态

`sf-slider--content` · [参考](#类名)

默认将箭头和指示点叠加在幻灯片上，适用于图片等媒体内容。`sf-slider--content` 将它们排列在幻灯片下方的一行，并让幻灯片使用内容本身的高度，适合含文字和操作按钮的卡片。下一张卡片的边缘会部分露出：未用 `data-slides-per-view` 指定数量时，通常显示 1.15 张，宽度达到 `sm` 后显示 2.2 张。

:::example {id="components/slider/content" label="导航状态"}
:::

### 箭头

`sf-slider-arrows`、`sf-slider-arrows--plate`、`sf-slider-arrows--light`、`sf-slider-arrows--dark` · [参考](#类名)

不使用修饰类时，`sf-slider-arrows` 显示无背景的低强调度箭头，适合页面背景上的卡片。`sf-slider-arrows--plate` 为每个箭头添加带阴影的浮层背景，使它在各种图片上保持清晰。`sf-slider-arrows--light` 在两种主题中均显示浅色圆形背景和深色箭头，悬停及按下样式叠加在背景之上。`sf-slider-arrows--dark` 显示深色圆形背景。

:::example {id="components/slider/arrows" label="箭头"}
:::

### 点和计数器

`sf-slider-dots--plate`、`sf-slider-dots--bare` · [参考](#类名)

所有尺寸的指示点均为 8 像素；当前点为 24 × 8 像素的主色横条。`sf-slider-dots--plate` 将指示点置于图片上的背景块中，`sf-slider-dots--bare` 将其排列在卡片下方的行首。整组指示点只占一个 Tab 停靠点，可用方向键、Home 和 End 在幻灯片之间移动。幻灯片达到八张时，采用“2 / 12”形式的计数器（`sf-slider-dots--count`）取代指示点。

:::example {id="components/slider/dots" label="板上和卡片下的点"}
:::

### 图像内部的位置

`data-indicator="inside"` • [内容滑块](/zh-hans/smart/content/slider/)

对于图片滑块和首屏滑块，在区块上设置 `data-indicator="inside"` 可将指示点（`sf-slider-dots--bare`）和暂停按钮叠加在图片下方，距图像底边 `--sf-slider-dots-offset-block`（默认 `--sf-space-2`），不加背景或遮罩。指示点和按钮位于同一水平线上，“2 / 12”计数器位于行末一角。省略属性时，这些控件显示在图片下方。卡片滑块（`sf-slider--content`）和带缩略图的滑块始终将控件放在图片下方。

指示点颜色由滑块自动选择。每次切换幻灯片、图片加载或尺寸改变时，组件会测量指示点下方的图像条带，在浅色 `--sf-on-surface-media` 和深色 `--sf-surface-media-active` 中选择对比度较高的一种。若无法测量（如不支持 CORS 的外站图片、视频或背景图），或该区域颜色过于复杂，则使用浅色指示点和 1 像素深色描边。`data-indicator-ink="light"`、`"dark"` 或 `"outline"` 可直接指定颜色；变量 `--sf-slider-indicator-ink` 的优先级最高。

[内容滑块](/zh-hans/smart/content/slider/)通过 `indicator="inside"` 和 `indicator-ink` 属性设置相同行为，示例采用这种方式。

:::example {id="components/slider/inside" label="图片表面的点"}
:::

### 重复

默认情况下，滑块会在第一个和最后一个幻灯片处停止。`data-loop="true"` 实现了带状结构的闭环——仅在开始和结束没有明确意义的位置。

:::example {id="components/slider/loop" label="带有边框和圆形的滑块"}
:::

### 自动滚动、比例和计数器

带 `data-autoplay` 的滑块只有在 `sf-slider-rotation-place` 中提供 `sf-slider-rotation` 暂停按钮时才会自动播放。按钮带背景，位于图片上方靠行末的一角。`data-ratio="16/9"` 为轨道设置宽高比，各幻灯片填满该区域。幻灯片达到八张时，指示点会替换为“2 / 12”形式的计数器。

:::example {id="components/slider/autoplay" label="八张 16:9 幻灯片，支持暂停"}
:::

## 状态

信号机和尖轨的状态由脚本根据带子的位置设置。组件悬停时会自行显示。

### 在边缘处

在第一个幻灯片上，“后退”箭头，最后一个幻灯片上则为“前进”箭头，获得类 `swiper-button-disabled` 并被淡化；在 `data-loop="true"` 边缘处无边框。当前幻灯片获得类 `active`。

:::example {id="components/slider/state-boundary" label="第一个幻灯片上的滑块"}
:::

### 焦点

按 Tab 键切换时，箭头和点会获得焦点环，依据 `:focus-visible`。示例中焦点由类 `focus-visible` 表示。

:::example {id="components/slider/state-focus" label="聚焦于箭头和点"}
:::

## 无障碍

- 射手需要清晰的`aria-label`：“上一幻灯片”、“下一幻灯片”。点位获得以页面语言命名的名称，如“跳转到第1页”，而当前点位为`aria-current="true"`。
- 滑块为一个区域（`role="region"`），描述为「轮播」，名称为：`aria-label` 或 `aria-labelledby` 页面，否则 `data-label`，否则「幻灯片」。
- 每个幻灯片为一组带有「幻灯片」描述和位置名称的组：「2 out of 5」。其他词语定义了 `data-slide-label`（`{n}`，`{count}`）和 `data-slide-roledescription`。
- 幻灯片中的顺序即阅读顺序。请不要将重要信息仅隐藏在幻灯片内部。
- 可见幻灯片保留在 Tab 顺序中，隐藏的幻灯片退出该顺序。
- 启用 `prefers-reduced-motion` 时，幻灯片切换不使用动画，并停用自动播放。
- 仅在可见的暂停按钮同时存在时启用自动滚动（`data-autoplay="true"`）：脚本会在焦点位于滑块内部或隐藏的选项卡时停止该按钮。按钮会更改其图标和名称：“停止滚动”和“启动滚动”。

## JavaScript

设置从 `data-*` 属性读取，或从 `sf-slider`，或从 `sf-slider-main`：

| 属性 | 作用 |
| :--- | :--- |
| `data-loop` | 循环播放 |
| `data-slides-per-view` | 一次可见的幻灯片数量（默认为 1） |
| `data-speed` | 以毫秒为单位的换页时长；默认值 `--sf-slider--duration` |
| `data-autoplay`, `data-autoplay-delay` | 自动轮播和幻灯片间的暂停时间（默认为 3000） |
| `data-swiper-keyboard="true"` | 键盘方向键在焦点位于面板内时翻页。 |
| `data-swiper-initial-slide` | 打开时的幻灯片编号，从零开始 |
| `data-swiper-options` | 引擎参数为 JSON 对象，例如 `breakpoints` |

`SF.Slider` 通过代码控制滑块；`root`为元素 `sf-slider`：

| 函数 | 行为 |
| :--- | :--- |
| `SF.Slider.bind(root)` | 连接滑块并返回 Swiper 实例 |
| `SF.Slider.refresh(root)` | 在更改幻灯片后重新计算滑块 |
| `SF.Slider.unbind(root)` | 关闭滑块 |

Swiper 引擎尚未加载时，`bind` 会返回 `null`；引擎加载后，脚本会自动初始化滑块。实例派发 `slideChange`、`transitionEnd`、`autoplayStart` 和 `autoplayStop` 事件，提供 `slideTo(index)`、`slideNext()` 和 `slidePrev()` 方法。示例会等待实例就绪，再根据 `slideChange` 事件显示当前幻灯片的说明。

:::example {id="components/slider/slide-change" label="幻灯片编号" preview=sandbox}
:::

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-slider` |
| 组成部分 | `sf-slider-arrows`, `sf-slider-arrows--dark`, `sf-slider-arrows--light`, `sf-slider-arrows--plate`, `sf-slider-button-next`, `sf-slider-button-prev`, `sf-slider-controls`, `sf-slider-dots`, `sf-slider-dots--bare`, `sf-slider-dots--clear`, `sf-slider-dots--count`, `sf-slider-dots--dark`, `sf-slider-dots--framed`, `sf-slider-dots--light`, `sf-slider-dots--plate`, `sf-slider-dots--primary`, `sf-slider-dots--size-1`, `sf-slider-dots--size-2`, `sf-slider-dots--timed`, `sf-slider-dots-current`, `sf-slider-dots-dot`, `sf-slider-dots-total`, `sf-slider-main`, `sf-slider-pagination`, `sf-slider-rotation-place`, `sf-slider-slide`, `sf-slider-thumbnail`, `sf-slider-thumbnails` |
| 修饰类 | `sf-slider--content` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-slider`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-slider-gap` | 幻灯片、控制按钮与缩略图之间的间距。 | `var(--sf-space-1)` |
| `--sf-slider-arrow-offset-inline` | 箭头相对于图片边界的偏移量 (--sf-space-2 从 component.slider 2.0.0 版本开始) | `var(--sf-space-2)` |
| `--sf-slider-dots-offset-block` | 指示器位置指针和暂停按钮在处于图片内部时（data-indicator="inside"，component.slider 2.2.0），抬升至图片底部边缘的距离是多少？图片下方该距离即为块的间距——--sf-slider-gap。 | `var(--sf-space-2)` |
| `--sf-slider-thumbnail-size` | 迷你图的边框。 | `var(--sf-d2)` |
| `--sf-slider-thumbnail-radius` | 迷你图的角。 | `var(--sf-radius--ui)` |
| `--sf-slider-indicator-ink` | 图片内指示器指针的颜色（data-indicator="inside"），手动设置；若未设置，则滑块测量图片并采用 --sf-on-surface-media 或 --sf-surface-media-active（component.slider 2.1.0）。 | `var(--sf-on-surface-media)`；取决于 indicator-ink，测得的图像 |

```css
.sf-slider {
  --sf-slider-thumbnail-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-slider`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-slider--duration` | `var(--sf-duration-normal)` | — |
| `--sf-slider--ratio` | 未指定，由修饰类设置，例如 `.sf-slider[data-ratio="16/9"]`：`16 / 9` | `aspect-ratio` |
| `--sf-slider--space-between` | `var(--sf-space-1/2)` | — |
| `--sf-slider-arrows--backdrop-filter` | 未指定，由修饰类设置，例如 `.sf-slider-arrows--light`：`var(--sf-ui-blur-medium)` | `backdrop-filter` |
| `--sf-slider-arrows--box-shadow` | 未指定，由修饰类设置，例如 `.sf-slider-arrows--light`：`var(--sf-shadow-raised)` | `box-shadow` |
| `--sf-slider-dots--backdrop-filter` | 未指定，由修饰类设置，例如 `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--clear.sf-slider-dots--framed.sf-slider-dots--dark`：`var(--sf-ui-blur-medium)` | `backdrop-filter` |
| `--sf-slider-dots--background-color` | 未指定，由修饰类设置，例如 `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`：`var(--sf-primary)` | `background-color` |
| `--sf-slider-dots--border-end-end-radius` | 未指定，由修饰类设置，例如 `.sf-slider-dots--framed`：`var(--sf-radius-3)` | `border-end-end-radius` |
| `--sf-slider-dots--border-end-start-radius` | 未指定，由修饰类设置，例如 `.sf-slider-dots--framed`：`var(--sf-radius-3)` | `border-end-start-radius` |
| `--sf-slider-dots--border-start-end-radius` | 未指定，由修饰类设置，例如 `.sf-slider-dots--framed`：`var(--sf-radius-3)` | `border-start-end-radius` |
| `--sf-slider-dots--border-start-start-radius` | 未指定，由修饰类设置，例如 `.sf-slider-dots--framed`：`var(--sf-radius-3)` | `border-start-start-radius` |
| `--sf-slider-dots--box-shadow` | 未指定，由修饰类设置，例如 `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--clear.sf-slider-dots--framed.sf-slider-dots--dark`：`var(--sf-shadow-raised)` | `box-shadow` |
| `--sf-slider-dots--fill-color` | 未指定，由修饰类设置，例如 `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails)) .sf-slider-dots--timed.sf-slider-dots--bare`：`var(--sf-slider-indicator-ink, var(--sf-slider-indicator--ink))` | `background-color` |
| `--sf-slider-dots--gap` | 未指定，由修饰类设置，例如 `.sf-slider-dots`：`var(--sf-space-1/3)` | `gap`, `width`, `outline` |
| `--sf-slider-dots--padding-bottom` | 未指定，由修饰类设置，例如 `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`：`var(--sf-ui-1--space-y)` | `padding-bottom` |
| `--sf-slider-dots--padding-inline-end` | 未指定，由修饰类设置，例如 `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`：`var(--sf-ui-1--space-y)` | `padding-inline-end` |
| `--sf-slider-dots--padding-inline-start` | 未指定，由修饰类设置，例如 `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`：`var(--sf-ui-1--space-y)` | `padding-inline-start` |
| `--sf-slider-dots--padding-top` | 未指定，由修饰类设置，例如 `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`：`var(--sf-ui-1--space-y)` | `padding-top` |
| `--sf-slider-dots-dot--active-color` | 未指定，由修饰类设置，例如 `.sf-slider-dots:is(.sf-slider-dots--plate, .sf-slider-dots--bare)`：`var(--sf-primary)` | `--sf-slider-dots-dot--background-color`, `--sf-slider-dots--fill-color`, `color` |
| `--sf-slider-dots-dot--active-width` | 未指定，由修饰类设置，例如 `.sf-slider-dots`：`var(--sf-c2)` | `width` |
| `--sf-slider-dots-dot--background-color` | 未指定，由修饰类设置，例如 `.sf-slider-dots .sf-slider-dots-dot`：`transparent` | `background-color` |
| `--sf-slider-dots-dot--border-end-end-radius` | 未指定，由修饰类设置，例如 `.sf-slider-dots .sf-slider-dots-dot`：`var(--sf-radius-circle)` | `border-end-end-radius` |
| `--sf-slider-dots-dot--border-end-start-radius` | 未指定，由修饰类设置，例如 `.sf-slider-dots .sf-slider-dots-dot`：`var(--sf-radius-circle)` | `border-end-start-radius` |
| `--sf-slider-dots-dot--border-start-end-radius` | 未指定，由修饰类设置，例如 `.sf-slider-dots .sf-slider-dots-dot`：`var(--sf-radius-circle)` | `border-start-end-radius` |
| `--sf-slider-dots-dot--border-start-start-radius` | 未指定，由修饰类设置，例如 `.sf-slider-dots .sf-slider-dots-dot`：`var(--sf-radius-circle)` | `border-start-start-radius` |
| `--sf-slider-dots-dot--color` | 未指定，由修饰类设置，例如 `.sf-slider-dots`：`var(--sf-on-surface)` | `--sf-slider-dots-dot--background-color`, `--sf-slider-dots--fill-color`, `--sf-slider-dots-dot--active-color`, `color` |
| `--sf-slider-dots-dot--height` | 未指定，由修饰类设置，例如 `.sf-slider-dots`：`var(--sf-a8)` | `padding-top`, `padding-bottom`, `height`, `inline-size` |
| `--sf-slider-dots-dot--target-size` | 未指定，由修饰类设置，例如 `.sf-slider-dots`：`var(--sf-ui-1/3--control-height)` | `padding-inline-start`, `padding-top`, `padding-inline-end`, `padding-bottom`, `height`, `margin-bottom`, `margin-block-end`, `min-height`, `min-block-size` |
| `--sf-slider-dots-dot--width` | 未指定，由修饰类设置，例如 `.sf-slider-dots`：`var(--sf-a8)` | `padding-inline-start`, `padding-inline-end`, `width` |
| `--sf-slider-indicator--dot-opacity` | 未指定，由修饰类设置，例如 `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`：`var(--sf-opacity-80)` | `opacity` |
| `--sf-slider-indicator--ink` | 未指定，由修饰类设置，例如 `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`：`var(--sf-slider-indicator--ink-light)` | `--sf-slider-dots-dot--color`, `--sf-slider-dots-dot--active-color`, `--sf-slider-dots--fill-color`, `--sf-slider-indicator--ring`, `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ink-dark` | 未指定，由修饰类设置，例如 `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`：`var(--sf-surface-media-active)` | `--sf-slider-indicator--ring`, `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ink-light` | 未指定，由修饰类设置，例如 `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`：`var(--sf-on-surface-media)` | `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ring` | 未指定，由修饰类设置，例如 `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`：`var(--sf-slider-indicator--ink-dark)` | `box-shadow`, `text-shadow` |
| `--sf-slider-thumbnails--space-between` | `var(--sf-space-1/2)` | — |

## 另请参阅

- [滑动引擎](/zh-hans/components/tools/swiper/)
- [智能滑块](/zh-hans/smart/content/slider/)
