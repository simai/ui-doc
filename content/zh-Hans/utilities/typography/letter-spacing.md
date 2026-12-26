---
title: "字距"
description: "增大或缩小文本中字符之间的间距。"
---

# 字距

`tracking-*` 类设置字距。全大写的短标签可适当加宽字距；大型标题若显得松散，可收紧字距。

## 示例

上方标签显示各示例所用的类。

:::example {id="utilities/typography/letter-spacing" label="字距等级"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `tracking-tighter` | `letter-spacing: var(--sf-text--tracking-tighter)` | — |
| `tracking-tight` | `letter-spacing: var(--sf-text--tracking-tight)` | — |
| `tracking-wide` | `letter-spacing: var(--sf-text--tracking-wide)` | — |
| `tracking-wider` | `letter-spacing: var(--sf-text--tracking-wider)` | — |
| `tracking-widest` | `letter-spacing: var(--sf-text--tracking-widest)` | — |
| `tracking-normal` | `letter-spacing: var(--sf-text--tracking-no-tracking)` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-text--tracking-tighter` | `-0.05em` |
| `--sf-text--tracking-tight` | `-0.025em` |
| `--sf-text--tracking-wide` | `0.025em` |
| `--sf-text--tracking-wider` | `0.05em` |
| `--sf-text--tracking-widest` | `0.1em` |
| `--sf-text--tracking-no-tracking` | `0em` |

## 用法

字距使用 `em`，会随字号成比例变化。

```html
<p class="uppercase tracking-wider text-1/2">章节</p>
<h1 class="text-12 tracking-tight">大标题</h1>
```

`tracking-no-tracking` 将额外字距设为零，例如取消从父元素继承的字距。

## 限制

- 长段落使用过大的字距会妨碍连续阅读，宜将宽字距留给短标签。
- 此系列没有视口宽度或状态前缀。

## 相关内容

- [文本格式](/zh-hans/utilities/text-formatting/text-formatting-text/)
- [字号](/zh-hans/utilities/typography/text-size/)
