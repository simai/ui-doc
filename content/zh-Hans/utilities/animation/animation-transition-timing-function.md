---
title: "过渡缓动函数"
description: "控制过渡的速度变化，让它匀速、加速、减速或先加速后减速。"
---

# 过渡缓动函数

`ease-*` 设置 `transition-timing-function`，指定过渡如何随时间推进。可让运动平缓开始、柔和停止或保持匀速。

## 示例

将指针移到轨道上或按 Tab 聚焦。所有圆点的移动时长均为 0.5 秒（`duration-slow`），标题标有曲线类。

:::example {id="utilities/animation/animation-transition-timing-function" label="四种过渡曲线"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `ease-enter` | `transition-timing-function: var(--sf-ease-enter)` | — |
| `ease-exit` | `transition-timing-function: var(--sf-ease-exit)` | — |
| `ease-move` | `transition-timing-function: var(--sf-ease-move)` | — |
| `ease-linear` | `transition-timing-function: linear` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` |
| `--sf-ease-exit` | `cubic-bezier(.65, 0, .4, 1)` |
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` |

## 用法

### 选择曲线

| 类 | 使用场景 |
| :--- | :--- |
| `ease-linear` | 匀速变化，例如进度指示和旋转 |
| `ease-in` | 元素退场，加速离开 |
| `ease-out` | 元素入场，快速开始并柔和停止 |
| `ease-in-out` | 元素在界面内移动，起止均平缓 |

```html
<div class="duration-normal ease-out hover:shadow-overlay">卡片</div>
```

### 主题曲线

`transition-*` 和 `animation` 使用其主题曲线 `--sf-ease-move` 和 `--sf-animation`。主题还提供 `--sf-ease-enter`（入场）和 `--sf-ease-exit`（退场），可以在项目 CSS 中直接引用；此处没有对应的配套类。

```css
.my-drawer {
  transition: transform var(--sf-duration-normal) var(--sf-ease-enter);
}
```

## 限制

- `ease-*` 与 `transition-*` 以相同的优先级设置同一个属性，结果取决于样式表顺序。请避免在同一元素上组合两者。
- 此曲线仅影响过渡，不影响 `animation` 类的 CSS 动画。
- 这组类不支持视口宽度或状态前缀。

## 相关内容

- [过渡时长](/zh-hans/utilities/animation/animation-transition-duration/)
- [过渡延迟](/zh-hans/utilities/animation/animation-transition-delay/)
- [过渡属性](/zh-hans/utilities/animation/animation-transition-property/)
