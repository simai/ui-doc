---
title: "链接"
description: "跳转至其他页面、章节或文件，并在整个界面中保持一致的外观。"
profile: reference
---

# 链接

:badge[sf-link]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

链接指向其他页面、页内章节或文件。要在当前页面保存、提交或打开窗口，请使用[按钮](/zh-hans/components/actions/buttons/)。

## 示例

:::example {id="components/link/overview" label="正文中的链接"}
:::

## 标记结构

上方示例展示了最简标记：原生 `<a>` 使用 `sf-link` 类，`href` 包含真实目标地址，`sf-link-content` 包含链接文字。

- `sf-link` 是行内 flex 容器，可嵌入段落，较长的链接文字可在容器内换行。
- 链接文字放在 `sf-link-content` 内。
- 在文字之前或之后放置图标 `<i class="sf-icon sf-link-icon" aria-hidden="true">`。图标大小等于链接的行高。
- 浏览器负责跳转，链接无需附加脚本。

## 变体

### 图标

图标可说明跳转方向或类型：返回箭头放在文字前，前进箭头放在文字后。图标与文字相距 4 像素，高度与周围文字的行高一致：字号／行高为 16/24 时图标高 24 像素，为 14/20 时图标高 20 像素。无论是否有图标，都需要保留文字标签。

:::example {id="components/link/icon" label="文字前后的图标"}
:::

### 正文与导航中的链接

正文中的链接始终带下划线。默认下划线使用 48% 不透明度的链接色，悬停和按下时则使用完整颜色。在导航、菜单和表格（`<nav>`、`<menu>`、`role="navigation"`、`role="menu"`、`<table>` 等角色）中，链接文字本身就是条目名称，仅在悬停或键盘聚焦时显示下划线。

:::example {id="components/link/places" label="正文与导航中的链接"}
:::

### 新标签页

对带 `target="_blank"` 的链接，Framework 自动在最后一个词后添加 `arrow_outward` 图标。图标与文字等大（如字号为 16 时图标为 16），间距为 4 像素，换行时图标会与末词保持在一起。屏幕阅读器以页面语言播报“将在新标签页打开”。无需自行添加这段说明或图标。如果链接不再打开新标签页，标记会自动移除。

Framework 也会跟踪稍后出现或发生变化的链接。`SF.newTabLink.refresh(root)` 可立即为 `root` 节点内的链接添加标记，`SF.newTabLink.opensNewTab(link)` 可判断 Framework 是否将链接识别为在新标签页打开。组件内部的链接由组件自行提示，Framework 不会修改。

:::example {id="components/link/new-tab" label="在新标签页打开的链接"}
:::

### 彩色背景上的链接

在彩色背景（如 `bg-primary`）上，链接使用所在区域的文字颜色并保留下划线，读者可以凭下划线识别链接。

:::example {id="components/link/on-color" label="填充背景上的链接"}
:::

## 状态

悬停时链接使用 `--sf-link-hover` 色，按下时使用 `--sf-link-active` 色。下划线会保留，并使用完整颜色。默认情况下，已访问链接与普通链接的外观相同。在页面区域或 `<html>` 上设置 `data-sf-visited="on"` 属性，即可为已访问链接启用独立颜色 `--sf-link-visited`。这些状态由组件自动处理。

### 禁用

暂时无法跳转时，请移除 `href` 并添加 `aria-disabled="true"`，使链接移除下划线并使用禁用文字颜色。没有 `href` 的 `<a>` 不会获得焦点或跳转，并会向屏幕阅读器声明不可用。仅添加 `disabled` 类只改变外观，链接仍可打开。请在旁边说明不可用的原因。

:::example {id="components/link/disabled" label="禁用"}
:::

### 焦点

使用 Tab 键移至链接时，`:focus-visible` 会显示宽 2 像素的焦点环，与文字相距 2 像素，圆角为 4 像素。示例通过 `focus-visible` 类模拟焦点，组件 CSS 也会按对应伪类的方式处理该类。

:::example {id="components/link/state-focus" label="获得焦点的链接"}
:::

## 无障碍

- 链接文字应说明目标，例如使用“套餐说明”，避免使用“这里”或“了解更多”。屏幕阅读器可能会脱离正文，单独朗读页面上的链接列表。
- 使用 `aria-hidden="true"` 对屏幕阅读器隐藏装饰性图标。
- 对将在新标签页打开的链接，Framework 会在文字后显示图标，并为屏幕阅读器提供隐藏说明。下载文件请使用[文件下载](/zh-hans/components/actions/download-file/)组件，它会提供专门的下载提示。
- 按 Enter 可打开链接。焦点环由组件绘制。
- 正文中的下划线让用户不依赖颜色也能识别链接，请保留段落内链接的下划线。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-link` |
| 组成部分 | `sf-link-content`, `sf-link-icon`, `sf-link__content`, `sf-link__icon` |
| 修饰类 | `sf-link--navigation` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

组件会读取由修饰类赋值的变量。下表说明外观的组成。这些变量供内部使用，名称和实现可能变化。项目应通过共用令牌调整外观；若需深度定制智能组件，请修改其模板（见[组件变量](/zh-hans/guide/components/what-is/#组件变量)）。默认值来自区块的基础规则（`.sf-link`）；无默认值时仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-link--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-link--color` | `var(--sf-place--ink, var(--sf-link))` | `color` |
| `--sf-link--gap` | `var(--sf-gap--icon-inline, var(--sf-space-1/4))` | `gap`, `margin-inline-start` |
| `--sf-link--text-decoration` | `underline` | `text-decoration-line` |
| `--sf-link-icon--size` | 未指定，由修饰类设置，例如 `.sf-link :where(.sf-link__icon, .sf-link-icon)`：`1em` | `height`, `block-size`, `width`, `inline-size` |

## 另请参阅

- [按钮](/zh-hans/components/actions/buttons/)
