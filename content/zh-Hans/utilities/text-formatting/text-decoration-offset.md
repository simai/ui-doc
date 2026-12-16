---
title: "下划线偏移"
description: "调整下划线与文字的距离，避免线条穿过字母的下伸部。"
---

# 下划线偏移

`decoration-offset-*` 设置文字与下划线的距离。下划线与字母下伸部相交，或设计要求下划线明显低于文字时，可使用这些类。

## 示例

以下文字使用不同的下划线偏移量。每个示例上方标有对应的类。

:::example {id="utilities/text-formatting/text-decoration-offset" label="下划线偏移等级"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `decoration-offset-auto` | `text-underline-offset: auto` | — |
| `decoration-offset-0` | `text-underline-offset: var(--sf-a0)` | — |
| `decoration-offset-1` | `text-underline-offset: var(--sf-a1)` | — |
| `decoration-offset-2` | `text-underline-offset: var(--sf-a2)` | — |
| `decoration-offset-3` | `text-underline-offset: var(--sf-a3)` | — |
| `decoration-offset-4` | `text-underline-offset: var(--sf-a4)` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-a0` | `0rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## 用法

偏移量只影响下划线，可应用于带 `underline` 的元素或链接。`decoration-offset-auto` 恢复浏览器自动选择的偏移量。

```html
<a class="underline decoration-offset-2" href="/ru/">文档</a>
```

偏移量配合 `decoration-*` 粗细类，可以让下划线更醒目，例如用它标记活动菜单项。

## 限制

- 偏移不会移动 `overline` 和 `line-through` 装饰线。
- 等级值使用 `rem`，不会随元素自身的字号变化。因此在特大号文字下，同一偏移看起来较小。

## 相关内容

- [文字装饰线](/zh-hans/utilities/text-formatting/text-decoration/)
- [装饰线粗细](/zh-hans/utilities/text-formatting/text-formatting-thickness/)
