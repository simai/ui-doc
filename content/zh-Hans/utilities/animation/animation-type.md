---
title: "动画类型"
description: "让元素在渲染时淡入或从某一侧移入，可播放一次或循环播放。"
---

# 动画类型

浏览器渲染带 `animation` 的元素时，元素从透明状态淡入。方向类为淡入叠加从左、右或下方的短距离移动，`infinite` 则让动画无限重复。适用于卡片、通知和其他新进入页面的区块。

## 示例

### 方向

为便于观察，每个示例都循环播放。标题标出用于设置方向的类。

:::example {id="utilities/animation/animation-type" label="淡入及从三个方向移入"}
:::

### 单次和循环播放

不添加 `infinite` 时，动画只在元素渲染时播放一次。“重新播放”按钮会移除并重新添加左侧示例的 `animation` 类。

:::example {id="utilities/animation/animation-type-repeat" label="单次与循环动画"}
:::

### 进入视口时

使用 `animation-on-view` 后，元素至少有 15% 进入视口时才播放一次动画。滚动示例区域，可看到卡片随进入视口而淡入。

:::example {id="utilities/animation/animation-on-view" label="进入视口时播放动画"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `animation` | `animation-name: sf-animation-fade; animation-duration: var(--sf-duration-normal); animation-timing-function: var(--sf-ease-enter); animation-fill-mode: both; (prefers-reduced-motion: reduce): animation-duration: 0.01ms; animation-iteration-count: 1` | — |
| `infinite` | `animation-iteration-count: infinite; (prefers-reduced-motion: reduce): animation-duration: 0.01ms; animation-iteration-count: 1` | — |
| `animation-on-view` (`.animation-on-view[data-sf-on-view=waiting]`) | `animation-play-state: paused; (prefers-reduced-motion: reduce): animation-play-state: running` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-duration-normal` | `0.3S` |
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` |
| `--sf-b0` | `0.625rem` |

## 用法

### 基础类和方向

`animation` 设置动画名称、时长、曲线和填充模式；`animation-from-*` 仅更改名称。因此方向类需与基础类一起使用，否则动画时长为零，看不到运动。

```html
<div class="animation">淡入</div>
<div class="animation animation-from-bottom">从下方移入</div>
```

在 `1rem = 16px` 时，移动距离为 10px（令牌 `--sf-b0`）。元素从透明状态移到最终位置。

### 时长

动画默认使用 `--sf-duration-normal`（0.3 秒）。要调整时长，请使用[动画时长](/zh-hans/utilities/animation/animation-duration/)类：

```html
<div class="animation animation-from-left animation-duration-slow">慢速</div>
```

### 重复

`infinite` 会无限重复动画，适合指示器和效果示例。持续运动会干扰阅读，因此不适合正文内容。

```html
<div class="animation infinite">循环播放</div>
```

### 进入视口时

将 `animation-on-view` 与 `animation` 搭配使用，需要时再添加方向类。核心会观察此类元素，在至少 15% 可见时启动动画；特别高的区块只需边缘进入视口即会启动。动画仅播放一次，向回滚动不会重播。稍后添加到页面的区块也会等待进入视口。

```html
<div class="animation animation-from-bottom animation-on-view">滚动时显示</div>
```

禁用 JavaScript 或启用系统减少动态效果设置（`prefers-reduced-motion: reduce`）时，区块会立即显示。此类替代框架旧版本中的 `wow`。

### 稍后启动

带动画类的元素插入文档或给现有元素添加动画类时，动画开始播放。要响应用户操作显示区块，可使用脚本添加类。要重播，先移除类再重新添加。

## 限制

- 未使用 `animation-on-view` 时，动画不会等待元素进入视口。首屏以下的区块在加载时即完成淡入，用户可能看不到。
- 方向类使用物理方向。即使从右向左书写，`animation-from-left` 仍从左侧进入。
- 除 `animation-on-view` 的等待行为外，这些类不会响应系统的减少动态效果设置（`prefers-reduced-motion`）。对于装饰性运动，请在项目样式中通过媒体查询 `prefers-reduced-motion: reduce` 关闭。
- 这组类不支持视口宽度或状态前缀。

## 相关内容

- [动画时长](/zh-hans/utilities/animation/animation-duration/)
- [过渡属性](/zh-hans/utilities/animation/animation-transition-property/)
- [平移](/zh-hans/utilities/transform/transform-translate/)
