---
title: "表单"
description: "根据字段定义生成整个表单，包括标签、必填标记、提示、错误、分组、布局、按钮、查看模式和一次性答复。"
---

# 表单

:badge[sf-form]{variant=outline scheme=on-surface size=1/2} :badge[1.16.0]{variant=outline scheme=on-surface size=1/2}

页面只需提供字段定义和各字段的值，表单会渲染标签、必填星号、帮助按钮、提示和错误，以及分组、布局、错误摘要和操作按钮。字段由 SIMAI Framework 的通用字段模块渲染，与记录卡片、表格和筛选器共用一套实现。适合编辑记录、设置页、区块参数或网站申请表。设置菜单行见[设置](/zh-hans/smart/navigation/settings/)，手工组合字段见[表单字段](/zh-hans/guide/components/form-fields/)。

## 示例

清空“文本”和“链接”，然后点击“保存”。错误会显示在对应字段旁，表单上方显示带链接的错误摘要。代码见 JavaScript 选项卡。

:::example {id="smart-components/form/overview" label="邮件中的按钮" preview=sandbox log="sf-form-submit sf-form-invalid sf-form-cancel" log_console=true log_open=false}
:::

## 标记

通过设置块 `<script type="application/json" data-sf-settings>` 或脚本中的元素属性指定字段、分组和值。`label` 为屏幕阅读器提供表单名称。

```html
<sf-form label="按钮">
  <script type="application/json" data-sf-settings>
    {"fields": [{"key": "text", "label": "文本", "propertyType": "string", "required": true}],
     "value": {"text": "详情"}}
  </script>
</sf-form>
```

字段定义包含字段注册表中的类型和参数（`propertyType`、`template`、`templateParams`、`required`、`readonly`、`placeholder`、`options`、`min`、`max`、`step`、`unit`、`decimals`，以及金额字段使用的 `currency`、`currencies`、`currencyDisplay`），另有以下表单专用键：

