---
title: "列表"
description: "根据数据生成可操作的列表，支持按日期或键分组、标记当前打开的行、行操作、就地重命名和分页。"
---

# 列表

:badge[sf-list]{value=1.27.0 variant=outline scheme=on-surface size=1/2}

列表适合需要操作的内容，例如对话、邮件、模板、文件、成员和版本。组件根据数据生成带标题和次要说明的行，标出当前打开的行，把行操作集中在一个菜单中，支持就地重命名和请求下一页。宿主网站负责加载和排序；组件按传入顺序显示，并通过事件发出各类请求。

每一行使用[列表行](/zh-hans/smart/content/list-item/)（`sf-list-item`）。最新记录在底部、供读者连续阅读的记录列应使用[信息流](/zh-hans/smart/content/list-feed/)。

## 示例

:::example {id="smart-components/list/overview" label="邮件" preview=sandbox log="sf-list-open sf-list-apply sf-list-rename" log_console=true log_open=false}
:::

## 标记

在标记中放置一个带有无障碍名称的元素，列表行通过脚本传入：

```html
<sf-list label="邮件" renamable></sf-list>
```

```js
const list = document.querySelector('sf-list');
list.actions = [
  {id: 'copy', text: '复制', icon: 'content_copy'},
  {id: 'delete', text: '移除', icon: 'delete', destructive: true},
];
list.setItems({items: await api.letters(), options: {hasMore: true}});
```

行使用普通数据 `{id, text, supporting?, icon?, date?, group?, disabled?, actions?}`。`text` 是标题，`supporting` 是次要文本，`date` 是按天分组的记录日期，`group` 是分组键。行的 `actions` 字段可通过 `id` 列表限制适用的公共操作，或通过 `false` 将其全部移除。

插槽 `empty` 完全替代空状态。

## 变体

### 按天分组

