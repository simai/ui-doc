---
title: "服务器数据"
description: "Smart 组件如何获取并更新宿主数据：端口和生成的适配器、组合组件内的端口、声明在元素中的端口、首次响应和静默重验证、无请求的数据、数据源及页面、通过 data-sf-source 获取页面数据、宿主响应与取消、七种数据状态、变更与版本、数据流及约数记录「~N」。"
---

# 服务器数据

数据来自运行组件的宿主应用，可以是 Larena、Bitrix 解决方案或聊天应用。组件使用共享词汇中的动词表达请求，由生成的适配器与宿主端口通信。本页介绍端口、数据源、宿主响应、数据状态、变更和数据流。

## 端口

与宿主通信的组件声明其端口：

```json
"port": {"id": "simai.dataview-port", "version": "1.14",
         "contract": "contracts/ports/simai.dataview-port/1.14.0/port.json"}
```

- 该智能组件的操作称为词典中的动词：`refresh`, `save`, `delete`, `load-more`。
- 构建为每个端口生成一个适配器。该适配器将动词及其内容转换为端口意图（`sequence`，对象 `query`，`revisions` 按码，`action_id`），并将端口响应转换为字典响应。
- 智能组件永远不会收集请求到端口的内容。
- 页面将端口传递给基础操作 `connect-port {port}`。每个智能组件都有此操作：方法 `connectPort(port)`；端口存储在实例上。

```js
const orders = document.querySelector('#orders');
orders.connectPort({ port: window.app.dataViewPort });
```

### 组合组件中的端口

`connect-port` 组合组件处理运行时，而非规则。组合组件保存端口并将其传递给每个部件，无论深度如何，其清单声明了具有该 `id` 的端口——以及后续添加的部件：每个记录的角色、返回的部件（按 `if`）、在打开时启动的部件。

- 页面为每个端口仅传递一次——给上层组合组件。
- 未传递端口的部件负责`unavailable`，原因为`port-not-connected`。
- 端口规则不携带：读取规则——数据。

在管理界面的测试环境上，有四个部件，每个部件带有端口，位于组合组件内的一个或两个层级；否则，页面将需要手动为每个部件传递其端口。

端口的意图不会被重命名：这是一些与服务器端代码的版本化协议，重命名将构成端口的新更主版本。

### 在元素上声明的端口

从端口获取数据的列表仅在接收到其代码时才向宿主请求。在冷页中，此过程耗时几秒钟，端口响应随后返回。如果页面已知列表的首次请求，它将直接在元素中声明端口——作为其内部的JSON孤岛：

```html
<sf-view id="list" aria-label="目录">
  <script type="application/json" data-sf-port>{
    "port": "simai.dataview-port",
    "version": "1.12.0",
    "url": "/admin/catalog/port",
    "capabilities": ["row-actions", "count-on-request"],
    "first": {"intent": "query.change",
              "payload": {"query": {"filters": {}, "search": "", "sort": [], "page": 1, "per_page": 20}}}
  }</script>
  …元素的初始视图…
</sf-view>
```

| 字段 | 用途 |
|:---|:---|
| `port` | 端口码；必填 |
| `version` | 端口版本；元素不接受的版本，将其拒收 |
| `url` | 端口地址在标准线缆上的地址：`POST {intent, payload, page}`，同一来源，带 cookie，响应为 JSON。无 `url` 时，端口从页面端口注册表获取。 |
| `capabilities` | 端口的功能；组件在收到响应前已绘制，因此其首次绘制为最终状态 |
| `first` | `{intent, payload}`：元素将首先发出的调用，不包含 `sequence` 和 `reason`；`body`：请求体保持原样，用于其产品导线 |
| `connect` | `false`: 核心仅开始调用，端口连接自身页面适配器 |
| `csrf` | `"meta:<名称>"`: 内容 `<meta name="<名称>">` 被移入标题 `X-CSRF-TOKEN` |

核心（`SF.EarlyPort`）的作用：

