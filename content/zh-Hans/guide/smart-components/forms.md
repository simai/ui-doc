---
title: "表单字段"
description: "了解参与表单提交的智能组件如何关联表单、确定提交值的格式、重置和恢复状态、声明校验错误，以及如何聚合表单、发出 input 和 change 事件并继承值。"
---

# 表单字段

智能字段在表单中的行为与原生 HTML 字段相同：表单可以读取并提交它的值，也可以重置和校验它。本页介绍清单的 `form` 配置、字段的职责、值校验、如何将组合组件用作表单，以及可复用的字段特征。其中第一个特征让字段可以继承值。

## `form` 配置

```json
"form": {"value": "value", "name": "name", "default": "value", "required": "required",
         "disabled": "disabled", "readonly": "readonly", "submits": "value", "reset": "default"}
```

这个分区指定哪个组件值用作字段值，名称、默认值、必填、禁用及只读状态从哪里读取，哪个值要提交给表单，以及重置后恢复为何值。

## 字段提供的保证

1. **与表单关联。** 字段是与表单关联的自定义元素（`static formAssociated`、`ElementInternals`）。`form.elements`、`FormData`、`fieldset[disabled]`、`form.reset()` 和 `:invalid` 直接作用于这个元素本身，而不是内部的隐藏 `input`。
2. **提交格式。** 字段以与页面语言无关的格式提交值。例如，字段可能显示 `2 567,50`，但提交的数值为 `2567.50`，使用小数点且不含分组符。未设置 `value` 的开关在选中时提交 `on`，与原生复选框一致。
3. **何时省略字段。** 已禁用或没有名称的字段不提交值；只读字段仍提交值。
4. **重置。** 调用 `form.reset()` 时，字段恢复默认值且不发出事件；浏览器调用 `formStateRestoreCallback` 时，字段恢复保存的状态。
5. **校验。** 字段提供 `validity`、`validationMessage`、`willValidate`、`checkValidity()`、`reportValidity()`、`setCustomValidity()`、`form` 和 `labels`。
6. **内部字段不参与页面表单。** 组件在 light DOM 中渲染。如果内部的 `<input>`、`<select>` 或开关带有 `name`，它就会被页面表单收集。因此内部字段不设置 `name`，由组件元素自身提交值。

标准要求使用 `ElementInternals` 提交值。目前还有部分字段通过隐藏的 `input` 提交值。

## 值校验

- 字段声明它能报告哪些无效状态，类别与浏览器的 `ValidityState` 相对应：

  ```json
  "validity": ["value-missing", "type-mismatch", "pattern-mismatch",
               "too-short", "too-long", "range-underflow", "range-overflow",
               "step-mismatch", "bad-input", "custom-error"]
  ```

- `invalid` 表示**显示给用户的**错误状态。只有在用户已操作字段且校验失败后才显示。
- 动作 `set-error {message}` 会设置 `custom-error` 并阻止提交。如果只改变字段颜色，仍允许提交，就不符合标准。目前 `sf-input-quantity` 和 `sf-input-image` 提供此动作。
- `error-message` 用于提供自定义错误消息。

```js
// #amount — 数量字段 <sf-input-quantity id="amount">
const amount = document.querySelector('#amount');
await amount.setError({ message: '数量超过库存' });
amount.form.reportValidity(); // false: 表单不会提交
```

## 将组合组件用作表单

如果组合组件的部件是表单字段，可以声明 `"form": {"aggregates": true}`。构建过程会提供以下接口：

| 类别 | 名称 | 行为 |
|:---|:---|:---|
| 值 | `valid` | 所有参与的部件都通过校验时为真。 |
| 值 | `value` | 按角色组织的部件值对象，例如 `{"inn": "7701234567", "contact[c1]": {"name": "…", "phone": "…"}}`。 |
| 动作 | `check-validity` | 全部有效时返回 `applied`；否则返回 `refused {reason: invalid}`，并显示各个部件的错误。 |
| 动作 | `reset` | 每个部件都恢复为默认值。 |

- 因 `if` 条件而缺席的部件，以及位于隐藏容器（`hidden`）中的部件，不计入 `valid` 和 `value`。详见[显示和隐藏部件](/zh-hans/guide/smart-components/assemblies/#显示和隐藏部件)。
- 在组合组件内部，`valid` 和 `value` 是由构建过程添加的派生键。规则和其他派生键可以读取，但不能写入。父组件像绑定其他值一样绑定它们。
- 在组合组件外包一层普通的 `<form>` 仍可正常工作，因为每个部件本身都与表单关联。

下面的派生键使提交按钮在表单无效时保持禁用：

```json
"keys":  {"cannot-submit": {"type": "boolean", "writer": "derived",
                            "from": {"left": {"key": "valid"}, "op": "no"}}},
"roles": {"submit": {"part": "sf-button", "bind": {"settings.disabled": "cannot-submit"}}}
```

## 事件 `input` 和 `change`

两个事件都只针对用户操作产生的变化。`change` 在值被确认时发出一次，例如按下 Enter、离开字段或单击步进按钮。持续按住步进按钮时，整段操作只发出一个 `change`。用户将值重置为继承值也算用户修改，来源标记为 `source: reset`。

## 共用特征

共用特征（trait）是多个组件共享的接口片段。只需定义一次，即可在组件清单中引用：

```json
"traits": ["field-inherit@1"]
```

- 特征对应一个目录，其中包含 `trait.json`（定义设置、值、事件和动作）、由 `<x-include>` 插入的模板片段，以及 `lang/` 目录。
- 构建过程将特征合并到组件接口。特征与组件成员重名会导致检查失败。
- 文档和 Studio 只展示一次特征定义，使用处提供链接。
- 特征提供的事件按特征命名，格式为 `sf-<特征>-<动词>`，并在 `detail` 中携带 `tag`。表单可借助一个监听器处理所有字段。组件还可以将自身的 `<标签>-<动词>` 事件名作为别名。

## `field-inherit` 特征：继承的值

字段可以显示从上一级栏目、模板或全局设置继承的值。`sf-input`、`sf-input-textarea`、`sf-dropdown`、`sf-input-color`、`sf-switch` 和 `sf-input-quantity` 使用此特征。它提供：

| 类别 | 成员 |
|:---|:---|
| 设置 | `inherited-value`（可选）、`inherited-text`（提示文字）、`reset-label` |
| 值 | `is-inherited` |
| 动作 | `reset-to-inherited`，返回 `applied` 或 `refused` |
| 事件 | `sf-field-reset {tag, value, inherited-value, name}`，可拒绝 |

字段没有自身值时：

- 继承值以提示的形式显示。在强制颜色模式下使用页面文本颜色，并标记为“已继承”，而不使用系统的占位文字颜色。
- 向表单提交空值，宿主元素带有 `data-inherited` 属性。
- 继承值**不能满足 `required`**，因为它只是提示，并非用户输入。

```html
<sf-input name="title" label="标题" inherited-value="公司新闻"
          inherited-text="继承自栏目设置" required></sf-input>
```

## 另请参阅

- [组件模型](/zh-hans/guide/smart-components/model/)介绍默认值与当前值。
- [在页面中使用组件](/zh-hans/guide/smart-components/page/)介绍 `change` 事件及可拒绝的请求。
- [检查](/zh-hans/guide/smart-components/quality/)介绍表单字段的检查。
