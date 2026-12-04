---
title: "表格"
description: "以表格展示服务端记录，支持搜索、筛选、选择行、执行操作、调整列和分页。"
---

# 表格

:badge[sf-view]{variant=outline scheme=on-surface size=1/2} :badge[1.41.1]{variant=outline scheme=on-surface size=1/2} :badge[sf-view-table]{variant=outline scheme=on-surface size=1/2} :badge[1.40.1]{variant=outline scheme=on-surface size=1/2}

后台需要按列比较大量商品、订单或用户记录时，可以使用数据视图。表格上方提供搜索和筛选，每行可以选择并执行操作，底部可以翻页。用户还可以调整列。应用负责数据、权限和操作的执行。`<sf-view-table>` 展示传入的数据，通过事件报告用户意图。外层的 `<sf-view>` 通过宿主端口连接应用。两个元素都属于 `view` 组件集。

**属于 `view` 组件集。** 此组件随 [SIMAI View](/zh-hans/sets/view/)（`simai/ui-view`，npm 包 `@simai-studio/view`）单独发行，采用 [Pro 许可证](/zh-hans/sets/licence/)。各组件的发行版本见[数据视图](/zh-hans/sets/view/#组件集发行信息)。

## 示例

:::example {id="smart-components/table/overview" label="项目列表"}
:::

## 用法

### 加载组件集

`view` 组件集提供 `<sf-view-table>` 和 `<sf-view>`，采用 Pro 许可证（PolyForm Small Business 1.0.0 或 PolyForm Noncommercial 1.0.0，也可向 SIMAI 申请商业许可）。在核心脚本上声明组件集：

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view"></script>
```

组件集还包括 [`<sf-view-properties>`](/zh-hans/sets/view/properties/)、看板、卡片和日历。详见[加载组件集](/zh-hans/sets/connect/)。锁定旧版 `pro` 包的项目请按 [Pro](/zh-hans/pro/) 的说明加载。

### 名称和设置键

`aria-label` 为表格区域提供必填的无障碍名称。`table-settings-key` 标识用户的列设置。省略时使用元素的 `id`；如果也没有 `id`，则使用实例在页面中的编号。同一张表需要跨页使用时，应显式指定键。

### 列和行

通过方法传入数据。`setColumns(columns)` 设置应用允许的列，`setRows(rows)` 设置当前记录，`setTableData(patch)` 同时更新多个部分，`addRows(rows)` 在“显示更多”模式下追加下一页。每列需要稳定的 `key`，每行需要稳定的 `id`。

对于带 `sortable: true` 的列，点击表头可以排序。表格发出 `sf-view-table-sort-change`，携带 `{key, direction}`（方向为 `asc`、`desc` 或 `null`）。应用加载排序后的记录，再调用 `setSort(key, direction)` 显示当前排序状态。

### 数据状态

`data-state` 或 `setDataState(state)` 指定数据状态，可取 `loading`、`populated`、`empty` 或 `error`。默认值 `auto` 表示根据有无行自动选择填充或空状态。重新加载期间，已有行保留在原位并淡化。在 `error` 状态下点击“重试”会发出 `sf-view-table-refresh`。可用 `loading-text`、`empty-text`、`error-text` 和 `retry-text` 覆盖页面语言的默认文案。显示骨架屏时，屏幕阅读器会读出视觉上隐藏的 `loading-text`。

### 视图的组成部分

布尔属性控制表格功能：`toolbar` 控制工具栏，`selectable` 控制选择和批量操作，`settings` 控制列设置，`actions` 控制行操作和“创建”按钮，`row-actions` 仅控制行操作列，保留“创建”按钮。`pagin` 启用内置分页，`pagination-total`、`pagination-page-size` 和 `page-sizes` 分别设置总记录数、每页条数和可选条数。`sf-pagination-change`、`sf-pagination-size-change` 和 `sf-pagination-load-more` 事件来自[分页组件](/zh-hans/smart/navigation/pagination/)。`vertical-scroll="page"` 将滚动交给页面。`context-menu-columns`（1 至 4）设置菜单的列数。

`<sf-view>` 的 `chrome` 属性列出 `toolbar`、`pagination`、`select` 和 `settings`，默认全部启用。`toolbar` 提供视图自带的备用搜索栏。如果在 `content` 插槽中放入带工具栏的自定义 `<sf-view-table>`，备用搜索栏会隐藏。`chrome` 中没有 `toolbar` 时，视图为表格设置 `layout="table"`；如果在表格上显式声明了 `layout="auto"`，窄屏仍可切换为列表。

`<sf-view>` 的 `aria-label` 为视图区域命名，默认名称为“数据视图”。应用首次成功响应后，分页栏才显示“总计”。首次加载、发生错误或访问被拒绝时均隐藏分页栏。

### 搜索和筛选

用户暂停输入后，搜索框发出 `sf-view-table-search-change`，查询字符串位于 `event.detail.search`。用 `setFilterFields(fields)` 指定允许的字段和筛选运算符。应用筛选条件会发出 `sf-view-table-filter-change`，其 `event.detail` 包含模板（`templateKey`、`templateLabel`）、值 `values` 和标签 `tags`。随时可用 `getFilterPayload()` 获取同一对象。

`multi-select` 和 `single-select` 的选项可以像单元格一样显示彩色标签。设置 `templateParams: {badge: true}`，在 `option.color` 中指定 Framework 配色或十六进制颜色，在 `option.icon` 中指定图标。

文件字段可按图片、文档、压缩包及其他类型筛选，具体分类由应用定义。颜色字段有调色板时显示色样，没有时按文本搜索。文件类别和颜色都用 `in` 运算符提交所选值。文本筛选框的标签为“包含…”。

单元格和筛选控件按属性类型使用同一组渲染器。详见[按属性类型显示字段](/zh-hans/guide/smart-components/field-renderers/)。

### 操作和创建记录

行操作或批量操作会发出 `sf-view-table-apply`，携带 `{action, scope, ids, revisions}`。`scope` 对单行取 `entry`，对所选行取 `selection`。`revisions` 按记录 ID 保存修订号。视图从表格的操作目录获取内置的 `view`（眼睛图标）、`edit`（铅笔图标）和 `delete`。即使宿主目录未列出删除操作，行菜单中的“删除”也使用错误颜色。`setBulkActions(actions)` 设置批量操作，至少选择一行后才可用。`getSelectedRecordIds()` 返回所选 ID。

点击“创建”会发出 `sf-view-table-create`，携带 `{item: null}`。用 `setCreateItems([{id, name}])` 添加菜单，用户选择菜单项后收到 `{item: id}`。用 `setToolbarActions(items)` 为工具栏菜单添加自定义操作。选择操作时会发出可取消的 `sf-view-table-toolbar-action`，携带 `{action, href}`。如果页面没有调用 `preventDefault()`，组件会打开同一站点的 `href`。

在 `<sf-view>` 中，“创建”按钮由适配器的 `create-record` 能力启用。端口没有单独的用户创建权限。宿主在针对当前用户构建的适配器中声明 `create-record`，并对越权的 `view.create_record` 返回 `refused`。

### 表格或列表

`layout` 指定布局：`table` 为表格（默认），`list` 为紧凑列表，`auto` 在容器宽度小于 `list-below` 时自动从表格切换为列表。打开侧面板也可能使容器变窄并触发切换。带工具栏的 `<sf-view>` 会为表格设置 `auto`。没有工具栏的嵌入列表保持表格布局；直接在 `<sf-view-table>` 上指定的 `layout` 优先。

紧凑列表中的每条记录包含可选复选框（`selectable`）、标题、几个带标签的字段以及行菜单。`role: 'title'` 所在列用作标题，未指定时使用第一个数据列。字段按 `priority` 从小到大排列。未指定 `priority` 的列按原始顺序排在后面。`list-fields` 指定字段数，默认为三个。要查看其余详情，可像在表格中一样打开记录。

:::example {id="smart-components/table/list" label="按优先级显示两个字段的紧凑列表"}
:::

列表工具栏将搜索框和筛选、排序、创建图标放在同一行，有可排序列时才显示排序按钮。筛选按钮显示生效的条件数。每个条件在下方可横向滚动的一行中显示为可移除的标签。筛选面板以全屏方式打开。

### 树形视图

声明 `tree` 的适配器可返回树形数据，`<sf-view>` 逐层显示记录。查询响应包含 `tree: {mode: 'tree', parent: null}` 以及根层记录，各记录包含 `has_children`。展开节点时以该节点的 `id` 发起 `tree.expand`。适配器返回子节点，其 `tree.parent` 与该 `id` 相等。同一层可分页，`tree.has_next` 和 `tree.cursor` 使层末尾显示“显示更多”，以请求该层的下一页。树形视图不使用普通分页。`flat` 模式显示常规列表。`flattened` 显示树的搜索或筛选结果，紧凑列表的标题下方以 `path` 展示从根节点开始的路径。

树使用标题列（`role: 'title'`）或第一个数据列。每行按层级缩进，有子节点时显示展开按钮。图标由记录的 `icon` 和 `icon_expanded` 决定，默认分支显示文件夹，叶节点显示文档。端口 1.9.0 定义了 `icon` 和 `icon_expanded`。

`tree-move` 能力允许移动节点。在记录的 `actions` 中选择 `move` 会打开目标选择器。视图通过 `node.targets` 查询允许的父节点，仅显示这些目标（允许时包含根节点），然后发送 `node.move`，携带新 `parent`、允许排序时的 `index` 位置以及记录修订号。`create` 通过发送带 `parent` 的 `view.create_record` 创建子记录。记录必须在 `actions` 中列出对应操作，才能显示该操作。

`<sf-view-table>` 负责绘制树形界面，`<sf-view>` 提供包含 `__tree` 的行。展开按钮发出带 `{id, expanded}` 的 `sf-view-table-expand`，“显示更多”发出带 `{direction, parent, cursor}` 的 `sf-view-table-load-more`。视图处理这两种事件。树操作意图会发出带 `{intent, payload}` 的 `sf-data-view-tree`。程序可调用 `expandNode(id)`、`collapseNode(id)`、`loadMoreNodes(parent, cursor)` 和 `openMoveDialog(record)`。

### 列宽和顺序

**列宽。** 拖动相邻表头的边界即可调整宽度。边界有透明的拖动手柄，指针变为 `col-resize`，悬停或拖动时会显示贯穿各行的参考线。手柄也是名为“调整列宽：…”的按钮。按 `Tab` 聚焦，用 `ArrowLeft` 和 `ArrowRight` 调整。`minWidth` 和 `maxWidth` 限定列宽范围。

**顺序。** 拖动表头可调整列顺序。拖动时整列淡化，通高虚线轮廓标记目标。固定列只能在固定列之间移动，其余列也只能在各自组内移动。松开不会触发表头排序。使用键盘时，可以在表格设置的列清单中调整顺序。系统操作列无法移动或调整宽度。

拖动表头使用 `SF.Sortable.attach`（见[表格列](/zh-hans/smart/editor/sortable/#表格列与-sf-sortable-attach)）。首次拖动时表格加载 `sf-sortable`。调整列宽或顺序都会发出 `sf-view-table-save`，携带 `kind: 'columns'`，详见下文。

### 拖动行和文件

- `drag-rows` 允许将记录拖出表格；如果拖动的行已选中，则拖出所有选中记录。开始拖动时发出带 `{ids, source}` 的 `sf-view-table-rows-drag`。启用了 `accept-records` 的[树形组件](/zh-hans/smart/navigation/tree/)可接收记录，例如将其移入文件夹。
- `row-reorder` 允许通过拖动调整列表顺序。标记指示放置位置。放下后会发出 `sf-view-table-move`，携带 `{ids, before, order}`，包括移动的 ID、这些记录之后的行（`null` 表示末尾）以及完整的新顺序。顺序未变时不发出事件。应用负责保存；在 `<sf-view>` 中通过宿主端口提交（见[调整行顺序和编辑单元格](#调整行顺序和编辑单元格)）。
- 在 `<sf-view>` 上启用 `accept-files` 后，可从用户计算机拖入文件。拖动时显示放置区，放下后发出带 `{files}` 的 `sf-data-view-files-drop`。应用负责上传文件。

### 复选框单元格

启用 `inline-edit` 后，如果列声明了 `type: 'boolean'`，且记录在 `editable` 中列出该字段，布尔单元格就会显示为复选框。应用按记录决定是否可编辑：

```js
table.setColumns([
  {key: 'title', label: '标题'},
  {key: 'published', label: '已发布', type: 'boolean'}
]);
table.setRows([
  {id: 7, title: '季度报告', published: true, editable: ['published'], revision: 'r12'},
  {id: 8, title: '草稿', published: false, editable: []}
]);
```

切换复选框会发出带 `{id, key, value, revision}` 的 `sf-view-table-cell-set`，等待响应期间暂时禁用。表格根据应用返回的结果重绘该行。在 `<sf-view>` 中，通过宿主端口编辑单元格（见[调整行顺序和编辑单元格](#调整行顺序和编辑单元格)）。

行操作按钮仅在悬停、聚焦或当前行（`row-actions-visible="hover"`）上显示。要在每行都显示，请设置 `always`。

### 空状态

响应没有返回行时，表格在自身区域内显示[空状态](/zh-hans/smart/feedback/empty-state/)。访问被拒绝（`refused`）、错误、无匹配结果和没有记录分别处理。错误时可重试，无匹配结果时可清除搜索或筛选，没有记录且权限允许时可创建。加载期间显示骨架屏。`empty-text` 和 `error-text` 可覆盖没有记录和错误时的标题。`empty` 插槽替换整个状态块，包括错误状态，因此内置文案和重试按钮都会消失。

表格首次渲染时会将插槽元素移出文档，之后通过 `id` 查找会得到 `null`，即使等到 `customElements.whenDefined('sf-view')` 也一样。请在 `body` 末尾的脚本顶层、组件包加载前取得元素引用。在 `sf-data-view-state` 事件中更新元素。表格会先将原因写入 `emptyContext`，随后数据视图才发出事件。

| `detail.state` | `table.emptyContext` 的内容 |
|:---|:---|
| `empty` | `{kind, reset}`：`kind` 为 `no-access`、`nothing-found` 或 `no-data`。若为 `nothing-found`，`reset` 为 `search`、`filters` 或 `both`。 |
| `error` | `{caused}`：若错误由用户搜索或筛选引起，则为 `true`。 |

表格自行处理插槽中 `id` 的 `retry`、`create` 和 `reset-query` 操作，分别用于重新查询、请求创建（与工具栏一样检查 `create-record`）和清除 `reset` 指定的条件。页面无需重复提交请求。

```html
<sf-view id="solutions" preferences-key="cms.solutions" aria-label="解决方案">
  <sf-view-table slot="content" aria-label="解决方案">
    <sf-empty-state slot="empty" id="solutions-empty" heading-level="2"></sf-empty-state>
  </sf-view-table>
</sf-view>
<script>
  const view = document.getElementById('solutions');
  const empty = document.getElementById('solutions-empty'); // 立即获取，早于组件脚本加载
  const words = {
    'no-data': ['暂无解决方案', [{id: 'create', text: '创建'}]],
    'nothing-found': ['未找到解决方案', [{id: 'reset-query', text: '清除搜索', appearance: 'outline'}]],
    'no-access': ['没有访问解决方案的权限', []],
    error: ['无法加载解决方案', [{id: 'retry', text: '重试', appearance: 'outline'}]],
  };
  view.addEventListener('sf-data-view-state', ({detail}) => {
    if (detail.state !== 'empty' && detail.state !== 'error') return;
    const context = view.querySelector('sf-view-table').emptyContext ?? {};
    const kind = detail.state === 'error' ? 'error' : context.kind;
    const [heading, actions] = words[kind] ?? words['no-data'];
    empty.setAttribute('kind', kind);
    empty.setAttribute('title', heading);
    empty.setAttribute('live', context.caused ? 'alert' : 'auto');
    empty.actions = actions;
  });
</script>
```

单独使用且没有 `<sf-view>` 的表格只显示无记录和错误两种状态。见[空状态](/zh-hans/guide/smart-components/data/#空状态)。

### 列表页滚动

在 `<sf-view-table>` 上用 `vertical-scroll` 指定垂直滚动容器：`self` 表示在表格边框内滚动，`page` 表示由页面滚动。除非应用显式覆盖，数据视图会为表格设置 `page`。表格随行数增长，页面只有一条纵向滚动条。表格内部仍可横向滚动，滚动条固定在视口底部。工具栏固定在上边缘，表头位于其下方。在表格设置的“外观”页签下可切换“固定筛选栏和表头”，默认开启。

### 个人视图

在 `<sf-view>` 上设置 `preferences-key`（通常为集合名），将表格布局、排序和每页条数作为[个人视图](/zh-hans/guide/smart-components/view-preferences/) 保存在 `sf-table/<preferences-key>` 下。首次查询前即应用设置，因此请求使用用户的排序和每页条数，首次显示数据列时布局已经生效。初始骨架屏没有数据列。未设置键时不会保存偏好。表格在清单（`persistence.view_preference`）中声明了五个值字段：`columnSettings`、`widths`、`view`、`sort` 和 `pageSize`。服务端可在首屏嵌入全部五项。参见下文 `<sf-view-table>` 及[个人视图的值字段](/zh-hans/guide/smart-components/view-preferences/#值的字段)。

### 预设和列设置

列宽、顺序、可见性和固定状态均属于视图设置。变更会发出 `sf-view-table-save`，携带 `kind: 'columns'`、`reason`、`tableSettingsKey` 和完整的 `columnSettings`。单独使用表格时应用接收设置，下次加载时用 `setTableSettings(settings)` 恢复。在 `<sf-view>` 中，变更始终通过 `settings.save_personal` 写入个人层，`base_revision` 使用 `data.column_settings.layers.personal` 层的修订号。宿主未提供该层时，视图使用 `data.column_settings.target` 的修订号。两者均缺失时在本地返回 `unavailable`。请在查询响应中提供带修订号的个人层或带版本的 `target`。

`conflict` 响应在 `answer` 旁返回当前层的修订号 `current_revision` 和更新后的列 `columns`。视图显示 `message` 通知并更新写入用的修订号。它优先读取 `data.column_settings` 中的列设置，再尝试 `current_revision` 和 `columns`；都不可用时重新加载列表，以取得当前修订号。此设备下次写入列设置时将使用新的修订号。

用 `saveColumnSettings(columnSettings, {shared, base_revision})` 从代码保存布局。`shared: true` 通过 `settings.save_shared` 写入共享层（需要 `shared-column-settings`），否则写入个人层。表格没有层级选择器，只有页面代码能通过此调用保存共享设置。`base_revision` 可覆盖从层中读取的修订号。`resetColumnSettings()` 与表格设置中的“重置”一样，以个人层的修订号写入空布局 `{}`。默认值由宿主决定。持久化方法见[个人视图的表格布局](/zh-hans/guide/smart-components/view-preferences/#表格布局-用户偏好与端口层)。`setTemplates(templates)` 提供已保存视图。在“预设”页签更改设置时会发出 `sf-view-table-template-save`、`sf-view-table-template-select`（`{key}`）和 `sf-view-table-template-delete`（`{key}`，每个预设一次）。`sf-view-table-template-save` 携带表单中的一个预设；如一次应用了多个预设的顺序、固定状态或默认项变更，则携带数组。`<sf-view>` 把每个预设与 `key` 一起放在单独的 `view.save` 意图中保存。

保存共享视图时，页面在 `<sf-view>` 上派发 `sf-data-view-saved-view-intent`，传入 `{key, label, revision, roles}`（`revision` 和 `roles` 可省略）。视图将当前查询、列和设置通过 `view.save_shared` 发送给宿主。此操作需要 `shared-saved-views` 及端口 1.1.0 或更高版本；端口 1.0.0 在本地返回 `unavailable`。`saveView({key, label, level: 'shared'})` 可执行相同操作。

```js
view.dispatchEvent(new CustomEvent('sf-data-view-saved-view-intent', {
  detail: {key: 'overdue', label: '已逾期'},
}));
```

### 宿主端口

`<sf-view-table>` 的方法用于接收数据，事件用于传达操作意图。将应用适配器连接到提供 `setHostPort()` 的 `<sf-view>`。`setHostPort(host)` 接受具有 `version`、`capabilities` 字段和 `raise(intent, payload, {signal})` 方法的对象，该方法返回 `{answer: 'applied' | 'conflict' | 'refused' | 'unavailable', …}`。`<sf-view>` 使用 `simai.dataview-port` 1.16.0，接受 1.0.0 至 1.16.0 的适配器。`<sf-view-table>` 的清单记录的端口版本为 1.0.0。如未提供适配器，`<sf-view>` 会通过 `sf-host-port-request` 请求一次。

宿主在 `capabilities` 中声明能力，视图只提供已声明的功能。创建记录（`create-record`）和个人列设置（`personal-column-settings`）也是能力。端口 1.10.0 上省略这两项会隐藏“创建”和列设置按钮，较早的宿主默认具备两项能力。布尔值就地编辑（`inline-edit`）和行排序（`row-reorder`）须在 1.11.0 上显式声明。1.12.0 明确了 `sequence`、冲突响应及已知原因，未增加意图或能力。只有声明 `personal-column-settings` 或 `shared-column-settings` 的宿主必须返回 `column_settings`，其他宿主可省略 `column_settings`，视图会按收到的列绘制。1.16.0 增加了已保存视图的层级和用户状态。视图的层级为 `system`（产品）、`shared`（共享）或 `personal`（个人），菜单按层级分组。系统视图通过端口只读，用户更改时会创建个人视图。声明 `personal-preferences` 的宿主在首个 `query.change` 响应中提供 `data.preferences`，包括每页条数、视图区域展开状态、上次打开的视图和修订号。`preferences.save` 只发送变更。访客未获得该能力时，视图在浏览器保存状态。新增字段和功能均可选。独立表格通过 `creatable`、`settings-menu` 和 `filter-templates` 控制相同功能。

适配器返回响应信封，业务数据在 `data` 中。端口分别描述信封（`answer`）和各意图的返回数据（`answer_data`）。适配器将意图转发到服务端，原样返回响应。服务端选择 `applied`、`conflict` 或 `refused`。适配器将 HTTP 错误转换为 `unavailable`。对于不支持的意图，服务端返回 `unavailable`，原因为 `capability-not-provided`。

```js
const host = {
  version: '1.12.0',
  capabilities: ['row-actions', 'create-record'],
  async raise(intent, payload, {signal}) {
    const response = await fetch('/api/projects/port', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({intent, payload}),
      signal,
    });
    if (!response.ok) {
      return {answer: 'unavailable', reason: `http-${response.status}`, sequence: payload.sequence};
    }
    return response.json();   // {answer, reason?, message?, sequence?, data?}
  },
};
document.querySelector('sf-view').setHostPort(host);
```

应用负责传输、会话以及跨站请求伪造（CSRF）防护。端口定义意图、`payload` 和响应信封。

- `answer` 的取值为 `applied`、`conflict`、`refused` 或 `unavailable`。`message` 是面向用户的文本。列表请求被拒绝（`refused`）或暂时不可用（`unavailable`）时，如果 `query.change` 响应提供非空 `message`，表格以该纯文本作为访问被拒绝或错误状态的标题，并通过状态区域朗读。如果状态已解释原因，例如“正在准备列表…”，带 `message` 的 `unavailable` 不再弹出重复错误通知。没有 `message` 时，视图显示默认提示“数据暂时不可用”并发出通知。

  仅当 `reason` 缺失、等于 `forbidden`、`access_denied`、`scope_denied` 或为以 `_access_denied`、`_scope_denied` 结尾的宿主原因时，拒绝（`refused`）才表示没有访问权限。这会移除行、工具栏、选择和“创建”。其他原因表示查询遇到问题，例如搜索内容过长或筛选条件无效时的 `query_invalid`。列表显示宿主的 `message` 或“请求失败”，保留工具栏、搜索和筛选供用户修改，无需额外的浮层通知。
- `reason` 是机器可读的拒绝或不可用原因。宿主可添加自己的字符串。对于下列端口原因，视图使用本地化消息；如果宿主提供 `message`，则以该 `message` 为准。

  | `reason` | 视图消息 |
  |:---|:---|
  | `capability-not-provided` | 宿主不支持此操作。 |
  | `confirm_required` | 请先确认此操作。 |
  | `not-confirmed` | 操作已取消。 |
  | `port-not-connected` | 尚未连接数据源。 |
  | `no-base-revision` | 当前设置的修订号不可用。请刷新视图后再保存。 |
  | `record_invalid` | 找不到记录。 |
  | `forbidden` | 你没有执行此操作的权限。 |
  | `stale-revision` | 数据已更改。请刷新视图后重试。 |

  其他原因按响应类型显示通用消息，例如 `refused` 对应“操作被拒绝”。
- `query.change` 或 `query.count` 响应中的 `sequence` 回传请求编号。视图丢弃已过期请求的响应。一致性用例 `query-answer-names-its-sequence` 检查此行为。
- 发生冲突时，`current_revision` 是预期的写入修订号，位于 `data` 外部，与 `answer` 同级。列设置冲突还会在 `columns` 中返回该层最新的列。批量操作冲突包含 `conflicts`，其中每条过期记录各有一个 `{id, current_revision}` 项。缺少 `current_revision` 时，视图重新加载列表。
- `data` 包含端口数据：`columns`、`records`、`total`、`has_next`、`echo`、`column_settings`（只对支持个人或共享列设置的宿主必填）及声明中的其他字段。`query.change` 响应缺少 `data` 时按错误处理。每个查询响应须包含 `records`、`echo`；首次响应还须包含 `columns`，该列定义持续生效，直至被后续响应替换。除非宿主声明 `count-on-request`，否则 `total` 必填。有此能力时可省略记录数，用 `has_next` 替代 `total`。修改响应可在 `data.records` 中仅包含变更记录，也可省略 `data` 以触发新查询。
- 原因为 `confirm_required` 的拒绝响应须带 `data.confirm`，其中包含 `digest` 和 `summary`。视图请求用户确认，随后附上确认信息重新提交意图。

`setHostPort()` 收到适配器后立即发出首次 `query.change` 查询，设置 `reason: 'host-connected'`。其 `payload` 为 `{sequence, query, reason}`，视图的 `query` 始终包含五个字段。一致性用例仅发送当前测试用到的字段（如 `page` 和 `per_page`），宿主须为缺失字段提供默认值。

| `query` 字段 | 内容 |
|:---|:---|
| `search` | 搜索字符串，默认为空 |
| `filters` | 筛选值对象，默认为 `{}` |
| `sort` | `[{key, direction}]` 数组，未排序时为空数组 |
| `page` | 页码，从 1 开始 |
| `per_page` | 每页条数，默认为 25 |

分页组件从自身的 `page-sizes` 获取可选条数，默认是 10、20、30 和 40。视图还会加入当前条数，因此也可选择 25。要提供其他条数，请在插槽中放入自定义分页：`<sf-pagination slot="pagination" page-sizes="25,50,100">`。在视图内部的 `<sf-view-table>` 上设置 `page-sizes` 无效。

搜索、筛选、排序均将 `page` 重置为 1。`reason` 表示触发原因：`search`、`filter`、`sort`、`page-change`、`page-size-change`、`show-more`、`retry` 或 `after-write`（写入后重新加载）。

行操作与意图的对应关系如下。

| 用户操作 | 意图 |
|:---|:---|
| 对一条记录执行 `view` | `record.open` |
| 对一条记录执行其他操作 | `record.mutate`，记录修订号放在 `revisions`，以字符串记录 ID 为键，例如 `{"1": "r1"}` |
| 在选择工具栏中执行操作，或同时对多条记录执行操作 | `bulk.apply_selected` |
| 点击“创建” | `view.create_record` |
| 切换单元格复选框（`inline-edit` 能力） | `record.set` |
| 在平面列表内拖动行（`row-reorder` 能力） | `record.reorder` |

行的 `actions` 未列出 `sf-view-table-apply` 事件请求的操作时，视图在本地以 `action-not-allowed` 拒绝。批量操作（选择工具栏中的 `sf-pagination-apply`）始终使用 `bulk.apply_selected`，即便仅选中一条记录。批量操作可以有独立的 ID（如 `bulk_delete`），不必列入每条记录的 `actions` 中，由宿主授权。视图检查各选中记录是否存在于当前响应并附上修订号，缺失的记录会在本地被拒绝。只有 `view`、`edit` 和 `delete` 具有内置标签。宿主须在查询响应的 `data.row_actions: [{id, label, icon}]` 目录中为自定义操作提供标签与图标。未列入目录的操作显示为“操作”，其 ID 写入控制台警告。`record.open` 或 `view.create_record` 后的导航由应用处理。

端口不提供筛选字段。页面提供字段、已有保存的预设或存在生效的筛选条件时，才显示筛选按钮。将自定义 `<sf-view-table>` 放入视图的 `content` 插槽，调用其 `setFilterFields(fields)`（见[搜索和筛选](#搜索和筛选)）。视图在 `query.filters` 中发送实际应用的筛选条件。

再次调用 `setHostPort()` 会替换适配器并重新加载列表。如果 `raise` 抛出异常或 `signal` 中止请求，视图显示错误；过期响应会被丢弃。`query.change` 的 `refused` 拒绝响应若表示没有访问权限，已有行、分页、工具栏（搜索、筛选、创建）和行选择都会消失。`message` 文本在“访问被拒绝”区块外以通知形式提供。下一次 `applied` 会按配置恢复工具栏和选择功能。收到 `unavailable` 时，视图使用自身的错误提示并忽略 `message`。即使返回 `refused` 或 `unavailable`，查询响应也应注明 `sequence`；省略时会被视为当前请求的响应。

记录详情端口（`<sf-view-properties>`）直接在响应中返回记录，无需 `data` 包装。

端口独立于组件，定义了以下集成约定。

| 端口部分 | 内容 |
|:---|:---|
| 数据 | 列、带修订号的记录、允许的操作和可就地编辑字段（`editable`）、记录总数、查询回显和分层列设置 |
| 查询回显 | 用户选择的条件、应用接受或拒绝的条件、搜索、排序、数据窗口以及切换视图时丢失的值 |
| 意图 | 查询、记录操作、就地编辑、行排序、对所选或筛选结果执行批量操作、个人和共享设置、预设、创建 |
| 能力 | 应用声明是否支持已保存视图、共享列设置、对筛选结果的批量操作、记录操作、创建、个人列设置、就地编辑和行排序。 |
| 设置 | 分为 `package`、`shared` 和 `personal` 层。写入时使用对应层的修订号；重置时使用同一修订号写入空布局 `{}`。 |
| 列定义 | 可见性、顺序、宽度、最小宽度、空间不足时的优先级和固定状态 |

权限随数据返回，每条记录列出允许的操作，视图仅提供这些操作。见[端口 1.12.0](/ai/ports/simai.dataview-port/1.12.0/port.json) 及其[一致性测试套件](/ai/ports/simai.dataview-port/1.12.0/kit/manifest.json)。旧版本也在同一目录。应用通过相应套件的所有用例后，才可声明支持该端口版本。详见[宿主端口标准](/zh-hans/guide/standards/map/#宿主端口-simai-composite-host-port)。

### 页面代码中的查询和事件

`changeQuery(patch, reason)` 将 `patch` 合并到当前查询并重新加载列表。`patch` 可包含 `query` 的 `search`、`filters`、`sort`、`page`、`per_page` 字段。`reason` 在 `payload.reason` 中传给宿主，默认为 `query-change`。仅 `page-change`、`page-size-change`、`show-more` 保留 `page`，其他原因会将页码重置为 1。`search`、`filter` 表示用户主动查询，发生错误时立即朗读提示。无论查询从何处发起，工具栏搜索框都显示当前搜索词，例如调用 `changeQuery({search: 'contract'})` 后会显示指定文本。`refresh(reason)` 重复当前查询。

| 事件 | `detail` |
|:---|:---|
| `sf-data-view-state` | `{state, message, instance_id}`。`state` 值为 `loading`、`populated`、`empty` 或 `error`。`message` 包含供屏幕阅读器朗读的加载、错误或宿主通知文本。 |
| `sf-data-view-answer` | 宿主对任意意图的响应：`{intent, answer, reason, message, data, sequence, effects, instance_id}`。响应中省略的字段不会出现。 |
| `sf-view-table-column-settings-reset` | `{target: 'personal', tableSettingsKey}`。视图会调用 `resetColumnSettings()`。 |

### 示例：连接应用

此示例通过宿主端口将 `<sf-view>` 连接到应用。这里用几行 JavaScript、记录数组和延迟响应模拟应用。实际项目中，`raise()` 将相同的意图发给服务端并返回响应信封。表格上方的开关可选择成功、没有访问权限或服务端错误。权限不足时隐藏行、分页和工具栏，显示“访问被拒绝”状态并以通知提供 `message`。服务端错误时显示“重试”。

:::example {id="smart-components/table/application" label="连接到应用的数据视图"}
:::

示例适配器的处理流程如下。

- 声明端口版本 `1.12.0` 和 `row-actions`、`personal-column-settings` 能力。视图隐藏未声明的功能，并且不会发送对应意图。
- 对不支持的意图返回 `unavailable`，原因为 `capability-not-provided`。所有查询响应，包括拒绝和错误，均回传请求的 `sequence`。
- 对 `query.change` 返回带 `data` 的 `applied`，含列、当前页记录、`total`、查询回显、`row_actions` 操作目录以及包含个人层的列设置。
- 在记录上直接以列键保存值：`{id, revision, actions, name, owner, status, updated_at}`。
- 对 `record.mutate` 仅返回更改的记录，因此视图只重绘相应的行。
- 对 `settings.save_personal` 将 `base_revision` 与个人层修订号比较，不匹配时返回 `conflict`。
- 在同一对象上提供 `formatFieldValue(field, value)` 以格式化单元格日期（见[按属性类型显示字段](/zh-hans/guide/smart-components/field-renderers/)）。否则单元格会保留原始值 `2026-10-01T09:00:00Z`。

记录与查询回显字段如下。

| 字段 | 内容 |
|:---|:---|
| `id`、`revision` | 记录 ID 和修订号。执行 `record.mutate` 时在 `revisions` 中传入修订号。 |
| `actions` | 此记录允许的操作 |
| `<column key>` | 单元格值，类型由列的 `property_type` 指定 |
| `echo.search`、`echo.sort`、`echo.page`、`echo.per_page` | 应用实际使用的查询部分 |
| `echo.filters_chosen`、`echo.filters`、`echo.filters_rejected` | 用户选择的筛选条件、应用接受的筛选条件和被拒绝的字段 |

### 调整行顺序和编辑单元格

端口 1.11.0 将这两项功能作为可选能力引入。声明 1.10.0 的宿主继续工作，不会收到两项操作。在 1.11.0 中通过 `capabilities` 启用。

**就地编辑（`inline-edit`）。** 记录可在 `editable` 中列出用户能就地编辑的字段键，无此列表时所有字段均只读。视图在表格上设置 `inline-edit`，使 `editable` 中的布尔字段显示为复选框。切换后发送 `record.set`：

| 字段 | 内容 |
|:---|:---|
| `record_id` | 记录 ID，可以是字符串或整数 |
| `key` | 字段键 |
| `value` | 新值，为 `true` 或 `false` |
| `revision` | 上次读取的记录修订号 |
| `confirm` | 宿主要求确认时使用的确认摘要 |

宿主重新读取已保存的值并比较修订号。`applied` 响应可在 `data.records` 中带回当前记录，此时视图仅重绘一行，否则重新加载列表。如果写入会影响其他记录，例如将字段设为必填，宿主可先以 `confirm_required` 拒绝并提供 `data.confirm`。视图询问用户后，携带 `confirm` 再次发送意图。除 `applied` 以外的响应（`conflict`、`refused`、`unavailable`）均使单元格保留已保存的值。

**调整行顺序（`row-reorder`）。** 仅适用于平面列表。树节点通过 `node.move` 移动。视图在表格上设置 `row-reorder`，立即显示新顺序并发送 `record.reorder`：

| 字段 | 内容 |
|:---|:---|
| `record_ids` | 被移动的记录 ID，按拖动顺序排列，至少一项且不得重复 |
| `before` | 插入到哪条记录之前；`null` 表示末尾 |
| `revision` | 第一条被移动记录的修订号 |
| `confirm` | 宿主要求确认时使用的确认摘要 |

`applied` 响应可在 `data.records` 中包含被移动的记录，否则视图重新加载列表。其他响应（如带当前修订号的 `conflict`）都会恢复原顺序。

端口 1.12.0 的一致性套件包含 44 个用例，其中三个覆盖就地编辑后返回记录、确认后编辑和基于过期修订号重新排序。`query-answer-names-its-sequence` 检查查询响应是否标识其 `sequence`。

### 服务端验证

即使记录 ID、操作、排序、筛选和限制来自组件，服务端也必须重新验证。

```js
const table = document.querySelector('sf-view-table');
table.setDataState('loading');
const page = await api.listProjects({sort: table.getSort()});
table.setTableData({columns: page.columns, rows: page.rows});
table.setDataState('auto');

