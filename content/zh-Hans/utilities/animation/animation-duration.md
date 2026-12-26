---
title: "动画时长"
description: "通过主题时间令牌设置快速、常规或慢速的入场动画。"
---

# 动画时长

`animation-duration-*` 使用三个时间令牌之一设置 CSS 动画的持续时间。要让元素的入场速度明显快于或慢于常规速度，请与 [`animation`](/zh-hans/utilities/animation/animation-type/) 配合使用。

## 示例

相同的动画从左侧重复进入，三个示例仅时长不同。标题标有所用的时长类，各示例还使用 `animation`、`animation-from-left` 和 `infinite`。

:::example {id="utilities/animation/animation-duration" label="三种动画时长"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `animation-duration-fast` | `animation-duration: var(--sf-duration-fast); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |
| `animation-duration-normal` | `animation-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |
| `animation-duration-slow` | `animation-duration: var(--sf-duration-slow); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-duration-fast` | `0.1S` |
| `--sf-duration-normal` | `0.3S` |
| `--sf-duration-slow` | `0.5S` |

## 用法

### 选择时长

| 类 | 令牌 | 值 |
| :--- | :--- | :--- |
| `animation-duration-fast` | `--sf-duration-fast` | 0.1 秒 |
| `animation-duration-normal` | `--sf-duration-normal` | 0.3 秒 |
| `animation-duration-slow` | `--sf-duration-slow` | 0.5 秒 |

`animation` 默认使用 `--sf-duration-normal`，仅在需要恢复被覆盖的常规时长时才需添加 `animation-duration-normal`。工具提示和图标等小元素适合较短时长，移动距离较大的区块适合较长时长。

```html
<div class="animation animation-from-bottom animation-duration-slow">
  大区块
</div>
```

### 调整整个项目的时长

这些类会读取时间令牌。要统一加快或放慢项目中的动画和过渡，请在主题中修改令牌。

## 限制

- 这些类仅设置 CSS 动画时长（`animation-duration`）。悬停和焦点等状态的过渡时间应使用[过渡时长](/zh-hans/utilities/animation/animation-transition-duration/)类。
- 这组类不支持视口宽度或状态前缀。

## 相关内容

- [动画类型](/zh-hans/utilities/animation/animation-type/)
- [过渡时长](/zh-hans/utilities/animation/animation-transition-duration/)
