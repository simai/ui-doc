---
title: "滑动引擎"
description: "使用按钮、键盘和拖动浏览幻灯片。滑块和图库使用同一滑动引擎。"
profile: reference
---

# 滑动引擎

Framework 的滑动引擎（Swiper）可通过按钮、键盘、拖动或脚本调用移动一组幻灯片。它是 Framework 的内置引擎，也是滑块的基础。项目自行定义幻灯片的样式和行为。需要现成的箭头、指示点和自动播放功能时，请使用[内容滑块](/zh-hans/components/overlays-media/slider/)。

## 示例

:::example {id="components/swiper/overview" label="幻灯片"}
:::

## 标记结构

最简标记见上方示例。嵌套关系为：根元素 `swiper` → 轨道 `swiper-wrapper` → 幻灯片 `swiper-slide`。

- `swiper` 按自身宽度裁切轨道；`swiper-wrapper` 将幻灯片排列为一行，并在切换时移动。默认情况下，每个 `swiper-slide` 占满根元素宽度。
- 普通 Framework 按钮即可充当翻页控件。可将它们放在页面任意位置，再通过参数传给引擎。没有可切换幻灯片时，按钮将获得 `disabled` 和 `swiper-button-disabled` 类，退出 Tab 顺序并呈现禁用样式。如果焦点原来在该按钮上，就会移到另一个按钮。
- 幻灯片之间的间距由 `spaceBetween` 参数指定，单位为像素。请勿使用幻灯片内边距模拟间距。
- 单独添加标记不会启用翻页。请为每个根元素显式调用 `new Swiper(root, options)`。

## 变体

### 可见幻灯片数量

`slidesPerView` 指定同时可见的幻灯片数量。使用小数（例如 2.2）可露出下一张的一部分。`breakpoints` 根据宽度切换参数，键表示最小宽度（以像素为单位）。默认按轨道自身宽度（`breakpointsBase: 'container'`）计算断点，因此组件能适应它所在的空间。`breakpointsBase: 'window'` 改用窗口宽度。宽度改变时，引擎会重新读取 `breakpoints`，并派发 `breakpoint` 和 `resize` 事件。

:::example {id="components/swiper/responsive" label="按宽度调整"}
:::

## 无障碍

- 为根元素设置 `role="region"`，并通过 `aria-label` 提供无障碍名称。如果启用键盘控制，还需设置 `tabindex="0"`。
- 引擎会为幻灯片设置 `role="group"` 及“1 / 3”形式的名称。文案可通过 `a11y.slideLabelMessage`（`{{index}}`、`{{slidesLength}}`）、`a11y.itemRoleDescriptionMessage` 和 `a11y.slideRole` 配置。`update()` 会重新计算名称：新增幻灯片可获得“3 / 3”等名称，同时保留页面显式填写的名称。
- 引擎会为可视区域外的幻灯片设置 `inert`，使其链接和按钮退出焦点顺序。使用 `a11y: false` 可将这些职责交给调用方。
- 翻页按钮应具有“上一张幻灯片”和“下一张幻灯片”等无障碍名称。
- 启用 `keyboard: true` 时，左右方向键在 `keyboard.el` 指定的监听区域（默认为轨道）内切换幻灯片，并遵循书写方向。输入字段中的按键仍由字段处理。
- 可使用鼠标、手指或手写笔拖动轨道。拖动超过幻灯片宽度的 15% 或快速滑动时切换到相邻幻灯片，否则返回原位。垂直拖动会滚动页面；拖动结束后的点击不会触发，且字段和 `.swiper-no-swiping` 不会启动拖动。
- 若系统开启“减少动态效果”，轨道切换时不使用平移动画，也不会启动自动播放。

## JavaScript

`window.Swiper` 是引擎的构造函数，组件脚本执行后即可使用。Framework 的轮播组件会自行等待它加载。

参数

| 参数 | 作用 |
| :--- | :--- |
| `slidesPerView` | 同时可见的幻灯片数，默认为 1；小数可露出下一张的边缘 |
| `spaceBetween` | 幻灯片间距，单位为像素 |
| `breakpoints` | 按轨道最小宽度设置参数（指定 `breakpointsBase: 'window'` 时改用窗口宽度） |
| `breakpointsBase` | `container`（默认）或 `window` |
| `allowTouchMove` | `false` 禁用拖动 |
| `simulateTouch` | `false` 禁止鼠标拖动，仍允许手指和手写笔拖动 |
| `initialSlide` | 最先显示的幻灯片索引，从 0 开始 |
| `speed` | 切换动画持续时间，以毫秒为单位，默认 300 |
| `loop` | 从最后一张回到第一张 |
| `keyboard` | `true` 启用方向键翻页；`{el}` 指定监听按键的位置 |
| `a11y` | 幻灯片无障碍名称所用的文字；`false` 让引擎保留页面自身的无障碍设置 |
| `navigation` | `prevEl`、`nextEl`（元素或选择器）、`disabledClass` |
| `pagination` | `el`、`clickable`、`bulletElement`、`bulletClass`、`bulletActiveClass` 按幻灯片数量生成指示点。请通过类设置指示点外观。`type: 'fraction'` 写入“2 / 12”形式的计数，`keyboard: true` 使指示点组仅占一个 Tab 停靠点，并支持方向键；另有 `Home` 和 `End`。 |
| `autoplay` | `{delay}` 每隔 `delay` 毫秒自动翻页 |

实例方法包括 `slideNext()`、`slidePrev()` 和 `slideTo(index)`。添加或删除幻灯片后调用 `update()`；还支持 `enable()`、`disable()`、`autoplay.start()` 和 `autoplay.stop()`。`destroy()` 移除处理程序和样式。`activeIndex` 和 `slides` 分别给出当前幻灯片及幻灯片列表，`previousIndex` 是上次切换前显示的幻灯片。通过 `on(name, listener)` 监听 `init`、`slideChange`、`transitionEnd`、`autoplayStart`、`autoplayStop`、`breakpoint`、`resize`、`update` 和 `destroy` 事件。处理程序会收到引擎实例。

修改幻灯片集合后，在现有实例上调用 `update()` 即可。不要在原实例上叠加第二个实例。

:::example {id="components/swiper/lifecycle" label="添加幻灯片"}
:::

创建带翻页按钮的引擎，设置幻灯片间距，并按轨道宽度调整可见幻灯片数量：

```js
const swiper = new Swiper(document.querySelector('#gallery'), {
  keyboard: true,
  slidesPerView: 1,
  spaceBetween: 12,
  breakpoints: {640: {slidesPerView: 2}},
  navigation: {prevEl: '#gallery-prev', nextEl: '#gallery-next'},
});
swiper.on('slideChange', (instance) => console.log(instance.activeIndex));
```

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `swiper` |
| 组成部分 | `swiper-button-disabled`, `swiper-css-mode`, `swiper-dragging`, `swiper-mouse-drag`, `swiper-slide`, `swiper-touch`, `swiper-wrapper` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 另请参阅

- [轮播](/zh-hans/components/overlays-media/carousel/)
- [内容滑块](/zh-hans/components/overlays-media/slider/)
