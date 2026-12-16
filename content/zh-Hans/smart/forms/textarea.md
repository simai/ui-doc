---
title: "多行文本框"
description: "输入评论、说明或反馈等多行文本，支持标签、提示和错误消息。"
---

# 多行文本框

:badge[sf-input-textarea]{variant=outline scheme=on-surface size=1/2} :badge[1.14.0]{variant=outline scheme=on-surface size=1/2}

多行文本框适合评论、任务说明、反馈或消息等自由文本。标签、提示和错误消息的用法与[单行文本框](/zh-hans/smart/forms/inputs/)相同。

使用 CSS 类的版本见[多行文本框](/zh-hans/components/forms/textarea/)，适合无需 JavaScript 的静态标记。

## 示例

填写请求并点击“提交”。说明过短时会显示错误；补充文字并移出输入框后，错误即会消失。示例下方的日志显示触发的事件及提交的值。

:::example {id="smart-components/textarea/overview" label="调用" preview=sandbox log_console=true log_open=false}
:::

为字段设置标签和表单字段名称：

```html
<sf-input-textarea label="发生了什么" name="details" rows="4"></sf-input-textarea>
```

## 适用场景

- **超过一行的自由文本**：评论、说明、反馈或求职信。
- **随内容增高的消息输入栏**使用 `flush` 外观嵌入自定义容器。见[消息输入栏](#消息输入框)。

## 不适用的场景

- **单行值**：姓名、电子邮件或主题可使用[单行文本框](/zh-hans/smart/forms/inputs/)。
- **带标题、列表和链接的文本**使用[富文本字段](/zh-hans/smart/forms/rich-text/)。

## 常见任务

### 标签旁的帮助说明

`help` · [属性参考](#属性)

`help` 在标签后添加“?”标记，用户可点击查看附加说明。标记不会增加标签行的高度，其名称包含标签文字，例如“了解更多：给快递员的备注”。`hint` 始终显示在字段下方。

:::example {id="smart-components/textarea/help" label="标签旁的问号"}
:::

### 文本长度

`maxlength`、`counter`、`minlength` · [属性参考](#属性)

设置 `maxlength` 后，达到长度上限的 80% 时，字段下方出现字符计数。超出上限后，计数和边框显示错误色并阻止提交，但文本会完整保留，用户可自行删减。`counter` 使计数始终可见。短于 `minlength` 时同样不能提交。请像[示例](#示例)一样，在提示中写明限制，使用户可以提前了解要求。

:::example {id="smart-components/textarea/counter" label="字符计数器"}
:::

### 随内容自动调整高度

`auto-grow`、`min-rows`、`max-rows` · 默认从 `3` 行增至 `10` 行 · [属性参考](#属性)

输入框根据内容从三行增至十行，之后在内部滚动；删除文字后会自动缩小。可用 `min-rows` 和 `max-rows` 更改范围。试着在第一个字段中输入几行文字。

:::example {id="smart-components/textarea/auto-grow" label="随内容自动调整高度" preview=inline}
:::

单行高度与相同尺寸的单行输入框和按钮一致。按 `Enter` 换行；如果聊天窗口需要按 `Enter` 发送，应由聊天窗口处理。

### 代码与技术文本

`spell-check`、`wrap` · [属性参考](#属性)

输入代码、地址和配置文件时，可用 `spell-check="false"` 关闭拼写检查。`wrap="hard"` 会在提交时包含字段因宽度而自动产生的换行。

:::example {id="smart-components/textarea/code" label="辅助文件无拼写检查"}
:::

### 消息输入框

`appearance="flush"` · [属性参考](#属性)

将无边框输入框和发送按钮放在同一容器内。边框、背景和焦点样式均由容器绘制，输入框占满其可用宽度，并随内容增高。

:::example {id="smart-components/textarea/flush" label="消息输入行"}
:::

示例中的容器由页面自行布局：输入框的包装元素占据剩余宽度，按钮位于其旁。当焦点位于容器内部时，由容器显示焦点样式，输入框不单独绘制焦点边框。请像示例一样用 `label` 或 `aria-label` 为输入框命名。

### 继承的值

`inherited-value`、`inherited-text`、`reset-label` · [属性参考](#属性)

如果字段没有自定义值，则可显示继承的文字，例如网站设置中的签名或父级栏目的内容。空字段以提示色显示该文本并标记“继承”，不将其作为表单值提交。输入自己的签名并点击重置按钮即可恢复显示继承文本。

:::example {id="smart-components/textarea/inherited" label="标签" preview=sandbox log_console=true log_open=false}
:::

## 外观

### 外观

`appearance` · 默认值 `bordered` · [属性参考](#属性)

默认外观带边框。填充背景仅用于表格上方的搜索和筛选。选择依据见[表单的背景与分组](/zh-hans/guide/colour/forms/#选择字段样式)。

:::example {id="smart-components/textarea/appearance" label="外观样式" preview=inline}
:::

| 值 | 适用场景 |
|:---|:---|
| `bordered` | 任意位置的表单均可使用的默认外观 |
| `filled` | 仅用于白色背景下表格或列表上方的搜索与筛选；同一表单内避免与带边框的输入框混用 |
| `flush` | 嵌入自定义容器的字段，如[消息输入栏](#消息输入框) |

### 尺寸

`size` · 默认值 `1` · [属性参考](#属性)

使用与其他表单字段相同的尺寸档位，使内边距和文字与同档位的单行文本框保持一致。

:::example {id="smart-components/textarea/sizes" label="尺寸" preview=inline}
:::

### 高度

`rows` · 默认值 `3` · [属性参考](#属性)

仅设置 `rows` 而不设置 `auto-grow` 时，输入框高度固定：两行适合简短输入，六行适合详细内容，超过高度后在内部滚动。添加 `resize` 可显示手柄供用户纵向调整高度，触摸屏上不显示。

:::example {id="smart-components/textarea/rows" label="两行和六行" preview=inline}
:::

## 状态

### 禁用

`disabled` · [属性参考](#属性)

禁用的字段不能修改，其值也不会随表单提交。

:::example {id="smart-components/textarea/state-disabled" label="不可用字段"}
:::

### 只读

`readonly` · [属性参考](#属性)

只读文本可选中和复制，并随表单提交。

:::example {id="smart-components/textarea/state-readonly" label="只读"}
:::

### 错误

`invalid`、`error-message` · [属性参考](#属性)

错误表明文字需要修正。错误消息取代提示，并与字段关联。页面负责设置和清除错误，如[示例](#示例)所示。

:::example {id="smart-components/textarea/state-error" label="带错误的字段"}
:::

## 通过代码操作

### 值与事件

`value` · [事件参考](#事件)

`<sf-input-textarea>` 内含带有指定 `name` 的原生 `<textarea>`。文本会进入 `FormData` 并随表单提交，浏览器在提交前校验 `required` 和长度限制。元素的 `value` 属性可读取或设置当前文本。

| 事件 | 触发时机 |
|:---|:---|
| `input` | 每当文本更改时 |
| `change` | 用户更改文本并离开字段时确认新值 |
| `sf-field-reset` | 用户点击重置按钮以恢复继承的文本 |

`input` 和 `change` 是输入框自身的事件，经 `<sf-input-textarea>` 冒泡。它们没有 `detail`，请通过 `event.target.value` 读取文字。事件显示在[示例](#示例)下方的日志中。

```js
const details = document.querySelector('sf-input-textarea[name="details"]');
details.addEventListener('change', (event) => {
  saveDraft(event.target.value);
});
details.focus();
```

调用 `<sf-input-textarea>` 本身的 `focus()` 即可聚焦输入框，无需查找内部 `<textarea>`。

## 无障碍

- 在 `label` 中设置可见标签。标签会关联到输入框并提供无障碍名称。仅设置 `placeholder` 无法命名输入框；没有可见标签时请设置 `aria-label`。
- 提示和错误消息通过 `aria-describedby` 关联到字段。设置 `invalid` 时字段还有 `aria-invalid` 和 `aria-errormessage`。
- `Tab` 可以聚焦或离开字段；在字段中按 `Enter` 会换行，不会提交表单。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
|:---|:---|:---|:---|:---|
| `size` | 字符串 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 字段尺寸档位与 sf-input 相同（1/3、1/2、1、2、3）；文字大小、左右内边距和单行高度与相同档位的 sf-input 一致。 |
| `width` | 字符串 | 空 | 空、`short`、`medium`、`long` | 按预期内容长度设置字段宽度：`short` 对应宽度标尺的 20 个字符单位（`--sf-field--width-short`，适合日期、数字和代码），`medium` 为 28 个单位（姓名、电话），`long` 为 44 个单位（路径、电子邮件、地址）。字段宽度不超过此值和父容器宽度。字符单位会随字号、密度和设备变化：字号为 16 时分别为 160 / 224 / 352 px，紧凑布局和手机上为 140 / 196 / 308 px。默认留空时占满容器宽度。 |
| `appearance` | 字符串 | `bordered` | `bordered`, `filled`, `flush` | 字段可使用带边框或填充背景的外观。使用 `flush` 时，字段不绘制自己的容器，可嵌入负责绘制外框和焦点样式的复合组件。 |
| `label` | 字符串 | 空 | — | 字段上方的可见标签，也是字段名称。省略时设置 `aria-label`。 |
| `required` | 布尔值 | 否 | — | 字段必填。标签显示必填标记，输入框获得 `required` 约束。 |
| `placeholder` | 字符串 | 空 | — | 字段为空时以弱化颜色显示示例文本，输入第一个字符后消失。不能代替标签。 |
| `autocomplete` | 字符串 | 空 | — | 给浏览器的自动填充提示，与 `autocomplete` 相同（email、tel、current-password、off）。留空时省略该属性。 |
| `inputmode` | 字符串 | 空 | 空、`none`、`text`、`tel`、`url`、`email`、`numeric`、`decimal`、`search` | 指定手机打开的键盘，对应浏览器的 `inputmode`（numeric、decimal、tel、email、url、search）。留空时根据字段类型选择。 |
| `minlength` | 数值 | — | — | 最少字符数，与浏览器的 `minlength` 一致；低于下限的文本无效。省略时不限制。 |
| `maxlength` | 数值 | — | — | 最大字符数。达到上限的 80% 时显示计数，超出上限后计数和边框使用错误色，字段进入 too-long 状态并阻止提交。文本始终完整保留，不会像原生 maxlength 那样截断。省略时没有上限，也不显示计数。 |
| `counter` | 布尔值 | 否 | — | 与 maxlength 搭配使用可始终显示计数，无需等到上限的 80%。 |
| `spell-check` | 布尔值 | 是 | — | 是否启用浏览器拼写检查，对应 `spellcheck`。默认开启。输入代码和标识符时请关闭。 |
| `wrap` | 字符串 | `soft` | `soft`, `hard` | 文本的提交方式：`soft` 保留用户输入的换行；`hard` 还包含由字段宽度产生的自动换行。对应浏览器的 `wrap`。 |
| `text` | 字符串 | `plain` | `plain`, `code` | 文本类型。plain 用于普通文本。code 用于代码或配置（跟踪脚本、robots.txt、JSON 等），采用系统等宽字体，关闭拼写检查和自动更正，保留输入的行且不自动换行，支持内部横向滚动。该模式没有代码高亮或补全功能。 |
| `hint` | 字符串 | 空 | — | 字段提示行；出错时在该位置显示错误消息。 |
| `help` | 字符串 | 空 | — | 标签文字后显示“?”帮助标记（sf-help-mark，样式 C133，位置见 C153 (8)）。标记和标签比输入值小一档，标签行高度保持不变。标记的无障碍名称包含主题，例如“了解更多：<标签>”。说明为空时不显示标记。 |
| `name` | 字符串 | 空 | — | 随表单提交值时使用的字段名称，与浏览器的 `name` 相同。 |
| `rows` | 数值 | `3` | — | 固定高度字段的可见行数，超出后在内部滚动。未启用 auto-grow 时决定固定高度；启用 auto-grow 且未指定 min-rows 时决定最少行数。 |
| `auto-grow` | 布尔值 | 是 | — | 字段在 min-rows 与 max-rows 之间随内容增高，超过 max-rows 后在内部滚动（普通表单字段默认从 3 行增至 10 行）。默认启用，除非设置了 auto-grow="false"、仅设置 rows 而省略 auto-grow（固定高度），或使用 flush 外观。flush 字段由父组件决定尺寸，仅显式设置 auto-grow 时自动增高；未另行指定 min-rows 和 max-rows 时从一行开始，不设上限。浏览器支持时使用 CSS field-sizing，否则由脚本处理。 |
| `min-rows` | 数值 | `3` | — | 自动增高字段的最少行数。省略时使用 rows；两者均省略时普通字段为 3 行，flush 字段为 1 行。单行高度与相同尺寸的单行输入框一致。 |
| `max-rows` | 数值 | `10` | — | 开始内部滚动前最多显示的行数。普通字段默认 10 行，flush 字段默认不限。小于 min-rows 的值按 min-rows 处理。 |
| `resize` | 布尔值 | 否 | — | 在固定高度字段（设置 rows 或 auto-grow="false"）上显示浏览器自带的纵向调整手柄。默认关闭；触摸屏和自动增高字段均不显示。 |
| `disabled` | 布尔值 | 否 | — | 字段无法输入或聚焦，也不随表单提交，显示为禁用状态。 |
| `readonly` | 布尔值 | 否 | — | 允许读取、选中和复制值，但禁止修改。该值随表单提交。字段边框改为区域边线。 |
| `invalid` | 布尔值 | 否 | — | 将值标记为无效：显示错误边框，为输入框设置 `aria-invalid`，并在下方显示 `error-message`。 |
| `error-message` | 字符串 | 空 | — | 值无效时，以错误颜色显示在字段下方并取代提示，辅助技术将其识别为字段的错误消息。 |
| `mask` | 布尔值 | 否 | — | 启用输入掩码：`mask-pattern`（或 `mask-options`）限制输入，固定字符由掩码显示。 |
| `mask-pattern` | 字符串 | 空 | — | 启用 `mask` 时使用的掩码：`0` 表示数字，`a` 表示字母，`*` 表示任意字符，`{...}` 表示包含在值中的固定部分，`[ ]` 表示可选后缀，`\` 转义下一个字符。其他字符仅用于显示。示例：`+{7} (000) 000-00-00`。 |
| `mask-options` | 字符串 | 空 | — | 无法用 `mask-pattern` 表示的掩码可使用完整 JSON 配置。其优先级高于 `mask-pattern`。无效的 JSON 会被忽略。 |
| `value` | 字符串 | 空 | — | 当前文本。页面设置此值时即使用受控字段，通过 `value` 属性可读取已输入的文字。 |
| `aria-label` | 字符串 | 空 | — | 没有可见标签时，直接应用到输入框的无障碍名称。可见标签优先。 |
| `aria-labelledby` | 字符串 | 空 | — | 为字段提供名称的元素的 `id`，直接应用于输入框。 |
| `inherited-value` | 字符串 | 空 | — | 没有自定义值时显示的继承文本。该文本使用提示色，字段下方显示“继承”标记。它只是提示，表单值仍为空。字段有自定义值后，可点击重置按钮恢复继承状态。 |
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
| `setState(nextState: object)` | 布尔值 | 将 disabled、error 或 invalid、errorMessage 和 value 应用于内部 textarea，并重新同步字段的无障碍语义。设置 value 会触发 input。若 textarea 尚未渲染，返回 false。 |
| `resetToInherited()` | 布尔值 | 与重置按钮一样恢复继承值：先发出可取消的 `sf-field-reset`，再清除本地值并将焦点移回字段。没有可重置的值、字段禁用或只读、或事件被取消时，返回 `false`。 |

### 事件

事件在元素上触发并向上冒泡。事件名中的动词遵循[通用词汇表](/zh-hans/guide/smart-components/names/)。基类事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `change` | `null` | 用户离开字段时确认更改。 |
| `input` | `null` | 值在输入时会变化。 |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | 用户点击“恢复继承值”时触发。此事件由支持继承的字段共用，表单可统一监听并根据 `detail.tag` 区分字段。事件在清除值之前触发，`preventDefault()` 可保留原值。否则字段清除本地值，发出常规 `change`，重新显示继承值并获得焦点。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-input-textarea>`，契约 `smart.input-textarea` 版本 `1.14.0` |
| 发行版本 | Framework 发行版 `ui-22467e65a6a9` |
| [就绪条件](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已有说明并通过专用场景测试，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 代码加载期间，组件位置会显示块状占位元素（服务端输出 `data-sf-skeleton="block"`）。详见[代码加载前的占位框](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其读作文本框。需提供标签或 `aria-label`，支持按 `Tab` 聚焦以及常规多行文本编辑操作。 |
| 源文件 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-textarea` |
| 类名规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-textarea` |

## 另请参阅

- [单行文本框](/zh-hans/smart/forms/inputs/) — 输入单行简短值。
- [富文本](/zh-hans/smart/forms/rich-text/) — 编辑带标题、列表和链接的文本。
- [使用 CSS 类的多行文本框](/zh-hans/components/forms/textarea/) — 以静态标记实现相同的字段。
- 相关配方：[设置表单](/zh-hans/recipes/edit/settings-form/)。
