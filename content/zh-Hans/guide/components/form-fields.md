---
title: "表单字段"
description: "了解表单字段的通用结构，以及如何关联标签、提示和错误消息，选择尺寸并组织字段组。"
---

# 表单字段

表单字段是采用相同结构和规则的最大一类组件。本页介绍字段的组成、标签和消息的关联、错误状态、外观、尺寸和分组。

## 字段的组成

一个字段除了 `<input>` 外，还包含分工不同的部件：

| 部件 | 类或元素 | 用途 |
|:---|:---|:---|
| 外层 | `label.sf-input` | 将标签关联到控件，表示整个字段的状态 |
| 标签 | `sf-input-label` > `sf-input-text` | 显示字段名称 |
| 必填标记 | `sf-input-required` | 显示星号。无障碍名称取自 `sf-input-text`，不含星号；必填状态由 `required` 传达 |
| 输入区域 | `sf-input-field` | 绘制边框、填充和焦点环，内部放置图标、控件及尾部文字 |
| 控件 | 原生 `<input>` | 管理名称、值、类型、焦点、验证、提交和重置 |
| 消息 | `sf-input-hint-text-wrap` | 显示填写提示或错误消息 |

多行文本框、下拉列表、电话号码字段和数量控件也有功能相同的部件。复选框、开关与单选按钮则由选择标记、标签和可选说明组成。复选框对应 `sf-checkbox-box`、`sf-checkbox-label` 和 `sf-checkbox-description`。单选按钮与开关使用各自的根名称，例如 `sf-radio-button-box`、`sf-radio-button-description`、`sf-switch-description`。

**值由原生控件持有。** 浏览器负责管理值、验证、提交和重置表单。组件负责呈现。

## 名称、标签与提示

三者用途不同：

- `name` 是提交数据时使用的字段名。
- 标签为用户和辅助技术提供字段名称。
- 提示说明填写格式或填写后的用途。

占位文本适合展示简短的格式示例，**不能代替标签**，因为开始输入后它就消失了。在紧凑面板中可将标签从视觉上隐藏，但需在无障碍树中保留它。

字段脚本会为控件分配 ID。如果作者未指定其他无障碍名称，脚本通过 `aria-labelledby` 关联标签，通过 `aria-describedby` 关联消息；出现错误时还会设置 `aria-invalid` 和 `aria-errormessage`。作者只需提供正确的结构。

## 错误

为外层和控件同时添加 `error` 类，并将错误消息放入平时显示提示的部件，标明其类型为错误。字段脚本自动设置 `aria-invalid`、`aria-describedby` 和 `aria-errormessage`：

```html
<label class="sf-input sf-input--size-1 sf-input--bordered error flex flex-col">
  <span class="sf-input-label flex"><span class="sf-input-text">项目代码</span></span>
  <span class="sf-input-field items-cross-center transition flex">
    <input class="error" type="text" value="demo space">
  </span>
  <span class="sf-input-hint-text-wrap" data-field-message="error">请使用拉丁字母，不要输入空格</span>
</label>
```

在代码中调用 `SF.Input.setState(element, {invalid: true, errorMessage: '…'})` 即可更新状态；也可以用 `error` 替代 `invalid`。函数会更新类和关联属性。清除错误时，传入 `{invalid: false, errorMessage: '填写提示'}`，无提示则传入空字符串。只设置 `invalid: false` 会移除错误类和 `aria-invalid`，但会保留消息文字。

## 字段外观与尺寸

字段支持 `bordered`（带边框）和 `filled`（色调填充）两种外观。焦点在填充型字段内时，该字段显示边框，以提示可以输入。错误、禁用和只读字段保留各自的外观。