1. **发送第一个调用，一旦执行即触发**：不晚于 DOMContentLoaded，早于任何组件代码。后续添加的元素，由加载器在发现时读取。
2. **智能组件自动连接端口。** 当组件确定后，核心会通过同一任务中的动作 `connect-port` 将端口传递给该组件。无需编写页面代码；页面自行连接的端口，核心不会进行任何操作。
3. **一次性返回早期响应。** 首次调用该意图的元素将获得早期响应，仅当端口码、版本、意图和请求内容（按字母顺序排列，不含 `sequence` 和 `reason`）匹配，且调用发起时间早于 10 秒，且页面未从“后退-前进”缓存中恢复时成立。否则，元素仅会查询端口，后续的早期调用将被终止。失败的早期调用将被重试，且永不被视为元素故障。
4. **首先加载该元素：** 加载器要求其规则、内部部件及其关联关系，且优先于其他内容，而基础部分则以独立批次进行定义。

岛屿保持原位：组件从其中读取能力及首个请求。错误的岛屿（非JSON，无`port`，`url`，或非字符串）仅在控制台发出警告——组件等待页面连接的端口。

**页面未匹配。** 第一个请求正是触发列表的请求：页面大小、其行中的打印页数、排序和过滤条件，这些是服务器为用户保存的。仅浏览器知晓的偏好（页面大小在 `localStorage`）无法打印——因此 `first` 不会声明。不匹配仅多一个请求，且永远不会返回他人的行。在测试环境上，行的出现时间比正常情况早 0.3–0.7 秒，在 fast-4G 配置下，处理器速度降低四倍——仅通过一次对宿主的请求实现。

带线产品留自有适配器：岛屿含 `"connect": false`（及 `first.body`，`"csrf"`），核心仅开始调用，而适配器在请求前询问早期响应：

```js
SF.EarlyPort.register('simai.dataview-port', adapter); // 如果这个独立区域没有 url 则从此处获取端口

const early = SF.EarlyPort.take({port, version, url, intent, payload});
const answer = (early && await early) || await post(intent, payload);
```

详细信息供开发者参考：`docs/developer/early-port.md` 在 simai/ui-source。

### 首次响应与后台重新验证

页面可打印列表中的第一个回答一起带HTML——岛`first-answer`在`sf-view`中以端口响应形式呈现——且列表在端口之前仍可工作。那么：

- 端口的特性在响应前已知——来自声明的端口或来自 `capabilities` 旁的 `first-answer`。首次渲染为最终状态：无需重新检查，面板和行均不会被重新绘制；
- **重复检查询问的是页面打印的请求**，而非回答中的反映；
- **同样的回答不会产生任何变化：** 相同的版本（没有版本则为相同的记录，数量和列保持不变）不会影响 DOM；
- 另一个答案仅更新变更的记录`id`，每帧一次——不删除和重绘块，也不在它们之间使用骨架；
- **搜索或过滤保持记录块的高度**，直到等待响应：先前的记录被静音，`aria-busy`，然后内容在单帧内更改。

打印的第一个响应需等待服务器时间至页面首字节（+0.4 秒，请求时延 400 毫秒）。当服务器无响应时，相同行内容由指定端口提前提供。在 Larena 存储页面的重检过程中，页面布局偏移从 0.13 提升至 0.32；静默重检可消除该偏移。

无请求数据。端口可自主发送数据：响应增长、新消息、长任务进度。适配器将其传递给持有该端口的组件。组件写入自身值，并通过事件事实流（见下文）报告已发送事件，而非`change`：`change`用于报告人类操作。每次此类发送均以空原因链启动。

## 数据源

组合组件通过承担 `source` 角色的部件获取数据（示例使用 `sf-source`，发行包中并没有这个标签）。它读取 `collection`、`query`、`filters`、`sort`、`page` 和 `page-size`，通过端口向宿主请求数据，仅应用最新的响应（其读取请求使用 `concurrency: latest`），并计算数据状态。对于未经请求就到达的更新和数据流，它通过事实事件报告。