`group-by` · 默认值：`none` · [参考](#属性)

`group-by="day"` 按读者所在时区中 `date` 的日历日期分组，显示“今天”“昨天”、星期几或具体日期。到读者当地午夜时重新渲染分组。

:::example {id="smart-components/list/group-day" label="按天分组的对话"}
:::

### 按键分组

`group-by`, `groups`, `heading-level` · [参考](#属性)

`group-by="key"` 按 `group` 字段分组，并依照 `groups`（`[{key, text}]`）排列。`groups` 中未列出的键排在最后，标题使用键本身。`heading-level` 设置分组标题在页面中的层级，默认为 `3`。

:::example {id="smart-components/list/group-key" label="按组列出文件"}
:::

### 组标题

`sf-group-heading` · 纯 CSS 类，无需脚本

列表、时间线、通知面板和对话信息流都会显示分组标题。分组标题只在列表内部使用，没有独立页面。手写静态标记时可使用以下类：

- `sf-group-heading` 用与行文本相同的字号和半粗体显示组名，旁边可添加弱化显示的日期 `sf-group-heading-date`。除首个标题外，各标题上方都有间距；
- `sf-group-heading--size-1/2` 和 `sf-group-heading--size-2` — 用于另一层级列表：行字数与其行数相同，日期层级小一档；
- `sf-group-heading--sticky` — 标题始终可见，直到列表滚动时；
- `sf-group-heading--divider` — 信息流中日期分隔符：位于两条细线之间的中心文字，结构参考 `role="separator"`。

为页面上的 `role="heading"` 和 `aria-level` 提供标题。

:::example {id="smart-components/list/group-heading" label="使用 CSS 类的组标题"}
:::

### 尺寸

`size` · 默认值：`1` · [参考](#属性)

`size` 指定行的尺寸级别：`1/2`、`1`（默认）或 `2`，与 `sf-list-item` 的尺寸一致。“⋯”按钮和重命名输入框使用相同级别。

:::example {id="smart-components/list/sizes" label="1/2、1 和 2 三种尺寸"}
:::

## 状态

### 加载中

`loading` · [参考](#属性)

`loading` — 旅程中的第一页面：文字被一行行的表单取代。

:::example {id="smart-components/list/state-loading" label="加载中的列表"}
:::

### 空状态

`empty-text` · [参考](#属性)

无行列表显示 [空状态](/zh-hans/smart/feedback/empty-state/)；其标题设置 `empty-text`（默认为「此处尚为空」）。

:::example {id="smart-components/list/state-empty" label="暂无邮件"}
:::

### 加载错误

`loadFailed()` · `sf-list-retry` · [参考](#方法)

如果第一页没有返回，列表显示的不是空状态而是错误：“无法加载列表”及“重试”按钮（`kind: 'error'`）、不提供重试的“无访问权限”（`no-access`）或宿主的文字（`refused`）。“重试”会再次显示加载状态并发送 `sf-list-retry`；下一次 `setItems` 会清除错误。

:::example {id="smart-components/list/state-failed" label="带重试的错误和无访问权限"}
:::

## 行为

### 来自数据源的数据

`data-sf-source` • `data-sf-fields`

带 `data-sf-source` 属性时，列表会自行读取服务器上的数据源：显示加载状态、行、空状态或带“重试”的错误，并自行重新读取。记录的哪个字段作为名称、地址和图片由数据源的角色决定，`data-sf-fields` 可覆盖它们。旁边带 `data-sf-for` 的 `sf-pagination` 翻阅同一数据源。详见[页面数据](/zh-hans/guide/smart-components/data/#页面数据-data-sf-source)。

服务器可以将第一个响应以数据岛 `data-sf-data` 的形式直接输出到列表中：列表会立即显示行，不发送第一个请求。

```html
<sf-list label="邮件" data-sf-source="letters" data-sf-endpoint="/data">
  <script type="application/json" data-sf-data>
    {"request_key": "sq1:…", "request": {"format": "sf.data/1.0", "op": "read", "source": "letters"},
     "response": {"format": "sf.data/1.0", "answer": "applied", "locale": "ru",
       "records": [{"id": "m1", "subject": "12 月账单", "from": "财务部"}],
       "schema": {"revision": "s1", "fields": {"subject": {"type": "string"}, "from": {"type": "string"}}},
       "view": {"title_field": "subject", "columns": [{"field": "from", "role": "caption"}]},
       "page": {"size": 20, "has_more": false}, "echo": {"page": {"size": 20}},
       "cache": {"key": "sd1:…", "tags": ["src:letters"], "scope": "public"}}}
  </script>
</sf-list>
```

### 当前打开的行

点击行或在行上按 `Enter` 会发出 `sf-list-open` 事件，详情为 `{id, trigger}`，其中 `trigger` 为 `pointer` 或 `keyboard`。宿主决定打开的行，将其 `id` 写入 `selected`。打开行会获得 `aria-current` 并改变底色。

```js
list.addEventListener('sf-list-open', (event) => {
  openLetter(event.detail.id);
  list.selected = event.detail.id;
});
```

点击或使用箭头打开邮件并 `Enter`：日志将显示 `sf-list-open`，该行将变为打开状态。

:::example {id="smart-components/list/open" label="已打开的邮件" preview=sandbox log="sf-list-open" log_console=true log_open=false}
:::

### 行操作

`actions` 将各行的操作集中在整个列表共用的菜单中，格式为 `[{id, text, icon?, destructive?}]`。启用 `renamable` 时，“重命名”位于菜单首项。选择操作会发出 `sf-list-apply` 事件，详情为 `{action, scope: 'entry', ids}`。删除后调用 `detach(id)` 移除该行，焦点会移至相邻行。

点击「⋯」或点击 `Shift+F10` 并选择「删除」：页面将移除该行。

:::example {id="smart-components/list/actions" label="文件操作" preview=sandbox log="sf-list-apply" log_console=true log_open=false}
:::

### 重命名

设置 `renamable` 后，按 `F2` 或选择菜单项可打开行内重命名字段。按 `Enter` 保存，按 `Escape` 取消。新名称会立即显示，并通过 `sf-list-rename` 事件及 `{id, text}` 详情报告。取消事件可恢复旧名称。如果保存失败，请通过 `upsert()` 恢复原名。

选择文件夹并点击 `F2`：在示例中，空名称不会被保存并将返回原值。

:::example {id="smart-components/list/rename" label="重命名文件夹" preview=sandbox log="sf-list-rename" log_console=true log_open=false}
:::

### 下一页

在列表之后紧接着放置[分页控件](/zh-hans/smart/navigation/pagination/#显示更多) `sf-pagination`，并设置 `appearance="more"`。它提供“显示更多”按钮和“已显示 X 条，共 Y 条”说明，既可点击加载，也可滚动时自动加载（`load="button"` 或 `load="auto"`）。点击会发出 `sf-pagination-load-more`；将下一批数据通过 `appendItems({items})` 传给列表，并更新分页控件的 `current`。

:::example {id="smart-components/list/more" label="版本记录" log="sf-pagination-load-more" log_open=false}
:::

### 方法

每个方法返回结果：`{outcome: 'applied'}` 或 `{outcome: 'refused', reason}`。

| 方法 | 行为 |
| :--- | :--- |
| `setItems({items, options: {hasMore}})` | 整个列表以及是否有延续；结束请求页面。 |
| `appendItems({items, options: {hasMore}})` | 下一页在这些行之后。 |
| `upsert({item})` | 将新行插入开头，或在原处更新已有行。 |
| `detach(id)` | 删除该行。 |
| `rename(id)` | 开始重命名，如 `F2`。 拒绝 `not-renamable`, `unknown`, `disabled`。 |
| `openMenu(id)` | 打开行操作，如「⋯」和 `Shift+F10`。 拒绝 `no-actions`，`unknown`。 |

## 无障碍

- 整个列表只占一个 `Tab` 停靠点，优先聚焦上次停留的行，其次是打开行，最后是首行。方向键、`Home` 和 `End` 可跨组移动，`Enter` 打开行。
- 按 `Shift+F10` 或上下文菜单键可打开行操作。“⋯”按钮没有独立的 `Tab` 停靠点，键盘用户通过 `Shift+F10` 打开操作，鼠标用户可直接点击。
- `F2` 打开重命名区域并将其焦点移入其中；在 `Enter` 或 `Escape` 之后，焦点将返回到行内。
- 未分组时，以 `label` 命名列表（俄语页面默认使用俄语的“列表”，其他页面使用“List”）。启用分组时，整个容器是以 `label` 命名的组，各组的行形成一个以对应组标题命名的列表。
- 开放行已标记 `aria-current`，而不仅限于色调。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `selected` | 字符串 | 空 | — | 打开行的 `id`。该行带有 `aria-current` 并使用相应底色。此值由应用控制：点击发出 open `{id}` 请求，随后由应用写入新值。 |
| `group-by` | 字符串 | `none` | `none`, `day`, `key` | none 显示单个列表；day 根据各行日期在读者时区的日历日分组（今天、昨天、星期几或日期）；key 按各行的组分组，并遵循 `groups` 顺序。 |
| `selection` | 字符串 | `none` | `none`, `many` | 选择多行。`many` 在每行开头提供复选框。默认仅在悬停行和焦点行显示；选中任一行后，所有行都显示复选框，此时点击行会选中该行（Enter 仍用于打开）。Shift 可选择连续范围；按空格选中焦点行。手机上长按选择，行菜单仍通过“⋯”打开。选择工具栏是在列表底部显示的 `sf-bulk-actions`，包含 `selection-actions` 提供的操作。通过工具栏的 × 或 Escape 可清空选择。选中项通过 `value-chosen` 和 `select` 事件公开。 |
| `renamable` | 是/否 | 否 | — | 启用行内重命名，可按 F2 或选择菜单中的“重命名”。rename `{id, text}` 事件报告新名称。 |
| `loading` | 是/否 | 否 | — | 首次加载时显示三行与列表同尺寸的骨架，每行高度与将要替换它的行一致。还未显示过数据时预留说明行；之后沿用已显示行的布局，包括行首图标或头像的位置，使骨架标题与最终标题对齐。文字由核心首帧渲染使用的脉动条代替（C130、C136、C148 (1)）。 |
| `leading` | 字符串 | `auto` | `auto`, `none`, `icon`, `avatar` | 从加载的第一帧起，为骨架行的起始部分预留空间。`auto` 沿用列表上次显示的行布局，尚无历史布局时不预留空间。`icon` 为图标预留正方形，边长等于行高，圆角与控件一致。`avatar` 为当前列表尺寸级别预留独立的 sf-avatar 块：双行时高度等于控件高度，单行时等于行高；默认为圆形，之前的行用正方形时则为正方形。`none` 不预留空间。对于包含图标或头像的行，骨架的标题条从第一帧起即可对齐最终标题。此设置仅影响骨架，实际行按数据项的 C130、C148 (1) 显示。 |
| `lines` | 字符串 | `auto` | `auto`, `1`, `2` | 从加载的第一帧起，指定骨架行的文本行数。`auto` 沿用上次显示的行，尚无记录时预留说明行。`1` 预留单行布局（高度为行高，头像也与行高一致）。`2` 预留双行布局（包含说明行，头像与控件等高）。这样，无论 `leading` 如何设置，单行列表的首个骨架行都与最终行等高，标题条也与最终标题对齐。此设置仅影响骨架，实际行按数据项的 C130 显示。 |
| `size` | 字符串 | `1` | `1/2`, `1`, `2` | 行高与 `sf-list-item` 一致；「⋯」和重命名字段的尺寸相同。 |
| `no-wrap` | 是/否 | 否 | — | 无论是否截断，每行的完整文本都是它的悬浮提示（`title`）。无论是否启用此设置，行标题和次要说明都各占一行，超长部分在末尾以省略号表示（C148 (5)）。截断时会自动提示完整文本，屏幕阅读器始终可以读取完整内容。保留此设置是为了兼容已使用它的列表。 |
| `divided` | 是/否 | 否 | — | 在每行下方添加带缩进的分隔线，从行文本起点延伸至“⋯”下方的列表边缘，各组最后一行除外（sf-list-item 的 `divided`，C148 (4)）。未启用时，行之间没有分隔线，仅通过标题区分组（C40）。 |
| `time-format` | 字符串 | `none` | `none`, `auto`, `relative`, `exact` | 行末的时间取自条目的日期，由 sf-time（C40）显示。它没有独立提示，也不单独进入 Tab 顺序，因为列表以行为焦点停靠点。在双行布局中，时间与标题对齐，位于计数和图标上方（末列 sf-list-item，C148 (2)）。时间使用说明文字的字体和弱化颜色，未读行使用主色。`none`（默认）隐藏时间。`auto` 在日期标题下（`group-by` `day`）只显示时刻，如“11:20”，因为标题已标明日期；其他情况下，包括无分组、按键分组和置顶分组，使用 sf-time 的 `auto` 格式，如“28 分钟前”“11:20”“昨天 19:40”“11 月 5 日”。`relative` 始终显示相对时间。`exact` 在日期标题下显示时刻，在其他位置显示日期和时刻。可选值为 sf-list-timeline 的 `time-format` 加上 `none`。 |
| `label` | 字符串 | — | — | 可访问的列表名称；为空时使用页面语言的“列表”。 |
| `heading-level` | 整数 | `3` | 2 至 6 | 页面结构中分组的标题级别。 |
| `sticky-headings` | 是/否 | 否 | — | 分组标题在列表滚动时保持可见，其下方保持连续的背景填充。 |
| `rows-window` | 字符串 | `auto` | `auto`, `off` | `auto`：少于 1,000 条记录（包括行和分组标题）时，所有行保留在文档中。长列表（从 100 行起）使用 `content-visibility` 渲染，因此浏览器页内查找和打印均可访问各行。从 1,000 条起（或达到 `rows-window-from` 指定的值时），仅渲染可见记录，其余空间由两个占位元素保留。`off` 始终将全部行保留在文档中。 |
| `rows-window-from` | 数值 | `1000` | — | 指定 `rows-window="auto"` 开始仅渲染可见记录的列表长度。默认值为 1,000，可设为任意大于 0 的整数。 |
| `accept-files` | 是/否 | 否 | — | 允许将计算机上的文件拖入整个列表，适用于文件夹、聊天和附件。拖动文件悬停时，页面共用的拖放遮罩会提示“释放以上传到‘{label}’”。放下文件时向应用请求 `attach` 操作。默认关闭。 |
| `empty-text` | 字符串 | — | — | 空状态标题 (`sf-empty-state` no-data）；插槽 `empty` 完全替代该状态。 |
| `items` | 对象数组 | `[]` | — | 应用中的行顺序：`{id, text, supporting?, icon?, avatar?, date?, group?, count?, badge?, pinned?, disabled?, actions?}`。 |
| `groups` | 列表 | `[]` | — | 用于 `group-by` key：按顺序分组，`[{key, text}]`；列表中不存在的键排在最后，其标题即为该键。 |
| `actions` | 列表 | `[]` | — | “重命名”后的通用菜单行操作：`[{id, text, icon?, destructive?}]`。所选操作通过事件 apply `{action, scope: entry, ids}` 触发。 |
| `selection-actions` | 列表 | `[]` | — | 当 `selection` 为 `many` 时，指定选择工具栏的操作，格式为 `sf-bulk-actions` `[{id, text, icon?, status?, confirm?, undo?}]`。最多三个操作显示为按钮，其余放入“⋯”菜单。危险操作排在最后，执行前需要确认。所选操作作为 `apply` 发出，详情为 `{action, scope: selection, ids}`。 |
| `chosen` | 列表 | `[]` | — | 当 `selection` 为 `many` 时，按列表顺序包含选中行的标识符。页面可写入 id 列表以选中行；移除行后也会将其从选择中移除。此值不同于 `selected`，后者标识唯一的已打开行。 |

#### 所有组件的通用属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 行为 |
| :--- | :--- | :--- |
| `setItems(args: object)` | 对象 | 整个列表以及是否还有更多内容，一同；完成页面请求。 |
| `appendItems(args: object)` | 对象 | 下一页在显示这些行之后；结束页面请求。 |
| `upsert(args: object)` | 对象 | 将新行插入开头，或在原处更新已有行。 |
| `detach(args: object\|string)` | 对象 | 删除一行；焦点转移到相邻行。 |
| `rename(args: object\|string)` | 对象 | 开始原地重命名行，如 F2. |
| `openMenu(args: object\|string)` | 对象 | 打开行的行动，如其「⋯」和 Shift+F10. |
| `loadFailed(args: object)` | 对象 | 首次读取失败且没有可显示的内容：代替空状态显示错误，与 sf-search 相同（sf-empty-state）。`error`：数据源不可用，“重试”发送 `retry`；`no-access`：无访问权限；`refused`：宿主的文字（`text`），没有可点击的按钮。下一次 `set-items` 会清除错误。sf.data 数据源（`data-sf-source`）会自行调用它。 |
| `clearSelection()` | 对象 | 从所有行中移除选择 (`selection` `many`) 并发送 `select`。 如果未选择任何内容，则拒绝 (`empty`). |
| `toggleChosen(args: object)` | 对象 | 像选择模式中的点击一样，选中或取消选中一行。`range` 选择从上次点击的行到当前行的范围（Shift）。若 `selection` 不是 `many`、行不存在或已禁用，则拒绝请求。 |

### 事件

事件由元素自身发出并冒泡，事件名中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-list-open` | `{ id: any, trigger: "pointer" \| "keyboard" }` | 请求打开行：点击或 Enter；应用打开它并记录 `selected`。 |
| `sf-list-apply` | `{ action: string, scope: "entry" \| "selection", ids: array }` | 选中了行中的一个操作：`{action, scope: entry, ids}`；或选中了面板选择操作（`selection` `many`）：`{action, scope: selection, ids}` 与已选中行。 |
| `sf-list-rename` | `{ id: any, text: string }` | 行名已就地更名；新名称立即可见。取消事件以恢复原名。 |
| `sf-list-retry` | 空对象 | 错误中的“重试”（`load-failed error`；词表 §5，`retry`）：组件显示加载标志，宿主重复同一请求（sf.data 数据源会自行完成）。取消该事件会保留错误。 |
| `sf-list-attach` | `{ files: array, skipped: array }` | 文件已拖放到列表上（`accept-files`），请求将它们作为附件添加到此处。`skipped` 列出跳过的文件夹。上传由宿主应用负责。 |
| `sf-list-select` | `{ chosen: array, count: number, total: number }` | 选择发生变化（`selection` `many`），报告选中行的标识符、选中数量及行总数。DOM 中的事件名为 `sf-list-select`。 |

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-list>`，契约 `smart.list`，版本 `1.27.0` |
| 发行版本 | Framework 版本 `ui-87018fb0417e` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 实验性。需要通过端口连接宿主应用，后续发行版可能会发生变化。 |
| 代码加载前 | 代码加载期间，组件位置显示块状骨架屏（服务器输出 `data-sf-skeleton="block"`）；等待数据时，组件显示自身的占位内容。参见[代码加载前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其识别为列表，组件自行设置名称。可用按键包括 `Tab`、`↑`、`↓`、`Home`、`End`、`Enter`、`F2`、`Shift+F10`、`菜单键`。 |
| 源文件 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/list` |
| 类名规则 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-list` |

## 另请参阅

- [列表行](/zh-hans/smart/content/list-item/) — 用于构建列表的行。
- [信息流](/zh-hans/smart/content/list-feed/) — 供读者按顺序阅读的一列记录。
- [空状态](/zh-hans/smart/feedback/empty-state/) — 列表中没有行时显示的内容。
- 实用示例：[入门步骤](/zh-hans/recipes/progress/onboarding-checklist/)、[页面首帧](/zh-hans/recipes/progress/first-paint/)、[空白区段与首个操作](/zh-hans/recipes/progress/empty-state/)、[记录列表](/zh-hans/recipes/find/resource-list/)、[邮件和对话列表](/zh-hans/recipes/find/mail-chat-list/)、[通知列表](/zh-hans/recipes/notify/notifications/)、[删除](/zh-hans/recipes/remove/delete/)