所有字段共用 `1/2`、`1`、`2` 三个尺寸等级和相同的几何规则。同尺寸的文本框、多行文本框、下拉列表和电话字段，在同一列中边缘对齐；下拉面板与自己的字段对齐，见 [组件共用的尺寸阶梯](/zh-hans/guide/components/settings/#组件共用的尺寸阶梯) 和 [控件内边距与对齐轴](/zh-hans/guide/size-and-type/spacing/#控件内边距与对齐轴)。复选框、单选按钮和开关的选择标记沿文本行排列，与标签首行的中心对齐。

## 字段分组与更改事件

关联的复选框或单选按钮应放在带有 `<legend>` 的 `<fieldset>` 中，使整组具有共同的无障碍名称。普通控件的值由用户改变时，原生 `change` 事件从 `<input>` 冒泡。智能组件也使用 `change`：对于复选框、单选按钮、开关和输入字段，事件从内部原生控件冒泡；对于下拉列表、日期选择器和按钮组，事件从组件标签本身发出。通过代码赋值不会触发 `change`。

## 完整表单示例

下面的注册表单包含三个字段、一个复选框和一个提交按钮，均采用等级 `1`。字段与按钮等高且边缘对齐，复选框标记也从同一条边开始。与其他表单一样，字段之间使用 `gap-1`（`--sf-space-1`），字段与按钮之间使用 `gap-3`（`--sf-space-3`）。单列表单使用行长度量 `measure`（约 65 个字符）限制宽度，避免字段在宽屏上横跨整个页面，见 [行长](/zh-hans/utilities/typography/text-max-width/)。

`novalidate` 关闭浏览器自带的弹出提示，但仍可使用原生验证。有效值由 `required`、`type`、`minlength` 和 `pattern` 决定，脚本通过 `checkValidity()` 查询结果。字段在提示所在的 `sf-input-hint-text-wrap` 中显示消息。试着提交空表单，或不输入内容就离开字段。示例的选项卡提供标记和脚本；此处仅展示提交结果，不会发送数据。

:::example {id="guide/form-fields/signup" label="注册表单" preview=sandbox}
:::

验证过程如下：

1. 用户尚未离开字段时不显示错误。离开字段（`blur`）或提交表单时才进行验证。
2. 提交时一次验证所有字段。如有错误，则取消提交，并将焦点移到**第一个无效字段**。这样屏幕阅读器可以朗读标签和错误消息，键盘用户也能直接修正。
3. 修正后恢复字段的提示：首次出错前保存原文字，恢复时将其传给 `errorMessage`。
4. 服务器端验证由应用负责。收到服务器的验证结果后，在相应字段上调用 `SF.Input.setState`。如果服务器返回的页面已有错误，`sf-input-hint-text-wrap` 内是错误消息。将原提示存入 `sf-input` 外层的 `data-hint` 属性，示例脚本会读取它并在修正后恢复。字段脚本加载时会设置 `aria-invalid` 和 `aria-errormessage`；只有页面还需在无 JavaScript 时工作，才需要服务器直接输出 `aria-invalid`。
5. 使用 `aria-hidden` 向屏幕阅读器隐藏星号，必填状态由 `required` 传达。在第一个字段前用一行文字解释星号：`<p class="text-1/2 color-on-surface-variant">带 * 的字段为必填项</p>`。
6. 必须勾选的同意框在 `input` 上设置 `required`。`SF.Input` 和 `SF.Checkbox.setState` 不负责复选框错误消息，表单脚本应在 `sf-checkbox` 上添加 `error`，在 `input` 上设置 `aria-invalid="true"`，并在 `aria-describedby` 指向的 `sf-checkbox-description` 中显示错误。勾选后清理错误状态，见 [复选框的错误状态](/zh-hans/components/forms/checkbox/#错误)。
7. 在 `sf-modal` 内，表单字段是可在重新渲染时被替换的副本，见 [插槽内容如何以副本呈现](/zh-hans/smart/overlays/modal/#插槽内容以副本显示)。因此应按字段的 `name` 保存提示，并在每次验证时重新查询字段元素。

**另请参阅：** [组件共用的尺寸阶梯](/zh-hans/guide/components/settings/#组件共用的尺寸阶梯)、[组件状态](/zh-hans/guide/components/states/)、[组件与作者的无障碍职责](/zh-hans/guide/components/surfaces-and-accessibility/#组件与作者的无障碍职责)、[控件内边距与对齐轴](/zh-hans/guide/size-and-type/spacing/#控件内边距与对齐轴)。