| 源值 | 组合组件键 | 含义 |
|:---|:---|:---|
| `items` | `items` | 记录 |
| `total` | `total` | 记录数量；`null`：尚未计算 |
| `total-exact` | `total-exact` | `false`，如果 `total` 近似 |
| `has-more` | `has-more` | 还有记录；正在计算，宿主未发送 |
| `state` | `state` | 数据状态 |
| `message`, `reason` | `message`, `reason` | 宿主的短语及其代码在除 `applied` 外的所有响应中 |

- `page`：页面编号从 1 开始，`page-size`：每页记录数，两个数字由 `sf-pagination` 提供；分页导航通过读取记录键 `cursor` 实现。
- `sort`：列表 `[{key, direction}]`，首个为主列，其由数据视图端口返回。
- 新请求不会移动页面：它会将其返回到第一页面。

无副作用的智能组件 `network` 不会进入网络：数据仅通过源或宿主端口到达。

## 页面数据：`data-sf-source`

列表和搜索可以自行获取数据，无需在页面上编写代码：`data-sf-source` 属性指定服务器上的数据源，组件以 SIMAI Framework 数据格式（`sf.data` 1.0）读取它。支持此功能的有 [`sf-list`](/zh-hans/smart/content/list/)、[`sf-list-feed`](/zh-hans/smart/content/list-feed/)、[`sf-pagination`](/zh-hans/smart/navigation/pagination/)、[`sf-tree`](/zh-hans/smart/navigation/tree/)、[`sf-menu`](/zh-hans/smart/navigation/menu/)、[`sf-gallery`](/zh-hans/smart/content/gallery/) 和 [`sf-search`](/zh-hans/smart/composite/search/)。

```html
<meta name="sf-data-endpoint" content="/data">

<sf-list id="orders" label="订单" data-sf-source="orders"></sf-list>
<sf-pagination data-sf-for="orders" page-size="20"></sf-pagination>
```

- **服务器地址**：元素的 `data-sf-endpoint` 属性，否则取页面的 `<meta name="sf-data-endpoint">`。请求以 `POST` 发送到该地址。
- **数据代码仅在有该属性时加载。** 没有 `data-sf-source` 的页面不会下载它，渲染方式不变；通过属性和方法传入的数据照常工作。

### 页面中的第一批数据

服务器可以将第一个响应直接输出到元素中，形式为数据岛 `<script type="application/json" data-sf-data>`。其中包含请求、请求键 `request_key`、响应和数据源描述。组件只读取一次数据岛，用它代替具有相同键的第一个请求，不发送任何请求。数据岛只作为 JSON 读取，绝不会执行；组件只读取自己的数据岛——位于自身内部，或由其 `data-sf-data` 指定 id 的那个。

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

`request_key` 由服务器按格式规则计算；如果列表首次读取的键不同，它不会使用数据岛，而是向服务器请求。

### 哪个字段显示什么

数据源的记录按角色变为行、菜单项、树节点或图块：`title` 为名称，`link` 为地址，`image` 为图片，以及 `caption`、`icon`、`badge`、`description`。

- 角色由数据源在其视图中设置（`view.title_field`、`view.columns[].role`）。
- 没有视图时，第一个 `url` 类型字段作为地址，第一个 `file` 类型字段作为图片，第一个 `string` 类型字段作为名称。
- 页面可以通过属性 `data-sf-fields="title:name link:url image:photo"` 覆盖任意角色。指向架构中不存在字段的角色会被跳过。

### 列表旁的分页

带 `data-sf-for="<id>"` 的 `sf-pagination` 跟随具有该 id 的元素的数据源：显示其页面，翻页、“显示更多”和更改每页条数都读取同一数据源。此类列表的首次读取即为分页的页面：使用分页的 `page-size` 和当前页。新的查询会让分页回到第一页。具有自己 `data-sf-source` 的元素不读取 `data-sf-for` 属性。

### 首次读取的状态

