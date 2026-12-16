---
title: "规则"
description: "组合组件以有序规则列表定义逻辑：“当……发生 → 仅当……成立 → 执行……”。了解触发条件、允许的步骤、读取与判断、用户文案的消息键、执行轮次、宿主响应、备选分支、并发、乐观更新和循环防护。"
---

# 规则

组合组件的逻辑由**一组有序的规则**描述。每条规则规定：当指定事件发生时，仅在条件成立时按顺序执行各个步骤。Studio 中对应的是“当……发生 → 仅当……成立 → 执行……”窗口。绑定负责保持状态同步，规则负责响应事件。

## 规则的结构

```json
{"id": "r-delete", "on": "trash.press", "concurrency": "drop",
 "if": {"left": {"key": "chosen"}, "op": "filled"},
 "steps": [
   {"do": "source.delete", "with": {"ids": {"key": "chosen"}}},
   {"add": "removed", "by": {"value": 1}},
   {"reset": "chosen"}
 ],
 "otherwise": [{"do": "toast.show", "with": {"code": {"value": "delete-failed"}}}]}
```

| 字段 | Studio 中的名称 | 含义 |
|:---|:---|:---|
| `id` | — | 规则标识符，必填，在同一份清单中必须唯一。日志、循环防护以及 Studio 的保存操作均依赖它。 |
| `on` | 什么时候 | 触发条件，即规则监听的事件。 |
| `if` | 仅当 | 判断条件；如果不成立，跳过整条规则。 |
| `steps` | 执行 | 按顺序执行的步骤。 |
| `otherwise` | 否则 | 当宿主返回 `conflict`、`refused` 或 `unavailable` 时执行的步骤。 |
| `concurrency`, `timeout`, `retry` | — | 重叠调用如何处理、等待多长时间以及重试多少次，详见下文。 |

## 触发条件

| `on` 的写法 | 触发时机 |
|:---|:---|
| `<角色>.<事件>` | 部件的事件，例如 `list.open`、`trash.press`。 |
| `outside.<动作>` | 组合组件收到执行动作的请求。 |
| `outside.<设置>` | 组合组件的设置发生变化。 |
| `data.<键>` | 任意数据键发生变化，但由 `parent` 写入的键除外：该键的变化通过 `outside.<设置>` 监听。 |

`outside.<设置>` 和 `data.<键>` 均携带 `{value, previous}`；通过 `{"from": "value"}` 读取新值。

**多个触发条件。** `on` 可以接受列表，例如 `"on": ["list.apply", "pagination.apply"]`。每次事件发生时，按规则列表的原有顺序执行。`from` 只能读取所有触发事件都携带且类型一致的字段；只有所有触发事件都来自按记录重复的角色时，才能使用 `{"entry": …}`。第 5 项检查验证这两个条件。每个触发条件只能在列表中出现一次。因此，即使两个事件都需要请求确认，也只需编写并维护一条规则。

## 步骤

| 步骤 | 作用 |
|:---|:---|
| `{"do": "<角色>.<动作>", "with": {…}}` | 请求部件执行动作。 |
| `{"set": "<键>", "to": 读取操作}` | 写入由规则负责维护的数据键。 |
| `{"add": "<键>", "by": 读取操作}` | 为数值键增加指定值。 |
| `{"reset": "<键>"}` | 将键重置为初始值。 |
| `{"emit": "<事件>", "with": {…}}` | 对外发出组合组件自身的事件。 |
| `{"check": 条件}` | 条件成立时继续执行，否则结束规则。 |
| `{"refuse": {"reason": …}}` | 拒绝规则当前监听的可拒绝请求。这类规则立即执行，不进入等待。 |
| `{"ask": "<角色>.open", "with": {…}, "answer": "<键>"}` | 打开窗口并等待用户回答 `{accepted, reason, value}`，将回答写入键。 |
| `{"append": "<键-列表>", "item": 读取操作}` | 在规则负责写入的列表末尾追加一条记录。记录必须具有 `id`。 |
| `{"remove": "<键-列表>", "id": 读取操作}` | 从该列表中移除具有指定标识符的记录。 |

