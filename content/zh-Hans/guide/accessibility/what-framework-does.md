---
title: "框架内置的无障碍功能"
description: "了解 SIMAI Framework 默认提供的焦点、键盘操作、角色、文字缩放、动态效果、对比度与语言支持。"
---

# 框架内置的无障碍功能

网站无需额外配置即可使用下列功能。SIMAI Framework 在新版本中通过自身的测试检查这些行为。

| 功能 | 工作方式 |
|:---|:---|
| 文字缩放 | 文字和元素的尺寸使用 `rem`。调整浏览器字号或缩放页面时，整个网站随之缩放，内容不会被裁切。 |
| 可见焦点 | 无论浅色还是深色主题，通过 Tab 键能到达的每个元素都有 `:focus-visible` 焦点环，颜色由 `--sf-focus` 指定。 |
| 键盘操作 | 智能组件支持 Tab、Enter、空格和 Escape；方向键可在列表和菜单内移动。各组件的具体按键见[组件的角色与按键](/zh-hans/guide/accessibility/components/)。 |
| 角色和名称 | 组件自行设置角色、名称和状态（`aria-expanded`、`aria-pressed`、`aria-current`），并通过 `role="status"` 区域播报变化。 |
| 系统对比度主题 | 在 `forced-colors: active`（如 Windows 对比度主题）下，组件使用系统颜色，仍能辨认轮廓、边框和焦点。 |
| 减少动态效果 | `prefers-reduced-motion` 和“停止动态效果”设置可关闭动画、自动滚动及其他动态效果。 |
| 提高对比度 | 启用 `prefers-contrast: more` 时，较淡的边框和次要文字改用完整的正文颜色。 |
| 减少透明效果 | 启用 `prefers-reduced-transparency` 时，玻璃和模糊效果会替换为不透明的纯色。 |
| 深色主题 | 配色使用 `light-dark()` 定义明暗色对，随系统或用户选择切换，两种主题都保持对比度。 |
| 语言 | 组件根据最近的 `lang` 属性选择文字。语言注册表收录了十一种语言，也可注册自定义文案。 |
| 从右向左书写 | 间距和方位使用逻辑属性，设置 `dir="rtl"` 即可让布局左右镜像。 |
| “跳到主要内容”链接 | 如果页面有主内容区域，且尚无此类链接，框架核心会在 `<body>` 最前面添加一个。 |
| 显示设置 | 通过 `SF.displaySettings` 和[显示设置](/zh-hans/guide/accessibility/display-settings/)面板，用户可将字号放大到 200%，选择五种配色方案，并调整间距、图片和动态效果。选择仅保存在用户的浏览器中。 |

## 网站作者负责什么

框架无法判断页面内容的含义。作者需要安排标题层级、编写图片替代文本、链接文字和错误提示，检查自定义配色的对比度，并确保放大时布局可以换行。具体步骤见[网站作者检查清单](/zh-hans/guide/accessibility/author-checklist/)。

## 相关内容

- [表面与无障碍](/zh-hans/guide/components/surfaces-and-accessibility/)：边框、组件高度和图标颜色各有什么作用。
- [对比度](/zh-hans/guide/colour/contrast/)：文字和边框的最低对比度。
