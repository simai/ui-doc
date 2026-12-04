---
title: "伪元素内容"
description: "通过设置空内容或移除内容，控制 ::before 和 ::after 伪元素是否生成。"
---

# 伪元素内容

这些类设置 `::before` 和 `::after` 的 `content` 属性。使用 `*-none` 可移除组件的装饰性伪元素；使用 `*-empty` 可生成没有文本、仅通过背景、边框或尺寸绘制的伪元素。

## 示例

示例中，`demo-badge` 和 `demo-dot` 通过 `::before` 绘图。`before-none` 移除“新品”标记，`before-empty` 显示圆点。未设置 `content` 时不会生成伪元素。

:::example {id="utilities/typography/content" label="before-none 和 before-empty"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `before-none` (`.before-none::before`) | `content: none` | — |
| `after-none` (`.after-none::after`) | `content: none` | — |
| `before-empty` (`.before-empty::before`) | `content: ''` | — |
| `after-empty` (`.after-empty::after`) | `content: ''` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

伪元素只有在设置 `content` 后才会生成。空字符串 `''` 会创建没有文字的伪元素，之后可用自己的样式控制其外观：

```css
.status::before {
  display: inline-block;
  inline-size: 0.5rem;
  block-size: 0.5rem;
  border-radius: 50%;
  background-color: var(--sf-success);
}
```

```html
<span class="status before-empty">在线</span>
```

`before-none` 和 `after-none` 可移除组件或项目样式生成的伪元素，无需更改原有样式。

## 限制

- 这些类只设置 `content`。伪元素的尺寸、颜色和位置需由项目样式指定。
- 屏幕阅读器可能朗读 `content` 中的文字。有意义的文字请写在 HTML 标记中，伪元素仅用于装饰。
- 这些类位于工具类层。层叠层之外设置的 `content` 会覆盖它们。

## 相关内容

- [层叠层](/zh-hans/guide/colour/cascade-layers/)
