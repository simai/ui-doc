---
title: "按属性类型渲染字段"
description: "SF.fieldRenderers 组件根据属性类型绘制属性值——用于查看、编辑、表格单元格及过滤——并通过宿主获取变更。"
---

# 按属性类型渲染字段

一条记录的属性可以是字符串、数值、日期、选项、其他记录的引用、文件或颜色。无论出现在记录卡片、表格行还是筛选窗口，属性都由同一套按类型渲染的函数 `SF.fieldRenderers` 显示。这套函数不存储数据，也不访问服务器；值和请求的响应由调用它的宿主组件或页面提供。

> 本页描述此站点所使用发行版本的实际工具集。按照标准，只读单元格使用带 CSS 类的 HTML；只有编辑时才出现智能元素。向单元格写入时需要等待 `settle`，详见[单元格中的记录](/zh-hans/guide/smart-components/entries/#单元格中的记录)。

## 工具集的内容

每个属性集的类型有最多四个模式：

- **查看**：记录卡片中的值，无编辑；
- **右键**：表单元素，用于更改值；
- **单元**：行表中的值；
- **过滤器**：窗口按此属性过滤的元素。

表格 `<sf-view-table>` 从单元格和筛选器集合中获取，记录卡片 `<sf-view-properties>` 用于查看和编辑。两个组件均属于集合 `view`（[数据视图](/zh-hans/sets/view/table/)，[属性视图](/zh-hans/sets/view/properties/)）。页面在绘制无这些组件的字段时，会调用相同的函数。

组件发布于 `window.SF.fieldRenderers`：

| 成员 | 含义 |
|:---|:---|
| `renderViewField(field, value, host, options)` | 只读视图模板 |
| `renderEditField(field, value, host, options)` | 编辑模板 |
| `renderCellField(field, value, host)` | 表格单元格的内容 |
| `renderFilterField(field, host)` | 过滤元素模板 |
| `FILTER_RENDERERS` | 按类型和按元素过滤器名称的过滤功能 |
| `dateTime` | 日期和时间及昼夜时间的读取与写入：`split`, `compose`, `normalizeTime`, `splitTime`, `composeTime` |
| `registry` | 属性类型列表，包含模板、参数和模式 |

## 工具集何时可用

该集合没有标签，因此页面不会加载其标记。集合发布文件 `<sf-view-table>`、`<sf-view>` 和 `<sf-view-properties>` 集合 `view`，其中包含其副本，以及单独的组件发布文件 `smart/field-renderers/js/field-renderers.js`，位于智能组件集合 `SF.Loader.smartPath` 中。

`SF.whenFieldRenderers()` 返回一个承诺，该承诺由一个集合解析。如果页面上尚无集合，函数将首次从智能组件库中连接其文件，而在 `SF.Loader.minified` 时连接带有后缀 `.min.js` 的文件。任一文件发布的集合将触发 `document` 事件 `sf-field-renderers-ready`，并由该事件解析承诺。无需手动连接脚本或通过定时器检查集合的出现：

```js
const set = await SF.whenFieldRenderers();
```

`SF.whenFieldRenderers` 页面启动后存在；执行更早的脚本首先等待 `await SF.ready`。

承诺与页面语言的文本集合一起显示，但等待时间不超过 `SF_BOOT_CONFIG.languageWait` 毫秒（默认 800）。在收到文字前，`registry`（`label.ru`）中的类型和模板名称以英文显示。页面若在标记中重写这些名称，则在 `await SF.whenFieldRenderers()` 后绘制，并在后续收到文字时再次绘制：`SF.language.onChange(listener)` 会通知每次页面文字的变更。

## 字段描述

每个函数的第一个参数是字段描述 `field`，为普通对象。集合类型从第一个指定的键获取：`propertyType`，然后是 `type`，然后是 `dataType`。过滤器首先检查 `filter.control`，且不带类型时绘制文本搜索。其余集合键的读取方式如下：

| 键 | 作用 |
|:---|:---|
| `key` | 字段名称；表单元素获取 `name` 初始视图 `sf_field_<key>`，过滤器：`sf_filter_<key>` |
| `label` | 标签：`aria-label` 或 `label` 修正元素，颜色标签 |
| `template` | 模板类型：`stepper`、`scale` 和 `meter` 用于数字，`buttons` 用于从列表中单选，`checklist` 和 `badges` 用于多个值，`image`、`image_card`、`image_list` 用于文件；否则使用默认模板（属性类型表 [属性类型](#属性类型)) |
| `templateParams` | 模板参数：`size`, `swatches`, `trueText` 和 `falseText`, `badge`, `language`：下面的行 |
| `options` | 选择选项：`{value, label}`；标记颜色：`color`（框架示意图或十六进制）。如果 `options` 不存在，则采用 `filter.options`，然后是 `constraints.options` |
| `required` | 属性 `required` 用于行、文本、数字、日期、列表选择、记录选择和代码；用于逻辑字段时，以表单中“保存”按钮旁的单选开关替代原两按钮组合，并在值立即生效时启用切换（`apply: 'instant'`）；对于颜色属性禁止清空 |
| `readonly` | `true` 任意类型：`renderEditField` 返回与查看一致的内容，而非禁用表单元素 |
| `unit` | 数字后单位在查看时 |
| `placeholder` | 空行、空文本、记录选择、空下拉列表中单个或多个值的提示 |
| `mask` | 字符串掩码（记录表示端口 1.16.0）：示例 `mask-pattern` [输入字段](/zh-hans/smart/forms/inputs/)。类型 `phone` 和 `password` 的掩码不生效 |
| `nullable` | `false` 在带掩码的行中：清理后的字段传递 `""`，而非 `null` |
| `templateParams.size` | 尺寸选择模板层级 `buttons`: `1/2`、`1` 或 `2`；无此层级则为面板尺寸 |
| `searchPlaceholder` | 搜索选择记录时的提示 |
| `multiple` | 文件中包含多个文件 |
| `accept`, `formats`, `uploadText`, `uploadHint`, `uploadSupportingText` | 文件加载区的限制和文本 |
| `templateParams.swatches` | 色彩板：预览样例与滤镜变体 |
| `inheritedValue` | 继承自主题的颜色，直到指定具体颜色 |
| `templateParams.trueText`, `templateParams.falseText` | 逻辑域的“是”和“否”；此外 `labels.true` 和 `labels.false` |
| `templateParams.badge` | 标签值在查看和单元格中的显示形式，默认为 `tonal`；在选项中 `true`：标签，`false`：颜色圆点 |
| `templateParams.language` | 代码语言为 `include`，属性为 `data-language` |
| `filter` | 滤波设置：`control`, `operators`, `defaultOperator`, `options`, `searchable` |

在 `constraints` 中，组件集仅读取 `constraints.options`。

## 各类型的值

第二个参数是字段值。简单值可传递为 `{value, text}`: `value`：数据，`text`：其记录，已由宿主格式化；查看显示 `text`。刻度数值需要自身 `value`。

| 类型 | 值 |
|:---|:---|
| `string`, `text`, `include` | 字符串 |
| `email` | 邮箱地址行，例如 `name@example.com`；查看和单元格显示地址为链接 `mailto:` |
| `password` | `{set: true}` 或 `{set: false}`，宿主本身不传输密码 |
| `number` | 数字；可以传递十进制字符串（`"1500.50"`）；在模板 `scale` 中范围为 0 到 100，否则值保持为文本 |
| `date` | 日期字符串 `YYYY-MM-DD` 或包含时间的日期；编辑修改日期并保留时间 |
| `datetime` | ISO 8601日期和时间：`2026-11-15T10:30:00`，带秒、小数秒和时区或不带时区；单个日期`YYYY-MM-DD`同样可读 |
| `time` | 时间（一天中的时段）`hh:mm`，如果宿主存储秒数——`hh:mm:ss`带小数秒 |
| `boolean` | `true` 或 `false`；无值则为「未指定」 |
| `choice` | `options`的一个值 |
| `choices` | 由 `options` 组成的值数组；在模板 `badges` 的单元格中，元素可能为 `{value, text}` |
| `user` | `{value, label, avatarText, href}` |
| `record`, `relation` | `{value, label, href}`; `href`：仅当记录可以打开时 |
| `lookup` | `{value, label}`，当 `multiple`：这类对象的数组；值为空时不会展开 |
| `file` | `{label, mime, href, size}` 或此类对象的数组；代替 `label` 可用 `name`，代替 `mime`：`mimeType`；单元格需要 `label` |
| `color` | 颜色行，例如 `#1d4ed8` |

人员和记录的名称由宿主端直接提供：集合不会将标识符转换为名称。

类型 `money`、`percent`、`items`、`complex` 和 `ru.requisites` 显示并管理集合 `view`（`sf-view-properties`、`sf-view-flow`）；字段集合仅为其绘制单元格和过滤器。金额为 `{amount, currency}` 或一个指定 `currency` 的数值，例如「1 500,50 ₽」；百分比为小数形式，例如「12,5 %」；行数为行数，例如「3 行」。数值以小数形式呈现，而非分数形式。

## 函数返回值

`renderViewField(field, value, host, options)` 返回 lit 模板。当无内容可显示时，返回 `SF.nothing`；当类型无查看功能时，返回 `null`。参数 `host` 可选。

`renderEditField(field, value, host, options)` 返回 lit 模板 或 `null`：类型无编辑权限 或 宿主无 `setFieldValue`。对于具有 `readonly: true` 的字段，它返回查看模板。选择记录（`user`，`record`，`relation`）返回 `null`，直到宿主无法提供候选项（`getFieldOptionsPage` 和 `loadFieldOptions`）或已回复不提供（`status: 'unsupported'`）。

模板由页面容器的函数 `SF.render(template, container)` 绘制。`options.size`：元素层级：`'1/2'` 或默认为 `'1'`。在查看模式下，它定义标签、链接和头像的行（`line`）。

在 `choices` 区域中，每个值显示为 `<sf-tag>`，占据其文本的全宽。若标签数量超过单行容纳量，则换行显示，不会被压缩：即使包含百个值，该区域在窄列中仍保持可读性。查看功能无法折叠长列表——在记录卡片中，该字段本身作为按钮，点击可展开其组的编辑界面，而按钮内无法嵌套其他控件。

字段 `choices` 的编辑方式取决于列表长度。当选项不超过 12 个时，显示为支持多选的下拉列表；当超过 13 个时，显示为复选框列表，若字段宽度足够则分两列，否则为单列：所选内容完整可见，长列表不会在滚动区域内滚动。字段模板在任意长度下均明确指定：`template: 'checklist'` 为复选框，`template: 'dropdown'` 为下拉列表。

日期时间（`datetime`）由一个字段控制：[日历](/zh-hans/smart/forms/datepicker/) `<sf-input-date mode="datetime">`：日历带其下方的时间字符串，输入视图形式为「15.11.2026 10:30」，尺寸与其它字段一致，无障碍名称为字段的标签。时间（`time`）——同元素 `mode="time"`：仅时间字符串，输入视图形式为「10:30」。参数 `min` 和 `max` 设置边界（日期时间：ISO日期或日期时间，时间：`hh:mm`），`step` 为分钟步长，范围 1 至 60。

- 未触及的字段不传递任何内容。
- 新的一天保留原有的记录时间，包括秒和时区；新时间保留原有的时区；新值无时区，即宿主的本地时间。日的分钟部分再次记录相同的文本，而新的值保持存储形式（`hh:mm:00`，若宿主存储秒）。
- 清理后的字段传递 `null`；返回原值时，字段传递 `undefined`：无更改。
- 元素仅接受整数值：每一天都有时间，而无法读取的输入文本，该字段将恢复为原始值。未完成的值不会传递到宿主。

绘制字段的宿主通过相同的函数读取和写入值 `SF.fieldRenderers.dateTime`:

| 函数 | 作用 |
|:---|:---|
| `split(value)` | 解析 `{date, time, rest, zone, known}`; `known: false` 的值；该值不是日期时间 |
| `compose(stored, {date, time})` | 收集记录值：`{value}` 或 `{error}`：`dateMissing`, `dateInvalid`, `timeMissing`, `timeInvalid` |
| `normalizeTime(text)` | 以 `hh:mm` 的形式表示时间，空字符串表示空输入，或 `null`（若非时间） |
| `splitTime(value)` | 按 `split` 的方式解析日期和时间，即解析日期和时间 |
| `composeTime(stored, text)` | 收集时间用于记录：`{value}`（`null` 清除）或 `{error: 'timeInvalid'}` |

```js
const {split, compose} = SF.fieldRenderers.dateTime;
const stored = split('2026-11-15T10:30:00+03:00');
compose(stored, {date: '2026-11-16', time: '10:30'});
// {value: '2026-11-16T10:30:00+03:00'}
compose(stored, {date: '2026-11-16', time: ''});
// {error: 'timeMissing'}
```

类型 `password`：密码，输入框从未显示。宿主传输的不是密码，而是标志 `{set: true}` 或 `{set: false}`；`null` 及值缺失被解读为「未设置」。查看、单元格和带有 `readonly: true` 的字段仅显示页面语言的「已设置」或「未设置」。编辑：空密码字段（`autocomplete="new-password"`），带有「显示密码」按钮，该按钮切换输入文本的可见性，并提示下一步操作：「显示密码」或「隐藏密码」。若密码已设置，字段提示新密码将替换原密码，而 `required` 无效：空字段保留已设置的密码。集合仅在用户输入文本时触发 `setFieldValue`；未触及的字段不传输任何内容，因此保存操作不会清除且不会重复密码。无法通过该字段清除已设置的密码。

```js
const set = await SF.whenFieldRenderers();
const changes = {};
const host = {
  setFieldValue(field, value) {
    // undefined: 用户已清空输入 — 保存时省略这个键.
    if (value === undefined) delete changes[field.key];
    else changes[field.key] = value;
  },
};
const field = {key: 'secret', label: '存储密码', propertyType: 'password'};
SF.render(set.renderEditField(field, {set: true}, host), document.querySelector('#secret'));
```

**带掩码的字符串。** 简单字符串带有 `mask` 键，可通过 [输入字段](/zh-hans/smart/forms/inputs/) 以该格式进行编辑。宿主接收到的文本与人眼所见一致——包含掩码中的固定符号。空字段传递 `null`，当发生 `nullable: false` 时则传递空字符串。未完成的输入不会自动生效：输入集会通知宿主 `setFieldError(field, «请填写完整»)`，并传递已输入的文本；当失去焦点时，字段自动显示错误；若无 `setFieldError`，输入集将向宿主传递 `undefined`，且该键不会被保存。一旦输入完成，错误即被清除。

**按模板 `buttons`。** 短列表——视图、层级、“是、否、可”——由一个[分段切换控件](/zh-hans/smart/actions/segmented/)管理：通过按钮切换选项。切换控件为普通类型：Tab可进入，方向键切换并选择，空格和Enter用于选择，对屏幕阅读器而言为单选组。当无法容纳时换行，永不被下拉列表替代：改变控件宽度的字段是两个独立字段。尺寸层级由 `size`（`1/2`、`1`、`2`）指定，否则从面板继承：组轨道高度与同尺寸按钮一致，因此按钮与相邻字段对齐于同一行。值以原类型返回——若选项指定“2”，则以数字 `2` 传递给宿主。点击已选按钮将清除非必填字段（`null`）；对于必填字段，选中按钮保持选中状态。带有 `readonly: true` 的字段显示已选按钮并禁止点击其他按钮，而关闭的字段表示该组已关闭。

`renderCellField(field, value, host)` 返回单元格内容的原始形式，与宿主表格传递的形式一致：字符串、对象 `{component: {type, props}}` 或此类值的数组；颜色和编码采用 lit 模式。`null` 表示「原样显示值」。单元格元素使用字符串 `1/2` 而非尺寸，以避免提升表格行高。

`renderFilterField(field, host)` 返回过滤器元素的模板。`FILTER_RENDERERS` 按键值存储相同功能：按属性类型和过滤器元素名称 `range`、`date-range`、`multi-select`、`single-select`、`entity-multi-select`、`entity-single-select`。

## 宿主与修改

组件不发出自身事件。编辑部件监听其表单元素（对行、文本、数值和代码部件——另`input`）的`change`事件，并调用`host.setFieldValue(field, value)`。宿主保存值，并自行决定何时重新绘制字段。

| 类型 | `setFieldValue` 获得什么 |
|:---|:---|
| `string`, `text`, `include` | 行；带掩码的行——文本如其显示，连同固定符号 |
| `email` | 地址字符串去除首尾空格；若地址不似邮箱格式，该字段标记错误「需填写邮箱地址」，并将宿主名与`setFieldError`一同传递给宿主，若无宿主则传递`undefined` |
| `password` | 输入的密码或 `undefined`，当输入被清除时 |
| `number` | 数字或 `null`，当字段为空时；以字符串形式传入或声明为 `precision` 的值——十进制字符串（`"1500.50"`），而非小数数字，且不接受小数点后多余的符号；对于选项 `stepper`——数量字段的数字 [数量字段](/zh-hans/smart/forms/quantity/)：步长 `step`，边界 `min` 和 `max`；对于数字——符号 `precision`（否则为 `step`，否则为两个）；对于整数——小数点后无符号 |
| `date` | 日期字符串；包含时间的日期——保持原时间 |
| `datetime` | ISO 8601格式的日期和时间字符串，`null`（当字段被清除时），或`undefined`（当值恢复为原始值时） |
| `time` | 时间轴，`null`，当字段被清空时，或 `undefined`，当值恢复为原始值时 |
| `boolean` | `true` 或 `false`；可选字段：还是 `null` |
| `choice` | 选项值；在模板 `buttons` 中——仍为 `null`，当再次点击所选按钮时 |
| `choices` | 值数组 |
| `user`, `record`, `relation` | `{value, label}` 选定条目或 `null` |
| `lookup` | `{value, label}`所选方案或`null`；当`multiple`时——数组 |
| `file` | 删除后剩余文件：数组，一个文件或 `null`；模板 `image` 中单文件的修改：[图像字段](/zh-hans/smart/forms/image-field/)，将其传输至 `File` 到 `file` 并在“移除”后传入 `href` 或 `null` |
| `color` | 颜色行 |

其他宿主方法非必需，每个方法包含其部分：

| 宿主方法 | 用于什么 |
|:---|:---|
| `formatFieldValue(field, value)` | 在查看模式和日期/数值单元格中保存值；行或无 |
| `getFieldText(key)` | 该集合的文本：“是”，“重复”，“加载更多” |
| `setFieldError(field, message)` | 字段错误提示，由集合自行展示（带掩码的行）； `null`：已修复错误 |
| `getFieldOptionsPage(field)` | 候选记录选择页面：`{items, status, nextCursor}` |
| `loadFieldOptions(field, {cursor, search})` | 请求下一页或搜索 |
| `getFieldOptionSearch(field)`, `setFieldOptionSearch(field, text)` | 用于选择记录的搜索字符串 |
| `startFieldUpload(field, items)`, `getFieldUploads(field)` | 文件传输；缺少任一方法时，加载区不可用 |
| `retryFieldUpload(field, index)` | 重复加载文件 |

筛选器的宿主管理表格筛选对话框的状态。使用 `getFilterControlValue(key)` 和 `patchTempFilterValue(key, {value, values, operator, currency})` 读取和更新筛选值。`values` 是粘贴到 `in` 条件中的值列表。对于支持多种货币的金额字段，`currency` 指定货币。运算符标识符采用 `snake_case`，例如 `not_empty`、`last_days` 和 `next_days`。使用 `getFilterOperatorLabel(operator)` 获取运算符的显示名称。使用 `getVisibleFilterOptions(field)` 和 `renderFilterOption(field, option)` 显示选项列表，使用 `getFilterOptionSearch(key)` 和 `patchTempFilterOptionSearch(key, search)` 搜索选项，使用 `getEndpointFilterPage(field)` 和 `loadEndpointFilterPage(field, cursor, search)` 从服务器获取选项。`host.size` 指定筛选控件的尺寸档位。

## 调用方法

### 只读值

```js
const set = await SF.whenFieldRenderers();
const field = {key: 'weight', label: '重量', propertyType: 'number', unit: '千克'};
SF.render(set.renderViewField(field, 2.5), document.querySelector('#weight'));
```

### 编辑字段

```js
const values = {title: 'SIMAI: 付款'};
const host = {
  setFieldValue(field, value) {
    values[field.key] = value;
  },
};
const field = {key: 'title', label: '名称', propertyType: 'string', required: true};
SF.render(set.renderEditField(field, values.title, host, {size: '1/2'}), document.querySelector('#title'));
```

### 单元格

```js
const status = {key: 'status', propertyType: 'choice', options: [
  {value: 'live', label: '已发布', color: 'success'},
]};
set.renderCellField(status, 'live');
// {component: {type: 'badge', props: {line: '1/2', text: '已发布', appearance: 'tonal', scheme: 'success'}}}
```

### 示例：只读字段、编辑字段和单元格

页面通过 `SF.whenFieldRenderers()` 获取数据，绘制四个查看字段和两个编辑字段，下方显示宿主已接收，并展示单元格内容：

:::example {id="guide/field-renderers/overview" label="查看"}
:::

在预览和编辑状态下，各类别和模板的外观由[属性类型画廊](/zh-hans/guide/smart-components/property-types/)展示。

## 属性类型

组合组件由发布清单生成——与`SF.fieldRenderers.registry`中页面获取的列表相同：`node scripts/build-property-types-reference.mjs`。首次检查时，手动编辑将与发布版本不一致。

“查看”和“编辑”列表示该类型是否有专用的只读视图和编辑控件。“单元格”和“筛选”列中的“专用”表示工具集为该类型提供了专门的函数；“文本”表示单元格直接显示值，筛选使用文本搜索。

| 类型 | 名称 | 模板 | 参数 | 查看 | 编辑 | 单元格 | 滤波器 |
|:---|:---|:---|:---|:---|:---|:---|:---|
| `string` | 字符串 | `input`：输入字段（默认） | `placeholder`, `mask`, `nullable`, `required`, `readonly` | 支持 | 支持 | 专用 | 专用 |
| `phone` | 电话号码 | `phone_input`：国家代码电话（默认） | `defaultCountry`, `required`, `readonly` | 支持 | 支持 | 专用 | 专用 |
| `password` | 密码 | `input`：隐藏字段（默认） | `placeholder`, `required`, `readonly` | 支持 | 支持 | 专用 | 专用 |
| `url` | 网址 | `input`：地址字段（默认） | `placeholder`, `required`, `readonly` | 支持 | 支持 | 专用 | 专用 |
| `email` | 电子邮箱 | `input`：邮箱地址字段（默认） | `placeholder`, `autocomplete`, `required`, `readonly` | 支持 | 支持 | 专用 | 专用 |
| `link` | 带文本的链接 | `link`：链接（默认） | `required`, `readonly` | 支持 | 支持 | 专用 | 专用 |
| `ru.inn` | 纳税人识别号 | `input`：数字字段（默认） | `holder`, `placeholder`, `required`, `readonly` | 支持 | 支持 | 专用 | 专用 |
| `text` | 文本 | `textarea`：多行字段（默认） | `placeholder`, `required`, `readonly` | 支持 | 支持 | 文本 | 专用 |
| `html` | 富文本 | `editor`：编辑器（默认） | `placeholder`, `required`, `readonly` | 支持 | 支持 | 专用 | 文本 |
| `number` | 数值 | `input`：数值字段（默认），`stepper`：「−」和「+」按钮，`scale`：水平刻度，`meter`：预设值比例 | `decimals`, `unit`, `min`, `max`, `step`, `precision`, `low`, `high`, `optimum`, `required`, `readonly` | 支持 | 支持 | 专用 | 专用 |
| `date` | 日期 | `datepicker`：带日历的日期字段（默认） | `min`, `max`, `format`, `required`, `readonly` | 支持 | 支持 | 专用 | 专用 |
| `datetime` | 日期和时间 | `datepicker`：日期和时间字段（默认） | `min`, `max`, `step`, `format`, `required`, `readonly` | 支持 | 支持 | 专用 | 专用 |
| `time` | 时间 | `timepicker`：时间字段（默认） | `min`, `max`, `step`, `required`, `readonly` | 支持 | 支持 | 专用 | 专用 |
| `boolean` | 布尔值 | `switch`：开关（默认），`checkbox`：复选框，`buttons`：“是/否”按钮 | `trueText`, `falseText`, `required`, `readonly` | 支持 | 支持 | 专用 | 专用 |
| `choice` | 单选 | `dropdown`：下拉列表（默认），`buttons`：按钮 | `options`, `required`, `readonly` | 支持 | 支持 | 专用 | 专用 |
| `choices` | 多选 | `dropdown`：下拉列表（默认），`checklist`：复选框，`badges`：图标 | `options`, `required`, `readonly` | 支持 | 支持 | 专用 | 专用 |
| `user` | 用户 | `reference_picker`：选择员工（默认） | `placeholder`, `searchPlaceholder`, `required`, `readonly` | 支持 | 支持 | 专用 | 专用 |
| `record` | 记录 | `reference_picker`：选择记录（默认） | `placeholder`, `searchPlaceholder`, `required`, `readonly` | 支持 | 支持 | 专用 | 专用 |
| `relation` | 关联记录 | `reference_picker`：选择记录（默认） | `placeholder`, `searchPlaceholder`, `required`, `readonly` | 支持 | 支持 | 专用 | 专用 |
| `lookup` | 字典选项 | `source_picker`：从目录（默认）中选择 | `options`, `multiple`, `placeholder`, `searchPlaceholder`, `required`, `readonly` | 支持 | 支持 | 专用 | 专用 |
| `file` | 文件 | `upload`：文件加载（默认），`image`：图像，`image_card`：图像卡片，`image_list`：图像列表 | `accept`, `multiple`, `formats`, `uploadText`, `uploadSupportingText`, `uploadHint`, `required`, `readonly` | 支持 | 支持 | 专用 | 专用 |
| `color` | 颜色 | `color_picker`：选择颜色（默认） | `required`, `readonly` | 支持 | 支持 | 专用 | 专用 |
| `include` | 代码 | `script`：代码（默认） | `required`, `readonly` | 支持 | 支持 | 专用 | 文本 |
| `money` | 金额 | `money_input`：金额（默认） | `currency`, `currencies`, `currencyDisplay`, `min`, `max`, `placeholder`, `required`, `readonly` | 支持 | 支持 | 专用 | 专用 |
| `percent` | 百分比 | `input`：数值字段（默认），`stepper`：「−」和「+」按钮，`scale`：水平刻度，`meter`：预设值比例 | `decimals`, `min`, `max`, `step`, `precision`, `placeholder`, `required`, `readonly` | 支持 | 支持 | 专用 | 专用 |
| `items` | 行列表 | `rows`：行表（默认） | `columns`, `minRows`, `maxRows`, `required`, `readonly` | 无 | 无 | 专用 | 专用 |
| `complex` | 复合值 | `parts`：部件（默认） | `parts`, `required`, `readonly` | 无 | 无 | 文本 | 文本 |
| `ru.requisites` | 企业登记信息 | `requisites`：特性块（默认） | `parts`, `required`, `readonly` | 无 | 无 | 文本 | 文本 |
