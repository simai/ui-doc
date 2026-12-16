---
title: "填充规则"
description: "指定嵌套或相交的 SVG 轮廓如何填充。"
---

# 填充规则

`fill-nonzero` 和 `fill-evenodd` 通过 `fill-rule` 指定浏览器判断图形内部的规则。要让嵌套轮廓形成空洞，请使用 `fill-evenodd`。

## 示例

### 规则

一个正方形内嵌套另一个正方形，以及由单条轮廓绘制的五角星。

:::example {id="utilities/svg/svg-fill-rule" label="fill-nonzero 和 fill-evenodd"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `fill-nonzero` | `fill-rule: nonzero` | — |
| `fill-evenodd` | `fill-rule: evenodd` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择规则

| 类 | 填充区域 |
| :--- | :--- |
| `fill-nonzero` | 根据路径方向计算非零环绕数，填充环绕数非零的区域；默认值 |
| `fill-evenodd` | 填充被奇数层轮廓包围的区域，内嵌轮廓可形成空洞 |

```html
<svg class="svg-4 fill-primary fill-evenodd" viewBox="0 0 120 120" aria-hidden="true">
  <path d="M10 10h100v100h-100z M40 40h40v40h-40z"/>
</svg>
```

该属性可以继承，在 `<svg>` 上设置的类会应用于其中的所有图形。

## 限制

- 这组类不支持视口宽度或状态前缀。

## 相关内容

- [填充颜色](/zh-hans/utilities/svg/svg-fill-color/)
