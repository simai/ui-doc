---
title: "描边连接"
description: "设置 SVG 描边中相邻线段交接处的拐角形状。"
---

# 描边连接

`linejoin-*` 通过 `stroke-linejoin` 设置 SVG 描边中相邻线段的连接形状。圆润的线性图标可使用 `linejoin-round`。要避免锐角凸出，可使用 `linejoin-bevel`。

## 示例

### 形状

以下示例为同一个锐角设置较粗的描边。

:::example {id="utilities/svg/svg-stroke-line-join" label="描边连接形状"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `linejoin-miter` | `stroke-linejoin: miter` | — |
| `linejoin-arcs` | `stroke-linejoin: arcs` | — |
| `linejoin-bevel` | `stroke-linejoin: bevel` | — |
| `linejoin-miter-clip` | `stroke-linejoin: miter-clip` | — |
| `linejoin-round` | `stroke-linejoin: round` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择形状

| 类 | 拐角 |
| :--- | :--- |
| `linejoin-miter` | 尖角，默认值 |
| `linejoin-round` | 圆角 |
| `linejoin-bevel` | 斜切角 |
| `linejoin-miter-clip` | 尖角；突出部分过长时截断 |
| `linejoin-arcs` | 以圆弧延续相邻线段的曲率 |

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2 linecap-round linejoin-round" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

该属性可以继承，在 `<svg>` 上设置的类会应用于其中的所有图形。

## 限制

- 部分浏览器不支持 `linejoin-miter-clip` 和 `linejoin-arcs`。在 Chromium 中，这两个值无效，拐角按 `linejoin-miter` 绘制。
- 这组类不支持视口宽度或状态前缀。

## 相关内容

- [描边端点](/zh-hans/utilities/svg/svg-stroke-line-cap/)
- [描边宽度](/zh-hans/utilities/svg/svg-stroke-width/)
