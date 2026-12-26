---
title: "描边端点"
description: "将开放 SVG 线段的端点设为平头、圆头或方头。"
---

# 描边端点

`linecap-*` 通过 `stroke-linecap` 设置开放 SVG 线段的端点形状。使用 `linecap-round` 可绘制圆润的线性图标。

## 示例

### 形状

红线标示路径实际的终点。

:::example {id="utilities/svg/svg-stroke-line-cap" label="描边端点形状"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `linecap-butt` | `stroke-linecap: butt` | — |
| `linecap-round` | `stroke-linecap: round` | — |
| `linecap-square` | `stroke-linecap: square` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择形状

| 类 | 线段端点 |
| :--- | :--- |
| `linecap-butt` | 平头，恰好截断在路径终点；默认值 |
| `linecap-round` | 圆头，向外延伸半个描边宽度 |
| `linecap-square` | 方头，向外延伸半个描边宽度 |

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2 linecap-round linejoin-round" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

该属性可以继承，在 `<svg>` 上设置的类会应用于其中的所有线段。

## 限制

- 端点形状仅对开放线段可见；闭合轮廓没有端点。
- 这组类不支持视口宽度或状态前缀。

## 相关内容

- [描边连接](/zh-hans/utilities/svg/svg-stroke-line-join/)
- [描边宽度](/zh-hans/utilities/svg/svg-stroke-width/)
