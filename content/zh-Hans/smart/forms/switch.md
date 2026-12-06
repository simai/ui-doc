---
title: "开关"
description: "点击即可启用或停用设置，无需另行确认。"
---

# 开关

:badge[sf-switch]{variant=outline scheme=on-surface size=1/2} :badge[1.10.3]{variant=outline scheme=on-surface size=1/2}

点击开关后，设置立即生效。标签应说明设置的内容，如“通知”或“紧凑模式”；当前是否开启由开关的位置表示，无需用“开启”或“关闭”作标签。如果用户需要确认后随表单提交该值，请使用[复选框](/zh-hans/smart/forms/checkbox/)。

要用 CSS 类实现同样的效果，请参阅[开关](/zh-hans/components/forms/switch/)。`<sf-switch>` 根据属性生成相应的标记。

## 示例

:::example {id="smart-components/switch/overview" label="效果" preview=sandbox log="change sf-field-reset" log_console=true log_open=false}
:::

## 标记

给开关设置标签。若用于表单，还要提供字段名称和值。

```html
<sf-switch name="compact" value="on" label="紧凑模式"></sf-switch>
```

- 开关必须有名称。通过 `label` 显示可见标签；如果页面负责显示标签，则使用 `aria-label`。用 `description` 添加说明，也可在 `label` 和 `description` 插槽中放入标记。
- 如果页面自行显示标签，例如记录面板已在开关旁显示字段名，应省略 `label`，改用 `aria-label`。无障碍名称会传递给原生 input，标签不会重复显示。有可见标签时，`aria-label` 不起作用。
- 若要随表单提交值，请设置 `name` 和 `value`。如果省略 `value`，打开的开关会提交 `on`。
- 组件内部生成原生 `<input type="checkbox" role="switch">`，使用传入的 `name` 和 `value`。轨道和滑块是该控件的视觉表现。

## 变体

### 尺寸

