---
title: "富文本"
description: "支持编写含标题、列表、链接和引用的文本。字段值为 HTML，仅允许一组指定的标签。"
---

# 富文本

:badge[sf-input-rich]{variant=outline scheme=on-surface size=1/2} :badge[1.11.1]{variant=outline scheme=on-surface size=1/2}

富文本字段支持段落、二至四级标题、粗体、斜体、链接、列表和引用，并提供格式工具栏、撤销和重做操作。字段值为 HTML，仅包含允许的标签。输入纯文本时请使用[多行文本框](/zh-hans/smart/forms/textarea/)。

此字段的富文本编辑功能由 Smart 组件提供，没有仅使用 CSS 类的版本。

## 示例

:::example {id="smart-components/rich-text/overview" label="页面文本"}
:::

## 标记

为字段设置标签和表单字段名称：

```html
<sf-input-rich label="页面文本" name="body"></sf-input-rich>
```

`label` 设置可见标签；如果省略，请通过 `aria-label` 为字段命名。`hint` 显示在字段下方，`placeholder` 仅在没有文本时显示。`value` 包含由允许的标签组成的 HTML。

### 标签旁的帮助说明

`help` · [属性参考](#属性)

`help` 在标签后添加“?”标记，读者可点击查看补充说明。标记不会增加标签行的高度，其无障碍名称包含标签文字，例如“了解更多：商品描述”。`hint` 则始终显示在字段下方。

:::example {id="smart-components/rich-text/help" label="标签旁的问号"}
:::

## 变体

### 外观

`appearance` 设置字段外观。`bordered` 显示边框，`filled` 使用填充背景，两种样式与[多行文本框](/zh-hans/smart/forms/textarea/)相同。

:::example {id="smart-components/rich-text/appearance" label="外观样式"}
:::

### 尺寸

`size` 选择表单字段的尺寸档位：`1/2`、`1` 或 `2`。工具栏随字段一同缩放，其按钮和图标小一档，因此字段尺寸为 `2` 时按钮大于尺寸为 `1/2` 时。

:::example {id="smart-components/rich-text/sizes" label="尺寸"}
:::

### 高度

`rows` 设置文本区域的最少行数（默认为 6）。输入更多文本时，区域随之增高，直到达到 `max-rows` 设置的上限；之后可在区域内滚动。

:::example {id="smart-components/rich-text/rows" label="高度"}
:::

### 文本长度

`maxlength`、`counter` · [属性参考](#属性)

字符计数规则与[多行文本框](/zh-hans/smart/forms/textarea/#文本长度)相同：达到上限的 80% 时开始显示计数。超出上限后，计数和边框变为错误颜色，表单无法提交，但文本不会被截断。HTML 标记不计入字符数。设置 `counter` 可始终显示计数。

:::example {id="smart-components/rich-text/counter" label="带有计数器的公告"}
:::

## 状态

### 错误

`required` 要求文本非空。`invalid` 和 `error-message` 可在字段下方显示错误消息。

:::example {id="smart-components/rich-text/state-error" label="错误"}
:::

### 只读

使用 `readonly` 时仍可阅读和选中文本，工具栏会禁用，字段值随表单提交。

:::example {id="smart-components/rich-text/state-readonly" label="只读"}
:::

### 禁用

`disabled` 禁用整个字段，其值不会随表单提交。

:::example {id="smart-components/rich-text/state-disabled" label="不可用字段"}
:::

## 行为

### 值

字段值为 HTML 字符串，允许使用 `p`、`h2`、`h3`、`h4`、`strong`、`em`、`a`、`ul`、`ol`、`li`、`blockquote` 和 `br`。

- 链接仅保留 `href`，地址必须使用 `https:`、`mailto:`、`tel:` 或站内路径（如 `/zh-hans/guide/`）。其他地址的链接将转换为普通文本。
- 其他标签会被移除，但保留其中的文字。`script`、`style` 等元素会连同内容一起移除。`b` 和 `i` 分别转换为 `strong` 和 `em`。
- 块级元素之外的文本会放入 `p`。字段为空时返回空字符串，不会返回 `<p></p>`。
- 传入的值也会经过清理。字段对来自服务器的数据执行相同的过滤，只显示允许的标记。

保存时服务器仍须验证字段值。浏览器端清理用于保护正在浏览页面的用户，无法替代服务端存储校验。

:::example {id="smart-components/rich-text/cleaning" label="清除值"}
:::

### 工具栏与快捷键

文本上方的工具栏包含段落、二至四级标题、粗体、斜体、链接、无序列表、有序列表、引用、撤销和重做。同组按钮紧密排列，组间以细线分隔。按钮比字段小一个尺寸档位。

滚动长文本时，工具栏会固定在字段可见区域的顶部，方便继续编辑格式。如果页面带有固定页眉，可使用 `--sf-rich-text-sticky-top` 设置顶部偏移量。试着滚动示例中的文本。

:::example {id="smart-components/rich-text/toolbar" label="滚动时固定在顶部的工具栏"}
:::

| 动作 | 在 Mac 上 | 在其他系统中 |
|:---|:---|:---|
| 粗体 | ⌘ B | Ctrl B |
| 斜体 | ⌘ I | Ctrl I |
| 链接 | ⌘ K | Ctrl K |
| 取消 | ⌘ Z | Ctrl Z |
| 重试 | ⇧ ⌘ Z | Ctrl Shift Z 或 Ctrl Y |

链接在小型弹窗中编辑。地址输入框旁的按钮从左向右依次是“应用”和“移除链接”。按 Enter 应用地址，按 Esc 关闭弹窗。

粘贴或拖入的内容也会被清理。从 Word 或网页复制的内容仅保留允许的格式；纯文本以空行分段。将本页的一段文字复制到[示例](#示例)的字段中，即可看到链接得到保留，原有颜色和字体被移除。

### 窄屏工具栏

`overflow` · 默认值 `more` · [属性参考](#属性)

一行放不下所有工具时，`more` 保持单行布局，将整组按钮及分隔线移至行尾的“更多”菜单。先移入撤销和重做，再移入列表和引用。文本层级、粗体、斜体和链接仍显示在工具栏上。`overflow="wrap"` 允许将工具组换到下一行。

:::example {id="smart-components/rich-text/overflow" label="窄字段：“更多”菜单与换行"}
:::

### 表单值与事件

字段按普通表单控件的方式参与提交：以 `name` 指定的名称提交字段值，`form.reset()` 可恢复初始值。

- 输入、粘贴、点击工具栏按钮、撤销或重做引起的每次更改，都在清理完成后触发一次 `input`；
- 如果值已更改，焦点完全离开字段时会触发 `change`。在工具栏、链接输入框和文本之间移动焦点仍属字段内部操作；
- 通过代码设置值、重置表单或由浏览器恢复值不会触发这些事件。

```js
const field = document.querySelector('sf-input-rich[name="body"]');
field.addEventListener('change', () => save(field.value));
```

## 用法

### 新闻

发布新闻时，用文本输入框填写标题，用富文本字段编写正文。修改正文后点击“发布”，示例下方的日志会显示随表单提交的 HTML。

:::example {id="smart-components/rich-text/news" label="新闻" preview=sandbox log_console=true log_open=false}
:::

## 无障碍

- 使用 `label` 设置可见标签。如果没有可见标签，请通过 `aria-label` 为字段命名。
- 工具栏在 `Tab` 顺序中只占一个停靠点。用方向键、`Home` 和 `End` 在各按钮间移动，再按 `Tab` 进入文本区域。在文本中按 `Tab` 会离开字段，不会插入制表符。
- 格式按钮通过 `aria-pressed` 表明状态。当前不适用的按钮（例如列表中使用标题）仍可获得焦点，并标记为 `aria-disabled`。
- 浅色和深色主题下，文本和按钮的对比度均至少达到 AA 级。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
|:---|:---|:---|:---|:---|
| `size` | 字符串 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 与 sf-input 相同的尺寸档位（1/3、1/2、1、2、3），同时调整边框、内边距和文字。工具栏按钮小一档，字段为 1/3 时按钮也为 1/3。 |
| `appearance` | 字符串 | `bordered` | `bordered`, `filled` | 选择带边框或带填充背景的外观，与多行文本框的两种样式相同。 |
| `overflow` | 字符串 | `more` | `more`, `wrap` | 当一行无法容纳所有工具（C155）时，`more`（默认）保持单行，将工具组及其分隔线移至行尾的 ⋯“更多”菜单。先移入撤销和重做，再移入列表和引用，保留文本层级、粗体、斜体和链接。`wrap` 允许工具栏换行。 |
| `label` | 字符串 | 空 | — | 字段的可见标签，也是编辑区域的名称。省略时使用标签上的 aria-label。 |
| `required` | 布尔值 | 否 | — | 字段值为空时阻止提交表单（value-missing）。 |
| `placeholder` | 字符串 | 空 | — | 文本为空时显示。屏幕阅读器通过 aria-placeholder 朗读其内容。 |
| `hint` | 字符串 | 空 | — | 字段下方的说明文字，用于描述编辑区域。 |
| `help` | 字符串 | 空 | — | 标签文字后显示“?”帮助标记（sf-help-mark，样式 C133，位置见 C153 (8)）。标记和标签比输入值小一档，标签行高度保持不变。标记的无障碍名称包含主题，例如“了解更多：<标签>”。说明为空时不显示标记。 |
| `name` | 字符串 | 空 | — | 提交表单时使用的字段名称。 |
| `rows` | 数值 | `6` | — | 文本区域的最少行数；区域随内容增加而变高。 |
| `max-rows` | 数值 | — | — | 文本区域的最多行数，达到后可在区域内滚动。省略时不限制高度；若小于 rows，则按 rows 处理。 |
| `maxlength` | 数值 | — | — | 限制文本字符数，不计 HTML 标记（与 sf-input-textarea 规则相同）。达到上限的 80% 时显示计数，超出上限后计数和边框变为错误颜色，字段进入 too-long 状态并阻止表单提交。文本始终保留。省略时不限制长度，也不显示计数。 |
| `counter` | 布尔值 | 否 | — | 与 maxlength 搭配使用可始终显示计数，无需等到上限的 80%。 |
| `disabled` | 布尔值 | 否 | — | 字段无法编辑或获得焦点，也不会随表单提交。禁用父 fieldset 同样有效。 |
| `readonly` | 布尔值 | 否 | — | 文本可阅读和选中，但无法修改。工具栏禁用，值随表单提交。 |
| `invalid` | 布尔值 | 否 | — | 由页面设置错误样式和 aria-invalid，字段下方显示 error-message。 |
| `error-message` | 字符串 | 空 | — | 存在错误时取代常规提示。 |
| `value` | 字符串 | 空 | — | 由 p、h2、h3、h4、strong、em、a[href]、ul、ol、li、blockquote、br 组成的 HTML。href 仅允许 https:、mailto:、tel: 或站内路径。赋值和编辑时均会清理；没有文本时返回空字符串。 |
| `aria-label` | 字符串 | 空 | — | 无可见标签时为编辑区域提供无障碍名称。可见标签优先。 |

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
| `runCommand(command: string)` | 布尔值 | 对当前选区执行工具栏命令：paragraph、heading-2、heading-3、heading-4、bold、italic、link（打开链接输入框）、bulleted-list、numbered-list、quote、undo、redo。结果将被清理、写入撤销历史并触发 input。返回命令是否成功执行；禁用或只读时返回 false。 |
| `undo()` | 布尔值 | 恢复到上一个已清理的状态，并触发 input。没有可撤销的操作时返回 false。 |
| `redo()` | 布尔值 | 前进到下一个已清理的状态，并触发 input。没有可重做的操作时返回 false。 |

### 事件

事件在元素上触发并向上冒泡。事件名中的动词遵循[通用词汇表](/zh-hans/guide/smart-components/names/)。基类事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `input` | `null` | 每次通过输入、粘贴、拖放、点击工具栏按钮、撤销或重做修改文本时触发一次。 |
| `change` | `null` | 用户修改文本后离开字段时触发，表示本次更改已确认。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-input-rich>`，契约 `smart.input-rich` 版本 `1.11.1` |
| 发行版本 | Framework 发行版 `ui-da57c86bfa12` |
| [就绪条件](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已有说明并通过专用场景测试，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 代码加载期间，组件位置会显示块状占位元素（服务端输出 `data-sf-skeleton="block"`）。详见[代码加载前的占位框](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其读作文本框，须提供标签或 `aria-label`。`Tab` 先到工具栏（一个停靠点），再进入文本区域，最后离开字段。`←`、`→`、`Home` 和 `End` 在工具栏按钮之间移动。`Ctrl/Cmd+B` 和 `Ctrl/Cmd+I` 切换粗体和斜体；`Ctrl/Cmd+K` 打开链接输入框；`Ctrl/Cmd+Z` 撤销，`Ctrl/Cmd+Shift+Z` 或 `Ctrl/Cmd+Y` 重做。在链接输入框中按 `Enter` 应用地址，按 `Esc` 关闭。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-rich` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-rich` |

## 另请参阅

- [多行文本框](/zh-hans/smart/forms/textarea/) — 用于纯文本输入。