**步骤操作的是哪条记录。** 当 `do` 或 `ask` 指定按记录重复的角色时，步骤操作发出事件的那个部件所对应的记录。只有来自该角色的部件事件才能确定记录。需要对单条记录执行操作的规则应监听该角色；其他触发条件没有对应记录，规则会停止，日志中会报告清单错误。

**步骤被拒绝。** 如果步骤调用的动作未在部件中声明，结果为 `refused`，原因为 `no-action`，并记录错误。另外还有三种 `unavailable` 拒绝原因：`part-refused` 表示角色的部件被拒绝，`not-present` 表示角色当前不存在，`port-not-connected` 表示没有连接部件的端口。

**步骤可以启动部件。** 当步骤访问尚未启动的部件时，会先启动它再发送请求。如果部件没有声明默认值，首次写入键的是 `null`，而非空字符串。

**步骤的种类有明确限制。** 第 5 项检查会拒绝表格以外的步骤。只有测试环境证明某项行为无法通过部件、派生键或读取操作实现时，才会在新标准版本中加入新步骤。循环、计算、访问服务等其他逻辑应写在部件的 `behaviour.js` 中，通过动作供规则调用。

## 何时执行备选分支

只有处于等待中的步骤收到 `conflict`、`refused` 或 `unavailable` 时，才会执行 `otherwise` 分支。因 `if` 而跳过的规则，或因 `check` 失败而中止的规则，不会继续执行。无论用户作何选择，`ask` 步骤都会返回 `applied`，后续规则可读取 `answer.accepted`。

## 备选分支读取的内容

即使在 `otherwise` 中，`from` 读取的仍是触发规则的事件，而非宿主响应。要读取导致规则结束的结果，请使用 `{"outcome": …}`：

| 读取表达式 | 作用 |
|:---|:---|
| `{"outcome": "answer"}` | 等待步骤返回的结果：`conflict`、`refused` 或 `unavailable`。 |
| `{"outcome": "reason"}` | 宿主提供的代码。`timeout` 超时后为 `timeout`，`drop` 后为 `busy`；如果宿主没有提供代码，则为 `""`。 |
| `{"outcome": "message"}` | 宿主提供的文案；没有提供时为 `""`。 |

```json
"otherwise": [
  {"do": "toast.show", "with": {"code": {"outcome": "reason"}, "text": {"outcome": "message"}, "tone": {"value": "error"}}},
  {"check": {"left": {"outcome": "answer"}, "op": "eq", "right": {"value": "conflict"}}},
  {"do": "source.refresh"}
]
```

- 在 `otherwise` 以外没有可读取的执行结果，因此第 5 项检查会拒绝这种读取。
- 返回 `cancelled` 的步骤不会触发备选分支，因此该分支永远不会读到 `cancelled`。需要响应停止操作的规则应监听部件发出的事实事件 `cancelled`。
- 在提供这种读取方式之前，测试环境中的 AI 曾尝试通过 `from` 从不携带任何字段的 `trash.press` 事件中读取宿主的 `reason` 和 `message`。

## 读取：值的来源

| 读取表达式 | 值的来源 |
|:---|:---|
| `{"from": "<字段>"}` | 事件携带的字段。 |
| `{"key": "<键>"}` | 组合组件的数据键；点分路径可读取对象键中的字段，例如 `answer.accepted`。 |
| `{"value": …}` | 具有相应类型的常量。 |
| `{"entry": "<字段>"}` | 发出事件的部件所对应记录的字段（针对按记录重复的角色）。 |
| `{"new": "id"}` | 为新记录生成标识符：在页面内唯一，不使用计数器；写入后保持稳定。 |
| `{"object": {"<字段>": 读取操作, …}}` | 由读取结果组成的对象，用作请求、发送或派生键的内容。 |
| `{"sum": [读取操作, …]}`, `{"difference": [读取操作, 读取操作]}`, `{"product": [读取操作, …]}` | 和、差或积；未设置的值或 `null` 得到 `null`。 |
| `{"count": 读取操作}` | 列表中的记录数。 |
| `{"choose": 条件, "then": 读取操作, "else": 读取操作}` | 根据条件从两项读取操作中选择一项。 |
| `{"outcome": "<字段>"}` | 导致规则终止的等待步骤结果：`answer`、`reason` 或 `message`。仅可在 `otherwise` 中读取。 |

