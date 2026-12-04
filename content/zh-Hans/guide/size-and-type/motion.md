---
title: "动效"
description: "了解哪些类使用时长和缓动曲线变量，以及如何调整整个项目或单个区块的动效速度。"
---

# 动效

SIMAI Framework 在 `:root` 上定义三种时长和四条缓动曲线，控制动效的速度和节奏。过渡类、动画类和组件读取同一组变量，调整变量即可统一改变速度。

## 适用场景

需要为元素添加平滑过渡、调整整个界面的动效速度，或使自定义组件使用与 Framework 相同的曲线时，请查阅本页。

## 变量

| 变量 | 值 | 用途 |
| :--- | :--- | :--- |
| `--sf-duration-fast` | `0.1s` | 快速反馈，例如颜色变化和悬停 |
| `--sf-duration-normal` | `0.3s` | 常规过渡，过渡类的默认时长 |
| `--sf-duration-slow` | `0.5s` | 较大幅度的移动或大面积变化 |
| `--sf-animation` | `cubic-bezier(.25, .8, .25, 1)` | `animation` 类的曲线 |
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` | 元素在页面内移动，供过渡类使用 |
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` | 进入：快速起步，柔和减速 |
| `--sf-ease-exit` | `cubic-bezier(.65, 0, .4, 1)` | 退出：立即开始，利落离开 |

进入和退出使用不同的曲线。如果浮层沿进入时的曲线退出，观感会比实际耗时更慢。

## 启用过渡

核心不会自动为每个元素添加过渡。未使用相关类时，属性立即变化。可通过以下类启用过渡：

- `transition`、`transition-colors`、`transition-opacity`、`transition-transform` 及其他[过渡属性类](/zh-hans/utilities/animation/animation-transition-property/)使用时长 `--sf-duration-normal` 和曲线 `--sf-ease-move`。
- `duration-fast`、`duration-normal`、`duration-slow` 分别采用相应的时长变量。如果没有指定属性类，则过渡适用于所有属性。不要与 `transition-*` 同时用于同一元素，因为两者都设置时长，结果取决于样式表顺序。可按下例改用变量调整时长。
- `animation` 以 `--sf-duration-normal` 和 `--sf-animation` 执行平滑淡入动画。`animation-duration-fast`、`animation-duration-normal` 和 `animation-duration-slow` 可调整其时长。

`--sf-ease-enter` 和 `--sf-ease-exit` 没有对应类。通知、抽屉等具有进入和退出动效的组件直接使用它们。自定义 CSS 也可同样使用。

核心不会自动根据系统的“减少动态效果”偏好禁用动效。项目需要时可自行添加规则，见下例。

## 示例

将指针悬停在色块上，观察颜色在不同时长内的变化。

:::example {id="guide/fundamentals/motion" label="动效时长"}
:::

在自定义 CSS 中也使用这些变量：

```css
.project-panel {
    transition: transform var(--sf-duration-normal) var(--sf-ease-enter);
}
.project-panel--closing {
    transition-timing-function: var(--sf-ease-exit);
}
```

覆盖变量可调整整个项目或单个区块的速度。下例中，所有使用 `--sf-duration-normal` 的后代都会变慢：

```css
.project-onboarding {
    --sf-duration-normal: var(--sf-duration-slow);
}
```

根据系统偏好调整动效：

```css
@media (prefers-reduced-motion: reduce) {
    :root {
        --sf-duration-fast: 0s;
        --sf-duration-normal: 0s;
        --sf-duration-slow: 0s;
    }
}
```