| 数据源情况 | 显示内容 |
|:---|:---|
| 第一页正在加载 | 在空状态的位置显示加载标志：`sf-list` 为行骨架屏，信息流、菜单、树和图库为带加载指示器的一行；组件带 `aria-busy` |
| 响应中没有记录 | 普通的[空状态](#空状态)，而不是错误 |
| 数据源不可用（`unavailable`、网络故障） | 错误“无法加载……”及“重试”按钮 |
| 无访问权限（`forbidden`） | “无访问权限”，不提供重试 |
| 其他拒绝 | 服务器返回的文字，不提供重试 |
| 记录已显示后发生故障 | 记录保留，不显示新内容 |

“重试”会再次显示加载状态并读取同一请求。组件通过事件 `<tag>-retry` 报告点击；有 `data-sf-source` 数据源时由其自行重新读取，没有时由宿主重复请求。取消该事件会保留错误。

没有数据源时也可使用这些状态：宿主通过 `loading` 设置开启加载，通过方法 `loadFailed({kind, text})` 显示错误，其中 `kind` 为 `error`（带“重试”）、`no-access` 或 `refused`（显示 `text` 文字）。后续数据（`setItems`、`items`）会清除错误。

没有页面数据时 `sf-pagination` 不渲染：它不知道页数，猜测会显示并不存在的页面。如果它跟随另一个元素，错误和“重试”由该元素显示。

### 从数据源搜索

如果页面没有连接自己的端口，带 `data-sf-source` 的 `sf-search` 会自行从数据源获取结果：

- 输入的词以 `query.search` 发送，迟到的响应会被丢弃；
- 记录按相同角色变为结果：`title`、`link`、`image`、`caption`（路径）、`description`（文本片段）、`icon`、`badge`；
- 结果类型取自 `kind` 角色的字段（`data-sf-fields="kind:type"` 或数据源视图中的角色），否则取 `string` 或 `enum` 类型的 `kind` 字段；
- 如果数据源表示还有更多记录，“全部结果”行会链接到地址 `data-sf-more` 并附带查询 `q=`；
- 只有数据源支持 `aggregate`，且页面通过 `data-sf-scope-field` 属性指定分组字段时，才会出现分组筛选；
- 如果数据源支持 `settings`，最近的查询保存在数据源的个人设置中（`search_recent`）；否则保存在与内置搜索源相同的位置。

从数据源搜索不提供热门查询、拼写纠正、预览和命令：这些需要自己的搜索端口（[自定义结果来源](/zh-hans/smart/composite/search/#自定义结果来源)）。

## 宿主响应

对每个请求，宿主将返回四种响应之一：

| 回答 | 也就是说 | 在 Larena 通过 HTTP |
|:---|:---|:---|
| `applied` | 已完成 | 200 |
| `conflict` | 记录已更新；这是当前版本 | 409 |
| `refused` | 不可：无权限或数据错误；带原因 | 422 |
| `unavailable` | 宿主未响应或无此功能 | 其余，例如 503 |

宿主状态不发送：它会响应，而源端将响应转换为状态。原因在比较中不区分 `-` 和 `_`：`access-denied` 和 `access_denied` 是同一原因，因为基准宿主和 Larena 对其的表述不同。

第五个结果记录了主动等待的一方，宿主并未发送：

- **`cancelled`**：有人等待停止，其被更新的启动或实例从页面移除。这是操作行为，而非错误：否则分支不执行，列表状态不变。
- 等待侧写出两条原因：`busy`：在 `refused`，当规则 `drop` 拒绝了请求，而此前启动仍在进行中；`timeout`：在 `unavailable`，当等待超出了其 `timeout`。

## 七种数据状态

`idle`, `loading`, `ready`, `empty`, `error`, `refused`, `unavailable`：数据状态始终为七种之一，组件单独显示每种。

| 宿主响应 | 状态 |
|:---|:---|
| `applied` 与记录 | `ready` |
| `applied` 无记录 | `empty` |
| `refused` 由于访问原因（无原因，`forbidden`，`access_denied`，`scope_denied`，`*_access_denied`，`*_scope_denied`） | `refused` |
| `refused` 任何其他原因（`query_invalid`，`sort_invalid`，`settings_invalid`，`view_unknown` 等） | `error` 从 `message` 宿主；工具面板和请求保持不变 |
| `unavailable` (`collection_unavailable`, `capability-not-provided`) | `unavailable` |
| 网络故障，HTTP 5xx | `error` |

:::diagram {engine=mermaid title="七种数据状态：宿主响应后从 loading 转到五种结果之一，新请求或重试时重新进入 loading"}
flowchart LR
    idle(["idle"]) -- "请求" --> loading(["loading"])
    loading --> ready(["ready：有记录"])
    loading --> empty(["empty：没有记录"])
    loading --> refused(["refused：没有访问权限"])
    loading --> error(["error：错误或故障"])
    loading --> unavailable(["unavailable：宿主未响应"])
:::

- `idle`：尚未询问，`loading`：等待回复。
- «正在加载更多»：不是状态：这是 `has-more` 与持续的 `load-more`。
- 在打开的对话的侧边栏和消息输入框 `refused` 中（访问已撤销）还会清除草稿和未发送记录。

### 空状态

当响应返回且无内容可展示时，数据组件显示[空状态](/zh-hans/smart/feedback/empty-state/)——所有组件中均为同一个区块 `<sf-empty-state>`。请求进行中显示骨架屏，响应返回后显示数据或空状态；骨架屏不会留在空响应位置。组件自行决定原因：它知道宿主的响应以及搜索和过滤功能是否启用，因此应用无需额外设置。

| 数据状态 | 原因 (`kind`) | 动作 |
|:---|:---|:---|
| `refused` | `no-access` | — |
| `error`, `unavailable` | `error` | «重复»：同一请求再次执行 |
| `empty`, 包含搜索或筛选 | `nothing-found` | «清除搜索»、「重置过滤器」或「清除搜索和过滤器」——根据所选内容 |
| `empty`, 无搜索和过滤功能 | `no-data` | «创建»，如果应用允许创建 |

- **完整形式**：图标、标题、说明和操作：用于表格、面板及整个页面；尺寸应与宿主一致。标题为真正的三级标题；其他级别对应 `heading-level`。
- **紧凑形式**（`layout="inline"` 或 `size="1/3"`）—— 高度为一行、控件大小为 1/2、无标题且最多一个操作链接——用于菜单、下拉列表和搜索。在列表内（`listbox`、`menu`）将其置于列表元素之外，以使箭头跳过该元素。
- 默认文字（页面语言）：「暂无内容」、「未找到内容」、「无访问权限」、「加载失败」。
- “未找到内容”和错误以礼貌的方式通知屏幕阅读器，而操作后错误则立即通知（`role="alert"`）。声明自身状态的组件将空状态设为 `live="off"`。

## 变更与冲突

变更同样会收到响应，而非状态：`applied`，`conflict`，`refused` 或 `unavailable`。

**变更**：是修改宿主数据的动词：`save`, `delete`, `create`, `rename`, `archive`, `restore`, `move`, `apply`, `submit`, `retry`, `attach`, `detach`, `answer`, `rate`, `read`。其他动词仅用于读取或就地操作。变更永远不会从 `concurrency: latest` 启动：中断的变更可能已在宿主上执行完毕。

- 每次变更都携带 `revision` 记录——用于对比和替换的版本。重复保存保持 **原始** 版本；批量变更携带 `revisions` 按代码。
- `client-key`：永久变更键：相同键重复操作——相同变更。键作用于源，而非规则。
- 每条记录一个版本。记录的各个部分划分其版本：`group.load` 对应整个记录的版本，`group.save` 与之进行比较，而该部分本身没有版本。保存操作基于较旧的版本由 `conflict` 与当前版本对比。集合 `view` 中的端口 `simai.property-view-port` 和 `sf-view-properties` 按此方式工作；宿主在无法实现 `group-load` 时，通过 `record.load` 每个版本仅服务一次，参见 [一个记录部分](/zh-hans/guide/smart-components/first-paint/#记录中的一个分区)。
- `conflict` 随当前版本而来。如果不存在（端口“数据视图 1.12”返回此情况），源将重新读取列表。
- 批量冲突携带 `conflicts [{id, current-revision}]`，而变更后的数量为 `current-total`。Larena 发送 `conflicts` 对象 `{id: revision}`；源端读取两种形式。
- 带有 `confirm_required` 的 `refused` 会携带 `confirm {summary, digest}`。在角色 `confirm` 响应后，使用 `confirm: <digest>` 重试变更；批量变更 `apply` 也遵循同样的规则。

## 两种响应形式

源端读取端口的两种响应形式：

```json
{"answer": "applied", "reason": null, "message": null,
 "data": {"records": [], "total": 1240, "total_exact": false, "has_next": true, "next_cursor": null}}
```

```json
{"answer": "conflict", "record": {"id": "42"}, "revision": "7", "errors": [], "reason": "stale", "message": "记录已更改"}
```

第一——属于数据展示端口，第二、平面的——属于属性查看端口。数据展示端口的请求携带 `sequence` 和对象 `query`；由适配器编写，而非组件。

## 数据流

增长响应（AI响应）、文件加载和长时间任务遵循同一方案。持有端口的智能组件通过事实通报流，并每个承载`id`条目：

| 事实 | 词条 | 含义 |
|:---|:---|:---|
| `begun {id}` | 开始 | 流程已启动；在条目 `growing` 中——是 |
| `chunk {id, …}` | 部件 | 收到部分：文本或 `done` 和 `total` 的加载或任务 |
| `completed {id}` | 完成 | 流完整结束 |
| `failed {id, reason, message}` | 未成功 | 流因错误而终止 |
| `cancelled {id}` | 已取消 | 流被人停止或实例区域结束 |

:::diagram {engine=mermaid title="数据流的生命周期：开始、接收分块，然后以完成、失败或取消三者之一定格"}
flowchart LR
    start(["begun"]) --> growing["正在写入：接收 chunk，growing 为真"]
    growing -- "completed" --> done["已完成"]
    growing -- "failed" --> failed["失败"]
    growing -- "cancelled" --> cancelled["已取消"]
:::

- 流的开始事实：`begun`：名称 `started` 被基值占用，该值来自“启动它的组合组件”部件。
- 流恰好终止一个事实 `completed`、`failed` 或 `cancelled`，且 `growing` 变为假。列表此时保持 `ready`，而增长的记录以 `aria-busy` 绘制。
- 触发流启动的动作（`submit`，`attach`）负责在流开始时响应，而非在流结束时响应。需要结束条件的规则监听 `completed`、`failed` 或 `cancelled`。
- `cancel {id}` 要求宿主停止输出。如果宿主不支持此功能，组件仅会停止等待：不再应用增长并终止流 `cancelled`。
- 每个部件通过代码更新记录条目。记录版本随每个部件增加，或列表声明 `changes: content`：参见 [记录：行和节点](/zh-hans/guide/smart-components/entries/#处理大量记录)。
- 每个发送的部件——一个步骤。

**聊天。** 聊天模块对助手回复的等待状态有明确说明。`stop {conversation, id?}` 表示「停止等待」：在 `applied` 之后，源不再显示回复增长，记录获得 `wait: stopped`，流结束于 `cancelled`。此时服务器仍可继续补充回复。停止自动撰写——由端口 `reply-cancel` 提供该功能，由 `cancel {id}` 请求。字段 `wait` 接受 `delayed`、`stopped`、`network` 或 `none`；`null` 被解读为 `none`。

## 近似数量“~N”

如果宿主估算出记录数量（`total-exact: false`），则显示的数字读作「~N」：「~1 240 条记录」。在数量仍为估算时，不会对过滤器下的所有记录执行操作：需要确切数量、已应用的过滤器以及 `bulk-under-filter`。

## 另请参阅

- [组合组件](/zh-hans/guide/smart-components/assemblies/)介绍数据源和列表如何通过数据键建立绑定。
- [规则](/zh-hans/guide/smart-components/rules/)：等待宿主响应，否则分支和同时启动。
- [名称和通用术语](/zh-hans/guide/smart-components/names/)：端口的动词及其意图。
