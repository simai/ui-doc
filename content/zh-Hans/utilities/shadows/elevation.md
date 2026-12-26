---
title: "悬浮层级"
description: "SIMAI Framework 将于 2027-01-01 停用 elevation-{n}。请使用表示层级表面和阴影的一对类。"
---

# 悬浮层级

SIMAI Framework 将在 **2027-01-01** 后停用 `elevation-{n}`。使用表示层级背景和阴影的两个类，例如用 `bg-surface-popup shadow-overlay` 替换 `elevation-2` 或 `elevation-3`。在此日期之前，旧类的外观与对应的一对类相同。请勿在新标记中使用旧类。

元素可处于页面、抬升、浮层或模态窗口层级。层级表面还会设置其上次要文本的颜色。对于位于内容上方的面板、菜单和模态窗口，请成对使用表面和阴影类。

## 示例

### 层级

示例在区域背景上显示面板，各面板下方标有配套的类。切换网站主题可以看到，浅色主题通过阴影表现层级，深色主题通过更明亮的表面表现层级。

:::example {id="utilities/shadows/elevation" label="四种层级"}
:::

### 只使用阴影

比较页面表面上单独使用 `shadow-overlay` 与成对使用 `bg-surface-popup shadow-overlay` 的效果。在浅色主题中，两者外观相近；在深色主题中，仅设置阴影的面板会融入背景。

:::example {id="utilities/shadows/elevation-compare" label="单独使用阴影与搭配表面色"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `elevation-1` | `background-color: var(--sf-surface-card); box-shadow: var(--sf-shadow-raised); --sf-on-surface-variant: var(--sf-on-surface-card-variant)` | — |
| `elevation-2` | `background-color: var(--sf-surface-popup); box-shadow: var(--sf-shadow-overlay); --sf-on-surface-variant: var(--sf-on-surface-popup-variant)` | — |
| `elevation-3` | `background-color: var(--sf-surface-popup); box-shadow: var(--sf-shadow-overlay); --sf-on-surface-variant: var(--sf-on-surface-popup-variant)` | — |
| `elevation-4` | `background-color: var(--sf-surface-popup-nested); box-shadow: var(--sf-shadow-modal); --sf-on-surface-variant: var(--sf-on-surface-popup-nested-variant)` | — |
| `elevation-5` | `background-color: var(--sf-surface-popup-nested); box-shadow: var(--sf-shadow-modal); --sf-on-surface-variant: var(--sf-on-surface-popup-nested-variant)` | — |
| `elevation-0` | `background-color: var(--sf-surface-page); box-shadow: var(--sf-shadow-flat)` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-surface-card` | `light-dark(var(--sf-surface-page), var(--sf-surface-2))` |
| `--sf-shadow-raised` | `0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color), 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-card-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-surface-popup` | `light-dark(var(--sf-surface-page), var(--sf-surface-4))` |
| `--sf-shadow-overlay` | `0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color), 0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-popup-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-80))` |
| `--sf-surface-popup-nested` | `light-dark(var(--sf-surface-page), var(--sf-surface-4))` |
| `--sf-shadow-modal` | `0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color), 0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-popup-nested-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-80))` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-shadow-flat` | `none` |

## 用法

### 选择取值

| 层级 | 类 | 表面 | 阴影 | 用途 |
| :--- | :--- | :--- | :--- | :--- |
| 页面 | `bg-surface-page shadow-flat` | `--sf-surface-page` | `--sf-shadow-flat` | 使元素回到页面层级 |
| 抬升 | `bg-surface-card shadow-raised` | `--sf-surface-card` | `--sf-shadow-raised` | 文档流中的抬升元素 |
| 浮层 | `bg-surface-popup shadow-overlay` | `--sf-surface-popup` | `--sf-shadow-overlay` | 菜单、下拉列表、弹出框或工具提示 |
| 模态窗口 | `bg-surface-popup-nested shadow-modal` | `--sf-surface-popup-nested` | `--sf-shadow-modal` | 遮罩上方的对话框和抽屉 |

层级表面设置 `--sf-on-surface-variant`，从而使抬升面板上的次要文字保持清晰。`bg-surface-*` 还会在彩色区块内为子元素恢复主题颜色角色，旧的 `elevation-{n}` 不具备此能力。组件与层级的对应关系见[表面与阴影](/zh-hans/guide/colour/elevation/#组件对应的层级)。

```html
<!-- 迁移前 -->
<div class="elevation-2 radius-surface p-2">菜单</div>
<!-- 迁移后 -->
<div class="bg-surface-popup shadow-overlay radius-surface p-2">菜单</div>
```

旧类名保留至 2027-01-01。`elevation-{n}` 的等价类如下：`0` 对应 `bg-surface-page shadow-flat`，`1` 对应 `bg-surface-card shadow-raised`，`2` 和 `3` 对应 `bg-surface-popup shadow-overlay`，`4` 和 `5` 对应 `bg-surface-popup-nested shadow-modal`。在新标记中请直接使用这对类。迁移对照表见[项目升级指南](/zh-hans/guide/connection/updating/#新的阴影名称)。日志标识为 `utility-c20-elevation-former`。

### 在自定义 CSS 中设置层级

每个层级由表面和阴影组成，请成对使用。在深色主题中，单独添加阴影无法体现层级。

```css
.project-panel {
  background: var(--sf-surface-popup);
  --sf-on-surface-variant: var(--sf-on-surface-popup-variant);
  box-shadow: var(--sf-shadow-overlay);
}
```

### 在主题中配置

通过层级变量或两种阴影颜色可以调整阴影，不必修改组件。例如，在深色主题中可移除浮层的阴影，由表面颜色体现层级：

```css
@layer project {
  .theme-dark {
    --sf-shadow-overlay: none;
  }
}
```

## 限制

- `elevation-{n}` 将在 2027-01-01 后停用（`utility-c20-elevation-former`）。`sf-upgrade` 会找到旧类并提示对应的类对；由于每次要替换成两个类，它不会自动改写。
- 层级类对会设置 `background-color` 和 `box-shadow`。同一元素上的其他背景色类或阴影类会与它们冲突。

## 相关内容

- [元素阴影](/zh-hans/utilities/shadows/element-shadow/)
- [悬浮层级](/zh-hans/guide/colour/elevation/)
- [背景颜色](/zh-hans/utilities/background/background-color/)
- [边框、圆角与层级](/zh-hans/guide/size-and-type/borders-and-radii/#边框)