任何需要读取布尔值的位置都可使用条件。

## 条件

条件写作 `{"left": 读取操作, "op": 运算符, "right": 读取操作}`。

| 运算符 | 也就是说 | 是否需要 `right` |
|:---|:---|:---|
| `eq`, `ne` | 等于、不等于 | 是 |
| `gt`, `lt` | 大于、小于 | 是 |
| `has` | 包含 | 是 |
| `filled`, `empty` | 非空、为空 | 无 |
| `yes`, `no` | 是、否 | 无 |

`{"all": [条件, …]}` 要求所有条件成立，`{"any": [条件, …]}` 要求至少一个条件成立。`if` 可跳过整条规则，`check` 可在执行过程中结束规则。

读取操作和条件与步骤一样都有固定的允许列表，不支持任意表达式、函数或字符串拼接。文案应从词典读取。

## 规则传递键名而非界面文案

如果部件需要因规则而显示待确认的动作、数量或失败原因，规则应传入代码和数量，例如 `{"code": {"from": "reason"}, "count": {"key": "total"}}`。部件从自身所属组合组件的词典中取出文案，并根据数量选择复数形式，详见[在规则中按键名查找文案](/zh-hans/guide/smart-components/language/#在规则中按键名查找文案)。代码是 kebab-case 标识符，例如 `delete-failed`、`count-changed`。如果规则的常量值包含面向用户的文案，检查会报告问题。组合组件的文案优先于宿主的 `message`；只有找不到消息键的文案时才显示宿主提供的文字。

## 规则的执行过程

1. **一个执行轮次**包括一个事件和所有监听它的规则，规则按列表顺序执行，每条规则内的步骤也依次执行。
2. **写入先暂存。** 一个轮次内的数据键写入通常在轮次结束时一起应用，绑定随后将新值传递给部件，并通过 `values` 对外发出。同一轮次读取时，已暂存但尚未提交的值优先于旧值。
   - **会等待的步骤先提交本轮次中已暂存的写入**，使绑定立即传递这些值。其余写入在轮次结束时提交。这样，聊天界面在等待响应期间就会显示“停止”按钮。
   - **`add` 在提交时执行加法**，而不是在步骤开始时计算。这样，即便同一规则有两个并发调用且都使用 `parallel`，各自的增量也不会丢失；在同一轮次内，`add` 会叠加在已暂存的值上。
3. **等待。** 访问宿主的步骤（例如从数据源读取或保存）会等待 `applied`、`conflict`、`refused` 或 `unavailable` 响应。
   - 只有结果为 `applied` 时，规则才继续执行。
   - `conflict`、`refused` 或 `unavailable` 会终止规则的正常步骤并执行 `otherwise`，同时将宿主的 `message` 写入日志。
   - `cancelled` 表示用户停止、新的执行取代旧执行，或实例作用域已经结束。此时直接终止步骤，不执行 `otherwise`。日志将其记录为一次操作，而非故障。
   - 发起数据流的动作在流成功启动时返回，无需等到流结束。
   - 数据源自身发出的事实事件（`saved`、`deleted`）开始新的执行轮次。
4. **默认采用悲观更新。** 数据在 `applied` 之后才改变。
   - 如果规则结束时没有提交任何写入，返回使规则结束的那个结果，而非 `applied`。
5. **循环防护。** 同一原因不会触发同一规则两次。每个执行轮次携带一条因果链，记录触发它的规则。链的深度上限为 32，达到上限会停止传递并记入错误日志。每次使用 `emit` 将部件事件传出组合组件都会增加一环，因此事件最多跨越 32 个边界；截断记录注明最深层实例。相等的值不会重复写入，跨层绑定的循环在构建时即被拒绝。
6. **异步响应保留起因。** 数据源的响应会开始新的执行轮次，并继承发起请求的轮次的因果链，使循环防护跨越等待过程仍然有效。端口主动推送、并非来自请求的数据则从空因果链开始。

:::diagram {engine=mermaid title="访问宿主的步骤会等待响应：applied 时继续，遭拒绝时执行 otherwise，取消时不再执行后续步骤"}
sequenceDiagram
    participant trash as 删除按钮
    participant asm as 组合组件
    participant src as 数据源
    participant host as 宿主
    trash->>asm: trash.press 事件
    asm->>src: do source.delete
    src->>host: 请求
    host-->>src: 响应
    alt applied
        src-->>asm: applied
        asm->>asm: 后续步骤
    else conflict、refused 或 unavailable
        src-->>asm: 拒绝并给出原因
        asm->>asm: 进入 otherwise 分支并写入日志
    else cancelled
        src-->>asm: 已取消
        asm->>asm: 停止执行步骤，不执行 otherwise
    end
:::

## 并发执行

当一个轮次处于等待状态时，新事件可以开始新的轮次，同一规则也可能被再次触发。例如，第一条消息仍在发送时就发起第二次发送。规则或部件动作可声明如何处理这类重叠调用，两处使用具有相同字段的配置：

```json
{"id": "r-send", "on": "composer.submit", "concurrency": "drop", "timeout": 30000,
 "steps": [{"do": "source.submit", "with": {"values": {"key": "draft"}}}]}
```

| `concurrency` | 先前的执行仍在等待时，新调用的处理方式 |
|:---|:---|
| `parallel`（默认） | 也开始执行。 |
| `queue` | 等待先前的执行结束，调用顺序保持不变。 |
| `drop` | 忽略新调用；对可拒绝请求，给出原因 `busy`。 |
| `latest` | 取代先前的执行。先前等待中的步骤返回 `cancelled`，相应的请求被中止。 |

- **修改操作绝不能使用 `latest`。** 中止请求时，宿主可能已经应用了修改。等待修改结果的规则（`save`、`delete`、`submit` 等词汇表中的修改动词）以及执行修改的动作应使用 `parallel`、`queue` 或 `drop`。第 5 项检查会拒绝这里使用 `latest`。
- **每次修改都携带身份信息：**记录的 `revision` 及 `client-key`。键由数据源生成，规则不生成。使用同一键重试，表示重试同一次修改。
- **`timeout`** 以毫秒为单位。等待超过时限的步骤返回 `unavailable`，原因为 `timeout`，相应的请求被中止。
- **`retry`** 的配置为 `{"times": n, "delay": 毫秒}`：读取在 `unavailable` 时可以重试；只有修改携带 `client-key` 且沿用原版本号时，才能重试。`refused` 和 `conflict` 永不重试。
- 每次请求、每个数据流及每次等待都属于实例作用域。因此，`latest`、`timeout` 和移除实例都会中止相关工作。
- 如果同一总线上的某个轮次正在等待，日志会记录此时启动的每个新轮次以及并发配置如何处理它。

数据源只应用最新响应，其读取请求使用 `latest`。

## 可等待的事件

带有 `"waits": true` 的事件是部件一侧的等待契约。部件先发出事件，为记录中的指定字段标记 `write: pending`，随后通过自身的 `settle {id, answer, record}` 动作等待结果。如果结果不是 `applied`，部件将显示宿主持有的记录并标记 `write: failed`。表格单元格中的写入采用这一模型，详见[记录、行与节点](/zh-hans/guide/smart-components/entries/)。等待用户对 `ask` 的回答也采用相同机制，并保留因果链。

## 乐观更新的键与多处修改

- 数据键可声明 `"optimistic": true`：立即显示修改并保存快照。如果宿主拒绝修改，则恢复快照，并对记录标记 `write: failed`。
- 如果多项修改必须同时成功，应在宿主端通过**一次**保存原子地完成。界面不会将多个独立请求合并成事务。

## 示例解析

**打开记录并通知父组件。**

```json
{"id": "r-open", "on": "list.open",
 "steps": [{"set": "chosen", "to": {"from": "id"}},
           {"emit": "open", "with": {"id": {"from": "id"}}}]}
```

列表报告 `open {id}` 后，规则将标识符写入 `chosen`，并对外发出组合组件自身的 `open` 事件，携带相同的标识符。与 `chosen` 绑定的组合组件值 `selected` 会在本轮次结束时更新。

**确认后删除。**

```json
{"id": "r-trash", "on": "trash.press", "concurrency": "drop",
 "if": {"left": {"key": "chosen"}, "op": "filled"},
 "steps": [
   {"ask": "confirm.open", "answer": "answer"},
   {"check": {"left": {"key": "answer.accepted"}, "op": "yes"}},
   {"do": "source.delete", "with": {"ids": {"key": "chosen"}}},
   {"reset": "chosen"}
 ],
 "otherwise": [{"do": "toast.show", "with": {"code": {"outcome": "reason"}}}]}
```

没有选中记录时跳过规则。否则先打开确认框。如果用户没有确认，`check` 会结束规则，不进入备选分支。如果宿主返回 `conflict`、`refused` 或 `unavailable`，则跳过 `reset` 并执行备选分支：通知根据宿主提供的原因代码显示文案。删除尚未完成时再次点击会被忽略。

**阻止关闭含未保存更改的面板。**

```json
{"id": "r-keep-open", "on": "panel.close",
 "if": {"left": {"from": "unsaved"}, "op": "yes"},
 "steps": [{"refuse": {"reason": {"value": "unsaved"}}}]}
```

面板发出可拒绝的请求 `close`；带有 `refuse` 的规则立即执行，面板动作返回 `refused`。

**在表单中添加和移除联系人。**

```json
[{"id": "r-add-contact", "on": "add.press",
  "steps": [{"append": "contacts", "item": {"object": {"id": {"new": "id"}, "name": {"value": ""}}}}]},
 {"id": "r-drop-contact", "on": "contact.detach",
  "steps": [{"remove": "contacts", "id": {"entry": "id"}}]}]
```

第一条规则添加一条带新标识符的空联系人记录。使用 `each` 的 `contact` 角色立即为它建立一行。第二条规则监听任一行发出的 `detach`，只删除发出事件的那一行对应的记录。

**按外部请求刷新并统计刷新次数。**

```json
{"id": "r-refresh", "on": "outside.refresh",
 "steps": [{"do": "source.refresh"}, {"add": "refreshed", "by": {"value": 1}}]}
```

**新查询时返回第一页。**

```json
{"id": "r-first-page", "on": "data.query", "steps": [{"do": "pagination.go-to-page", "with": {"page": {"value": 1}}}]}
```

新请求本身不会改变页码；将页码重置为首页的是规则。

## Studio 中的规则

在 Studio 中，一条规则显示为两个端点及一条连线：输出端位于发出所监听事件的部件上，输入端位于第一步请求执行动作的部件上。修改一条规则不会影响其他规则。端点与连线只是可视化表示，保存的是有序列表；同一事件的各条规则按列表顺序执行。

## 另请参阅

- [组合组件](/zh-hans/guide/smart-components/assemblies/)介绍规则读写的数据键、派生键、角色和绑定。
- [服务器数据](/zh-hans/guide/smart-components/data/)介绍宿主响应和数据流的生命周期。
- [对话框与面板](/zh-hans/guide/smart-components/layers/)介绍 `ask` 步骤及用户回答。
- [检查](/zh-hans/guide/smart-components/quality/)介绍如何在调试日志中查看执行轮次。