| 键 | 设置内容 |
|:---|:---|
| `key` | `value` 中的值名称。 |
| `label` | 字段上方的标签；该标签也用于命名控件元素。 |
| `hint` | 字段下方的提示。有错误时改为显示错误消息。屏幕阅读器会随字段一起朗读。 |
| `help` | 标签后“?”标记中的帮助说明。 |
| `width` | `short` 最宽 20 个字符单位，`medium` 最宽 28 个，`full` 占据整行。省略时字段可与相邻字段并排。 |
| `group` | `groups` 中的分组键。 |
| `when` | 设置字段显示、必填和启用的条件，见[字段条件](#字段条件)。 |

`groups` 按顺序列出分组 `{key, label}`。至少有两组时，每组均显示为带标题的字段集，组间以线分隔。选项不超过五个时使用单选按钮或复选框组，更多时使用下拉列表。`readonly: true` 以文本显示值。不能由字段模块渲染的字段类型将被跳过。

## 变体

### 界面标签

`labels` · 默认值 `top` · [属性参考](#属性)

| 值 | 适用场景 |
|:---|:---|
| `top` | 标签位于字段上方，适用于申请表、记录编辑和对话框表单。 |
| `start` | 在设置页和后台记录详情页中，当视口宽度至少为 44rem 且表单宽度大于 20rem 时，标签在字段旁单独成列。其他情况下，标签显示在对应字段上方。 |

表单按自身宽度选择布局。宽度达到 44rem 时，未设置 `width` 的字段每行两个；更窄时排成一列。

:::example {id="smart-components/form/labels" label="字段上方和左侧的标签"}
:::

## 状态

### 查看

`mode` · 默认值 `edit` · [属性参考](#属性)

`mode="view"` 像记录卡片一样以纯文本显示各个值，下方提供“编辑”按钮。点击“编辑”打开字段，点击“保存”或“取消”返回查看模式。空值以弱化文字显示为“未指定”。

:::example {id="smart-components/form/view" label="联系人：查看和编辑" preview=sandbox log="sf-form-submit sf-form-cancel" log_console=true log_open=false}
:::

### 已提交答复

`apply="answer"`、`state` · [属性参考](#属性)

对于聊天消息或动态中的一次性问卷，使用“提交”和“取消”按钮。点击后校验字段并进入 `pending`：字段锁定，显示“正在提交…”，并触发 `sf-form-answer`。页面通过 `state` 设置结果：`accepted` 将值显示为文本并标记“已提交”；`declined` 隐藏内容；`expired` 显示“答复时间已过”；若发送失败，可设为 `open` 重新显示字段。`size="1/2"` 使字段和按钮小一档，适合嵌入消息。

:::example {id="smart-components/form/answer" label="在聊天中评估回答" preview=sandbox log="sf-form-answer" log_console=true log_open=false}
:::

## 行为

### 保存与错误处理

“保存”始终可用，表单会指出需要修正的字段。点击该按钮或在单行字段中按 `Enter` 可执行校验。所有字段有效时触发 `sf-form-submit`，其 `{value}` 包含所有可见字段的值。若事件未被取消，这些值成为已保存状态；若取消，表单保持当前状态，等待服务器响应。使用 `setErrors` 显示服务器返回的字段错误：

```js
form.addEventListener('sf-form-submit', async (event) => {
  event.preventDefault();               // 等待服务器响应
  const answer = await save(event.detail.value);
  if (answer.errors) form.setErrors({errors: answer.errors});
  else form.value = answer.value;       // 更新已保存的状态
});
```

点击“保存”后，错误显示在无效字段旁。此后，每次修改字段并离开时会重新显示错误，值一旦有效便清除错误。若有两个及以上错误，表单上方会显示“请修正 2 个字段”等摘要，其中每个字段均有链接，焦点移至摘要。只有一个错误时直接聚焦该字段。首次更改后，按钮下方显示“有未保存的更改”。“取消”恢复已保存值并触发 `sf-form-cancel`。

### 即时生效

`apply="instant"` 使每次更改立即生效且不显示按钮，适合设置面板或编辑器中的区块参数。字段变化时触发带 `{key, value}` 的 `sf-form-change`；布尔值默认显示为开关。

:::example {id="smart-components/form/instant" label="区块参数" log="sf-form-change" log_console=true log_open=false}
:::

### 字段条件

字段定义的 `when` 说明何时显示（`visible`）、必填（`required`）或启用（`enabled`）该字段。条件基于其他字段当前在页面上显示的值：

| 条件 | 成立条件 |
|:---|:---|
| `{"field": "k", "op": "eq", "value": v}` | 字段 `k` 的值等于 `v`；`ne` 表示不等于 |
| `{"field": "k", "op": "in", "value": [v1, v2]}` | 匹配所列值之一；`not_in` 表示一个都不匹配 |
| `{"field": "k", "op": "empty"}` | 字段为空；`not_empty` — 已填写 |
| `{"field": "k", "op": "gt", "value": 1000}` | 数值或日期大于指定值；`gte`、`lt`、`lte` 分别表示大于等于、小于和小于等于 |
| `{"all": […]}`, `{"any": […]}`, `{"not": {…}}` | 所有条件均成立、至少一个条件成立、条件不成立 |

隐藏字段不参与校验或提交，但表单会保留其值。
字段再次显示时，该值会恢复。禁用的字段
以文本显示，与 `readonly` 相同。

:::example {id="smart-components/form/conditions" label="仅供快递员的地址" preview=sandbox log="sf-form-submit sf-form-invalid" log_console=true log_open=false}
:::

### 通过脚本设置值

- `value` 按键保存字段值。通过脚本赋值时，该值成为已保存状态，表单显示新值、清除错误并重置更改标记。读取时返回各字段的当前值。
- `valid` 表示所有字段当前均有效，`dirty` 表示存在未保存的更改。两者均为只读。
- `checkValidity()` 校验字段并显示错误，但不提交。`reset()` 恢复已保存的值，不触发事件。
- 记录宿主可通过 `fieldHost` 自行分页加载可选记录和上传文件。记录卡片在编辑分组时将该属性传给表单。

### 外观

可用的 CSS 变量包括 `--sf-form-field-gap`、`--sf-form-group-gap`、`--sf-form-label-color`、`--sf-form-summary-background-color` 和 `--sf-form-footer-background-color`。`footer="sticky"` 将按钮置于操作栏内，当表单高度超出滚动区域时，操作栏会固定在该区域底部，
适合内容较长的设置页面。

## 无障碍

- 表单是名称来自 `label` 的 form 地标。建议使用表单上方的标题作为名称。
- 标签为字段命名，提示和错误消息与字段关联，并会一同朗读。每个分组都是带标题的字段集。
- `Tab` 依次经过各字段，然后进入“保存”和“取消”；查看模式下可到达“编辑”。
- 提交后只有一个错误时，焦点移至该字段；有两个及以上错误时，焦点移至摘要（`role="alert"`）。摘要中的链接将焦点移至对应字段。
- 点击“编辑”将焦点移至第一个字段，返回查看模式时焦点回到“编辑”。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
|:---|:---|:---|:---|:---|
| `apply` | 字符串 | `submit` | `submit`, `instant`, `answer` | `submit` 使用按钮保存：字段下方显示“保存”和“取消”，必填的是非项使用复选框，修改后在按钮下显示“有未保存的更改”。`instant` 立即应用各项更改，不显示按钮，每个字段单独触发更改事件，必填的是非项使用开关，适合设置面板和区块参数。`answer` 用于消息或动态中的一次性问卷，字段下方显示“提交”和“取消”。点击后发送答复，进入 `pending` 并显示“正在提交…”，由应用设置最终状态。`accepted` 将值显示为文本并标记“已提交”，不再提供“编辑”或重新打开的入口。此模式忽略 `mode`。 |
| `size` | 字符串 | `1` | `1`, `1/2` | 字段和按钮的尺寸档位为 `1` 或 `1/2`（适合消息中的表单）。两者的标签、提示和错误文字都使用文字档位 `1/2`。 |
| `state` | 字符串 | `open` | `open`, `pending`, `accepted`, `declined`, `expired` | 仅适用于 `apply="answer"`。答复状态与确认组件（`sf-confirm`）一致：`open` 显示字段、“提交”和“取消”；点击后进入 `pending`，锁定字段，按钮等待并显示“正在提交…”或“正在取消…”；`accepted` 以文本显示已提交的值，并标记“已提交”；`declined` 不显示内容；`expired` 仅显示“答复时间已过”。应用设置最终状态。若发送失败则重新设为 `open`，可用 `setErrors` 标记需要修正的字段。 |
| `labels` | 字符串 | `top` | `top`, `start` | `top`（默认）在字段上方显示标签。`start` 将同组标签排成左侧一列，列宽按最长标签确定，不超过行宽的 40%，右侧字段沿同一轴线对齐。适用于设置页、后台卡片或就地编辑的记录分组。布局切换与 `sf-list-description` 的 `layout="auto"` 一致：表单宽于 20rem 时并排，较窄或在手机上（窄于 `md`）时改为上下排列。 |
| `footer` | 字符串 | `static` | `static`, `sticky` | `static` 在最后一个字段下方显示按钮，主按钮排在行首。`sticky` 将相同的按钮置于操作栏内，当表单长于滚动区域时，操作栏贴在其底部，适合设置页。 |
| `label` | 字符串 | 空 | — | 表单的无障碍名称（表单的 `aria-label`）。屏幕阅读器会按该名称读出 form 地标；建议使用表单上方的标题。 |
| `guard` | 布尔值 | 否 | — | 防止意外离开。存在未保存的更改时，关闭或刷新选项卡会触发浏览器提示。点击离开页面的链接（包括导航到其他页面或当前页面就地渲染、并非指向某个元素的路由）会暂缓跳转，先触发可取消的 `leave` 事件，再询问“放弃更改并离开？”。“不保存”为排在首位的红色按钮，恢复字段后再次打开链接；“继续编辑”为默认聚焦的低强调按钮，保留当前页面和菜单。表单内部的链接、新选项卡链接、下载链接以及按住修饰键的点击不触发提示。 |
| `readonly` | 布尔值 | 否 | — | 只读表单以 `view` 模式的文本样式显示各个值，隐藏“编辑”和“保存”，按钮位置改为显示原因（`readonly-reason`）。`apply="answer"` 忽略此属性。 |
| `readonly-reason` | 字符串 | 空 | — | `readonly` 模式下，在按钮位置说明无法编辑的原因，例如“只有网站管理员可以更改设置”，默认显示“只读”。 |
| `mode` | 字符串 | `edit` | `edit`, `view` | `edit` 显示可编辑字段。`view` 以字段模块的查看样式显示值（与记录卡片一致），下方提供“编辑”。点击“编辑”切换到编辑模式，点击“保存”或“取消”返回查看模式。 |
| `busy` | 布尔值 | 否 | — | 应用保存期间，“保存”以原按钮颜色显示加载状态，“取消”等待，字段变为只读，再次点击或按 Enter 均无效。表单带有 `aria-busy`。自行取消 `submit` 并处理保存的应用应设置此状态，然后以 `saved`、`set-errors`、新的值或将 `busy` 设为 false 来结束等待。 |
| `saved-at` | 字符串 | 空 | — | 上次保存的 ISO 日期和时间。下方状态行以读者的本地时间显示“已于 14:35 保存”。再次更改时，清除时间并显示“有未保存的更改”。未取消的 `submit` 和 `saved` 操作都会设置该值，应用也可通过代码设置。 |
| `fields` | 列表 | `[]` | — | 按显示顺序排列的 SIMAI Framework 字段定义，与传给 `sf-view-properties` 的格式相同。提供注册表中的类型、模板和参数（`propertyType`、`template`、`templateParams`、`required`、`readonly`、`placeholder`、`options`、`min`、`max`、`step`、`unit`、`decimals`、`currency`、`currencies`、`currencyDisplay` 等，详见 `SF.fieldRenderers.registry`）。俄罗斯纳税人识别号使用 `holder` 指定 `any`、`organization`（10 位）或 `person`（12 位）；电话字段通过 `defaultCountry` 指定空字段的初始国家（ISO 3166 alpha-2），省略时使用页面所属国家。表单另支持 `key`、`label`、`hint`、`help`、`width` 和 `group`。`width` 可为 `short`（20 个字符单位，字号 16 时为 160 px）、`medium`（28 个字符单位，224 px）或 `full`。未指定时，表单自身宽度达到 44rem 即与相邻字段并排。无法由字段模块渲染的类型不显示。 |
| `groups` | 列表 | `[]` | — | 按顺序列出各字段 `group` 键引用的分组：`{key, label}`。至少有两组时，每组均显示为带标题的字段集，组间有 24 的间距和分隔线。没有分组或分组不在列表中的字段排在已列分组之后，归入单独的组。 |
| `field-host` | 对象 | `null` | — | 记录持有的字段宿主接口，仅可通过元素属性设置。`getFieldOptionsPage`、`getFieldOptionSearch`、`setFieldOptionSearch`、`loadFieldOptions` 分页查询可选记录、关联或员工（`reference_picker` 模板）。`getFieldUploads`、`startFieldUpload`、`retryFieldUpload` 传输文件（`upload` 模板由表单渲染上传字段，字段自行报告错误）。`getFieldText` 和 `formatFieldValue` 提供宿主文案和格式。`renderField(field, value, host, {editing, size})` 渲染组件集提供的类型（`items`、`complex`、`ru.requisites`）。各方法使用字段模块的参数，最后一个参数是该字段的表单宿主；其 `setFieldValue` 可将值（如已保存的文件）写入表单。字段值、校验和提交均由表单管理。未设置宿主时，选择字段对自己的 `options` 分页，文件字段则将所选文件保存在值中（`{name, size, mime, file}`，其中的 `File` 由应用随字段值上传）。 |
| `origin` | 对象 | `{}` | — | 说明字段值的来源。`own` 是自定义值的标签，如“simai.ru 专用”，默认为“自定义值”；`above` 是上级值前的文字，如“所有网站”，默认为“通用”；`inherited` 是继承值的弱化说明，如“与所有网站相同”，默认不显示（仅标记自定义和锁定的值）；`locked` 说明上级锁定此字段的原因，如“已由上级锁定”。字段自身定义的来源文案优先。 |
| `value` | 对象 | `{}` | — | 按字段键组织的值，例如 `{text: "了解更多", tone: "accent"}`。通过代码赋值会建立新的已保存状态：表单显示该值、清除错误且不标记为已修改。读取时返回字段的当前值，即保存时提交的数据。被条件（`when.visible`）隐藏的字段不计入返回值，但表单保留其值，并在字段再次显示时恢复。用户尚未设置的值会被省略。 |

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
| `checkValidity()` | 对象 | 校验每个可见字段并显示全部错误，与“保存”的校验相同，但不提交或移动焦点。全部有效时返回 `applied`，否则拒绝并返回 `{reason: invalid}`。 |
| `reset()` | 对象 | 将所有字段恢复到已保存状态，清除错误和摘要，不触发事件。 |
| `refreshFields()` | 对象 | 通知表单字段宿主的结果已更新（如新一页选项、上传进度或已保存的文件），使字段按当前数据重新渲染。宿主返回 Promise 时，表单会在其完成后自动重新渲染。 |
| `setErrors(args: object)` | 对象 | 应用对提交的响应：`{键: 消息}`。每个指定字段显示相应消息，直到用户修改该字段。存在至少两个错误时聚焦摘要，与点击“保存”相同；空对象清除错误。如果表单正在查看，切换到编辑模式。没有键指向可见字段时拒绝并返回 `{reason: missing}`。 |
| `saved(args?: object)` | 对象 | 应用于自行处理保存（已取消 `submit`）后的响应。字段当前值成为已保存值，`dirty` 和 `busy` 变为 false，`saved-at` 使用指定的 ISO 时间或当前时间，状态行显示“已于 HH:MM 保存”。从查看模式进入的表单会返回查看模式。在查看模式、`apply="instant"` 和 `apply="answer"` 下拒绝并返回 `{reason: mode}`。 |
| `confirmLeave()` | 对象 | 供应用在自定义导航前确认是否离开。没有未保存的更改时立即允许；否则询问“放弃更改并离开？”。选择“不保存”时恢复已保存的字段并允许导航；选择“继续编辑”时拒绝并返回 `{reason: stayed}`。 |

### 事件

事件在元素上触发并向上冒泡。事件名中的动词遵循[通用词汇表](/zh-hans/guide/smart-components/names/)。基类事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `sf-form-input` | `{ key: string, value: any }` | 用户修改字段值时提供字段键和新值（字段放弃尚未输入完整的文字时为 `undefined`）。此事件名称为 `sf-form-input`，以便字段自身的 `input` 事件原样冒泡经过表单。 |
| `sf-form-change` | `{ key: string, value: any }` | 仅适用于 `apply="instant"`。字段值每次确认时触发一次：输入文字后由控件确认（其 `change`，如离开字段或按 Enter）或用户移出字段时触发；选择选项、勾选或选择文件时立即触发。仅当值与上次应用的值不同时触发。事件名为 `sf-form-change`，字段自身的 `change` 事件仍可原样经过表单冒泡。 |
| `sf-form-submit` | `{ value: object, inherited: array }` | `apply="submit"` 下，点击“保存”或在单行字段中按 Enter，且所有字段有效时触发。`value` 按键包含所有可见字段值，被条件隐藏的字段不提交。若事件未被取消，字段值成为已保存值（`dirty` 为 false），从查看模式进入的表单返回查看模式，状态行按 `saved-at` 显示“已于 HH:MM 保存”。取消事件将保留当前状态，等待应用通过 `set-errors` 或新的 `value` 响应；自行处理保存的应用可设置 `busy`，并通过 `saved` 确认完成。 |
| `sf-form-answer` | `{ accepted: boolean, value?: object }` | `apply="answer"` 下，点击“提交”且所有字段有效时（`accepted` 为 true，附带字段值），或点击“取消”时（`accepted` 为 false）触发。事件发生在 `pending` 状态，应用可在处理函数中或稍后设置 `accepted`、`declined` 或重新设为 `open`。取消事件表示答复未被接受，表单重新开放以供再次答复。 |
| `sf-form-invalid` | `{ fields: array }` | 提交或调用 `checkValidity()` 时发现无效字段，按顺序报告其键。各字段显示自己的错误；两个及以上错误时，表单上方显示包含字段链接的摘要并获得焦点。对于因条件隐藏的字段，来自应用（`setErrors`）的错误在摘要中以字段标签显示，没有链接，也不阻止下次提交。 |
| `sf-form-cancel` | `{ value: object }` | 点击“取消”后，各字段恢复到已保存状态（`value`），错误被清除；从查看模式进入的表单返回查看模式。 |
| `sf-form-reset-field` | `{ key: string, value: any }` | 用户点击自定义值字段下的“恢复通用值”时，报告字段键及将要采用的上级值。若事件未取消，将其视为用户修改：点击“保存”前保持 `dirty`，在 `apply="instant"` 模式下立即应用（`change`），然后聚焦该字段。若取消则保持原状。 |
| `sf-form-leave` | `{ href: string }` | `guard` 启用且存在未保存的更改时，用户点击离开当前页面的链接即触发此事件，`href` 为目的地址。组件会在其他处理程序收到点击前暂缓跳转。若未取消事件，表单会询问“放弃更改并离开？”，选择“不保存”后重新点击链接；若取消则由应用自行处理确认，或调用 `reset` 后自行导航。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-form>`，契约 `smart.form` 版本 `1.16.0` |
| 发行版本 | Framework 发行版 `ui-da57c86bfa12` |
| [就绪条件](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已有说明并通过专用场景测试，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 未提供占位内容。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 角色为 `form`，建议提供标签或 `aria-label`。Tab 依次经过字段、“保存”和“取消”（查看模式下为“编辑”）。在单行字段中按 Enter 可提交表单。提交后若有两个及以上错误，焦点移至摘要；Tab 可到达摘要中的链接，在链接上按 Enter 可聚焦对应字段。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/form` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-form` |

## 另请参阅

- [设置](/zh-hans/smart/navigation/settings/) — 用于设置菜单行。
- [表单字段](/zh-hans/guide/components/form-fields/) — 手工组合字段构建表单。
- [文本输入框](/zh-hans/smart/forms/inputs/) — 表单为字符串类型渲染的字段。
- [确认](/zh-hans/smart/actions/confirm/) — 无需输入字段即可在原位回答问题。