`size` · 默认值 `1` · [属性参考](#属性)

`size` 可取 `1/2`、`1` 或 `2`。应与同一表单中的字段和按钮采用相同尺寸。

:::example {id="smart-components/switch/sizes" label="尺寸 1/2、1 和 2"}
:::

### 轨道长度

`short` · 默认关闭 · [属性参考](#属性)

在紧凑的设置列表中，可使用短轨道节省行内空间。其长度为高度的 1.5 倍，常规轨道为 2 倍。

:::example {id="smart-components/switch/track" label="普通且短的路径"}
:::

### 组成

`label`、`description`、`help` · [属性参考](#属性)

`label` 指定设置名称，`description` 说明它的作用。`help` 在标签后添加问号按钮，点击后显示补充说明，按钮的无障碍名称由设置标签生成，如“详细信息：…”。

:::example {id="smart-components/switch/labels" label="组成"}
:::

## 状态

### 已打开

`checked` · [属性参考](#属性)

`checked` 表示开关已打开。用户切换时，元素随开关位置添加或移除该属性。

:::example {id="smart-components/switch/state-checked" label="关闭和打开"}
:::

### 已禁用

`disabled` · [属性参考](#属性)

`disabled` 禁止切换开关。禁用的开关不会随表单提交。

:::example {id="smart-components/switch/state-disabled" label="已禁用"}
:::

## 行为

### 表单中的值

打开的开关会包含在 `FormData` 和提交的数据中，关闭的开关不会。重置表单将恢复标记中 `checked` 指定的初始状态。

### 应用设置与事件

点击时内部 input 发出原生 `change` 事件，经过 `<sf-switch>` 向上冒泡。事件不带 `detail`。通过 `event.target.checked` 读取新状态并立即应用设置。

调用 `setChecked()` 和 `setDisabled()` 可从代码中控制开关状态和可用性，不会发出 `change`。保存失败时应将开关恢复到原来的位置。

```js
const compact = document.querySelector('sf-switch[name="compact"]');
compact.addEventListener('change', async (event) => {
  const enabled = event.target.checked;
  try {
    await saveSetting('compact', enabled);
  } catch {
    compact.setChecked(!enabled);
  }
});
```

示例中的紧凑模式会立即缩小列表间距。启用“服务器无响应”后保存会失败，开关和列表将恢复原状。

:::example {id="smart-components/switch/apply" label="保存失败时还原设置" preview=sandbox}
:::

## 无障碍

- 开关需要无障碍名称。使用可见的 `label`，或在页面自行显示标签时设置 `aria-label`，后者会传递给内部 input。
- 内部 input 的 `role="switch"` 让屏幕阅读器能识别开关，并播报其开启或关闭状态。
- 每个开关都是独立的 `Tab` 停靠点。按 `Space` 切换状态。
- 滑块对辅助技术隐藏；原生 input 负责报告状态。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
|:---|:---|:---|:---|:---|
| `size` | 字符串 | `1` | `1/2`, `1`, `2` | 开关的尺寸，数值越大，开关越大。 |
| `short` | 布尔值 | 否 | — | 在紧凑行中使用短轨道，长度为高度的 1.5 倍而非常规的 2 倍。等同于静态标记中的 CSS 类 `sf-switch--short`。 |
| `label` | 字符串 | 空 | — | — |
| `description` | 字符串 | 空 | — | — |
| `help` | 字符串 | 空 | — | 标签末尾的问号帮助按钮（sf-help-mark）距离最后一个词 --sf-space-1/4。标签换行时按钮保留在最后一行。点击只打开说明，不会切换控件。可在 help 插槽中放入自定义 sf-help-mark。 |
| `position` | 字符串 | `start` | `start`, `end` | 指示器相对于文本的逻辑位置，与 sf-checkbox 相同（C251）。`end` 将其置于文本列之后的行末，并遵循文档的书写方向。 |
| `icon` | 字符串 | 空 | — | 滑块上的装饰性图标对应静态标记的 `.sf-switch-inner .sf-icon`（C251）。只设置一个图标时，两种状态都显示它。同时设置 `icon-on` 时，`icon` 表示关闭状态，滑块到达端点时切换图标。开关的名称仍由标签提供。 |
| `icon-on` | 字符串 | 空 | — | 开启时的滑块图标，对应静态标记的 `.sf-switch-icon--on`（C251）。此时 `icon` 是关闭时显示的图标，对应 `.sf-switch-icon--off`。 |
| `disabled` | 布尔值 | 否 | — | — |
| `name` | 字符串 | 空 | — | — |
| `value` | 字符串 | `on` | — | 开关打开时提交的值。省略时与原生复选框一样提交 "on"（simai/ui-source#38）。 |
| `invalid` | 布尔值 | 否 | — | 轨道边缘以错误颜色显示，并在原生开关上设置 `aria-invalid`。 |
| `error-message` | 字符串 | 空 | — | 字段处于错误状态时，在下方用错误颜色显示原因，与同系列字段（`sf-input`、`sf-input-choice`）保持一致。这段文字是原生控件的无障碍描述。未设置 `invalid` 时不显示。 |
| `checked` | 布尔值 | 否 | — | — |
| `aria-label` | 字符串 | 空 | — | 无可见标签时提供的无障碍名称，例如记录面板已经自行显示了标签。 |
| `inherited-value` | 字符串 | 空 | — | 指定尚未设置本地值时的开关状态，可用 true/on 或 false/off。滑块在指定位置淡化显示，并带有“继承”标记。此时复选框不提交值。设置该属性后，用户选择关闭会以 checked="false" 保存为本地值；缺少 `checked` 表示继承。重置按钮可恢复继承状态。 |
| `inherited-text` | 字符串 | 空 | — | 显示继承值时使用的标签。省略时按页面语言显示，例如“继承”或“inherited”。 |
| `reset-label` | 字符串 | 空 | — | 恢复继承值按钮的无障碍名称。省略时按页面语言显示，例如“恢复继承值”或“Reset to inherited”。 |

#### 通用属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
|:---|:---|:---|:---|:---|
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 说明 |
|:---|:---|:---|
| `getInputElement()` | 对象或空值 | 返回内部开关；若尚未渲染则返回 `null`。 |
| `setChecked(nextValue?: boolean)` | 对象 | 设置内部 input 的 checked 属性和选中状态，不会发出 change。 |
| `setDisabled(nextValue?: boolean)` | 对象 | 在组件和内部 input 上设置或移除 disabled。 |
| `setState(nextState: object)` | 对象 | 设置 `checked` 和 `disabled`。 |
| `onChange(handler: function, options?: object\|boolean)` | 对象 | 监听原生控件的 `change` 事件。 |
| `onFocus(handler: function, options?: object\|boolean)` | 对象 | 监听元素的 `focusin` 事件。 |
| `onBlur(handler: function, options?: object\|boolean)` | 对象 | 监听元素的 `focusout` 事件。 |
| `resetToInherited()` | 布尔值 | 与重置按钮一样恢复继承值：先发出可取消的 `sf-field-reset`，再清除本地值并将焦点移回字段。没有可重置的值、字段禁用或只读、或事件被取消时，返回 `false`。 |

### 事件

事件在元素上触发并向上冒泡。事件名中的动词遵循[通用词汇表](/zh-hans/guide/smart-components/names/)。基类事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `change` | `null` | 开关打开或关闭时触发。 |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | 用户点击“恢复继承值”时触发。此事件由支持继承的字段共用，表单可统一监听并根据 `detail.tag` 区分字段。事件在清除值之前触发，`preventDefault()` 可保留原值。否则字段清除本地值，发出常规 `change`，重新显示继承值并获得焦点。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-switch>`，契约 `smart.switch`，版本 `1.10.3` |
| 发行版本 | Framework 发行版 `ui-22467e65a6a9` |
| [就绪条件](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已有说明并通过专用场景测试，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 未提供占位内容。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其识别为开关。需要标签或 `aria-label`。按 `Tab` 聚焦，按空格键切换。 |
| 源文件 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/switch` |
| 类名规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-switch` |

## 另请参阅

- [复选框](/zh-hans/smart/forms/checkbox/)适合需要确认后随表单提交的值。
- [基于 CSS 类的开关](/zh-hans/components/forms/switch/)使用静态标记实现同一控件。
- 相关配方：[设置表单](/zh-hans/recipes/edit/settings-form/)。
