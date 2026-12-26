---
title: "锚点定位"
description: "用 SF.Position 将浮层对准按钮或输入框，靠近视口边缘时自动翻转或平移，使浮层保持可见。"
---

# 锚点定位

框架的下拉框、菜单、日期选择器和工具提示会在触发器指定的一侧打开。空间不足时可以翻转到另一侧或向内移动，保持在视口中。`SF.Position` 为项目面板提供相同的行为，即使滚动或调整大小，面板也会跟随锚点。

## 用法

```js
const anchored = SF.Position.anchor(button, panel, {side: 'block-end', align: 'start'});
await anchored.update();   // 立即重新计算
anchored.side;             // 面板实际所在的一侧
anchored.stop();           // 解除面板定位
```

| 选项 | 行为 |
|:---|:---|
| `side` | 相对锚点的一侧：`block-end`（下方，默认）、`block-start`、`inline-start` 或 `inline-end`。在从右向左的文本中，行内起止方向会对调。 |
| `align` | 沿锚点的对齐方式：`start`（默认）、`center` 或 `end`。 |
| `offset` | 距锚点的间距，可用像素数或 CSS 长度表示，也可以使用 CSS 变量。默认为 `var(--sf-space-1\/4)`。 |
| `alignmentOffset` | 沿锚点边缘的偏移量。 |
| `padding` | 距视口边缘的留白。默认为 `var(--sf-space-1\/2)`。 |
| `flip`, `shift` | 放不下时翻转到另一侧，或平移到视口内。两项默认启用。 |
| `matchWidth` | 使面板宽度与锚点一致。 |
| `fitHeight` | 将面板高度限制在视口可用空间内。默认启用。 |
| `autoUpdate` | 跟踪滚动和尺寸变化。默认启用。 |
| `topLayer` | 锚定期间将面板移至页面顶层。默认启用。 |
| `onPosition({side, placement, x, y})` | 每次位置计算后调用。 |

`anchor` 返回 `{update(), stop(), side}`。定位期间，面板的 `data-sf-side` 属性表示当前所处的一侧。`stop()` 会还原定位时修改的样式，并将面板移出顶层。

`resolveLength(value, context)` 将 CSS 长度换算为像素。`logicalSide` 和 `physicalPlacement` 用于逻辑方位和物理位置之间的转换。`anchor` 的实现使用 `anchorReference`、`referenceRect` 和 `liftToTopLayer`。

## 可用时机

核心脚本 `core.js` 执行后即可调用。

## 示例

面板只在初始化时与按钮绑定一次。滚动示例框架，观察它如何跟随按钮、靠近底部时翻转到上方、靠近右侧时向内平移。面板会显示最近一次计算选定的方位。JavaScript 标签页可查看唯一一次 `SF.Position.anchor` 调用。

:::example {id="guide/functions/position" label="锚点定位" preview=sandbox log_console=true}
:::

## 特殊情况

- 当锚点自身没有边界框时（例如设置了 `display: contents` 的 `sf-button`），使用其实际渲染内容来测量。
- 若锚点不是元素，或面板不是 HTML 元素，`anchor` 会抛出 `TypeError`。方位或对齐值未知时，`update()` 返回的 Promise 会以 `TypeError` 拒绝。
- 定位时会遵守面板的 CSS 宽高限制，也可能进一步缩小面板以便放入视口。

## 另请参阅

- [窗口与面板](/zh-hans/guide/smart-components/layers/)介绍页面顶层与面板层级。
- [弹出层](/zh-hans/smart/overlays/popover/)提供可直接使用的锚定面板。
