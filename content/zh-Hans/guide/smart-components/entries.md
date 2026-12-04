---
title: "记录、行与节点"
description: "了解表格、列表、树和消息流如何重复呈现记录，包括记录键、记录自身的状态、选择和行级动作、单元格内编辑，以及长列表的可视窗口。"
---

# 记录、行与节点

表格、列表、树和消息流都用于呈现**记录**，其形式可以是行、列表项、节点或消息。本页介绍记录包含哪些信息、组件如何维护选择和记录状态、如何修改单条记录，以及如何处理数千条记录。

## 记录键

记录包含 `id`（类型 `id`）以及来自字典的记录键：

| 键 | 词条 | 含义 |
|:---|:---|:---|
| `revision` | 版本 | 用于比较和替换的版本；每次变更都携带版本。记录的各分区共用记录版本，流式增长的记录每收到一个分块就递增版本。 |
| `client-key` | 记录键 | 一个变更的固定键；相同键的重复——同一变更；由源实现 |
| `growing` | 正在写入 | 另一方仍在写入这条记录（数据流处于 `begun` 与结束之间）。列表保持 `ready` 状态，该记录以 `aria-busy` 标记渲染。 |
| `write` | 发送 | `pending`、`failed` 或 `done`：记录的自定义修改；列表此时保持为 `ready` |
| `allowed` | 允许的操作 | 该记录提供了哪些操作？ |
| `writable` | 可以更改 | 这个人可以在该记录中修改哪些字段？ |
| `level` | 层级 | 树中的层级，从 0 开始 |
| `siblings`, `place` | 整体层面，层级位置 | 用于树形结构 |
| `address` | 地址 | 记录的专属地址：复制链接，完整打开 |
| `trail` | 路径 | 根节点代码 |
| `cursor` | 续篇 | 下一级页面或列表 |

对于树形结构有 `parent`、`position`、`has-children`、`expanded`、`icon` 和 `icon-expanded`，对于条带结构有 `deleted` 和 `files`。

记录字段使用 kebab-case。数据源将宿主字段（`__tree.*`、`href`、`path`）映射为这些名称，不会继续传递 `__x` 这类名称。`address` 取代了 `href` 和 `url`。

## 记录自身的状态

重复呈现记录的组件可以声明 `entry-state`，列出由组件按记录标识符单独维护的字段：

```json
"entry-state": {"current": "boolean", "pending": "list", "loading": "boolean"}
```

- 记录状态中没有总线和规则。
- 它为同一代码经历新的 `items`，并为已移除的代码被删除。
- 模板将其读取为 `row.@current`。

## 选择

组件声明 `"selection": "none" | "one" | "many"`。

| 模式 | 值 |
|:---|:---|
| `one` | `selected`：一个代码，当前记录 |
| `many` | `selected` 和 `selection`：按记录顺序排列的代码列表 |

- 两个值都可以在外部记录。
- 选择状态与记录本身分开，按标识符保存。收到新的 `items` 后，保留仍然存在的标识符、移除其余标识符，并只发出一次 `change`。
- 值可声明 `"max"`；超过该值，组件将失效并报告此情况。
- 范围与边框选择——行为，而非界面。

## 对记录执行动作

| 类别 | 方式 |
|:---|:---|
| 单行操作 | `apply {action, scope: entry, ids: [id]}`; `revisions` 填充持有记录的智能组件 |
| 排列 | `move {ids, parent, before, revisions}`; `before`：代码或 `null` 作为结束 |
| 对所选项的操作 | `apply {action, scope: selection, ids, revisions}` |
| 对所有符合过滤条件的项执行操作 | `apply {action, scope: filter}`; 需要确认的，而非近似数值 |

该操作仅在记录中指定其名称 `allowed` 时生效。

## 单元格中的记录

在记录的单元格中直接修改一个字段——事件 `"waits": true`：

1. `write` 记录变为部件：`{"published": "pending"}`；
2. 变更包含 `revision` 和 `client-key`；
3. 事件通过动作 `settle {id, answer, record}` 进来；
4. 无论响应结果非`applied`，单元格显示宿主值，字段标记为`failed`。

> **运行时尚未实现。** 这是标准规定的行为。目前没有已发布组件声明 `settle` 动作或带有 `"waits": true` 的事件。现在的单元格编辑由 `sf-view-table` 处理：用户切换单元格中的复选框时，表格会发出 `sf-view-table-cell-set` 事件，携带 `{id, key, value, revision}`，随后由数据视图转交给端口，详见[表格](/zh-hans/sets/view/table/)。

## 处理大量记录

- 列表可以声明 `"entries": {"key": "id", "changes": "revision"}` 或 `"changes": "content"`。那么连接将携带代码 `{upsert, remove, order}` 代替整个列表。
  - 根据“不重复传递相等的值”规则，默认同时比较 `id` 与 `revision`（`changes: revision`）；也可以比较记录的字段（`changes: content`）。
  - 如果记录会在宿主端随响应流增长，宿主必须在每次变更时递增记录版本；否则列表应声明 `content`。如果既不递增版本也不声明该选项，记录的变更将无法传递。
- 智能组件，若存在 **超过300条记录**，必须声明 `"window": true`。其他组件可选。
  - 他仅绘制可见记录及其备用项，并通知 `window {first, last}`。
  - 静态标记仅绘制第一页面。
- 更改一条记录时，只**就地更新**该记录的元素，不替换节点，以便保留焦点和文本选区。如果消息流每收到一个响应分块就替换整个消息节点，焦点会掉回 `body`。应避免这种做法。
- 只读单元格使用带 CSS 类的标记显示值。仅当用户正在编辑单元格时才插入智能元素。

主要开销在于渲染。一次涉及 200 个已绑定部件的执行轮次不到 1 毫秒。对 10,000 条记录的列表，整体替换为 38 毫秒，按记录标识符应用补丁为 32 毫秒。

下限：当前版本标准质量配置文件中的数值，参见 [检查](/zh-hans/guide/smart-components/quality/#质量配置)。

| 情况：四倍降频处理器 | 上限 |
|:---|:---|
| 首次渲染，100条记录 | ≤ 1 秒 |
| 首次渲染，1 000 条记录 | ≤ 1.5 秒 |
| 一条记录发生了变更 | 无论数量多少均 ≤ 50 毫秒 |
| 记录DOM节点 | ≤ 30 |
| 10 000条记录示例 | ≤ 1,000 条记录示例的 2 倍 |
| 轮毂带200个关联部件 | ≤ 5 毫秒 |

## 另请参阅

- [服务器数据](/zh-hans/guide/smart-components/data/)：版本、冲突和 `client-key`。
- [规则](/zh-hans/guide/smart-components/rules/)：等待中的事件。
- [标记和模板](/zh-hans/guide/smart-components/markup/)：重复 `each` 与 `key`。
