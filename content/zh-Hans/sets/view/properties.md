---
title: "记录详情"
description: "按分区和字段组查看、编辑一条记录。应用将同一组的修改保存为一个修订版本。"
---

# 记录详情

:badge[sf-view-properties]{variant=outline scheme=on-surface size=1/2} :badge[1.33.1]{variant=outline scheme=on-surface size=1/2}

记录详情用于展示单个对象，例如订单、商品、个人资料或网站设置。字段组成字段组，字段组归入分区。用户可以整组编辑，由应用一次保存。需要展示多条记录时，请使用[表格视图](/zh-hans/sets/view/table/)。

**组件归属。** 此组件随 [SIMAI View](/zh-hans/sets/view/) 组件集 `view`（`simai/ui-view`，npm 包 `@simai-studio/view`）单独发布，采用 [Pro 许可](/zh-hans/sets/licence/)。它不随 SIMAI Framework 本体发布。各组件版本见[组件集发行信息](/zh-hans/sets/view/#组件集发行信息)。

## 示例

:::example {id="smart-components/property-view/overview" label="解决方案详情"}
:::

## 用法

### 加载组件集

在核心脚本上添加 `data-sf-sets="view"` 即可加载组件，详见[加载组件集](/zh-hans/sets/connect/)。锁定了旧版 `pro` 包的项目，请按 [Pro](/zh-hans/pro/) 中的说明加载该包随附的组件。

### 记录与属性端口

标记只需指明对象：`record-id` 标识要读取的记录，`collection` 是应用定义的对象类型。应用通过 `simai.property-view-port` 提供字段值、修订版本、权限和地址。更改 `record-id` 会重新读取记录，上一条记录的输入不会保存。

端口对象提供 `version`、`capabilities` 和方法 `raise(intent, payload, {signal})`，该方法返回应用的答复。组件支持 `1.0.0` 至 `1.22.1` 版端口。可直接调用 `setHostPort`，也可以监听 `sf-host-port-request` 后提供端口。组件连接到页面时，如果还没有端口就会发出此事件。

上面的示例模拟了应用端：`record.load` 返回记录，`group.save` 接收修改后的字段并返回下一修订版本。点击字段组旁的铅笔图标，修改值并保存。面板收到答复后才退出编辑状态。

### 能力与意图

应用在 `capabilities` 中声明支持的操作。组件只显示有相应能力支持的控件，其他字段仍可显示为只读。

| 意图 | 所需能力 | 触发时机 | `applied` 时返回 |
|:---|:---|:---|:---|
| `record.load` | — | 连接时或 `record-id` 改变时 | `{answer, record}` |
| `group.save` | — | 点击字段组的保存按钮 | 下一修订版本的记录 |
| `record.save` | — | 在 `edit` 模式下保存整个对象 | 下一修订版本的记录 |
| `record.create` | — | 在 `create` 模式下创建对象 | 新建的记录 |
| `record.delete` | — | 在 `record.actions` 包含 `record.delete` 时请求删除 | 删除确认 |
| `field.options` | `field-options` | 引用字段打开候选列表 | 一页选项 |
| `field.upload` | `field-upload` | 用户选择文件，每个文件对应一个意图 | 已保存的文件 |
| `record.open` | `record-open` | 激活引用值 | `{answer}` |
| `view.save`、`view.reset` | `view-settings` | 更改布局或重置某一层 | 新修订版本的布局 |
| `view.profile`、`view.create`、`view.rename`、`view.delete` | `view-settings` | 操作命名视图 | 按选定视图读取的记录 |

答复对象的 `answer` 可以是 `applied`、`conflict`、`refused` 或 `unavailable`。保存时，`conflict` 保留输入并显示应用的消息或 `conflict-text`。`refused` 携带的 `errors` 映射会把错误显示在对应字段旁。`unavailable` 会使详情进入错误状态。若记录的修订版本已变更，应用可返回 `refused` 或 `conflict`，同时给出原因 `revision_moved` 和当前修订版本，组件支持这两种答复。

### 查看、编辑与创建模式

同一个组件适用于不同对象。`mode` 与记录授予的权限决定可用操作：

- `view` 只显示对象。无论权限如何，均不提供编辑、底栏、删除或布局调整。
- `auto`（默认）显示当前用户可执行的操作：若 `record.actions` 包含 `record.edit`，则可编辑；其他操作包括生命周期操作和修改可写的视图层。
- `edit` 同时打开所有字段组，通过一个 `record.save` 将整个对象保存为一个修订版本。
- `create` 通过带有 `create` 模式的 `record.load` 获取按集合布局排列的空对象，开放全部字段，以一个 `record.create` 创建记录。随后组件切换到 `auto` 并显示新对象，应用也可转到它的独立页面。

在 `edit` 或 `create` 模式下取消会发出 `sf-property-view-cancel`。页内详情会丢弃输入。面板（`panel`）则像点击关闭按钮或按 `Escape` 一样，通过 `sf-property-view-close` 请求关闭，原因是 `cancelled`，并报告未保存的字段数。在应用移除面板之前输入仍保留，用户拒绝关闭即可继续编辑。这两种模式需要 `1.12.0` 版端口。

此例使用 `edit` 模式：所有字段组同时打开，点击“保存”会以一个 `record.save` 提交整个订单。

:::example {id="smart-components/property-view/edit" label="编辑订单" preview=sandbox log="sf-property-view-state sf-property-view-cancel" log_console=true log_open=false}
:::

### 保存字段组

每个字段组整体编辑、一次保存。点击按钮会发出一个 `group.save`，生成一个修订版本。移开焦点或编辑单个字段时不会提交。意图只携带修改过的字段和加载时读取的修订版本，由应用比对版本。

```js
{
  record_id: 'record-00829e9f',
  collection: 'docs.demo_solutions',
  section: 'main',
  group: 'main',
  values: { title: '新名称' },
  revision: 4
}
```

#### 确认后保存

有些修改会影响其他对象，应用可以要求用户确认。此时，应用拒绝 `group.save` 或 `save`，返回原因 `confirm_required` 和 `confirm` 对象。其中 `summary` 用于向用户说明此次修改的影响，`digest` 是此次保存的指纹。此时尚未写入数据。组件显示 `summary` 并保留输入，用户确认后重发同一请求，把 `confirm` 设为 `digest`。应用核对指纹；如果内容已变，则再次要求确认。

```js
// 应用对首次保存的答复
{ answer: 'refused', reason: 'confirm_required',
  confirm: { summary: '12 条记录的合同类型将发生变化', digest: 'c41f…' } }
```

修改商品类型并保存。应用会先请求确认，再执行保存。

:::example {id="smart-components/property-view/confirm" label="确认后保存" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### 记录结构

```js
{
  record_id: 'record-00829e9f',
  collection: 'docs.demo_solutions',
  revision: 4,
  sections: [
    { key: 'main', label: '常规', groups: [
      { key: 'main', label: '基本信息', columns: 2, fields: [
        { key: 'title', label: '名称', propertyType: 'string', value: '…', width: 'half', required: true },
      ] },
    ] },
  ],
}
```

即使只有一个分区，也必须提供 `sections`；单分区不会显示分区列表。`width` 决定字段占半行还是整行，`columns` 决定字段组使用一列还是两列。组件根据 `propertyType` 选择字段渲染器。属性类型、字段值和编辑控件见[按属性类型渲染字段](/zh-hans/guide/smart-components/field-renderers/)。多值字段（`choices`）在查看时允许标签换行，每个标签只占文字所需的宽度。编辑时若有 13 个或更多选项，将显示为复选框列表。

标有 `rare: true` 的分区、字段组和字段默认隐藏，设置 `show-rare` 后才显示。应用每次都会返回这些数据，因此显示低频字段无需重新读取，也不会更改字段值。标有 `hidden: true` 的字段不渲染。

### 分区与布局

`sections-as="list"` 在字段旁显示纵向分区列表，适合分区较多的设置页面。`sections-as="tabs"` 在字段上方显示一排标签页，适合分区较少的记录。窄屏会单独打开分区，并提供返回列表的按钮（`back-label`）。

页头和页脚固定，仅分区列和字段列可以滚动。

示例使用标签页。在“配送”中的“房号”以及“历史记录”中的“内部信息”字段组都属于低频内容，点击“显示低频字段”即可查看。

:::example {id="smart-components/property-view/sections" label="分区标签页与低频字段" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### 列表旁的面板

设置 `panel` 后，详情会在来源列表旁的非模态面板中打开，列表仍可使用。`panel-label` 同时作为页头中的记录标题和面板的无障碍名称。可用 `panel-size`（`1/2`、`1`、`2`、`full`）指定宽度档位，也可用 `panel-width` 指定精确长度。

`1/2`、`1`、`2` 的字段区宽度分别按 44、52、64 个字符计算。分区列占用额外宽度。例如宽屏上的 `1` 号面板为 416 + 240 px，其中字段区仍为 416 px。若两列总宽将超过窗口的 60%，分区会改为字段上方的标签页，面板恢复为所选档位的宽度。改变窗口宽度会重新计算布局。手机上面板占满屏幕，横向标签页不会排在侧列中。

:::example {id="smart-components/property-view/record-panel" label="带分区的记录面板" preview=sandbox log_console=true log_open=false}
:::

面板页头按应用授权提供以下操作：

- 关闭：`sf-property-view-close` 携带 `{reason, record_id, unsaved_fields}`，由应用关闭面板（见下节）。
- 收藏：`sf-property-view-favourite` 携带 `{record_id, collection, favourite}`。应用设置 `favourite` 后星标才更新。星标紧跟在单行记录标题后，是一个切换按钮。选中时有浅色主色背景和细边框，图标保留轮廓。
- 复制链接：记录含 `address` 时可用，触发 `sf-property-view-address-copy`，携带 `{address, url, copied, record_id}`。
- 在独立页面打开：需要 `address` 和 `record-open` 能力。触发 `sf-property-view-open-full`，携带 `{address, record_id}`。
- 删除：当 `record.actions` 包含 `record.delete` 时可用。收到答复后触发 `sf-property-view-delete`，携带 `{record_id, collection, revision, answer}`。是否确认由应用决定。旧事件名 `sf-property-view-delete-record` 在 2026-12-01 之前会紧随其后发出。

#### 关闭面板

面板不自行关闭。每种退出操作都会触发 `sf-property-view-close`，可通过 `reason` 区分：

| `reason` | 触发时机 |
|:---|:---|
| `close` | 点击面板页头的关闭按钮 |
| `escape` | 内部没有打开的日历或列表时按下 `Escape` |
| `cancelled` | 在 `edit` 或 `create` 模式下点击“取消” |
| `deleted` | 从面板菜单删除记录 |

所有关闭方式都按相同规则计算 `unsaved_fields`：包括已修改的字段，以及已经开始输入、但尚未构成完整值的字段，例如日期时间字段已选日期、时间仍为空。当前获得焦点的字段会先提取输入，因此刚键入、仍未移开焦点的时间也会计入。应用决定是否询问“要关闭吗？已输入的内容将不会保存。”

```js
view.addEventListener('sf-property-view-close', async (event) => {
  const {unsaved_fields: unsaved} = event.detail;
  if (unsaved > 0 && !(await confirmClose())) return;
  view.remove();
});
```

激活引用值会先发出 `record.open`，然后发送带 `{field, value, answer}` 的 `sf-property-view-open`。详情状态（加载、就绪、编辑或错误）变化时，组件发送带 `{state, message}` 的 `sf-property-view-state`。

点击关闭按钮或按 `Escape`。日志会显示关闭原因及未保存的字段数，由页面隐藏面板。

:::example {id="smart-components/property-view/panel" label="订单面板及其关闭操作" preview=sandbox log="sf-property-view-close" log_console=true log_open=false}
:::

### 命名视图

每个命名视图都是一套完整布局，名称会保留。用户从同一级列表选择“标准视图”“专家视图”“销售视图”或“个人”。选定视图内部再应用共享层和个人层。记录随附视图列表：

```js
view: {
  profiles: [
    {id: 'default', label: '标准视图', shared: true},
    {id: 'expert', label: '专家视图', shared: true},
    {id: 'mine', label: '个人', shared: false}
  ],
  profile: 'default',
  layers: { … },
  editable: ['personal']
}
```

- 重命名仅修改显示名称。视图标识保持不变，已有引用仍然有效。
- `shared` 表示视图归属：共享视图所有人可见，个人视图仅所有者可见。`editable` 指明谁可写入共享层。
- 从端口 1.13.0 开始，应用按用户和集合保存所选视图，并通过它答复 `record.load` 和 `record.open`。刷新页面后仍使用同一视图，直到用户切换或它被删除。
- 只有一个视图时，不显示选择器。
- 最后一个共享视图不能删除。组件不提供此操作，应用也会拒绝此请求。

默认选择、持久化和视图之间的关系遵循以下规则：

- 应用决定用户首次进入或当前视图被删除后看到哪个视图，例如可按用户组指定。
- 应用保存用户的选择，因此换一个浏览器也能继续使用。
- 视图之间没有继承关系，每个视图都包含完整布局。

| 意图 | 触发时机 | 应用返回的内容 |
|:---|:---|:---|
| `view.profile` | 选择另一视图 | 按所选视图读取的记录；应用按用户和集合记住选择 |
| `view.create` | 创建视图 | 按新视图读取的记录；视图标识由应用分配 |
| `view.rename` | 修改显示名称 | 记录；视图标识不变 |
| `view.delete` | 删除视图 | 按新的当前视图读取的记录 |

示例中的商品详情有三个共享视图。“标准视图”隐藏成本和供应商，“销售视图”先显示价格和库存，“专家视图”则显示全部字段。进入“配置视图”后可新增、重命名或删除视图；日志会显示对应的意图。

:::example {id="smart-components/property-view/views" label="商品详情的命名视图" preview=sandbox log_console=true log_open=false}
:::

### 调整视图布局

如果应用声明 `view-settings`，且用户至少可修改一个层，页头会显示“配置视图”按钮（`configure-text`）。在布局模式下可以：

- 在字段组之间拖动字段，或将其拖到左侧列表中的分区。窄面板的分区列表独占一屏，因此只能在字段组间移动。
- 拖动字段组调整顺序，或使用“上移”和“下移”按钮。
- 使用字段组和字段旁的按钮添加、重命名或移除字段组，或从组中移出字段。分区可以更名、更换图标或删除。删除分区后，其中的字段组移入保留的分区。
- 在“未放置”区域找到视图尚未显示的字段。从组中移出的字段也进入这里，字段值会保留。
- 在“字段设置”中设置整行或半行宽度，以及该视图中的字段名称、模板和提示。

每次更改立即以 `view.save` 保存，携带目标层（共享或个人）及其修订版本。“完成”只退出布局模式。“取消”恢复进入时的布局。“重置”要求确认，再以 `view.reset` 移除整层，显示下层布局。如果其他用户已修改该层，组件会重新读取布局并显示 `view-conflict-text`。用户无权修改的层仍然可见，但处于禁用状态，原因由应用提供。

示例中，部门共享视图隐藏了“法务”字段，当前用户无权更改共享层。点击“配置视图”，移动字段、重命名字段组或将字段移至“未放置”。每次修改都会通过 `view.save` 写入个人层。点击“重置”可移除个人层。

:::example {id="smart-components/property-view/layout" label="调整合同布局" preview=sandbox log_console=true log_open=false}
:::

### 字典选项字段

`lookup` 字段引用应用维护的字典。一个值为 `{value, label}`，设置 `multiple` 时则为此类值的列表。较短的字典随字段通过 `options` 提供，可直接选择。较长的字典通过 `source` 标识；组件向应用发送包含该 `source` 和 `limit` 的 `field.options`，由应用对整个字典搜索并分页。在查看模式下只显示所选值的标签，点击不会打开其他记录。

```js
{ key: 'region', label: '省份', propertyType: 'lookup', source: 'regions',
  value: { value: 'ru-tat', label: '鞑靼斯坦' } }
```

示例的仓库类型直接取自较短的本地列表，省份则由应用从较长的字典中每次返回五项。

:::example {id="smart-components/property-view/lookup" label="本地字典与应用端字典" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### 条件字段

字段的 `when` 通过 `visible`、`required`、`enabled` 定义可见性、必填状态与可用性。每项都是基于界面上其他字段值的条件，形式为 `{field, op, value}`。运算符包括 `eq`、`ne`、`in`、`not_in`、`empty` 和 `not_empty`，可用 `all`、`any`、`not` 组合。组件在编辑时重新计算条件。隐藏的字段不渲染也不提交，已有值仍保留。`required` 添加必填标记，值由应用校验。`enabled: false` 使字段不可用，效果与 `readonly` 类似。

```js
{ key: 'valid_until', label: '有效期至', propertyType: 'date',
  when: {
    visible: { field: 'type', op: 'eq', value: 'framework' },
    required: { all: [
      { field: 'type', op: 'eq', value: 'framework' },
      { field: 'valid_until', op: 'empty' } ] } } }
```

进入编辑模式，将“购买方式”改为“零售”。合同编号和有效期会隐藏，折扣字段会变为不可用。

:::example {id="smart-components/property-view/when" label="按条件显示合同字段" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### 字段提示

字段的 `hint` 在标签旁显示为 [sf-help-mark](/zh-hans/smart/feedback/help-mark/) 问号。点击、触摸，或按 `Enter` 或空格即可打开提示并以非打断方式播报。提示文本本身也是问号的无障碍名称，所以屏幕阅读器聚焦时会读出相同内容。组件集自动加载 `sf-help-mark`。

点击字段标签旁的“？”即可阅读提示。

:::example {id="smart-components/property-view/hints" label="设置字段的提示" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### 日期与时间

`date`、`datetime` 和 `time` 字段分别使用对应模式下的一个 `sf-input-date` 控件。在 `datetime` 模式中，日期和时间一起输入，例如“15.11.2026 10:30”。日历在日期选择区下方显示时间输入行。`time` 模式仅显示时间控件。无障碍名称取自字段标签。

应用以 ISO 8601 格式提供值。仅修改日期时，保留记录的时间和时区；修改时间时，保留时区。未指定时区的新值以不带时区的形式保存。未修改或已恢复原值的字段不会参与保存。控件只提交完整值。带 `readonly` 的 `datetime` 字段仅供查看。

在查看模式下，除非应用通过 `formatFieldValue` 指定格式，SIMAI Framework 会使用 `format-date` 按页面语言显示该值。编辑促销活动的起止时间，即可看到合并的日期和时间字段。

:::example {id="smart-components/property-view/datetime" label="活动开始与结束时间" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### 界面文案

组件按页面语言提供按钮、提示和状态文案（俄语或英语）。可用 `*-text` 和 `*-label` 属性覆盖文案，例如 `edit-text`、`save-text`、`empty-text` 和 `close-label`。完整属性见下方参考。

## 无障碍

- 记录详情是一个 `region`。使用 `aria-label` 命名；面板使用 `panel-label`，它也作为可见标题，帮助用户在叠放的面板中识别当前记录。
- 原生字段、按钮与子组件遵循正常的 `Tab` 顺序，每个字段的可见标签来自 `label`。面板负责绘制标签，日期、电话和是非开关通过 `aria-label` 接收同一文本，以免重复显示。
- 重新读取记录不会移动焦点。
- 如果应用拒绝保存，错误显示在相应字段旁，操作栏显示错误总数（`errors-text`）。
- 关闭、复制链接、收藏及“…”菜单等图标按钮使用页面语言提供的无障碍名称，可用 `close-label`、`copy-link-label`、`favourite-label` 和 `menu-label` 覆盖。

## API 参考

本节来自组件集 `view` 的组件清单，对应基于 Framework `ui-da57c86bfa12` 的 `view-576ff3348e33` 发行版，随版本同步更新。要修正文档说明，请修改清单。

每个 HTML 属性都对应元素上同名的小驼峰式属性，如 `search-placeholder` 对应 `searchPlaceholder`。例外是 `template`，对应 `templateName`。

| 项目 | 说明 |
|:---|:---|
| 标签 | `<sf-view-properties>` |
| 用途 | 将一个对象按分区、字段组和字段展示。各类型由相应渲染器绘制，数据通过独立应用端口传输。点击保存按钮按组生成一个修订版本。引用字段从分页候选列表中选择值。与列表视图配合时，列表显示多条记录，详情显示单个对象。 |
| 契约 | `smart.view-properties`，版本 `1.33.1` |
| 分发 | `view` 包（`SF_BOOT_CONFIG.packages.view`） |
| [生命周期](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 实验性：发行版之间可能调整 API |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | `host-required` |
| 代码加载前的占位 | 服务器写入 `data-sf-skeleton="record"`，等待数据时显示自己的骨架屏，见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |

### 属性

- `template`：`string`，默认 `default`。决定视图使用的模板。
- `root-class`：`string`，默认为空。为渲染出的元素添加自定义 CSS 类。
- `root-style`：`string`，默认为空。为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。
- `add-field-text`：`string`。打开此组可添加的字段列表，包括未放置的字段和其他组的字段。
- `add-group-text`：`string`。在布局末尾新建字段组的按钮文案。
- `add-section-text`：`string`。新建分区的按钮文案。
- `back-label`：`string`。窄屏中从分区返回分区列表的按钮名称。宽屏会将分区列表与字段组并排显示。
- `cancel-configuring-text`：`string`。退出布局模式并恢复进入时布局的按钮文案。“重置”则移除整个层。
- `cancel-name-text`：`string`。保留原名称的关闭按钮名称。
- `cancel-text`：`string`。丢弃当前输入的操作文案。此时没有数据写入。
- `changed-text`：`string`。操作栏中已修改字段数前的文字。
- `close-label`：`string`。关闭面板按钮的无障碍名称，可覆盖页面语言的默认文案。
- `collection`：`string`，默认为空。应用定义的对象类型。组件原样传回此值。
- `collection-icon`：`string`，默认为空。集合名称旁使用的 Framework 图标字体图标。
- `collection-label`：`string`，默认为空。记录标题上方单独一行显示的集合名称。端口传递集合键，应用通过此属性提供易读名称。
- `configure-hint-narrow-text`：`string`。窄面板布局模式下的提示。此时分区列表独占一屏，字段不能拖到该列表。
- `configure-hint-text`：`string`。布局模式下的提示，说明如何拖动，以及更改会立即生效。
- `configure-text`：`string`。进入布局模式的按钮文案。仅当应用支持配置视图且用户至少能修改一个层时显示。
- `conflict-text`：`string`。应用未提供冲突消息时使用的文本。
- `copy-link-label`：`string`。复制按钮的无障碍名称。应用提供地址时才显示此按钮。
- `delete-text`：`string`。请求应用删除记录的按钮文案。仅在记录操作包含 `record.delete` 时显示。
- `done-configuring-text`：`string`。结束布局模式的按钮文案。更改已保存，退出时无需再次确认。
- `edit-text`：`string`。开始编辑字段组的按钮文案，可覆盖页面语言的默认值。
- `empty-record-text`：`string`。应用返回的记录没有可见内容时显示的文本，帮助用户区分空记录与仍在加载的面板。
- `empty-text`：`string`。空值的显示文本，可覆盖页面语言的默认值。
- `errors-text`：`string`。应用因字段错误拒绝保存时，错误数量前的文字。
- `favourite`：`boolean`，默认 `false`。记录是否已加入当前用户的收藏。点击星标会发出事件，应用回写此属性后星标才更新。收藏状态由应用保存。
- `favourite-label`：`string`。记录标题旁星标按钮的无障碍名称。
- `field-label-text`：`string`。字段设置中用于修改当前视图内字段名称的输入框标签。集合保留原名，重置层后恢复原名。
- `field-settings-text`：`string`。布局模式下包含字段宽度、模板和提示设置的面板标题。
- `hidden-text`：`string`。在当前层隐藏该项。如果上层已隐藏该项，此操作会禁用，应用逐项指明此状态。
- `hide-rare-text`：`string`。再次隐藏低频项的操作文案。
- `hint-text`：`string`。当前层为字段保存的提示文本。
- `in-this-group-text`：`string`。添加字段列表中“已在此组”部分的标题。列表在现有字段上方统一标示它们当前的位置。
- `inherited-text`：`string`。标记未由记录显式指定、从组件包或主题继承的值。来源变化时，此值也会随之变化。
- `link-copied-label`：`string`。复制成功且按钮显示勾号时的名称，例如“已复制”。随后按钮恢复原样。
- `menu-label`：`string`。页头“…”菜单的无障碍名称。
- `move-down-text`：`string`。将字段组下移一位的按钮文案。
- `move-up-text`：`string`。将字段组在所属分区内上移一位的按钮文案，可用于替代拖动。
- `new-group-title`：`string`。新建字段组在用户更名前使用的名称。
- `new-section-title`：`string`。新建分区在用户更名前使用的名称。
- `no-match-text`：`string`。字段搜索无结果时替代列表显示的文本。
- `open-full-label`：`string`。在独立页面打开记录的按钮名称，供屏幕阅读器使用。仅当应用提供地址时显示。
- `panel`：`boolean`，默认 `false`。在来源列表旁的非模态面板中显示详情，列表保持可见并可继续操作。
- `panel-label`：`string`，默认为空。面板页头显示的记录标题，同时作为面板的无障碍名称。可见标题便于用户在多个叠放面板中识别当前记录。包含集合名称和星标的完整页头单独处理。
- `panel-size`：`string`，默认 `2`，可选值： `1/2`，`1`，`2`，`full`。面板宽度。`1/2`、`1` 和 `2` 分别对应 44、52、64 个字符。常规密度下，面板宽 352、416、512 px，扣除内边距后内容宽 320、384、480 px。左侧有分区列时另计该列宽度。`full` 表示全屏。记录详情默认使用 64 个字符的档位。
- `size`：`string`，默认 `1`，可选值： `1`，`1/2`。控制正文、字段标签、标题和按钮的大小。`1/2` 与同尺寸表格匹配。
- `mode`：`string`，默认 `auto`，可选值： `view`，`auto`，`edit`，`create`。`view` 只显示对象，不提供编辑、底栏、删除和布局操作。`auto` 按权限提供编辑（`record.edit`）、生命周期操作和可写层。`edit` 打开所有组，通过一个 `record.save` 保存。`create` 在创建模式下通过 `record.load` 获取集合中的空对象，打开全部字段并以一个 `record.create` 创建。
- `personal-layer-text`：`string`。仅当前用户可见的层名称。在命名视图列表中与“标准视图”“专家视图”并列显示。
- `rare-text`：`string`。集合将某项标记为低频时，在该项名称旁显示的文字。
- `record-id`：`string`，默认为空。要读取的记录标识。更改后通过端口重新读取，不会保存上一条记录的输入。
- `remove-field-text`：`string`。从字段组移出字段的按钮文案。字段会进入“未放置”，可随时移回。
- `remove-group-text`：`string`。移除字段组的按钮文案。原组内的字段移入“未放置”。
- `remove-section-text`：`string`。移除分区的按钮文案。分区中的字段组会转移到保留的分区。
- `rename-text`：`string`。布局模式下字段组或分区名称旁的铅笔按钮及其打开的输入框名称。
- `reset-view-ask-text`：`string`。重置前的确认问题。重置会移除该层的所有自定义配置。
- `reset-view-text`：`string`。将所选层恢复为下层布局的操作文案。
- `save-name-text`：`string`。将所输入名称写入当前层的勾选按钮名称。
- `save-text`：`string`。保存当前字段组的操作文案。点击一次生成一个修订版本。
- `section-icon-text`：`string`。布局模式中分区图标选择器的名称。
- `section-icons`：`string`，默认为空。可用分区图标的名称，以空格或逗号分隔，如 `star flag`。留空时提供 120 个常用图标。自定义列表将替换整个默认列表。
- `sections-as`：`string`，默认 `list`，可选值： `list`，`tabs`。分区较多时可使用左侧列表，较少时可使用上方标签页。自 1.22.0 起，未显式设置时，侧面板（`panel`）默认使用列表，页内详情默认使用标签页；显式值优先。侧面板额外为纵向列表留出一列，字段区保持 `panel-size` 宽度。`full` 面板保留分区列，手机上显示逐行列表。
- `sections-label`：`string`。分区列表的无障碍名称，可覆盖页面语言的默认值。
- `shared-layer-text`：`string`。所有人可见的共享层名称。用户无权修改时，仍显示为禁用状态，并显示应用提供的原因。
- `show-rare`：`boolean`，默认 `false`。显示应用标记为低频的分区、字段组和字段。此切换只影响展示，不写入或更改字段值。
- `show-rare-text`：`string`。显示集合中低频项的操作文案。记录包含此类项时才提供。
- `shown-text`：`string`。切换某项在当前层可见性的按钮文案。
- `unplaced-title`：`string`。布局模式下集中显示未归入任何字段组的字段的区域名称。
- `variant-text`：`string`。从应用为字段提供的模板中选择变体的控件名称。
- `view-conflict-text`：`string`。其他用户修改了此层、组件已重新读取布局时显示的消息。
- `view-denied-text`：`string`。用户无权写入某一层且应用未说明原因时使用的默认文本。
- `width-text`：`string`。用于在半行与整行宽度之间切换的控件名称。
- `view-profile-label`：`string`。命名视图选择器的无障碍名称。留空时使用页面语言。
- `add-view-text`：`string`。将当前布局另存为新视图的按钮文案。留空时使用页面语言。
- `new-view-text`：`string`。新视图的初始名称。创建后立即进入名称编辑，便于用户区分不同视图。
- `delete-view-text`：`string`。删除视图按钮的无障碍名称。
- `last-shared-view-text`：`string`。最后一个共享视图的删除按钮被禁用时显示的说明：没有个人视图的用户仍需要一个可用视图。
- `full`：`boolean`，默认 `false`。将记录作为页面显示，面板在页面内就地渲染（component.json settings.full）。
- `open`：`boolean`，默认 `true`。控制面板可见性。`open=false` 或 `hidden` 关闭抽屉并将其移出面板栈，恢复后会重新入栈（component.json settings.open，simai/ui-pro#4）。
- `edit`：`string`，默认 `group+quick`，可选值： `group`，`group+quick`，`none`。`group` 逐组编辑，每组有独立的保存按钮。`group+quick` 是可编辑记录的默认行为，还允许在值旁的小窗内快捷编辑单选、日期、时间、是非、人员或数字字段。字段可通过 `quick` 声明支持此操作。与表格单元格一样，通过 `group.save` 只提交此值，沿用相同的修订版本和确认机制。`none` 为只读。“⋯”菜单中的“编辑全部”同时打开所有组。
- `history`：`string`，默认 `auto`，可选值： `auto`，`off`。`auto` 在宿主支持 `record.history`（`record-history` 能力）时提供“⋯ → 更改历史”，在同一面板的下一层打开。在至少 80rem 的全屏布局中，历史记录独占一列。`off` 始终隐藏此入口。
- `modal`：`string`，默认 `auto`，可选值： `auto`，`true`。`auto` 在宽度达到 64rem 时将面板停靠于列表旁（`sf-drawer` 停靠模式，页面给列表标记 `data-sf-drawer-dock-host`）。列表保持可操作，另一条记录在同一面板打开。较窄窗口及手机上，面板显示在遮罩上方。`true` 始终显示遮罩，全屏面板始终覆盖页面。
- `aria-label`：`string`，默认为空。

### 布局文档中的属性

[布局文档](/zh-hans/guide/layouts/building/smart-component/)（`simai.composition.document.v1`）中的 `smart.view-properties` 节点接受以下属性：

- 属性： `template`, `add-field-text`, `add-group-text`, `add-section-text`, `back-label`, `cancel-configuring-text`, `cancel-name-text`, `cancel-text`, `changed-text`, `close-label`, `collection`, `collection-icon`, `collection-label`, `configure-hint-narrow-text`, `configure-hint-text`, `configure-text`, `conflict-text`, `copy-link-label`, `delete-text`, `done-configuring-text`, `edit-text`, `empty-record-text`, `empty-text`, `errors-text`, `favourite`, `favourite-label`, `field-label-text`, `field-settings-text`, `hidden-text`, `hide-rare-text`, `hint-text`, `in-this-group-text`, `inherited-text`, `link-copied-label`, `menu-label`, `move-down-text`, `move-up-text`, `new-group-title`, `new-section-title`, `no-match-text`, `open-full-label`, `panel`, `panel-label`, `panel-size`, `size`, `mode`, `panel-width`, `personal-layer-text`, `rare-text`, `record-id`, `remove-field-text`, `remove-group-text`, `remove-section-text`, `rename-text`, `reset-view-ask-text`, `reset-view-text`, `save-name-text`, `save-text`, `section-icon-text`, `section-icons`, `sections-as`, `sections-label`, `shared-layer-text`, `show-rare`, `show-rare-text`, `shown-text`, `unplaced-hint-text`, `unplaced-title`, `variant-text`, `view-conflict-text`, `view-denied-text`, `width-text`, `view-profile-label`, `add-view-text`, `new-view-text`, `delete-view-text`, `last-shared-view-text`, `full`, `open`, `edit`, `history`, `modal`, `aria-label`.

这些属性与同名 HTML 属性的值和类型一致。字符串必须写为字符串，例如 `"size": "1"`。使用数字 `1` 会触发 `schema_enum` 或 `schema_type` 诊断。布尔值写作 `true` 或 `false`。

### 方法

- `refresh()` 返回 `object`。刷新组件。
- `load(args?: object|string)` 返回 `object`。通过端口重新读取对象。
- `editGroup(args: object)` 返回 `object`。打开一个字段组进行编辑。
- `cancelEdit()` 返回 `object`。关闭正在编辑的组并丢弃输入，不写入数据。
- `saveGroup(args?: object)` 返回 `object`。将打开的字段组中已修改的字段保存为一个修订版本。
- `selectSection(args: object|string)` 返回 `object`。打开指定分区。
- `closePanel(args?: object|string)` 返回 `object`。请求关闭面板，由应用决定是否关闭。
- `copyAddress()` 返回 `object`。复制应用提供的地址，报告浏览器是否允许复制。
- `openFullPage()` 返回 `object`。请求在独立页面打开当前对象。
- `confirmSave()` 返回 `object`。使用应用提供的指纹重发需要确认的保存请求（端口 1.14.0）。
- `cancelConfirmation()` 返回 `object`。从确认界面返回编辑，保留所有输入且不发送请求。
- `openHistory()` 返回 `object`。在面板的下一层打开记录历史。如果宿主不支持 `record.history`，则返回 `unavailable`。
- `editField(args: object)` 返回 `object`。编辑单个字段。支持快捷编辑的字段在当前值旁打开小窗；其他字段打开所属字段组并获得焦点。
- `step(args: object)` 返回 `object`。请求当前视图的下一条或上一条记录（`sf-view-properties-step`）。若有未保存的输入，先询问用户。
- `setHostPort(host: object)` 返回 `object`。连接应用适配器。适配器须提供 `raise(intent, payload, {signal})`、`version` 和 `capabilities`。
- `changeField(field: object, value: any)` 返回 `object`。记录字段修改。传入 `undefined` 可撤销修改，保存时将省略此字段。此方法供编辑模板调用，应用无需调用。
- `getFieldOptionsPage(field: object)` 返回 `object` | `null`。返回应用最近为该字段提供的一页选项。
- `getFieldOptionSearch(field: object)` 返回 `string`。返回用户在字段选择器中输入的文本。
- `setFieldOptionSearch(field: object, text: string)` 返回 `object`。记录用户输入的搜索文本，不请求应用。
- `loadFieldOptions(field: object, options?: object)` 返回 `object`。向应用请求指定字段的一页选项。
- `getFieldUploads(field: object)` 返回 `array`。返回该字段正在上传的文件，格式可由 sf-file-upload 读取。
- `startFieldUpload(field: object, items: array)` 返回 `object`。将用户选择的文件交给应用，每个文件触发一个意图。
- `retryFieldUpload(field: object, index: number)` 返回 `object`。重新上传指定的失败文件。
- `openReference(field: object, value: any)` 返回 `object`。请求应用打开用户激活的引用。

### 事件

所有事件均在元素自身触发并冒泡。事件名称中动词的含义见[名称与通用术语](/zh-hans/guide/smart-components/names/)。基类事件见[组件模型中的基础接口](/zh-hans/guide/smart-components/model/#基础接口)。

- `sf-view-properties-close`，`detail`：`{ reason: "close" | "escape" | "outside" | "cancelled" | "deleted" | "api", record_id: any, unsaved_fields: array, asked: boolean }`。通过关闭按钮、Esc、点击遮罩或“取消”请求关闭面板，同时报告会丢失的字段数，包括修改未保存的值及尚未构成完整值的输入。自 1.18.0 起，存在未保存输入时，详情会先询问用户。用户已选择“不保存并关闭”时，`asked` 为 `true`，宿主无需再次询问。
- `sf-view-properties-open-full`，`detail`：`{ id: any, address: string, record_id: any }`。用户请求根据应用提供的地址在完整页面中打开对象。
- `sf-view-properties-saved`，`detail`：`{ id: any, revision?: string }`。`group.save` 或 `record.save` 成功后，报告 `{id, revision}`。
- `sf-view-properties-failed`，`detail`：`{ reason: string, message?: string }`。读取记录失败后报告 `{reason, message}`：应用的错误码（过期链接为 record-unknown）及说明。
- `sf-view-properties-open`，`detail`：`{ field: string, value: object, answer: string }`。已请求打开关联记录，遵循术语表 §5 的 `open`，载荷为 `{field, value, answer}`。在 2027-01-01 之前还会发送一次旧事件 `sf-property-view-open-record`（aliases.json）。
- `sf-view-properties-delete`，`detail`：`{ collection: string, revision: string, answer: string, record_id: any }`。请求删除记录并已收到答复，遵循术语表 §5 的 `delete`，载荷为 `{record_id, collection, revision, answer}`。在 2027-01-01 之前还会发送一次旧事件 `sf-property-view-delete-record`（aliases.json）。
- `sf-view-properties-created`，`detail`：`{ collection: string|null, record_id: any }`。创建表单已生成对象，应用可以跳到记录自己的页面。组件以 auto 模式展示新对象。
- `sf-view-properties-cancel`，`detail`：`{ mode: "auto" | "edit" | "create", scope?: any, section?: string, group?: string }`。编辑已取消，用户输入被丢弃。整表编辑（`edit`、`create`）不提供 `scope`，后续行为由应用决定（例如关闭面板）。仅取消某一组时，`scope` 为 `group`，同时给出分区和字段组，供应用更新未保存工作状态。
- `sf-view-properties-state`，`detail`：`{ state: string, message: string }`。
- `sf-view-properties-address-copy`：无载荷。窗口地址已复制，或浏览器拒绝访问剪贴板。
- `sf-view-properties-favourite`，`detail`：`{ collection: string|null, favourite: boolean, record_id: any }`。用户点击了星标。事件指明记录、集合和请求的收藏状态，应用回写 favourite 后组件才会更新。
- `sf-view-properties-step`，`detail`：`{ direction: "next" | "previous", record_id: any, next_record_id: any }`。Alt+↓、Alt+↑ 或 `step()` 请求来源视图中的下一条或上一条记录。声明 `record-neighbours` 的宿主通过 `record.neighbours {record_id, collection}` 返回 `{listed, previous: {record_id}, next: {record_id}}`。事件以 `next_record_id` 携带相邻记录；页面未取消事件时由组件打开。否则由页面通过 `sf-view` 的 `recordBeside` 取相邻记录，在同一面板中按其 `record-id` 打开。若有未保存的输入，组件会先询问。
- `sf-view-properties-history`，`detail`：`{ record_id: any }`。用户已打开历史层。详情通过端口（`record.history`）读取历史，此事件仅通知页面。
- `sf-view-properties-structure`，`detail`：`{ collection: string|null, section: string|null, group: string|null }`。在布局模式中点击“新建字段…”。新增字段属于数据结构变更，需要使用数据所有者的字段编辑器。详情提供集合和位置，由宿主打开编辑器。
- `sf-host-port-request`，`detail`：`{ component?: object, context?: object }`。组件向页面请求应用端口。每次连接仅在没有端口时请求一次。此约定适用于所有接受 `setHostPort` 的组件。页面可立即或稍后在事件目标上调用 `setHostPort`。

### 无障碍

- 角色：区域（`region`）。
- 无障碍名称：必填。
- 键盘：遵循常规表单控件及嵌套组件的操作方式。
- 焦点：重新读取记录时保持原位。

### 最简标记

```html
<sf-view-properties collection="storage" record-id="42" aria-label="记录"></sf-view-properties>
```

### 来源

- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-properties`
- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-properties/rule.js#name=cl-view-properties`

## 另请参阅

- [表格视图](/zh-hans/sets/view/table/)：展示多条记录，可从列表打开记录详情。
- [管理菜单](/zh-hans/sets/admin/admin-menu/)：`admin` 组件集提供的后台导航。
