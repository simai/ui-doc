---
title: "弹性项换行"
description: "当容器无法在一行容纳所有弹性项时，允许它们换行。"
---

# 弹性项换行

`flex-wrap`、`flex-wrap-reverse` 和 `flex-nowrap` 设置 `flex-wrap`，决定弹性项保持在一行还是允许换行。项目数量不确定的标签、按钮和卡片集合适合使用 `flex-wrap`。

## 示例

### 换行与单行

七个等宽项目位于窄容器内。上方标签显示容器所用的类。禁止换行时，项目会超出容器，可滚动查看。

:::example {id="utilities/flex/flex-wrap" label="flex-nowrap, flex-wrap, flex-wrap-reverse"}
:::

### 视口宽度

宽度前缀从指定断点起生效。调整视口：窄屏时项目可以换行，从 `md` 起保持在一行。

:::example {id="utilities/flex/flex-wrap-responsive" label="flex-wrap md:flex-nowrap"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `flex-wrap` | `flex-wrap: wrap` | — |
| `flex-wrap-reverse` | `flex-wrap: wrap-reverse` | — |
| `flex-nowrap` | `flex-wrap: nowrap` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:flex-wrap`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- `flex-nowrap` 保持单行，是弹性容器的默认值。项目会收缩，无法继续收缩时则溢出容器。
- `flex-wrap` 在第一行下方添加新行。
- `flex-wrap-reverse` 在第一行上方添加新行。

### 标签组

```html
<ul class="flex flex-wrap gap-1">
  <li>设计</li>
  <li>开发</li>
  <li>文档</li>
</ul>
```

用 [`gap-*`](/zh-hans/utilities/grid-and-flexbox-utilities/gap/) 控制项目与各行之间的间隙，用 [`content-cross-*`](/zh-hans/utilities/grid-and-flexbox-utilities/align-content/) 控制多行在容器中的对齐。

## 限制

- `content-cross-*` 需要允许换行。禁止换行的容器仅有一行，不会在多行之间分配空间。
- `flex-wrap-reverse` 仅改变视觉顺序。键盘焦点和屏幕阅读器仍按标记顺序访问。

## 相关内容

- [弹性布局方向](/zh-hans/utilities/flex/flex-direction/)
- [弹性基准尺寸](/zh-hans/utilities/flex/flex-basis/)
- [项目间隙](/zh-hans/utilities/grid-and-flexbox-utilities/gap/)
