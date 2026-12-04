---
title: "无障碍"
description: "了解智能组件如何声明角色、无障碍名称的确切来源、按键及其动作，以及组合组件如何向屏幕阅读器播报内容，浏览器又如何验证每个示例。"
---

# 无障碍

组件清单以可自动检查的方式描述无障碍行为，包括组件的角色、无障碍名称的来源、各按键执行的动作，以及要向屏幕阅读器播报的内容。本页介绍部件和组合组件的 `accessibility` 配置，以及如何在浏览器中进行检查。

## `accessibility` 配置

```json
"accessibility": {
  "role": "spinbutton",
  "name": {"from": ["label", "slot:label", "aria-label"]},
  "keys": {"Tab": "reach", "ArrowUp": "step:+1", "ArrowDown": "step:-1",
           "PageUp": "step:+page", "PageDown": "step:-page",
           "Home": "to:min", "End": "to:max", "Enter": "commit"}
}
```

## 无障碍名称与其来源完全一致

- `name.from` 按优先级列出名称来源，例如设置、插槽和 `aria-label`。每个示例都必须至少提供一个名称来源。
- **名称必须准确。** 计算出的无障碍名称必须与 `from` 中第一个非空来源的文字完全相同。
- 帮助文本、说明和提示通过无障碍描述（`aria-describedby`）提供。如果开关把说明放进自身的 `<label>`，屏幕阅读器就会将它作为名称的一部分读出，违反这项要求。

## 按键及其动作

`accessibility.keys` 将按键映射到标准规定的动作。可声明的动作如下：

| 动作 | 按键的作用 |
|:---|:---|
| `reach` | 让用户用键盘到达元素。 |
| `toggle:<state>` | 切换状态，例如 `toggle:checked`。 |
| `step:<±n 或 ±page>` | 按一个步长或一页的步长改变值。 |
| `to:<min、max、first 或 last>` | 移至边界值、首项或末项。 |
| `focus:<next、prev、first 或 last>` | 移动焦点。 |
| `open`、`close` | 打开或关闭。 |
| `commit`、`revert` | 确认输入或撤销输入。 |
| `select` | 选择当前项。 |
| `activate` | 激活具有按钮行为的非按钮元素，例如行、卡片、磁贴或步骤。 |
| `remove` | 当多选字段的搜索框为空时，按 Backspace 删除最后一个已选值。 |

如果按键仅在特定设置下生效，使用 `when` 声明条件：

```json
"Escape": {"effect": "close", "when": {"orientation": "horizontal"}}
```

除了无障碍配置中的按键，清单还通过顶层字段 `keyboard` 分别声明宿主、`row`、`cell`、`header` 和 `panel` 等元素的键盘行为：

```json
"keyboard": {"row": {"ArrowDown": "focus:next", "Enter": "open"}}
```

字段之所以命名为 `keyboard`，是因为组合组件还要用 `keys` 声明数据键，两者需要能够出现在同一份清单中。

每个已声明的按键都必须至少在一个示例中实际触发。如果文档承诺支持某个按键，而组件没有实现它，就属于错误。

## 组合组件播报的内容

- 与其他组件一样，组合组件声明自己的角色和名称。
- `accessibility.announces` 列出需要播报的值，例如 `{"total": "polite"}`。组合组件渲染一个实时区域（live region），值变化时将对应的文案写入这一区域。

```json
"accessibility": {"role": "region", "name": {"from": ["runtime.title"]},
                  "announces": {"total": "polite"}}
```

- 播报数据状态时，应从词典中读取“正在加载列表”“找到 25 条记录”等文案。不要直接读出 `loading`、`ready` 等内部标识符。
- 如果组合组件渲染标题，标题级别取自 `heading-level` 设置。未提供该设置时，组件以组标签的形式显示文字。以下 `sf-record-list` 仅用于说明，发行包中没有这个标签：

```html
<sf-record-list collection="orders" heading-level="2"></sf-record-list>
```

## 浏览器中的检查

每个示例都要检查以下内容：

- 从无障碍树中读取角色和名称，确认名称与其来源完全一致。
- 实际按下 `accessibility.keys` 中的每个按键，确认能观察到声明的动作。
- 元素或其内部获得焦点的部分显示清晰可见的焦点环。
- 值发生变化时，无障碍树中的 `checked`、`expanded`、`valuenow` 或 `selected` 状态随之变化，或在实时区域中播报变化。
- axe-core 检查无 `serious` 及以上级别的问题。页面级规则（`heading-order`、`region`、`landmark-*`）在整个示例页面上运行。

此外还会检查组件是否声明了副作用并指定了版本。

## 另请参阅

- [语言](/zh-hans/guide/smart-components/language/)介绍屏幕阅读器播报的文案来自哪里。
- [对话框与面板](/zh-hans/guide/smart-components/layers/)介绍浮层中的焦点管理。
- [检查](/zh-hans/guide/smart-components/quality/)列出组件的全部检查。
