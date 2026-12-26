---
title: "组件设置与尺寸"
description: "了解控制组件外观、状态、内容、尺寸和配色方案的设置，以及组件共用的尺寸等级。"
---

# 组件设置与尺寸

组件使用相同的术语指定外观、状态、内容和配色方案，也共用一套尺寸等级。

## 组件的通用设置

每项设置为组件的一个可变特征命名。下面列出标准设置及其取值。

### 每项设置回答一个问题

一个组件可以有多项相互独立的设置。普通组件通过修饰类表达这些设置，智能组件使用标签属性，两者的命名一致。

| 名称 | 回答的问题 | 类名示例 |
|:---|:---|:---|
| `appearance` | 以什么外观绘制元素？ | `sf-button--outline`、`sf-input--filled` |
| `status` | 元素要传达什么状态？ | `sf-alert--error`、`sf-badge--success` |
| `kind` | 元素承载什么内容，或属于什么类型？ | 如 `icon`、`avatar`、`checkbox`、`file` |
| `size` | 使用共用尺寸阶梯中的哪一级？ | `sf-button--size-1`、`sf-input--size-2` |
| `scheme` | 采用哪一组语义配色？ | `sf-button--primary`、`sf-button--on-surface` |

常见取值：

- `appearance`：按钮支持 `default`、`tonal`、`outline`、`ghost` 等，字段支持 `bordered` 和 `filled`。
- `status`：消息使用统一的 `neutral`、`info`、`success`、`warning`、`error`。普通按钮、图标按钮和菜单项只有 `danger` 状态，表示破坏性操作。
- `scheme`：`primary`、`secondary`、`on-surface`、`on-surface-variant`。
- `size`：使用 [组件共用的尺寸阶梯](#组件共用的尺寸阶梯) 中的等级。

这些设置可以组合。例如，标签既可以是复选框（`kind`），也可以表达成功状态（`status`），并采用幽灵样式（`appearance`）。

### 配色方案与状态

`scheme` 选择使用的**色系**。同一种外观可以搭配不同方案：`outline primary` 和 `outline on-surface` 的按钮轮廓相同，颜色不同。

`status` 指定元素**要表达的含义**。按钮只有破坏性操作使用状态配色，即 `status="danger"`。按钮的修饰类只能指定一种颜色，因此同时指定状态和配色方案时，状态优先：

```html
<!-- “删除”：轮廓外观，破坏性操作 -->
<button type="button" class="sf-button sf-button--outline sf-button--danger sf-button--size-1">
  <span class="sf-button-text-container">删除</span>
</button>
```

### 标准名称与兼容性

标记中请使用 [每项设置回答一个问题](#每项设置回答一个问题) 所列的标准名称和取值。框架对旧名称的支持及淘汰方式见 [变更生命周期](/zh-hans/guide/connection/change-lifecycle/)。

旧名称在兼容期内仍可使用。如果同一个元素同时使用旧名称和标准名称，以标准名称为准。旧名称可在 [变更生命周期](/zh-hans/guide/connection/change-lifecycle/) 和组件参考页的表格中查到。

**按问题查找设置。** 要改外观，找 `appearance`；要提示错误，找 `status`；要换内容类型，找 `kind`。如果组件目前只提供一个 `type` 设置，从它支持的取值可以判断实际含义。

### 行为、HTML 属性与组件专用设置

- `mode` 决定元素的**行为**，例如弹窗立即加载还是按需加载、列表选择已有标签还是添加标签。
- `<input>` 和 `<button>` 的原生 `type` 属性由 HTML 定义。
- 高度（`height`）和圆角（`radius`）是部分组件的专用设置。高度通过调整垂直内边距改变控件高度，同时保持尺寸等级，见 [高度：height](/zh-hans/guide/size-and-type/size-ladder/#高度设置-height)。智能按钮使用 `height` 属性，普通按钮使用 `sf-button--height-low`、`sf-button--height-high`、`sf-button--height-highest` 类。默认高度无需添加类。

**另请参阅：** [变更生命周期](/zh-hans/guide/connection/change-lifecycle/)、[高度：height](/zh-hans/guide/size-and-type/size-ladder/#高度设置-height)、[组件共用的尺寸阶梯](#组件共用的尺寸阶梯)、[普通组件与对应的智能组件](/zh-hans/guide/components/smart-twin/)。

## 组件共用的尺寸阶梯

所有组件都从同一套等级中取值（见 [统一的尺寸阶梯](/zh-hans/guide/size-and-type/size-ladder/)）。每个组件只实现自己需要的等级，但等级名称一致，同尺寸组件无需微调即可对齐。每一级都规定了文字行高、控件高度、图标大小，以及图像与文字标签之间的距离。

**相同 `size` 的字段和按钮等高。** 例如，尺寸为 `1` 的字段和按钮可以直接并排对齐。

**表单字段有三种尺寸：`1/2`、`1`、`2`。** 按钮等其他组件可能提供更多等级，具体以组件参考页为准。

组件遵循统一的几何规范（见 [几何规范与验证](/zh-hans/guide/size-and-type/geometry/#几何尺寸的标准与验证)）。部件按所属等级的行高取尺寸，若放不下，应检查内边距。边框计入总高度，因此有无轮廓的按钮等高。字段与展开列表、标签与控件等相关部件的内容起点应对齐，计算方式见 [组件部件的尺寸等级](/zh-hans/guide/size-and-type/size-ladder/#组件部件的尺寸等级) 和 [控件内边距与对齐轴](/zh-hans/guide/size-and-type/spacing/#控件内边距与对齐轴)。框架通过浏览器实测桌面和移动宽度下的结果，允许误差为零。

**另请参阅：** [统一的尺寸阶梯](/zh-hans/guide/size-and-type/size-ladder/)、[几何规范与验证](/zh-hans/guide/size-and-type/geometry/#几何尺寸的标准与验证)、[字段外观与尺寸](/zh-hans/guide/components/form-fields/#字段外观与尺寸)。
