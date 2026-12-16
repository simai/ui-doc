---
title: "轮播"
description: "逐项展示内容，支持翻页按钮、分页指示和自动播放。"
profile: reference
---

# 轮播

:badge[sf-carousel]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

`sf-carousel` 是[内容滑块](/zh-hans/components/overlays-media/slider/)的旧名称。Framework 现在统一使用 `sf-slider`。轮播组件可继续使用至 2027-01-01，首次加载时会在 `SF.deprecations` 中记录一次。新页面请使用内容滑块。

## 示例

:::example {id="components/carousel/overview" label="轮播"}
:::

## 标记结构

迁移轮播标记时，可按下表替换：

| 旧写法 | 新写法 |
| :--- | :--- |
| `sf-carousel` | `sf-slider` |
| `sf-carousel-switch` 按钮 | 滑块的箭头按钮 |
| `sf-carousel-pagination` 分页 | 滑块的指示点和计数器 |
| `sf-carousel-rotation` 按钮 | 支持暂停的自动播放 |
| `data-delay` | `data-autoplay-delay`（滑块也能识别此旧名称） |
| 高度 `--sf-carousel--block-size` | 宽高比 `data-ratio`（`16/9`、`4/3`、`3/2`、`1/1`、`21/9`）：幻灯片填满具有该比例的区域 |
| 按钮外观 `sf-carousel-switch--media` | 带背景的箭头 `sf-slider-arrows--plate` |
| 分页外观 `sf-carousel-pagination--*` | 带背景的指示点 `sf-slider-dots--plate` |

迁移前，轮播组件与滑块使用同一引擎，沿用滑块的交互文案、快捷键以及箭头和指示点样式。

## 无障碍

轮播组件和滑块提供相同的无障碍功能：具名区域、描述当前位置的幻灯片编号（如“第 2 张，共 5 张”）、指示点组中的单一 Tab 停靠点，以及自动播放的暂停按钮。详见[内容滑块](/zh-hans/components/overlays-media/slider/#无障碍)。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 组成部分 | `sf-carousel-pagination`, `sf-carousel-pagination--big`, `sf-carousel-pagination--no-background`, `sf-carousel-pagination--primary`, `sf-carousel-pagination-item`, `sf-carousel-pagination-item--active`, `sf-carousel-rotation`, `sf-carousel-switch`, `sf-carousel-switch--big`, `sf-carousel-switch--media`, `sf-carousel-switch--primary` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

组件会读取由修饰类赋值的变量。下表说明外观的组成。这些变量供内部使用，名称和实现可能变化。项目应通过共用令牌调整外观；若需深度定制智能组件，请修改其模板（见[组件变量](/zh-hans/guide/components/what-is/#组件变量)）。默认值来自区块的基础规则（`.sf-carousel`）；无默认值时仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-carousel--block-size` | `var(--sf-g3)` | `height`, `block-size` |
| `--sf-carousel-control--backdrop` | `blur(var(--sf-blur-large))` | `backdrop-filter` |
| `--sf-carousel-control--background-color` | `var(--sf-surface-media)` | `background-color` |
| `--sf-carousel-control--color` | `var(--sf-on-surface-media)` | `color` |
| `--sf-carousel-control--radius` | `var(--sf-radius-rounded)` | `border-radius` |
| `--sf-carousel-control--state` | 未指定，由修饰类设置，例如 `:root:not([data-sf-scheme]) :is(.sf-carousel-switch:not(.sf-carousel-switch--primary), .sf-carousel-rotation):hover`：`var(--sf-scrim-control-state-hover)` | `background-image` |
| `--sf-carousel-pagination--backdrop` | 未指定，由修饰类设置，例如 `.sf-carousel-pagination--primary`：`none` | `backdrop-filter` |
| `--sf-carousel-pagination--background-color` | `var(--sf-surface-media)` | `background-color` |
| `--sf-carousel-pagination--radius` | `var(--sf-radius-rounded)` | `border-radius` |
| `--sf-carousel-pagination-item--color` | `var(--sf-on-surface-media)` | `color` |

## 另请参阅

- [滑动引擎](/zh-hans/components/tools/swiper/)
- [内容滑块](/zh-hans/components/overlays-media/slider/)
