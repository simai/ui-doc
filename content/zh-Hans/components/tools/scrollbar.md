---
title: "滚动条"
description: "所有可滚动区域共用一种滚动条。滚动条在滚动时显示，空闲时隐藏，所占空间始终保留。"
profile: reference
---

# 滚动条

:badge[sf-scrollbar]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

SIMAI Framework 会自动为所有可滚动区域添加相同的滚动条，无需单独启用。总宽度为 14 像素：滑块宽 6 像素，与内容及区域外缘各相距 4 像素。轨道透明，滑块两端为圆形。滑块通常使用所在区域的边框色（`--sf-outline`），按住时使用该区域的次要文字色。滚动条的空间始终保留，显示或隐藏时不会使文字移位。

默认情况下，区域首次显示、用户滚动、指针接近边缘或焦点进入区域时，滚动条会出现。停止操作一秒后自动隐藏。触摸屏和强制颜色模式使用系统滚动条。Firefox 采用相同的颜色和隐藏逻辑，但宽度由浏览器决定。

`sf-scrollbar` 是单个 `sf-scrollbar__viewport` 区域的外层容器。它为区域添加键盘停靠点及名称，在仍有隐藏内容的一侧显示边缘渐隐效果，并将 `data-mode` 中的关键字转换成滚动条类。

## 示例

:::example {id="components/scrollbar/overview" label="带滚动条的列表"}
:::

## 标记结构

最简标记见上方示例：根元素 `sf-scrollbar` 的直接子元素为 `sf-scrollbar__viewport`，内容应置于该子元素内。

- 由使用场景决定高度（横向滚动时为宽度），内容在此范围内滚动。
- 只有直接子元素 `sf-scrollbar__viewport` 会滚动。
- 使用 `aria-label` 或 `aria-labelledby` 为区域设置无障碍名称。

## 变体

### 滚动条外观

以下类可组合使用，添加在可滚动区域上。对于 `sf-scrollbar`，请将相同的关键字写入 `data-mode`，并用空格分隔，例如 `data-mode="thin flush"`。

| 类名 | `data-mode` 关键字 | 行为 | 适用位置 |
| :--- | :--- | :--- | :--- |
| `scrollbar-always` | `always` | 始终可见 | 表格、日志、代码和长信息流 |
| `scrollbar-thin` | `thin` | 细滑块：通常为 2 像素，靠近边缘时为 6 像素 | 侧边导航、目录 |
| `scrollbar-flush` | `flush` | 边缘不留间距 | 紧贴窗口或面板边缘的无边框区域 |
| `scrollbar-square` | `square` | 无圆角 | 矩形区域、媒体 |
| `scrollbar-hidden` | `hidden` | 隐藏滚动条 | 带渐隐边缘或箭头的横向标签组和选项卡 |

菜单、选择列表、侧栏、窗口、带边框列表、文本框和整个页面通常都使用默认外观，无需修饰类。

:::example {id="components/scrollbar/modes" label="默认滚动条及 always、thin、hidden 模式"}
:::

### 滚动轴

`data-axis="horizontal"` 适用于横向排列的内容。区域沿水平方向滚动，边缘的渐隐效果会随书写方向调整。

:::example {id="components/scrollbar/horizontal" label="横向滚动"}
:::

## 用法

### 边缘渐隐

如果区域边缘仍有未显示的内容，该边缘就会逐渐淡出，提示读者可以继续滚动。脚本使用 `data-sf-scrollbar-more` 属性（`start`、`end` 或 `both`）标记相应边缘，样式按 `--sf-scrollbar-fade-size`（默认为 `--sf-space-2`）决定渐隐范围。如果所有内容均可见，或已滚动至该侧尽头，就不再显示渐隐。使用 `0px` 可以关闭区域的渐隐效果。滚动条位于区域旁，不受渐隐影响。

### 旧关键字

以下旧写法在 2027-01-01 前仍受支持，使用时会在 `SF.deprecations` 中记录并提示替代写法：

| 旧写法 | 替代写法 |
| :--- | :--- |
| `data-mode="overlay"`, `data-mode="standard"` | 省略即可，这是默认行为 |
| `data-mode="persistent"` | `data-mode="always"` |
| `data-sf-scrollbar` | `data-mode` |
| `scroll-hover` | 省略即可，滚动条会自动隐藏 |
| 指定颜色的 `scroll-subtle`、`scroll-bg-*`、`scroll-*` | 省略即可，颜色取自所在区域 |
| `scroll-radius-1…4`, `scroll-bg-radius-1…4` | 省略即可（默认圆角），或使用 `scrollbar-square` |
| `scroll-1…4`, `scroll-bg-1…4` | 省略即可（默认宽度固定），细滚动条使用 `scrollbar-thin` |
| `scrollbar` 类 | 省略即可，所有可滚动区域均自带滚动条 |

## 无障碍

- 若 `sf-scrollbar__viewport` 尚未设置 `tabindex="0"`，脚本会补上，并赋予 `region` 角色。无障碍名称优先取区域的 `aria-label` 或 `aria-labelledby`，其次取外层容器的 `aria-label`，最后使用页面语言对应的“滚动”。键盘用户可以使用方向键、Page Up、Page Down、Home 和 End 滚动。
- 如果滚动条是提示还有更多内容的唯一线索，请勿使用 `scrollbar-hidden`。至少应露出一部分被裁切的内容。
- 开启“减少动态效果”后，滚动条立即显示或隐藏，无过渡动画。

## JavaScript

组件脚本在页面加载时和插入新标记后查找 `.sf-scrollbar` 根元素。`SF.Scrollbar.init(target)` 初始化 `target` 内的根元素，`SF.Scrollbar.destroy(root)` 移除事件处理程序。脚本在根元素上写入 `data-sf-scrollbar-overflow`（可滚动时为 `true`）和 `data-sf-scrollbar-more` 属性。组件不派发事件。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-scrollbar` |
| 组成部分 | `sf-scrollbar__viewport` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

组件会读取由修饰类赋值的变量。下表说明外观的组成。这些变量供内部使用，名称和实现可能变化。项目应通过共用令牌调整外观；若需深度定制智能组件，请修改其模板（见[组件变量](/zh-hans/guide/components/what-is/#组件变量)）。默认值来自区块的基础规则（`.sf-scrollbar`）；无默认值时仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-scrollbar--fade-direction` | 未指定，由修饰类设置，例如 `.sf-scrollbar__viewport`：`to bottom` | `mask-image` |
| `--sf-scrollbar--fade-end` | 未指定，由修饰类设置，例如 `.sf-scrollbar__viewport`：`0px` | `mask-image` |
| `--sf-scrollbar--fade-start` | 未指定，由修饰类设置，例如 `.sf-scrollbar__viewport`：`0px` | `mask-image` |

## 另请参阅

- [目录](/zh-hans/smart/navigation/contents/)
