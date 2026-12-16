---
title: "装饰线粗细"
description: "设置下划线和其他文字装饰线的粗细。"
---

# 装饰线粗细

带数字的 `decoration-*` 类设置装饰线粗细。可用来突出活动菜单项或术语，也可以让装饰线更细。

## 示例

以下文字使用不同粗细的下划线。每个示例上方标有对应的类。

:::example {id="utilities/text-formatting/text-formatting-thickness" label="装饰线粗细等级"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `decoration-auto` | `text-decoration-thickness: auto` | — |
| `decoration-font` | `text-decoration-thickness: from-font` | — |
| `decoration-0` | `text-decoration-thickness: var(--sf-a0)` | — |
| `decoration-1` | `text-decoration-thickness: var(--sf-line--border)` | — |
| `decoration-2` | `text-decoration-thickness: var(--sf-line--indicator)` | — |
| `decoration-3` | `text-decoration-thickness: var(--sf-a3)` | — |
| `decoration-4` | `text-decoration-thickness: var(--sf-a4)` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-a0` | `0rem` |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## 用法

粗细类本身不会绘制装饰线。将它应用于带 `underline`、`overline`、`line-through` 的元素或链接。`decoration-auto` 使用浏览器选择的粗细，`decoration-font` 使用字体规定的粗细。

```html
<a class="underline decoration-2 decoration-primary decoration-offset-2" href="/ru/">当前区段</a>
```

## 限制

- `decoration-0` 将粗细设为零。要明确移除装饰线，请使用 `decoration-none`。
- 等级值使用 `rem`，不会随元素自身的字号变化。

## 相关内容

- [文字装饰线](/zh-hans/utilities/text-formatting/text-decoration/)
- [装饰线样式](/zh-hans/utilities/text-formatting/text-decoration-style/)
- [下划线偏移](/zh-hans/utilities/text-formatting/text-decoration-offset/)
