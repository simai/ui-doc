---
title: "邮件属性面板"
description: "根据应用提供的数据，在邮件编辑器中显示标题及操作、导航路径、选项卡、分区和表单字段。"
---

# 邮件属性面板

:badge[sf-mail-inspector]{variant=outline scheme=on-surface size=1/2} :badge[1.1.5]{variant=outline scheme=on-surface size=1/2}

属性面板位于邮件编辑器右侧，供用户设置选中的块。标题栏提供操作按钮，下方显示导航路径、选项卡、分区和编辑字段。应用以数据描述整张表单，并用用户的语言提供字段值、错误消息、提示和占位文本。`<sf-mail-inspector>` 只显示表单并报告用户操作。邮件内容、存储、地址规则和校验均由应用负责；应用处理操作后，再将更新后的表单传回面板。

**此组件属于 `mail` 组件集。** [SIMAI Mail](/zh-hans/sets/mail/)（`simai/ui-mail`，npm 包 `@simai-studio/mail`）按 [Pro 许可证](/zh-hans/sets/licence/)单独发行，发行周期独立于 SIMAI Framework。各组件的版本见[组件集发行信息](/zh-hans/sets/mail/#组件集发行信息)。

## 示例

:::example {id="smart-components/mail-inspector/overview" label="按钮属性：所有字段类型"}
:::

## 标记

标记只需包含组件标签及其属性。脚本通过元素属性传入以用户语言编写的数据。

## 变体

### 邮件设置：首个选项卡显示字段

:::example {id="smart-components/mail-inspector/letter" label="邮件设置：首个选项卡显示字段"}
:::

### 列表项：导航路径与上一级

:::example {id="smart-components/mail-inspector/item" label="列表项：导航路径与上一级"}
:::

## 行为

### 数据

```js
panel.setAttribute('heading', '按钮');
panel.setAttribute('heading-icon', 'smart_button');
panel.setAttribute('form-key', 'b7');        // 此表单所属块的 ID
panel.headActions = ['duplicate', 'delete']; // 页眉和页脚可以使用 ['replace']
panel.levels = [{text: '按钮'}, {text: '高级版'}];
panel.notice = {text: '订阅原因和退订链接见邮件设置。', action: '打开邮件设置'};
panel.sections = [
  {key: 'button:content', title: '内容', fields: [
    {kind: 'text', path: '/text', label: '文字', value: '了解详情', required: true},
    {kind: 'link', path: '/url', label: '链接', value: 'htt', placeholder: 'https://', error: '请填写以 https:// 开头的网址'},
  ]},
  {key: 'button:look', title: '外观', fields: [
    {kind: 'select', path: '/tone', label: '色调', value: '', options: [{value: '', text: '无'}, {value: 'accent', text: '强调'}]},
  ]},
];
```

`path` 是字段地址。事件会携带这个地址，组件本身不解析它。请传入一个新的表单数组，这样组件才能识别宿主应用的更新。

### 字段

共有属性包括 `kind`、`path`、`label`、`value`、`error`、`hint`、`placeholder`、`required` 和 `disabled`。

| `kind` | 显示方式 | 特有属性 |
|:---|:---|:---|
| `text` | `sf-input` | `inputmode`、`inheritedValue`、`ariaLabel` |
| `multiline` | `sf-input-textarea`，高度从 2 行增长至最多 12 行 | `inheritedValue`、`ariaLabel` |
| `link` | 用于输入地址的 `sf-input` | 同 `text` |
| `number` | 使用数字键盘的 `sf-input` | 同 `text`；价格可用 `inputmode: 'decimal'` |
| `select` | `sf-dropdown` | `options: [{value, text}]`；`value: ''` 表示不选择任何项 |
| `switch` | `sf-switch` | `value` 为布尔值 |
| `group` | 共用一个名称的一组字段，例如价格 | `rows: [[字段, 字段], [字段]]`；同一行的两个字段并排显示 |
| `image` | `sf-input-image` | `value: {value, label, mime, size, href}` 或 `null`、`accept`、`emptyText`、`ariaLabel`、`choices: [{value, text}]`、`chooseLabel`、`choosePlaceholder` |
| `items` | 基于 `sf-sortable` 的列表 | `items: [{label, problem, fields}]`、`open`、`min`、`max` |

`hint` 在字段下方显示为实际文本，屏幕阅读器也可以读出其中的品牌默认值。空字段从品牌继承的值通过 `inheritedValue` 传入。

### 已输入的文本

组件不校验字段值。`change` 携带原始输入文本。如果宿主不接受这个值，应在同一字段中传回 `error`。错误清除前，字段保留用户所输的文本。重新渲染时，不会给当前获得焦点的字段写入新值，因此焦点和光标位置保持不变。用户离开无错误的字段后，字段显示宿主提供的值。无需等到用户输入的文本出现在 `value` 中。如果草稿需要比当前表单保存得更久，例如切换到其他块后再返回，宿主应将草稿作为 `value` 连同 `error` 一起传回。

`form-key` 标识表单所属的对象。它变化时，组件重新绘制表单并清除前一个表单的输入，避免将某个块的 `/title` 带到另一个块。

### 分区

只有一个分区时直接显示字段，没有分区标题。有多个分区时，组件自行处理展开和折叠，发出 `toggle`，并在 `closedSections` 中保存已折叠分区的键。状态按分区键记忆，例如折叠 `button:look` 对所有使用该键的按钮都有效。宿主可以长期保存此列表，并在需要时传回。

### 选项卡与宿主面板

通过 `tabs: [{id, label, slot}]` 定义选项卡，`tab` 表示当前显示的选项卡。组件将用户的选择写入 `tab` 并发出事件，宿主也可以指定其他选项卡。没有 `slot` 的选项卡显示表单（`sections`）。带有 `slot` 的选项卡显示宿主提供的面板，例如“品牌”“图片”和“版本”，这些内容由编辑器提供。

```html
<sf-mail-inspector id="panel">
  <div slot="brand" class="brand-panel">…</div>
</sf-mail-inspector>
```

使用 `panel.setSlot('brand', node)` 替换已有面板。

### 导航路径与 Esc 键

`levels` 按从上到下的顺序给出路径，最后一级是当前位置。两级及以上显示为面包屑导航；只有一级时，标题已经指明位置，因此不再显示路径。在表单中按 Esc 请求返回上一级。只有一级时，`index` 为 `-1`，表示返回可见路径之上，例如从当前块返回邮件设置。没有层级时，面板不处理 Esc。已打开的列表、菜单、窗口和正在进行的拖动操作会优先处理 Esc。

### 图片

字段本身不上传文件。收到 `attach` 时，宿主保存文件并传回保存后的 `value`。如果文件不合要求，则传回原来的 `value` 和 `error`，字段会重新显示原图。必填图片只能替换。用户按下移除按钮时，组件恢复图片并说明原因，不发送移除事件。文件类型不受支持时，组件也会给出提示。从 `choices` 中选择已有图片会发出 `change`，其中包含所选值。

### 事件

| 事件 | 触发时机 | `detail` |
|:---|:---|:---|
| `change` | 字段值改变，`typed` 表示键盘输入。事件沿用原生名称，由面板元素自身发出；内部字段的 `input` 和 `change` 不向外传播 | `{path, value, typed}` |
| `sf-mail-inspector-attach` | 选择了文件，或将文件拖放到图片字段上 | `{path, files}` |
| `sf-mail-inspector-detach` | 点击非必填图片的“移除”按钮 | `{path}` |
| `sf-mail-inspector-toggle` | 展开或折叠分区 | `{key, open}` |
| `sf-mail-inspector-level` | 点击路径或按 Esc | `{index}` |
| `sf-mail-inspector-tab` | 选择选项卡 | `{id}` |
| `sf-mail-inspector-notice-action` | 点击提示中的按钮 | `{}` |
| `sf-mail-inspector-duplicate` | 点击标题旁的“创建副本” | `{}` |
| `sf-mail-inspector-delete` | 点击标题旁的“删除” | `{}` |
| `sf-mail-inspector-replace` | 点击标题旁的“更换变体…” | `{}` |
| `sf-mail-inspector-item-toggle` | 展开或折叠列表项；宿主将 `open` 传回 | `{path, index, open}` |
| `sf-mail-inspector-item-add` | 点击“添加列表项” | `{path}` |
| `sf-mail-inspector-item-move` | 拖动、使用 Alt 加方向键或从 ⋯ 菜单移动 | `{path, from, to}` |
| `sf-mail-inspector-item-duplicate` | 在 ⋯ 菜单中选择“创建副本” | `{path, index}` |
| `sf-mail-inspector-item-delete` | 在 ⋯ 菜单中选择“删除” | `{path, index}` |

### 操作

| 操作 | 作用 | 返回结果 |
|:---|:---|:---|
| `duplicate`、`delete`、`replace` | 等同于点击标题旁的相应按钮 | `applied`；`refused unknown` |
| `level-up` | 等同于按 Esc | `applied`；`refused top` |
| `go-to-level {index}` | 等同于点击导航路径 | `applied`；`refused unknown` |
| `open-tab {id}` | 请求打开选项卡 | `applied`；`refused unknown` |
| `toggle-section {key}` | 等同于点击分区标题 | `applied`；`refused unknown` |
| `item-toggle {path, index}` | 等同于展开或折叠列表项 | `applied`；`refused unknown` |
| `item-add {path}` | 等同于点击“添加列表项” | `applied`；`refused unknown`、`full` |
| `item-move {path, index, to}` 或 `{path, index, by}` | 请求移动列表项 | `applied`；`refused unknown`、`unchanged` |
| `item-duplicate {path, index}` | 请求创建列表项副本 | `applied`；`refused unknown`、`full` |
| `item-delete {path, index}` | 请求删除列表项 | `applied`；`refused unknown`、`least` |
| `focus-item {path, index}` | 渲染后将焦点移到列表项 | `applied`；`refused unknown` |

## 无障碍

焦点位于列表项的展开按钮上时，按回车键或空格键可展开，按 Alt 加方向键可移动，状态区域会播报新位置。按 Shift+F10 可打开 ⋯ 菜单。对列表执行操作后，宿主传回更新后的列表，焦点移到受影响的列表项。每个 ⋯ 按钮的无障碍名称都包含对应的名称，例如“列表项操作：团队版”，方便屏幕阅读器用户区分。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 可选值 | 说明 |
|:---|:---|:---|:---|:---|
| `heading` | 字符串 | 空 | — | 用户语言中的编辑对象名称，作为面板标题。 |
| `heading-icon` | 字符串 | 空 | — | 标题前的图标。 |
| `form-key` | 字符串 | 空 | — | 表单所属对象，例如块 ID。值改变时重新绘制表单，清除前一个表单的输入。 |
| `tab` | 字符串 | 空 | — | 当前选项卡的 ID；留空时显示第一项。 |
| `levels` | 对象数组 | `[]` | — | 从上到下的路径，格式为 `[{text}]`，最后一级为当前位置。两级及以上显示导航。只有一级时不显示导航，但 Esc 仍请求返回上一级。 |
| `head-actions` | 数组 | `[]` | — | 标题旁按顺序显示的操作，可选 `duplicate`、`delete`、`replace`。 |
| `notice` | 对象 | `{}` | — | 标题下方的提示，格式为 `{text, action}`。提供 `action` 时显示以此文本命名的按钮，点击会发出 notice-action。 |
| `tabs` | 对象数组 | `[]` | — | 选项卡格式为 `{id, label, slot}`。指定 slot 时显示该插槽中的宿主面板；否则显示表单（sections）。空数组表示无选项卡，直接显示表单。 |
| `sections` | 对象数组 | `[]` | — | 表单分区格式为 `{key, title, fields}`。只有一个分区时直接显示字段，不出现展开控件。字段格式为 `{kind, path, label, value, error, hint, placeholder, required, disabled, ...}`，各类型见 x-registry.contracts.field。 |
| `closed-sections` | 数组 | `[]` | — | 用户折叠的分区键。组件自动更新此列表，应用可保存并传回。不同表单中的相同键共享折叠状态。 |

#### 所有组件的共有属性

| 属性 | 类型 | 默认值 | 可选值 | 说明 |
|:---|:---|:---|:---|:---|
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个 HTML 属性都对应一个以 camelCase 命名的元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

| 方法 | 返回类型 | 说明 |
|:---|:---|:---|
| `duplicate()` | 对象 | 等同于“创建副本”；head-actions 不包含此操作时返回 refused unknown。 |
| `delete()` | 对象 | 等同于“删除”；head-actions 不包含此操作时返回 refused unknown。 |
| `replace()` | 对象 | 等同于“更换变体…”；head-actions 不包含此操作时返回 refused unknown。 |
| `levelUp()` | 对象 | 等同于按 Esc；没有层级时返回 refused top。 |
| `goToLevel(args: object)` | 对象 | 等同于点击导航路径；可能返回 refused unknown。 |
| `openTab(args: object)` | 对象 | 像点击选项卡一样发出 tab 事件，应用传回选中的选项卡；可能返回 refused unknown。 |
| `toggleSection(args: object)` | 对象 | 像点击分区标题一样展开或折叠分区；可能返回 refused unknown。 |
| `itemToggle(args: object)` | 对象 | 展开或折叠列表项；可能返回 refused unknown。 |
| `itemAdd(args: object)` | 对象 | 等同于“添加列表项”；可能返回 refused unknown 或 full。 |
| `itemMove(args: object)` | 对象 | 请求将列表项移到指定位置或移动若干步；可能返回 refused unknown 或 unchanged。 |
| `itemDuplicate(args: object)` | 对象 | 等同于在 ⋯ 菜单中选择“创建副本”；可能返回 refused unknown 或 full。 |
| `itemDelete(args: object)` | 对象 | 等同于在 ⋯ 菜单中选择“删除”；可能返回 refused unknown 或 least。 |
| `focusItem(args: object)` | 对象 | 渲染后将焦点移至列表项的展开控件；未提供 path 时返回 refused unknown。 |

### 事件

事件在元素自身触发并冒泡。事件名称中的动词见[命名与通用术语](/zh-hans/guide/smart-components/names/)。所有组件共有的事件见[组件模型中的基础接口](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `change` | `{ path: string, value: string, typed: boolean }` | 字段已更新为此值：{path, value, typed}。 |
| `sf-mail-inspector-attach` | `{ path: string, files: array }` | 请求保存该字段的文件：{path, files}。 |
| `sf-mail-inspector-detach` | `{ path: string }` | 请求移除该字段的图片：{path}。 |
| `sf-mail-inspector-toggle` | `{ key: any, open: boolean }` | 分区已展开或折叠：{key, open}。 |
| `sf-mail-inspector-level` | `{ index: number }` | 请求转到导航路径中的一级：{index}。 |
| `sf-mail-inspector-tab` | `{ id: any }` | 已选择选项卡：{id}。 |
| `sf-mail-inspector-notice-action` | 空对象 | 用户点击了提示中的按钮。 |
| `sf-mail-inspector-duplicate` | 空对象 | 请求创建当前编辑对象的副本。 |
| `sf-mail-inspector-delete` | 空对象 | 请求删除当前编辑对象。 |
| `sf-mail-inspector-replace` | 空对象 | 请求更换当前编辑对象的变体。 |
| `sf-mail-inspector-item-toggle` | `{ path: string, index: number, open: boolean }` | 展开或折叠列表项：{path, index, open}。 |
| `sf-mail-inspector-item-add` | `{ path: string }` | 向此列表添加一项：{path}。 |
| `sf-mail-inspector-item-move` | `{ path: string, from: number, to: number }` | 在列表内移动一项：{path, from, to}。 |
| `sf-mail-inspector-item-duplicate` | `{ path: string, index: number }` | 请求创建该项的副本：{path, index}。 |
| `sf-mail-inspector-item-delete` | `{ path: string, index: number }` | 请求删除该项：{path, index}。 |

### 关于组件

| | |
|:---|:---|
| 标签 | `<sf-mail-inspector>`，契约 `smart.mail-inspector`，版本 `1.1.5` |
| 分发 | `mail` 包（`SF_BOOT_CONFIG.packages.mail`） |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 实验性。需要通过端口连接宿主应用，后续发行版可能会发生变化。 |
| 无障碍 | 使用 `form` 角色，组件自行提供名称。键盘操作：`Tab`、`Esc`、`Enter`、`空格键`、`Alt+ArrowUp`、`Alt+ArrowDown`、`Shift+F10`。 |
| 源码 | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-inspector` |
| 类规则 | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-inspector/rule.js#name=cl-mail-inspector` |
