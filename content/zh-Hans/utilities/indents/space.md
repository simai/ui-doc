---
title: "相邻子项间距"
description: "这些类已弃用，兼容显示至 2027-01-01。新标记应使用父容器的间隙类。"
---

# 相邻子项间距

SIMAI Framework 正在移除 `space-x-*` 和 `space-y-*`（C212 (4)）。在 2027-01-01 前仍会保留原有效果，加载器会将页面上的首次使用记录到 `SF.deprecations`。新标记应使用下面的替代写法。

在弹性或网格父容器上用 `gap-x-N` 或 `gap-y-N` 设置子项间隙。`space-x-reverse` 和 `space-y-reverse` 也将随之移除。见[项目间隙](/zh-hans/utilities/grid-and-flexbox-utilities/gap/)。

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:space-x-0`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; 从视口宽度 lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; 从视口宽度 lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; 从视口宽度 lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); 从视口宽度 lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); 从视口宽度 lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); 从视口宽度 lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); 从视口宽度 lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); 从视口宽度 lg: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); 从视口宽度 lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); 从视口宽度 lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); 从视口宽度 lg: var(--sf-e0)` |

CSS 变量名中的斜杠需转义，如 `var(--sf-space-1\/4)`。
