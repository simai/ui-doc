---
title: "组件状态"
description: "了解组件如何表示悬停、按下、焦点、禁用、加载和错误，以及如何设置每种状态。"
---

# 组件状态

状态表示组件当前正在发生什么。下表列出了触发每种状态的标记和可见效果。

| 状态 | 触发方式 | 显示效果 |
|:---|:---|:---|
| 悬停 | `:hover` | 填充或边框颜色加深一级 |
| 按下 | `:active`，切换控件也可使用 `active` 类 | 在悬停基础上再加深一级 |
| 键盘焦点 | `:focus-visible` | 显示焦点环 |
| 禁用 | 原生 `disabled` 属性，非控件元素使用 `disabled` 类 | 填充、边框和文字变淡，不响应操作 |
| 只读 | 原生 `readonly` 属性 | 可以聚焦和选中文字，无悬停反馈 |
| 加载中 | `loading` 类、`aria-busy="true"` 和 `disabled` | 使用禁用外观，加载指示器出现在图标位置或按钮文字上方 |
| 错误 | 根元素和控件均有 `error` 类，并设置 `aria-invalid="true"` | 边框和提示使用错误色 |

设置状态时遵循以下规则：

- **优先使用原生属性。** 按钮的禁用外观由 `:disabled` 控制，`disabled` 属性也让浏览器阻止操作。`aria-disabled="true"` 向辅助技术传达禁用状态，但不改变样式。仅为按钮添加 `disabled` 类会取消悬停和按下反馈，只有 `surface` 外观还会显示禁用样式，见 [组件与作者的无障碍职责](/zh-hans/guide/components/surfaces-and-accessibility/#组件与作者的无障碍职责)。
- **禁用元素不响应操作。** 悬停和按下的样式规则都排除了禁用元素，因此被禁用的按钮不会高亮。
- **加载期间禁用按钮。** 通过 `disabled` 避免重复点击。不论原来是哪种外观，加载中一律采用禁用外观。唯一的加载指示器是 [加载指示器](/zh-hans/components/feedback/spinner/)，大小与图标相同，会替换图标或覆盖在文字上方。文字仍占原位，按钮宽度不变。请求由应用管理，加载状态也由应用解除。
- **提供错误提示。** 红色轮廓不足以说明问题，还应在旁边解释如何修正输入，见 [表单字段](/zh-hans/guide/components/form-fields/)。
- **一个组件只显示一个焦点环。** 焦点环围住用户看到的整个控件，例如围住 `sf-input-field` 而非内部的 `<input>`。焦点环由 `outline` 和令牌 `--sf-focus--width`、`--sf-focus--style`、`--sf-focus--color`、`--sf-focus--offset` 绘制，因此能保留浮起元素的阴影。有填充色的按钮还会绘制与文字同色的内线，让深色主题下的焦点环能与填充背景区分开。
- **遵循系统偏好。** 强制颜色模式下使用系统颜色绘制焦点环；用户要求减少动态效果时，过渡会被关闭，加载指示器显示静止帧。

有关智能组件如何声明自身状态，以及如何表示加载中、空数据和错误，见 [七种数据状态](/zh-hans/guide/smart-components/data/#七种数据状态)。

**另请参阅：** [焦点](/zh-hans/guide/size-and-type/focus/)、[字段的错误状态](/zh-hans/guide/components/form-fields/#错误)、[七种数据状态](/zh-hans/guide/smart-components/data/#七种数据状态)。