table.addEventListener('sf-view-table-apply', async (event) => {
  const {action, ids, revisions} = event.detail;
  await api.runAction(action, ids, revisions);
});
```

## 无障碍

- 表格是具名区域（`role="region"`）。设置 `aria-label` 标识当前集合；`<sf-view>` 需要单独命名。
- 仅显示图标的操作以及每个菜单都有无障碍名称。按 `Escape` 关闭菜单、筛选或设置对话框，焦点返回触发控件。
- 在调整列宽按钮上按 `ArrowLeft` 或 `ArrowRight` 可更改宽度，焦点保持在按钮上。
- 树形表格的角色为 `treegrid`。每行公开其层级、在同级节点中的位置和展开状态。在行上按 `ArrowRight` 展开折叠节点，按 `ArrowLeft` 折叠展开节点。切换按钮名为“展开”或“折叠”。
- 紧凑列表沿用表格名称。工具栏图标按钮均有无障碍名称，筛选按钮还会读出当前生效的条件数。
- 更新数据时保留焦点。加载通过状态区朗读，错误则作为紧急消息通报。
- 对于窄屏，请调整列可见性和优先级，确保文字清晰、点击区域足够大。

## API 参考

本节根据 `view` 包的组件清单生成，对应发行版本 `view-576ff3348e33` 和 Framework 版本 `ui-da57c86bfa12`，随发行同步更新。如需修正说明，请修改清单。

每个属性都有同名的 camelCase 元素属性，例如 `search-placeholder` 对应 `searchPlaceholder`。`template` 对应的属性名为 `templateName`。

### `<sf-view>`

| | |
|:---|:---|
| 标签 | `<sf-view>` |
| 用途 | 元素管理的数据视图，在独立的数据端口外围提供工具栏、内容区和分页。 |
| 契约 | `smart.view`，版本 `1.41.1` |
| 分发 | `view` 包（`SF_BOOT_CONFIG.packages.view`） |
| [生命周期](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 实验性，API 可能随版本更改。 |
| [就绪条件](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | `host-required` |
| 脚本加载前的占位 | 服务端写入 `data-sf-skeleton="rows"`，并在等待数据时渲染自己的骨架屏（见[脚本加载前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)）。 |

#### 属性

- `template`（`string`），默认 `default`。渲染模板名称。`default` 是内置模板。
- `root-class`（`string`），默认为空。渲染后元素使用的自定义 CSS 类。
- `root-style`（`string`），默认为空。渲染后元素使用的自定义样式，例如 `max-width: 20rem`。
- `chrome`（`string`），默认 `toolbar pagination select settings`。以空格分隔的界面部分。`toolbar` 和 `pagination` 属于视图本身。`select` 和 `settings` 对应表格的选择列和设置列，分别用于批量操作和打开列设置。嵌入列表默认不含这两列。空值隐藏所有可选部分，适合已有标题的容器。也可只启用选择。`status` 始终保留，以免将加载失败误认为空列表。从 `sf-view` 1.32.0 起，可在 `toolbar` 内单独指定 `search`、`filter`（书签与字段）和 `look`（“外观”和表格的“列”），在 `pagination` 内指定 `page-size`（“每页 10 条 ▾”）。这些子项均未指定时沿用原布局；指定任一项时只显示点名的子项，例如 `chrome="toolbar search pagination"` 仅显示搜索，并隐藏页脚的条数选择器。同一列表可写入视图文档的 `head.chrome`（只列部分名），或通过 `view.chrome = [...]`、`view.setChrome([...])` 设置。宿主未提供筛选字段时也会隐藏筛选按钮。
- `head`（`string`），默认为空，可选值为 空值、`list`。列表页头类型。空值保留表格原工具栏。`list` 使用列表页头：标题行包含列表名称、视图菜单、由 `sf-segmented` 提供的显示方式、表格的“列”、“外观”以及 `describe().permissions` 允许时的“⋯”列表菜单。下一行显示筛选书签、筛选字段、清除、最大宽度 20rem 的搜索框和带菜单的“创建”。在手机上，显示方式收在图标菜单中，第二行显示筛选、搜索和“+”；筛选字段可横向滚动，对话框从底部展开。`chrome` 包含 `toolbar` 时可用。此时不显示表格自己的工具栏和表头齿轮，但保留行菜单。
- `heading`（`string`），默认为空。列表页头标题行（`head="list"`）显示的名称，默认使用视图的 `aria-label`。
- `row-cap`（`integer`），默认 `0`，可选值为 非负数。嵌入列表最多显示的行数，非负数。隐藏部分行时，下方出现“显示全部”。0 表示不限，与列表页相同。此设置限制已加载页面内显示的行数，与应用通过 `page-size` 实现的分页无关。
- `expected-columns`（`integer`），默认 `4`，可选值为 正整数。首次收到应用响应前的骨架列数，最小为 1。此设置仅控制加载外形，实际列由响应提供。页面或服务端可传入预计列数，避免布局跳动。
- `list-shape`（`string`），默认为空。宿主提供的手机紧凑列表布局提示。从标题开始，用空格或逗号分隔各部分占用的行数。例如“1 1 2 1”预留一行标题和三个字段区域，其中一个占两行。省略时标题及 `list-fields` 个字段各占一行。短值可每行放两到三个。在 390 px 宽的容器中，若标题和三个短字段分两行显示，“1 1 1”可将预留高度从 109 px 减至 85 px。最多 12 部分，每部分 1–8 行。`resource` 表示带标题和副标题的资源列表行。其他值使用默认布局。先从视图读取，再读取其 `sf-view-table`。
- `port-owner`（`string`），默认为空。包含当前列表的复合组件。随端口查询发送，让应用识别上下文。其值标识复合组件，因此同一列表嵌入其他位置时可复用。
- `port-record`（`string`），默认为空。外层复合组件当前显示的记录，随应用端口查询发送。
- `port-group`（`string`），默认为空。当前列表所表示的复合组件内分组，随应用端口查询发送。
- `size`（`string`），默认 `1`，可选值为 `1/2`、`1`。按钮和字段的尺寸，也应用于表格、分页和选择栏。`1` 为常规，`1/2` 为后台常用的紧凑尺寸。
- `layout`（`string`），默认 `auto`，可选值为 `auto`、`table`、`list`、`board`、`cards`、`calendar`。记录显示方式。`auto` 在空间充足时显示表格，低于 `list-below` 时切换为列表。`table` 和 `list` 也直接传给表格。`board` 显示 `sf-view-board` 看板列（`kanban` 按 `board` 解释），`cards` 显示 `sf-view-cards` 卡片网格，`calendar` 显示 `sf-view-calendar` 的月、周、日或列表视图。显式写在表格上的 `layout` 会保留。无工具栏的嵌入视图未设置此属性时仍显示表格。
- `layout-switch`（`boolean`），默认 `false`。表格工具栏上的列表／表格切换按钮（`sf-view-table` 的 `layout-switch`）。选择保存在 `preferences-key` 和已保存视图的设置（`settings.layout`）中，打开视图时恢复。小于 `list-below` 时仅显示列表。无工具栏的视图不显示切换按钮。
- `list-below`（`number`），默认 `600`。表格容器的宽度阈值，单位为像素。低于此宽度时 `auto` 显示列表（`sf-view-table` 的 `list-below`）。显式设置后传给表格。
- `quick-actions`（`string`），默认为空。最多三个行操作 ID，将显示为图标按钮（`sf-view-table` 的 `quick-actions`）；其余收在“更多”菜单。ID 来自应用行操作，图标来自 `row_actions`。
- `row-open`（`string`），默认 `title`，可选值为 `title`、`row`。`row` 表示点击行内控件以外的区域会通过 `record.open` 打开记录，与点击标题链接相同（`sf-view-table` 的 `row-open`）。
- `column-search-placeholder`（`string`），默认为空。作为同名属性传给表格，默认使用页面语言的标签。
- `column-search-empty-text`（`string`），默认为空。作为同名属性传给表格，默认使用页面语言的标签。
- `column-move-label`（`string`），默认为空。作为同名属性传给表格，默认使用页面语言的标签。
- `filter-apply-text`（`string`），默认为空。作为同名属性传给表格，默认使用页面语言的标签。
- `show-more-text`（`string`），默认为空。作为同名属性传给分页组件，默认使用页面语言的标签。
- `selected-label`（`string`），默认为空。作为同名属性传给分页组件，默认使用页面语言的标签。
- `total-label`（`string`），默认为空。作为同名属性传给分页组件，默认使用页面语言的标签。
- `pages-label`（`string`），默认为空。作为同名属性传给分页组件，默认使用页面语言的标签。
- `first-label`（`string`），默认为空。作为同名属性传给分页组件，默认使用页面语言的标签。
- `previous-label`（`string`），默认为空。作为同名属性传给分页组件，默认使用页面语言的标签。
- `page-label`（`string`），默认为空。作为同名属性传给分页组件，默认使用页面语言的标签。
- `next-label`（`string`），默认为空。作为同名属性传给分页组件，默认使用页面语言的标签。
- `last-label`（`string`），默认为空。作为同名属性传给分页组件，默认使用页面语言的标签。
- `page-field-label`（`string`），默认为空。作为同名属性传给分页组件，默认使用页面语言的标签。
- `action-choose-label`（`string`），默认为空。作为同名属性传给分页组件，默认使用页面语言的标签。
- `actions-label`（`string`），默认为空。作为同名属性传给分页组件，默认使用页面语言的标签。
- `actions-region-label`（`string`），默认为空。作为同名属性传给分页组件，默认使用页面语言的标签。
- `clear-selection-label`（`string`），默认为空。作为同名属性传给分页组件，默认使用页面语言的标签。
- `page-size-label`（`string`），默认为空。作为同名属性传给分页组件，默认使用页面语言的标签。
- `pagination-aria-label`（`string`），默认为空。作为分页组件的 aria-label 传入。视图自身的 aria-label 用于命名视图。
- `paging`（`string`），默认 `both`，可选值为 `pages`、`more`、`both`、`endless`。分页加载方式。`pages` 仅显示页码，`more` 在最后一行下显示通栏“显示更多”，`both`（默认）在该按钮下显示页码及“共 48 条，第 1–20 条”等范围，`endless` 滚动至末尾时自动加载（表格一般不建议使用）。用户在“外观”中的选择按视图保存，视图的 `layouts.table.paging` 优先于此属性。
- `preferences-key`（`string`），默认为空。列表个人视图的键（SF.Preferences，`sf-table/<key>`）。保存表格布局、排序和每页条数，首次渲染和查询前生效。通常使用集合名称。
- `accept-files`（`boolean`），默认 `false`。允许拖入桌面文件。拖动时视图显示放置区，放下后发出 sf-data-view-files-drop，携带 {files}。上传由应用处理。
- `collection`（`string`），默认为空。应用集合 ID，同时用作视图偏好设置的默认键（component.json 的 settings.collection）。
- `current`（`string`），默认为空。页面上已打开的记录 ID。对应行具有 `aria-current`。设置此值不会发出事件（component.json 的 settings.current）。
- `record-card`（`string`），默认为空。页面 `sf-view-properties` 面板的 `id`。从列表或看板打开的记录在侧面板显示。导航顺序遵循当前视图（`recordBeside`），关闭后恢复焦点。为空时使用宿主的 `record.open`。
- `aria-label`（`string`），默认 `Data view`。
- `bulk-actions`（`array`）。
- `first-answer`（`object`）。

#### 布局文档中的属性

[布局文档](/zh-hans/guide/layouts/building/smart-component/)（`simai.composition.document.v1`）中的 `smart.view` 节点支持以下字段。

- 属性： `template`、`chrome`、`head`、`heading`、`row-cap`、`expected-columns`、`list-shape`、`port-owner`、`port-record`、`port-group`、`size`、`layout`、`layout-switch`、`list-below`、`quick-actions`、`row-open`、`list-roles`、`column-search-placeholder`、`column-search-empty-text`、`column-move-label`、`filter-apply-text`、`show-more-text`、`selected-label`、`total-label`、`pages-label`、`first-label`、`previous-label`、`page-label`、`next-label`、`last-label`、`page-field-label`、`action-choose-label`、`actions-label`、`actions-region-label`、`clear-selection-label`、`page-size-label`、`pagination-aria-label`、`paging`、`preferences-key`、`accept-files`、`collection`、`current`、`record-card`、`aria-label`。

值和类型与对应属性一致。字符串必须按字符串传入，例如 `"size": "1"`。数值（如 `1`）会被 `schema_enum` 或 `schema_type` 拒绝。布尔值使用 `true` 或 `false`。

#### 方法

- `refresh(args?: object|string)` 返回 `object`。以新的请求序号获取当前结果集。
- `changeQuery(args: object)` 返回 `object`。修改搜索、筛选、排序或请求的数据窗口。
- `openView(args: object|string)` 返回 `object`。打开已保存视图。
- `saveView(args: object)` 返回 `object`。通过 view.save 或 view.save_shared 保存个人或共享视图，需端口 1.1.0 或更高版本。缺少 key、label 或层级不受支持时抛出 TypeError。
- `deleteView(args: object|string)` 返回 `object`。删除已保存视图。
- `applyUnderFilter(args: object)` 返回 `object`。将已确认的 bulk.apply_under_filter 操作应用于匹配当前筛选的所有记录。confirmedTotal 与当前总数不一致时抛出 TypeError。
- `resetColumnSettings()` 返回 `object`。使用个人层的修订号写入空布局，重置用户的列布局。默认值由应用提供。
- `clearSelection()` 返回 `object`。执行 `clear-selection` 操作。
- `notify(args: object)` 返回 `object`。在卡片上方显示一条通知，传空文本可清除。操作被拒绝、发生冲突或应用不可用时会自动显示。
- `applyProjection(data: object)` 返回 `null`。将应用响应显示在全部三个插槽中。
- `saveColumnSettings(columnSettings: object, options?: object)` 返回 `object`。通过 `settings.save_personal` 或 `settings.save_shared` 按修订号写入个人或共享列设置。依次尝试显式基础修订号、层修订号及端口目标修订号。发生冲突时按 `simai.dataview-port` 1.12.0 约定，在 `answer` 同级读取 `current_revision` 和该层的列，也支持读取 `data.current_revision`、`data.column_settings`。冲突响应没有修订号时重新加载列表。
- `setHostPort(host: object)` 返回 `object`。连接指定的应用适配器。
- `updateRecord(id: string|integer, patch?: object)` 返回 `boolean`。在本地替换单行，无需发出请求。仅包含记录的响应会自动走此路径。
- `expandNode(id: string|integer)` 返回 `object`。展开标记为有子节点的节点，优先使用缓存，必要时通过 tree.expand 请求子节点。
- `collapseNode(id: string|integer)` 返回 `null`。在本地折叠已展开的节点。
- `loadMoreNodes(parent: string|integer|null, cursor?: string|null)` 返回 `object`。加载某一层的下一页。根节点使用查询，子节点使用带父节点游标的 tree.expand。
- `openMoveDialog(record: object)` 返回 `object`。通过 node.targets 请求允许的目标，供用户选择，再通过 node.move 移动记录。

#### 事件

所有事件均在元素上发出并冒泡。事件名使用的动词见[命名和通用术语](/zh-hans/guide/smart-components/names/)。基类事件见[组件模型的基础接口](/zh-hans/guide/smart-components/model/#基础接口)。

- `sf-view-open`：`detail` 为 `{ id: any }`。行操作“查看”请求打开 `{id}`。可取消；接受后应用会执行 `record.open`。
- `sf-view-deleted`：`detail` 为 `{ ids: array }`。删除成功后通知：`{ids}`。
- `sf-view-answer`：`detail` 为 `{ intent: string, answer: string, reason?: string, message?: string, data?: object, sequence?: integer, effects?: array, instance_id: string }`。视图处理每个端口响应后发出，包括端口缺失、能力未声明及操作未授权的本地响应。页面代码无需包装端口即可观察结果。应用响应的原始字段均原样透传。
- `sf-view-state`：`detail` 为 `{ state: string, message: string, instance_id: string }`。数据状态（loading、populated、empty、error）变化时发出，包含动态区域朗读的文本，供页面在其他位置显示。
- `sf-view-tree`：`detail` 为 `{ intent: string, payload?: object }`。已声明的树端口意图，`{intent, payload}`。旧版 `sf-table-tree-intent` 在 2027-01-01 前仍会发出一次（aliases.json）。
- `sf-view-files-drop`：`detail` 为 `{ files: array }`。在启用 accept-files 的视图上放下了桌面文件。应用自行上传，无需经过端口。
- `sf-pagination-count`：`detail` 为 `{ component: object, tagName: string, template: string, reason: string, current: integer, pageSize: integer }`。总数未知时，分页请求总数、末页或对筛选结果执行操作。视图发起 query.count，应用无需处理此事件。
- `sf-view-save`：`detail` 为 `{ kind?: any, key: string, label: string, revision?: string|integer, roles?: object }`。页面在视图上派发此事件以保存共享视图（词汇表 1.1.5，第 9 节 `save`、`kind: view`，端口 1.1.0 或更高）。视图使用事件提供的键和标题发送 `view.save_shared`，保留其他视图。旧版 `sf-view-saved-view-intent`（和 `sf-data-view-saved-view-intent`）在 2027-01-01 前仍可监听，见 `SF.deprecations`。
- `sf-table-action-intent`：`detail` 为 `{ action_id: string, record_ids: array }`。用户选择了行操作或批量操作。视图检查行允许的操作，携带修订号发送 record.open（查看）、record.mutate（单行）或 bulk.apply_selected。树节点移动打开目标选择器，创建节点发送 view.create_record。
- `sf-table-column-settings-change`：`detail` 为 `{ reason: string, columnSettings: object, tableSettingsKey: string, target?: string, base_revision?: string|number }`。用户改变了列宽、顺序、固定或可见状态。视图写入 settings.save_personal。表格不传 target，也不提供层选择器。页面可用 saveColumnSettings(settings, {shared: true}) 保存共享层。
- `sf-table-column-settings-reset`：`detail` 为 `{ target: string, tableSettingsKey: string|null }`。用户请求恢复默认列。视图调用 resetColumnSettings，以个人层的修订号写入空布局。默认值由应用提供。
- `sf-table-create-intent`：`detail` 为 `{ item: string|null }`。点击了“创建”或其菜单项。视图原样传入 detail 并发送 view.create_record。
- `sf-table-query-intent`：`detail` 为 `{ reason: any, context: object, sequence: integer }`。表格的上下文输入端口发生变化。视图使用自己的 query.change 和序号重新加载。
- `sf-table-template-delete`：`detail` 为 `{ key: string }`。在“预设”页签中删除已保存预设。视图为每个预设发送一次带其键的 view.delete。
- `sf-table-template-save`：`detail` 为 `{ templates: array }`。已保存筛选预设（detail 为 {templates}）。每个带 key 的预设分别调用 saveView（view.save），传入 key、label、revision、level、roles、layout 和 settings。跳过无键项。
- `sf-table-template-select`：`detail` 为 `{ key: string }`。在“预设”页签应用了其他预设。视图以其键发送 view.open 并恢复已保存的筛选字段。
- `sf-host-port-request`：`detail` 为 `{ component?: object, context?: object }`。未附加端口时，每次连接向页面请求一次应用端口。接受 `setHostPort` 的组件遵循此约定，嵌入方无需查找元素并直接调用方法。可立即或稍后在事件目标上调用 `setHostPort` 响应。
- `sf-view-list-open`：`detail` 为 `{ reason: "row-cap", query: object }`。行数限制隐藏记录时请求完整列表。事件包含当前查询，便于应用打开同一记录集的完整视图。组件不构造 URL。
- `sf-table-cell-set`：`detail` 为 `{ id: string|integer, key: string, value: any, revision: string|integer|null }`。用户切换了单元格复选框。视图通过 simai.dataview-port 1.11.0（inline-edit）发送 record.set，携带 record_id、key、value 和 revision。响应不是 applied 时恢复复选框原值。
- `sf-table-rows-reorder`：`detail` 为 `{ ids: array, before: string|null, order: array }`。用户通过拖动调整行顺序。视图立即显示新顺序，通过 simai.dataview-port 1.11.0（row-reorder）发送 record.reorder。拒绝或冲突时恢复原顺序。
- `sf-view-display-change`：`detail` 为 `{ kind: "table" | "board" | "cards" | "calendar" | "list" | "tree", previous: string }`。用户在列表页头选择新显示方式（`head="list"`），可取消。未取消时视图写入 `data-display`，切换布局（`switchLayout`：表格与看板互换，保留选择和记录卡片），并以 `query.view {id, type}` 向宿主请求一次新布局。不受支持的方式显示为禁用。
- `sf-view-settings-open`：`detail` 为 `{ id: "rights" | "export" | "record-field-add" }`。列表页头请求宿主管理的设置，例如“⋯”菜单中的访问权限、导出，或记录字段设置中的“添加字段”。宿主打开对应页面。

#### 无障碍

- 角色：区域（`region`）。
- 无障碍名称：必填。
- 键盘：使用标准表单控件及嵌套组件的按键。
- 焦点：更新数据时保留焦点。

#### 最简标记

```html
<sf-view aria-label="记录"><sf-view-table slot="content" aria-label="记录"></sf-view-table><sf-pagination slot="pagination"></sf-pagination></sf-view>
```

#### 来源

- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view`
- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view/rule.js#name=cl-view`

