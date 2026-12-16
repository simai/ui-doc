---
title: "表面与无障碍"
description: "了解组件使用的边框、表面与阴影、图标颜色角色，以及框架与标记作者分别承担的无障碍职责。"
---

# 表面与无障碍

本页介绍如何为组件选择边框、层次和图标颜色，以及组件自身与页面作者分别需要满足哪些无障碍要求。

## 表面、层次与边框

组件共用边框角色、配套的表面与阴影，以及图标颜色角色。不同部件按其用途选取。

### 控件边框与区域边框

组件使用两种中性边框角色，见 [边框](/zh-hans/guide/colour/colour-roles/#边框)。`--sf-outline` 是**控件边框**，适用于字段、下拉列表、复选框、开关和轮廓按钮。用户在悬停或聚焦之前就需要找到字段，触屏设备甚至没有悬停操作，因此默认状态下控件边框在两种主题中的对比度都至少为 3:1，见 [对比度](/zh-hans/guide/colour/contrast/)。`--sf-outline-variant` 是**区域边框**，适用于分隔线、卡片和面板边缘；用在交互控件上会过淡。禁用边框 `--sf-outline-disabled` 比可操作控件的边框更淡，但仍能让人看清控件的形状。

### 成对选择表面与阴影

下拉列表、上下文菜单、弹出面板等浮起的内容，每一层都使用**同一位置对应的一对表面与阴影**，例如 `--sf-surface-popup` 与 `--sf-shadow-overlay`。配对原因见 [表面与阴影](/zh-hans/guide/colour/elevation/)，背景用途见 [表面背景](/zh-hans/guide/colour/surfaces/)。组件应按位置取阴影。少数例外，如滑块滑钮、开关滑钮、强调图标以及被拖动元素的副本，都在 `elevation-shadow` 契约中记录了原因。

### 图标颜色

组件图标只使用三种角色之一：`on-surface`（主要文字）、`on-surface-variant`（弱化文字）、`on-surface-disabled`（禁用）。选择方法见 [图标颜色的三种角色](/zh-hans/guide/colour/colour-roles/#图标颜色的三种角色)。

**另请参阅：** [边框](/zh-hans/guide/colour/colour-roles/#边框)、[表面与阴影](/zh-hans/guide/colour/elevation/)、[页面上的层次](/zh-hans/guide/size-and-type/borders-and-radii/#悬浮层级)、[图标颜色的三种角色](/zh-hans/guide/colour/colour-roles/#图标颜色的三种角色)。

## 组件与作者的无障碍职责

组件提供通用的无障碍行为，其他部分取决于作者提供的标记。

组件提供：

- 可见的焦点环，并支持强制颜色模式。
- 对比度至少为 3:1 的控件边框。
- 字段标签、提示和错误消息与控件的关联。
- 构造函数生成的按钮默认使用 `type="button"`，避免意外提交表单。
- 逻辑方位属性，使同一套标记可用于从左向右和从右向左书写的页面。
- 按系统偏好关闭动画。

作者负责：

- **按用途选择原生元素。** 执行操作用 `<button>`，导航用 `<a>`，输入用 `<input>`。避免用 `<div>` 模拟按钮。需要按钮外观的链接仍使用链接元素，套用按钮的类和部件：`<a href="/start/" class="sf-button sf-button--default sf-button--primary sf-button--size-1"><span class="sf-button-text-container">开始</span></a>`。Loader 通过类识别按钮，与元素类型无关。普通链接颜色不会覆盖这种按钮外观。链接没有 `disabled` 属性和相应的禁用外观；目标不可用时，不应输出可点击链接。
- **提供无障碍名称。** 标签描述操作结果，例如用“保存”代替“是”。没有文字的按钮应设置 `aria-label`。
- **隐藏装饰性图标。** 使用 `aria-hidden="true"`。
- **标记切换状态。** 只有真正的切换按钮才组合使用 `active` 与 `aria-pressed`。
- **提供错误消息**，说明用户如何修正。
- **告知操作结果**，在按钮旁边或状态区域显示反馈。
- **处理禁用按钮的外观。** `.sf-button` 根据原生 `disabled` 属性应用禁用颜色。`disabled` 类会取消悬停与按下样式，只有 `surface` 外观还会据此应用禁用色。`aria-disabled="true"` 本身不改变外观。如果按钮必须保留在焦点顺序中而使用 `aria-disabled`，项目 CSS 应通过 `--sf-surface-disabled`、`--sf-on-surface-disabled` 和 `--sf-outline-disabled` 表现禁用状态，见 [禁用状态](/zh-hans/guide/colour/colour-roles/#禁用状态)。

**自定义数字步进器。** 输入数字时优先选择现成的 [数量字段](/zh-hans/components/forms/quantity/)（`sf-quantity`）或原生 `<input type="number">`。原生 `<input>` 保存值，浏览器提供键盘操作和角色。如果自行实现“减少—当前值—增加”控件，应为显示值的元素设置 `role="spinbutton"`、`aria-valuenow`、`aria-valuemin`、`aria-valuemax` 和 `tabindex="0"`，并支持以下按键：

| 按键 | 操作 |
|:---|:---|
| 上方向键 | 增加一个步长 |
| 下方向键 | 减少一个步长 |
| Page Up / Page Down | 如果定义了大步长，按大步长增加或减少 |
| Home | 设为最小值 |
| End | 设为最大值 |

“减少”和“增加”使用带有无障碍名称的原生 `<button>`；值到达范围边界时禁用对应按钮。控件通过 `change` 事件通知已确认的值变更，见 [change 事件](/zh-hans/guide/smart-components/page/#change-事件)。

实现时还应处理以下细节：

- **名称和值。** 控件组和显示值的元素都通过 `aria-labelledby` 引用可见标签。如果数字缺少单位难以理解，可设置 `aria-valuetext`，例如“3 张票”。为每个实例生成独立 ID，例如使用模块计数器 `project-counter-${++sequence}`。基类没有内置的 ID 生成方法。
- **边界处的焦点。** 如果当前获得焦点的按钮因为到达边界而被禁用，浏览器可能将焦点移回 `<body>`，使键盘用户失去当前位置。禁用前先将焦点移到显示值的元素。
- **播报。** 屏幕阅读器会根据 `aria-valuenow` 朗读键盘操作产生的变化，不要在状态区域重复播报。点击按钮的结果则在控件内部唯一的 `role="status"` 区域中以“标签：值”的形式播报。用 `sr-only` 在视觉上隐藏该区域，数值本身已经可见。
- **按住按钮。** 不必实现长按自动重复，`sf-quantity` 每次按下只改变一个步长。
- **值的外观。** 框架没有用于独立数值元素的字段类。`sf-quantity` 提供带框数值；项目自定义元素可使用 `border-1 border-solid border-outline` 绘制控件边框。
- **左右方向键。** 这两个键是可选的。如果支持它们，则在从右向左的页面上应交换方向，见 [文本方向](/zh-hans/guide/size-and-type/directions/)。按下时通过 `element.matches(':dir(rtl)')` 获取方向，框架没有专用的辅助函数。
- **大步长。** 只有项目定义了大步长时，Page Up 和 Page Down 才改变值，否则不执行操作。
- **无最大值。** 不设置 `aria-valuemax`，End 不执行操作。同理，无最小值时省略 `aria-valuemin`，Home 不执行操作。
- **禁用整个控件。** 为两个按钮设置 `disabled`，为显示值的元素设置 `aria-disabled="true"` 并停止响应修改值的按键。保留其 `tabindex="0"` 和焦点环，让键盘用户仍能聚焦并读取数值。

在项目中检查 Tab、Enter 和空格键、可见焦点、禁用与加载状态，并在浅色和深色主题、窄屏以及两种书写方向下测试。

**另请参阅：** [焦点](/zh-hans/guide/size-and-type/focus/)、[组件状态](/zh-hans/guide/components/states/)、[名称、标签与提示](/zh-hans/guide/components/form-fields/#名称-标签与提示)。
