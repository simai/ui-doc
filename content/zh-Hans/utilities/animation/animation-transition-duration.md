---
title: "过渡时长"
description: "设置元素状态之间平滑切换所需的时间，可选择快速、常规或慢速。"
---

# 过渡时长

`duration-*` 通过三个时间令牌之一设置 `transition-duration`。需要控制元素在悬停、聚焦或更换类时改变外观的速度时，可使用这些类。

## 示例

将指针移到轨道上或按 Tab 聚焦。各圆点移动的距离相同，只有时长不同。标题标出圆点上所用的类。

:::example {id="utilities/animation/animation-transition-duration" label="三种过渡时长"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `duration-fast` | `transition-duration: var(--sf-duration-fast); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `duration-normal` | `transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `duration-slow` | `transition-duration: var(--sf-duration-slow); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |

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
| `duration-fast` | `--sf-duration-fast` | 0.1 秒 |
| `duration-normal` | `--sf-duration-normal` | 0.3 秒 |
| `duration-slow` | `--sf-duration-slow` | 0.5 秒 |

快速过渡适合悬停和按下反馈，常规过渡适合颜色与阴影变化，较慢的过渡适合大幅移动。

### 搭配缓动函数和延迟

未使用 `transition-*` 类时，过渡针对所有属性（`transition-property` 默认为 `all`）。用 `ease-*` 和 `delay-*` 可添加缓动曲线和延迟：

```html
<a class="duration-fast ease-enter hover:color-primary" href="#">链接</a>
```

### transition-* 类的时长

[过渡属性](/zh-hans/utilities/animation/animation-transition-property/)类会自行设置时长，取自 `--sf-duration-normal`。要为使用该类的元素改变时长，可在元素或祖先上覆盖令牌：

```css
.my-panel {
  --sf-duration-normal: var(--sf-duration-slow);
}
```

## 限制

- `duration-*` 与 `transition-*` 以相同的优先级设置同一个属性，最终结果取决于样式表顺序。请避免在同一元素上组合两者，可按上例覆盖令牌。
- 这些类不会响应系统的减少动态效果设置（`prefers-reduced-motion`）。
- 这组类不支持视口宽度或状态前缀。

## 相关内容

- [过渡属性](/zh-hans/utilities/animation/animation-transition-property/)
- [过渡缓动函数](/zh-hans/utilities/animation/animation-transition-timing-function/)
- [过渡延迟](/zh-hans/utilities/animation/animation-transition-delay/)
- [动画时长](/zh-hans/utilities/animation/animation-duration/)