### `<sf-view-table>`

| | |
|:---|:---|
| 标签 | `<sf-view-table>` |
| 用途 | 完整的服务端数据集合视图，支持搜索、筛选、表格设置、行操作、批量操作和分页。 |
| 契约 | `smart.view-table`，版本 `1.40.1` |
| 分发 | `view` 包（`SF_BOOT_CONFIG.packages.view`） |
| [生命周期](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 实验性，API 可能随版本更改。 |
| [就绪条件](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | `host-required` |
| 脚本加载前的占位 | 服务端写入 `data-sf-skeleton="rows"`，并在等待数据时渲染自己的骨架屏（见[脚本加载前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)）。 |

#### 属性

- `template`（`string`），默认 `default`，可选值为 `default`。渲染模板名称，`default` 为内置模板。
- `root-class`（`string`），默认为空。渲染后元素使用的自定义 CSS 类。
- `root-style`（`string`），默认为空。渲染后元素使用的自定义样式，例如 `max-width: 20rem`。
- `selectable`（`boolean`），默认 `true`。
- `settings`（`boolean`），默认 `true`。
- `actions`（`boolean`），默认 `true`。
- `row-actions`（`boolean`），默认 `true`。
- `creatable`（`boolean`），默认 `true`。`actions` 中的“创建”按钮及类型菜单。宿主使用端口 1.10.0 但未声明 `create-record` 时，视图会禁用此功能。旧表格设置已移至容器（`sf-view`、`sf-pagination`、`sf-bulk-actions`），支持到 2027-01-01，独立表格会在 `SF.deprecations` 中报告一次使用情况。
- `filter-templates`（`boolean`），默认 `true`。将筛选条件保存为预设的按钮。宿主不存储视图时，数据视图会禁用此功能。旧表格设置已移至容器（`sf-view`、`sf-pagination`、`sf-bulk-actions`），支持到 2027-01-01，独立表格会在 `SF.deprecations` 中报告一次使用情况。
- `settings-menu`（`boolean`），默认 `true`。设置列表头中用于打开列设置的齿轮按钮。隐藏后仍保留各行的菜单。宿主使用端口 1.10.0 但未声明 `personal-column-settings` 时，视图会禁用此按钮。
- `pagin`（`boolean`），默认 `false`。旧表格设置已移至容器（`sf-view`、`sf-pagination`、`sf-bulk-actions`），支持到 2027-01-01，独立表格会在 `SF.deprecations` 中报告一次使用情况。
- `filter-text`（`string`）。旧表格设置已移至容器（`sf-view`、`sf-pagination`、`sf-bulk-actions`），支持到 2027-01-01，独立表格会在 `SF.deprecations` 中报告一次使用情况。
- `clear-text`（`string`）。旧表格设置已移至容器（`sf-view`、`sf-pagination`、`sf-bulk-actions`），支持到 2027-01-01，独立表格会在 `SF.deprecations` 中报告一次使用情况。
- `search-placeholder`（`string`）。旧表格设置已移至容器（`sf-view`、`sf-pagination`、`sf-bulk-actions`），支持到 2027-01-01，独立表格会在 `SF.deprecations` 中报告一次使用情况。
- `create-text`（`string`）。旧表格设置已移至容器（`sf-view`、`sf-pagination`、`sf-bulk-actions`），支持到 2027-01-01，独立表格会在 `SF.deprecations` 中报告一次使用情况。
- `pagination-total`（`integer`），默认 `10`，可选值为 非负数。旧表格设置已移至容器（`sf-view`、`sf-pagination`、`sf-bulk-actions`），支持到 2027-01-01，独立表格会在 `SF.deprecations` 中报告一次使用情况。
- `pagination-page-size`（`integer`），默认 `10`，可选值为 1–100。旧表格设置已移至容器（`sf-view`、`sf-pagination`、`sf-bulk-actions`），支持到 2027-01-01，独立表格会在 `SF.deprecations` 中报告一次使用情况。
- `page-sizes`（`string`），默认 `10,20,30,40`。旧表格设置已移至容器（`sf-view`、`sf-pagination`、`sf-bulk-actions`），支持到 2027-01-01，独立表格会在 `SF.deprecations` 中报告一次使用情况。
- `context-menu-columns`（`integer`），默认 `1`，可选值为 1–4。设置菜单的列数。应用未指定更多列时为一列。较早版本直接读取输入，声明的默认值和应用提供的值无法传给菜单。
- `remember-widths`（`boolean`），默认 `false`。应用未保存列宽时，将列宽作为个人视图保存在 SF.Preferences 的 preferences-key 或 table-settings-key 下。双击列边界可清除已设宽度。
- `table-settings-key`（`string`），默认为空。至少 1 个字符。标识表格已保存设置的键。为空时依次使用元素 ID、实例 ID，以免不同表格的设置相互覆盖。
- `data-state`（`string`），默认 `auto`，可选值为 `auto`、`loading`、`ready`、`populated`、`empty`、`error`。
- `loading-text`（`string`）。
- `empty-text`（`string`）。
- `empty-description`（`string`），默认为空。
- `error-text`（`string`）。
- `retry-text`（`string`）。
- `toolbar`（`boolean`），默认 `true`。显示内置工具栏，复合组件也可提供自己的工具栏插槽。旧表格设置已移至容器（`sf-view`、`sf-pagination`、`sf-bulk-actions`），支持到 2027-01-01，独立表格会在 `SF.deprecations` 中报告一次使用情况。
- `stripes`（`boolean`），默认 `false`。为宽幅只读报告启用隔行底色，由作者选择。个人外观设置不再提供该选项。行分隔线、悬停和选中底色由表格绘制。
- `pin-column-label`（`string`）。“固定列”的标签和工具提示。
- `unpin-column-label`（`string`）。“取消固定列”的标签和工具提示。
- `column-move-label`（`string`）。设置中列排序手柄的无障碍名称，会在后面附上列标签。
- `column-search-placeholder`（`string`）。列设置列表上方搜索框的占位文本和无障碍名称。
- `column-search-empty-text`（`string`）。无匹配字段时替换列设置列表的提示。
- `vertical-scroll`（`string`），默认 `self`，可选值为 `self`、`page`。选择由表格还是页面处理垂直滚动，取两个字符串值之一。
- `filter-apply-text`（`string`）。筛选对话框的“应用”标签。有草稿时附上将更改的条件数。旧表格设置已移至容器（`sf-view`、`sf-pagination`、`sf-bulk-actions`），支持到 2027-01-01，独立表格会在 `SF.deprecations` 中报告一次使用情况。
- `layout`（`string`），默认 `auto`，可选值为 `auto`、`table`、`list`。显示表格、紧凑列表或 `auto`（自 1.19.0 起的默认值）。容器宽度低于 `list-below` 像素时，自动模式切换到列表。`table` 始终显示表格，容器较窄时第一列固定并允许横向滚动。启用 `layout-switch` 时优先采用用户选择。
- `layout-switch`（`boolean`），默认 `false`。工具栏“创建”之前的列表／表格切换控件（含两个图标的 `sf-segmented`）。用户选择保存在表格设置（`preferences-key`、`table-settings-key` 或 `remember-widths`，否则按页面保存）以及已保存视图的设置中。启用后 `layout="table"` 视为 `auto`。小于 `list-below` 时仅显示列表并隐藏切换按钮。旧设置已移至容器（`sf-view`、`sf-pagination`、`sf-bulk-actions`），支持到 2027-01-01，独立表格会在 `SF.deprecations` 中报告一次使用情况。
- `list-below`（`number`），默认 `600`。容器宽度阈值，单位为像素。自动模式在低于该宽度时显示紧凑列表。
- `list-fields`（`number`），默认 `3`。紧凑列表中标题下方的字段数，按列优先级选择。
- `quick-actions`（`string`），默认为空。以逗号分隔的行操作 ID，最多三个，显示为常驻图标按钮。其余操作放在替代菜单图标的“更多”（`more_horiz`）中。低于 37.5rem 时快捷操作也移入菜单。无图标的操作显示为文本按钮。
- `row-open`（`string`），默认 `title`，可选值为 `title`、`row`。激活行的方式。`title` 通过标题链接、双击或 Enter 打开记录。`row` 还允许点击行内控件外的任意位置，在列表和表格中均通过相同视图意图（`sf-view-table-apply view`）打开。
- `size`（`string`），默认 `1`，可选值为 `1/2`、`1`。按钮和行尺寸：`1` 为常规，`1/2` 为紧凑（按钮 32 px，字号／行高 14/20）。表格内部元素上的 `size="1"` 沿用表格尺寸。
- `preferences-key`（`string`），默认为空。个人表格布局的键（SF.Preferences，`sf-table/<key>`），用于保存顺序、可见性、固定状态和宽度。数据视图向表格传递自己的键。缺省使用 table-settings-key，两者都没有时不保存布局。
- `row-actions-visible`（`string`），默认 `hover`，可选值为 `hover`、`always`。行操作按钮的显示位置：悬停、聚焦或当前行（hover，默认）或所有行（always）。
- `drag-rows`（`boolean`），默认 `false`。允许以 application/x-sf-records+json 格式拖出记录。拖动已选中行会携带所有选中记录，否则仅携带该行。
- `row-reorder`（`boolean`），默认 `false`。允许拖动调整顺序。放下后发出 sf-table-rows-reorder，携带 {ids, before, order}。应用提供 row-reorder 能力时由数据视图设置。
- `inline-edit`（`boolean`），默认 `false`。启用就地编辑。记录的 `editable` 中列出的布尔字段显示为复选框。双击短字段或按 F2 会打开选项菜单或带“保存”和“取消”的小编辑器，适用于选项、有候选项的人员、日期、数字和金额。两种方式均发出 `sf-view-table-cell-set {id, key, value, revision}` 并等待宿主。长字段请在记录卡片中编辑。宿主提供 `inline-edit` 时由数据视图设置此属性。
- `total`（`number`），默认 `0`。宿主已知的匹配记录总数。网格的 `aria-rowcount` 返回包含表头的 `total + 1`，操作栏提供“全部 N 条”。为零或缺省时，显示的行即是整个列表。
- `row-offset`（`number`），默认 `0`。在后续分页中，首个已渲染行之前的匹配记录数。结合 `total`，各行的 `aria-rowindex` 可标识其在完整列表中的位置。零表示从列表开头显示。`sf-view` 会将此值与 `total` 一起设置。
- `current`（`string`），默认为空。当前页面打开的记录 ID。对应行获得 `aria-current` 和 `data-current`。设置此值仅标记该行，不移动焦点或发出事件（component.json 的 settings.current）。
- `aria-label`（`string`），默认 `Data table`。至少 1 个字符。表格的无障碍名称，应从 props 读取。平台会反射 `aria-label`，未设置属性时 element.ariaLabel 返回 null，可能遮蔽组件计算的值。
- `active-filter-fields`：`array`，元素类型为 `object`。
- `bulk-actions`（`array`）。独立表格的批量操作（`{id, name}`）。如果页面锁定的发行组合包括 `sf-bulk-actions`，行下方的选择栏会显示数量、清除选择和“全部 N 条”；否则在行上方显示描边操作按钮。在 `sf-view` 内由视图绘制选择栏。旧操作名 `setBulkActions` 支持到 2027-01-01。
- `columns`（`array`）。
- `create-items`（`array`）。
- `filter-fields`（`array`）。
- `rows`：`array`，元素类型为 `object`。
- `table-data`（`object`）。
- `table-settings`（`object`）。
- `templates`（`array`）。
- `toolbar-actions`（`array`）。
- `sort`（`array`）。
- `totals`（`object`）。宿主提供的页脚合计行。
- `selection`（`array`），默认 `[]`。按行顺序排列的已选记录 ID。

#### 布局文档中的属性

[布局文档](/zh-hans/guide/layouts/building/smart-component/)（`simai.composition.document.v1`）中的 `smart.view-table` 节点支持以下字段。

- 属性： `template`、`selectable`、`settings`、`actions`、`row-actions`、`creatable`、`filter-templates`、`settings-menu`、`pagin`、`filter-text`、`clear-text`、`search-placeholder`、`create-text`、`pagination-total`、`pagination-page-size`、`page-sizes`、`context-menu-columns`、`remember-widths`、`table-settings-key`、`data-state`、`loading-text`、`empty-text`、`empty-description`、`error-text`、`retry-text`、`toolbar`、`stripes`、`pin-column-label`、`unpin-column-label`、`column-move-label`、`column-search-placeholder`、`column-search-empty-text`、`vertical-scroll`、`filter-apply-text`、`layout`、`layout-switch`、`list-below`、`list-fields`、`quick-actions`、`row-open`、`size`、`preferences-key`、`row-actions-visible`、`drag-rows`、`row-reorder`、`inline-edit`、`total`、`row-offset`、`current`、`aria-label`。
- 数据： `columns`、`rows`。

值和类型与对应属性一致。字符串必须按字符串传入，例如 `"size": "1"`。数值（如 `1`）会被 `schema_enum` 或 `schema_type` 拒绝。布尔值使用 `true` 或 `false`。

#### 方法

- `addRows(args: object|list)` 返回 `object`。在“显示更多”模式下追加服务端返回的一页。
- `applyQueryResult(args: object)` 返回 `boolean`。为最近等待中的上下文请求应用行。序号过期、重复或未知时返回 `false`，保持原状。
- `clearSelection()` 返回 `object`。清除当前实例的显式选择。选择发生变化时通过选择端口发出一次通知。
- `requestActionIntent(args: object)` 返回 `object`。发出带类型的行操作或批量操作请求。应用负责授权和执行。参数无效时在派发前抛出 `TypeError`。
- `requestCreateIntent(args?: object|string)` 返回 `object`。为主按钮（`null`）或已声明的创建菜单项 ID 发出 `sf-table-create-intent`。
- `requestRetry()` 返回 `object`。数据查询失败后请求重试。
- `setSort(args: object)` 返回 `object`。仅更新表头显示的排序，不发出事件。传入 (null, null) 可清除。
- `toggleTreeRow(args: object)` 返回 `object`。报告树行展开或折叠（sf-table-tree-toggle）。
- `requestTreeMore(args: object)` 返回 `object`。请求树中某一层的下一页（sf-table-tree-more）。
- `focusRow(args: object|string)` 返回 `object`。显示并聚焦一行；它是网格内唯一的 Tab 停靠点。
- `setLayout(args: object|string)` 返回 `object`。像切换按钮一样设置、保存并立即显示用户选择的列表或表格方式。拒绝其他值，选择未变化时不执行操作。
- `scrollToRow(args: object)` 返回 `object`。在表格内部将行滚动到可见位置；行不在当前窗口内时先渲染。保持焦点。返回 `applied`，若 `id` 未知则返回 `rejected`。
- `getActiveFilterFieldKeys()` 返回 `array`。按应用字段顺序返回可见的筛选字段。
- `getColumnSettings()` 返回 `object`。读取当前列设置的变更。
- `getFilterPayload()` 返回 `object`。读取当前筛选草稿，供应用验证查询。
- `getInstanceId()` 返回 `string`。返回实例 ID。优先使用作者指定的 `id`，否则使用内部计数器。用于派生 ID、备用设置键和 portal。
- `getQueryContext()` 返回 `object` 或 `null`。返回上下文输入端口提供的最后一个不可变上下文，或 `null`。
- `getSelectedRecordIds()` 返回 `array`，元素类型为 `string` 或 `integer`。无需检查 DOM 即可从当前结果读取保留原始类型的已选记录 ID。
- `getSort()` 返回 `object`。读取表头显示的排序。
- `getToolbarActions()` 返回 `array`。返回已声明工具栏操作的副本。
- `requestContextQuery(sequence: integer)` 返回 `object`。内部上下文端口方法。以新的待处理序号为当前上下文发出 `sf-table-query-intent`。
- `setActiveFilterFields(keys: array)` 返回 `object`。只在当前预设中显示指定的筛选字段。打开已保存视图时恢复 settings.filter_fields 中的字段。
- `setBulkActions(actions: array)` 返回 `object`。为所选行设置操作，每项包含标签和代码。选中记录之前相应按钮禁用。
- `setColumns(columns: array)` 返回 `object`。替换服务端提供的标准列定义。
- `setCreateItems(items: array)` 返回 `object`。设置分体式“创建”按钮的菜单项（仅 {id, name}）。无菜单项时不显示下拉箭头。
- `setDataState(state: string)` 返回 `object`。在 auto、loading、populated、empty、error 之间切换显示状态。
- `setFilterFields(fields: array)` 返回 `object`。根据服务端允许列表设置筛选字段和按钮。
- `setRows(rows: array)` 返回 `object`。替换当前服务端结果集的行。
- `setTableData(patch: object)` 返回 `object`。更新传入的列、行或相关表格状态。
- `setTableSettings(settings: object)` 返回 `object`。应用列设置更改，不请求保存。
- `setTemplates(templates: array)` 返回 `object`。应用已保存的筛选和视图预设。
- `setToolbarActions(items: array)` 返回 `object`。设置自定义工具栏菜单操作：`{id, label, icon?, href?}`。`href` 必须指向同一站点。无操作时不显示菜单按钮。
- `sfPortInput(port: any, value: array, meta: object)` 返回 `null`。从 `sf-composition-scope`（`record-ids.v1`）接收选中的记录。端口或值无效时抛出 `TypeError`，保持原状态。
- `isTree()` 返回 `boolean`。判断行是否构成树。至少一行具有数据视图按应用层级写入的 __tree 字段。
- `treeColumnKey(columns?: array)` 返回 `string` 或 `null`。用于显示树层级的列：标题列或第一个数据列。

#### 事件

所有事件均在元素上发出并冒泡。事件名使用的动词见[命名和通用术语](/zh-hans/guide/smart-components/names/)。基类事件见[组件模型的基础接口](/zh-hans/guide/smart-components/model/#基础接口)。

- `sf-view-table-select`：`detail` 为 `{ ids: array }`。显式选择发生变化，见词汇表第 5 节 `select {ids}`。每次变化（包括清空选择）发出一次。至 2027-01-01，旧版 `sf-port-output` 仍携带原始数据发出一次（aliases.json）。
- `sf-view-table-apply`：`detail` 为 `{ action: string, scope: "entry" | "selection" | "filter", ids: array, revisions?: object }`。行或选区操作，见词汇表第 5 节 `apply`：`{action, scope: entry | selection, ids, revisions}`。由宿主决定结果。至 2027-01-01，旧版 `sf-table-action-intent` 仍携带原始数据发出一次（aliases.json）。
- `sf-view-table-save`：`detail` 为 `{ kind: any, reason: string, columnSettings: object, tableSettingsKey: string }`。用户的列设置，见词汇表第 5 节 `save {kind: columns, reason, columnSettings, tableSettingsKey}`。至 2027-01-01，旧版 `sf-table-column-settings-change` 仍携带原始数据发出一次（aliases.json）。
- `sf-view-table-column-settings-reset`：`detail` 为 `{ target: any, tableSettingsKey: string|null }`。用户请求默认列。表格清除已保存的布局；应用或数据视图负责重置个人层并提供默认值。
- `sf-view-table-create`：`detail` 为 `{ item?: string|null }`。点击“创建”按钮或创建菜单项，见词汇表第 5 节 `create {item}`。至 2027-01-01，旧版 `sf-table-create-intent` 仍携带原始数据发出一次（aliases.json）。
- `sf-view-table-filter-change`：`detail` 为 `{ templateKey: string, templateLabel: string, values: object, tags: object }`。用户应用筛选、移除条件标签或重置筛选时请求新结果。数据视图以 values 中的 filters 发送 query.change。事件 detail 包含表格 getFilterPayload() 的返回值，即当前预设自身的数据字段以及这四个字段。
- `sf-view-table-query`：`detail` 为 `{ reason: string, context: object, sequence: integer }`。组合上下文输入端口请求，`query {reason, context, sequence}`。至 2027-01-01，旧版 `sf-table-query-intent` 仍携带原始数据发出一次（aliases.json）。
- `sf-view-table-refresh` 无载荷。列表加载失败时点击“重试”触发，见词汇表第 5 节 `refresh`。至 2027-01-01，旧版 `sf-table-retry` 仍携带原始数据发出一次（aliases.json）。
- `sf-view-table-search-change`：`detail` 为 `{ search: string }`。用户更改搜索词后，经防抖再请求结果。
- `sf-view-table-sort-change`：`detail` 为 `{ key: string, direction: "asc" | "desc" | null }`。用户激活可排序表头，方向在 asc、desc 和 null（不排序）间循环。表格标记表头，应用调整顺序或重新加载行。
- `sf-view-table-template-delete`：`detail` 为 `{ key: string }`。用户在“预设”页签删除已保存预设并点击“应用”。应用删除对应视图，每个被删除的预设发出一个事件。
- `sf-view-table-template-save`：`detail` 为 `{ templates: array }`。请求保存一个或多个筛选预设，包括顺序、固定、移除、默认或选中标记及数据。detail 的 {templates} 包含一项或多项。加载已保存视图会发出 sf-table-template-select。
- `sf-view-table-template-select`：`detail` 为 `{ key: string }`。用户在“预设”页签应用了其他预设。应用加载相应的已保存视图。
- `sf-view-table-toolbar-action`：`detail` 为 `{ action: string, href?: string|null }`。用户选择自定义工具栏操作时发出可取消请求。若应用未调用 preventDefault，组件会打开该操作指向同一站点的 href。
- `sf-view-table-reference-open`：`detail` 为 `{ field: string, value: object, href: string }`。
- `sf-view-table-expand`：`detail` 为 `{ id: any, expanded?: boolean }`。树行展开或折叠，见词汇表第 5 节 `expand {id, expanded}`。至 2027-01-01，旧版 `sf-table-tree-toggle` 仍携带原始数据发出一次（aliases.json）。
- `sf-view-table-load-more`：`detail` 为 `{ direction: any, parent: any, cursor: string|null }`。请求树中某一层的下一页，见词汇表第 5 节 `load-more {direction: after, parent, cursor}`。至 2027-01-01，旧版 `sf-table-tree-more` 仍携带原始数据发出一次（aliases.json）。
- `sf-view-table-rows-drag`：`detail` 为 `{ ids: array, source: string|null }`。已启用 drag-rows 的行正在被拖向目标，例如树。拖动数据中的 {ids, source} 与 application/x-sf-records+json 相同。
- `sf-view-table-move`：`detail` 为 `{ ids: array, before: any, order: array }`。行顺序已变更，见词汇表第 5 节 `move {ids, before, order}`。至 2027-01-01，旧版 `sf-table-rows-reorder` 仍携带原始数据发出一次（aliases.json）。
- `sf-view-table-cell-set`：`detail` 为 `{ id: object, key: string, value: object, revision: object }`。通过复选框、选项菜单或浮层中的保存操作更改单元格。包含记录、字段、新值和记录修订号。
- `sf-view-table-view-change`：`detail` 为 `{ view: object, everywhere: boolean }`。表格外观（密度、单行模式、分隔线）发生变化。`view` 是完整外观。`everywhere` 为 `true` 时适用于该类型的所有列表（共享的个人偏好，默认），为 `false` 时仅适用于当前列表。
- `sf-view-table-window`：`detail` 为 `{ first: integer, last: integer }`。长列表中渲染的行已变化，`{first, last}` 包含它们在列表中的位置。
- `sf-view-table-layout-change`：`detail` 为 `{ layout: "list" | "table" }`。用户切换了列表和表格或调用了 `set-layout`。选择已保存。`sf-view` 将其与视图一起保存。
- `sf-view-table-open`：`detail` 为 `{ id: any, newTab: boolean }`。用户通过标题、双击或 Enter（`newTab: false`）打开记录，或在标题链接上使用修饰键或鼠标中键（`newTab: true`）。与视图意图同时发出。宿主负责打开记录卡片或跳转到 URL。

#### 个人视图

此类元素共用的 `sf-table/<preferences-key>` 键为 `sf-table/*`，格式版本为 `v: 1`。下表中“可用于首屏”为“是”的字段可由服务端嵌入页面的 `data-sf-preferences` 区块中。

| 字段 | 类型 | 写入方 | 可用于首屏 | 内容 |
|:---|:---|:---|:---|:---|
| `columnSettings` | `object` | `sf-view-table` | 是 | 按列键存储用户布局：`visible`（布尔值）、`width`（CSS 长度）、`order`（数字）和 `pinned`（`start` 或 `end`）。叠加在应用设置上，未列出的列保持不变。 |
| `widths` | `object` | `sf-view-table` | 是 | 按列键存储用户调整的宽度，格式为 `"<N>px"`。没有 `preferences-key` 时，只要表格具有 `remember-widths`，仍会用表格自己的键保存宽度。 |
| `view` | `object` | `sf-view-table` | 是 | 表格外观：密度（整表 `normal` 或 `compact`，1.30.0 前的 `spacious` 按 `normal` 解释）、隔行底色、分隔线、`singleLine` 和 `stickyHead`。`sf-table/*` 下的外观适用于该用户的所有表格，当前表格自己键下的设置优先。 |
| `sort` | `array` | `sf-view` | 是 | 用户选择的排序：`[{key, direction}]`。外层数据视图读写此值，使首次请求采用用户的排序。 |
| `pageSize` | `integer` | `sf-view` | 是 | 用户选择的每页条数。数据视图读写此值，使首次查询使用该条数。 |

#### 无障碍

- 角色：grid。
- 无障碍名称：必填。
- 键盘：`Tab`、`Shift+Tab`、`Enter`、`Space`、`Escape` 及方向键。聚焦的列允许调整宽度时，`ArrowLeft` 和 `ArrowRight` 可调整列宽。
- 焦点：图标按钮和浮层均有无障碍名称。浮层保持在视口内，按 Escape 关闭后焦点返回触发控件。调整列宽时焦点保留在宽度按钮上。

#### 最简标记

```html
<sf-view-table aria-label="记录" table-settings-key="package.records"></sf-view-table>
```

#### 来源

- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-table`
- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-table/rule.js#name=cl-view-table`

## 另请参阅

- 常用做法：[选择行并执行批量操作](/zh-hans/recipes/remove/bulk-actions/)、[列表上方的工具栏](/zh-hans/recipes/find/list-toolbar/)
