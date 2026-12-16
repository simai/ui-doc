---
title: "对比度"
description: "对比度决定文字是否易读，以及用户能否发现控件。"
---

# 对比度

对比度决定文字是否易读，以及用户能否发现控件。框架按照 WCAG 的可测量阈值选择颜色，并通过契约测试检查这些阈值。

## 对比度阈值

| 检查对象 | 最低对比度 | 依据 |
|:---|:---|:---|
| 需要阅读的文字 | 4,5 : 1 | WCAG 1.4.3 |
| 控件边框、传达信息的图标和焦点指示器 | 3 : 1 | WCAG 1.4.11 |
| 区域边缘和分隔线 | 无最低要求 | 用户无需借助它们找到控件 |
| 禁用元素 | 无最低要求 | 仍然应当可见（见[禁用状态](/zh-hans/guide/colour/colour-roles/#禁用状态)） |

## 中性色角色的对比度

下列值由中性色基础值计算得出，背景为页面表面 `--sf-surface-page`。

| 角色 | 浅色主题 | 深色主题 | 用途 |
|:---|---:|---:|:---|
| `--sf-on-surface` | 17,2 : 1 | 14,7 : 1 | 主要文字 |
| `--sf-on-surface-variant` | 6,5 : 1 | 5,9 : 1 | 辅助文字 |
| `--sf-on-surface-muted` | 3,2 : 1 | 2,9 : 1 | 仅用于禁用内容和装饰 |
| `--sf-outline` | 3,1 : 1 | 4,1 : 1 | 控件边框 |
| `--sf-outline-variant` | 1,3 : 1 | 1,9 : 1 | 区域边缘 |
| `--sf-outline-disabled` | 1,9 : 1 | 2,3 : 1 | 禁用控件的边框 |

**控件边框的对比度接近最低阈值。** 对比度为 4.5:1 或 6:1 的实色边框在视觉上过重，而区域边框的 1.3:1 又不足以帮助用户找到字段。在没有悬停高亮的触屏设备上尤其如此。因此，控件边框以 3:1 为基准：浅色主题为 3.1:1，深色主题为 4.1:1。

**浮起面板的辅助文字随层级而变。** 深色主题中的表面随层级上升而变亮，同一种辅助文字颜色无法始终满足 4.5:1。页面上方的各层都有独立的角色：`--sf-on-surface-card-variant`、`--sf-on-surface-raised-variant`、`--sf-on-surface-popup-variant` 和 `--sf-on-surface-popup-nested-variant`。位置对应的背景类（如 `bg-surface-popup`）会自动使用该角色（见[表面与阴影](/zh-hans/guide/colour/elevation/)）。

**色块上的辅助文字也有专用角色。** 半透明色块 `--sf-surface-container` 在浅色主题中比背景暗，在深色主题中比背景亮。使用 `--sf-on-surface-variant` 时，深色主题中页面和区域上的对比度分别为 4:1 和 3.5:1；浅色主题中，色块叠在 `--sf-surface-3` 上时为 4.3:1。对于从页面到 `--sf-surface-3` 的每一级表面，`--sf-on-surface-container-variant`（浅色主题为 `neutral-35`，深色主题为 `neutral-85`）均可达到至少 4.5:1：

| 色块下方的表面 | 浅色主题 | 深色主题 |
|:---|---:|---:|
| 页面 `--sf-surface-page` | 6,4 : 1 | 8,6 : 1 |
| 区域 `--sf-surface-area` | 6,2 : 1 | 7,6 : 1 |
| `--sf-surface-2`（深色主题中的卡片） | 5,7 : 1 | 6,6 : 1 |
| `--sf-surface-3`（深色主题中的浮起表面） | 5,1 : 1 | 5,7 : 1 |

内容下方带有色块的组件和工具类 `bg-surface-container` 会自动使用该角色代替 `--sf-on-surface-variant`。进度条、滑块等指示器的轨道不含文字，因此保留原来的角色（见[表面及其内容](/zh-hans/guide/colour/colour-roles/#表面及其内容)）。

## 检查对比度

以下契约测试检查对比度是否达到要求：

- `control-boundary` 根据基础值计算控件边框的对比度。
- `elevation-text` 检查各悬浮层级以及 `--sf-surface-container` 色块上的文字对比度。
- `muted-role` 和 `icon-colour-roles` 确保需要阅读的内容使用对比度足够的角色。

这些契约测试检查框架源代码，发行包中不包含测试。在项目中调整调色板后，请使用 WCAG 对比度检查工具检查相同的颜色组合。要检查的组合与阈值见[新调色板的对比度](/zh-hans/guide/colour/palettes/#新调色板的对比度)。

## 另请参阅

- [边框](/zh-hans/guide/colour/colour-roles/#边框)：边框角色。
- [三个系列](/zh-hans/guide/colour/transparency/#三个系列)：线条的不透明度刻度。
- [表面与阴影](/zh-hans/guide/colour/elevation/)：悬浮层级与辅助文字。
- [框架质量原则](/zh-hans/guide/standards/quality-principles/)与[框架如何自检](/zh-hans/guide/standards/framework-checks/)：检查项和标准。
