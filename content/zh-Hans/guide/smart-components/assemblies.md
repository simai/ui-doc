---
title: "组合组件"
description: "组合组件由部件组成。本页介绍数据的唯一写入方、派生键、角色与绑定、固定列表、部件的显示与隐藏、每条记录的角色、容器面板、布局、接口和边界、实例标识符与作用域、历史记录和默认连接点。"
---

# 组合组件

组合组件由其他组件构成，可以是一个界面、一张卡片或一个面板。它在内部由**部件**、**数据**和**规则**描述，对外则与单个部件一样公开四类接口成员。本页介绍数据、角色、绑定、布局、边界和实例作用域。规则另有专页说明。

项目通过manifest描述组合组件，并通过`SF.Assembly.define(manifest, {layouts, lang})`注册其调用；注册后，该组合组件标签在页面上作为普通组件工作。当前暂无提供组合组件的部件，因此页面示例为：交付中包含的标签示例`sf-record-list`、`sf-source`、`sf-search-field`、`sf-field-group`和`sf-contact-row`。

## 示例：带搜索的记录列表

```json
{
  "id": "smart.record-list",
  "tag": "sf-record-list",
  "version": "1.0.0",
  "kind": "assembly",
  "family": "list",
  "settings": {"collection": {"type": "string"}},
  "values": {
    "selected": {"type": "string", "value": "chosen"},
    "total": {"type": "number", "value": "total"}
  },
  "events": {"open": {"carries": {"id": "string"}}},
  "actions": {"refresh": {}},
  "keys": {
    "collection": {"type": "string", "writer": "parent"},
    "query": {"type": "string", "writer": "search"},
    "items": {"type": "list", "writer": "source"},
    "total": {"type": "number", "writer": "source", "nullable": true},
    "state": {"type": "state", "writer": "source"},
    "chosen": {"type": "string", "writer": "logic", "initial": ""}
  },
  "roles": {
    "search": {"part": "sf-search-field", "bind": {"values.query": "query"}},
    "source": {"part": "sf-source", "bind": {"settings.collection": "collection", "settings.query": "query",
                                             "values.items": "items", "values.total": "total", "values.state": "state"}},
    "list": {"part": "sf-view-table", "bind": {"settings.items": "items", "settings.state": "state"}}
  },
  "layouts": {"default": {"file": "layout.default.html"}},
  "rules": [
    {"id": "r-open", "on": "list.open",
     "steps": [{"set": "chosen", "to": {"from": "id"}}, {"emit": "open", "with": {"id": {"from": "id"}}}]},
    {"id": "r-refresh", "on": "outside.refresh", "steps": [{"do": "source.refresh"}]}
  ]
}
```

:::diagram {engine=mermaid title="记录列表组合组件：部件读写数据，规则响应事件"}
flowchart TB
    subgraph links["数据绑定：一个部件写入键，另一个部件读取键"]
        direction LR
        search["搜索"] --> query(["query"]) --> source["数据源"] --> items(["items"]) --> list["列表"]
    end
    subgraph moment["规则 r-open：打开记录时"]
        direction LR
        rule{{"set chosen — emit open"}} --> chosen(["chosen"])
        rule --> out["向外发出 open 事件"]
    end
    list -- "open 事件" --> rule
:::

用户在搜索框中输入文本 → 搜索发出 `query` → 源源接收到新请求并发出 `items` → 列表被重新绘制。这些由连接实现，无统一规则。仅在**特定时刻**需要规则：「当打开记录时——保存并通知外部」，「当外部请求更新时——请求源处理」。

在测试台上，完整集成了一个 ui-admin 多边形屏幕——包含菜单、页面标题、带搜索、过滤、排序、分页及保存视图的记录列表，以及带有懒加载分区的记录面板：三个组合组件通过验证且无错误，所有 35 个场景在浏览器中运行，未触发任何 JavaScript 代码。

## 数据：每个键只有一个写入方

组合组件声明键。每个键都有类型和**一个主人**——即编写该键的主体：

| 写入方 | 写入该键的主体 |
|:---|:---|
| 角色名称 | 该部件，通过其值的关联 |
| `parent` | 父级：键：是组合组件的一项设置 |
| `logic` | 组合组件规则；在Studio中称为「变量」 |
| `derived` | 无写入方：该键由其他键计算得出 |

- 主键拥有者 `logic` 必须具有 `initial` 的类型；其标签来自词表文件（`keys.<键>`），而非来自清单。
- 类型 `state` 存储七种数据状态之一：`idle`，`loading`，`ready`，`empty`，`error`，`refused`，`unavailable`。
- 未声明的键记录、非所有者记录以及非预期类型的记录被拒绝并进入日志。
- 每个组合组件实例都有其自身的键，因此两个组合组件中的相同名称不会相互冲突。

## 派生键

数据键可以根据其他键计算得出：

```json
"keys": {
  "kind":       {"type": "enum", "values": ["person", "company"], "writer": "choice"},
  "is-company": {"type": "boolean", "writer": "derived",
                 "from": {"left": {"key": "kind"}, "op": "eq", "right": {"value": "company"}}},
  "total":      {"type": "number", "writer": "derived",
                 "from": {"sum": [{"key": "subtotal"}, {"value": 300}]}},
  "request":    {"type": "object", "writer": "derived",
                 "from": {"object": {"query": {"key": "query"}, "page": {"key": "page"}}}}
}
```

- `from`：读取或由仅闭合规则列表组成的条件：`sum`、`object`、`choose`、`eq`、`all` 及其他，参见 [规则](/zh-hans/guide/smart-components/rules/#读取-值的来源)。不包含表达式、函数和循环。无法用它们表达的——是 `behaviour.js` 部件的可计算值或宿主的运行。
- 派生键无人书写：既非部件，亦非规则，更非父级。
- 它在落子记录应用后、连接关系生效前被计算，因此所有部件均看到一致的状态。相同结果不会被重复传递。
- 没有副作用。派生键之间的循环不经过检查。
- 两个规则，将同一事件的标志设置到 `true` 和 `false`，属于同一个派生键。

:::diagram {engine=mermaid title="联动表单：选择控件写入 kind，派生键 is-company 控制是否显示纳税人识别号字段"}
flowchart LR
    choice["选择：个人或企业"] --> kind(["kind"])
    kind --> derived{{"is-company：kind 等于 company"}}
    derived --> flag(["is-company"])
    flag -- "if" --> inn["纳税人识别号字段"]
:::

## 角色与绑定

**连接**：是一种状态，而非瞬间。它将部件的设置与键（部件读取）或部件的值与键（部件写入）进行关联。后置的部件立即获得当前值；相同值不会重复传递。

| 在 `bind` 的记录 | 方向 |
|:---|:---|
| `"settings.<设置>": "<键>"` | 数据键 → 部件设置 |
| `"values.<值>": "<键>"` | 部件值 → 键；部件成为键的拥有者 |

- 每条连接都会与部件的接口进行比对。
- 无法执行其角色连接的部件，不会出现该角色。
- 部件读写键值并执行规则请求。部件之间不相互调用，也不监听彼此事件。

角色有字段：

| 字段 | 用途 |
|:---|:---|
| `part` | 部件标签，支持主版本：`"sf-view-table@2"` |
| `accepts` | 部件应实现的接口：`"map-view@1"` |
| `bind` | 与键的绑定 |
| `settings` | 部件的固定设置 |
| `start` | 当部件启动时——参见 [第一帧与懒加载](/zh-hans/guide/smart-components/first-paint/) |
| `if`, `hidden` | 当部件被移除或隐藏时——参见下文 |
| `each` | 该角色对列表中的每条记录重复出现：参见下文 |

```json
"roles": {
  "inn":    {"part": "sf-input", "settings": {"name": "inn", "required": true}},
  "search": {"part": "sf-search-field", "bind": {"values.query": "query"}},
  "source": {"part": "sf-source", "bind": {"settings.query": {"key": "query", "debounce": 250}}},
  "map":    {"accepts": "acme-map-view@1", "part": "acme-map@1", "bind": {"settings.points": "points"}}
}
```

- **固定设置。** 角色可为部件赋予固定值：`"settings": {"name": "inn", "required": true}`。 每项均与部件接口进行匹配，作为关联。 人类语言中不存在固定设置的显式声明：它位于组合组件词库文件的`roles.<角色>.settings.<设置>`处，并以本部件语言形式被部件获取。 固定设置通过与键关联来绑定，该键持有数据：记录名称、宿主短语。
- **固定列表。** 选择项、固定集合标签页和表格列仅提供值和键：`"options": [{"value": "open"}, {"value": "won"}]`，`"columns": [{"key": "title"}]`。其词条位于词典文件中——参见 [固定列表词汇](/zh-hans/guide/smart-components/language/#固定选项列表的文案)。
- **连接延迟。** 连接可能等待：`{"key": "query", "debounce": 250}`。 键立即变更，部件通过 250 毫秒获取值且无新变更。 `debounce`：唯一的连接操作员。
- **部件的主版本。** `"part": "sf-view-table@2"` 固定所需的主版本。如果加载的部件主版本不符，则拒绝使用，并给出原因 `major-mismatch` 及两个版本号。详见[契约指纹](/zh-hans/guide/smart-components/folder/#契约指纹)。
- **多个值一起。** 需要多个值的部件，比使用来自不同所有者的多个键更便于阅读，推荐使用一个键-对象与一个所有者。
- **界面角色。** `"accepts": "<接口>@<主版本>"` 检查部件按 `implements`，即插槽内容。合作伙伴包中的部件仅通过此方式或经插槽进入组合组件——参见 [合作伙伴包和项目](/zh-hans/guide/smart-components/packages/)。

## 显示和隐藏部件

```json
"roles": {
  "inn":  {"part": "sf-input", "if": "is-company", "settings": {"name": "inn", "required": true}},
  "note": {"part": "sf-input-textarea", "hidden": "!has-note"}
}
```

| 字段 | 只要条件成立 | 适用场景 |
|:---|:---|:---|
| `if` | `false`: 部件从 DOM、表单值和表单验证中移除；实例保持其状态并随之返回，其角色规则不再执行 | 部件不属于该事项：个人的公司税号 |
| `hidden` | `true`: 部件保留在 DOM 中并带有属性 `hidden`，表单内的每个字段均被禁用——不会发送任何数据且不干扰发送 | 人可立即归还的部件 |

- `if` 和 `hidden` 称为逻辑键或其否定 `!<键>`。
- `if="<键>"` 组合组件的部件数等于 `if` 内每种角色的部件数。
- 仅通过样式隐藏的字段会发送人看不到的提交，且会发送空值。因此，通过 `if` 或 `hidden` 隐藏，而不是通过类。

## 为每条记录创建角色

```json
"roles": {
  "contact": {"part": "sf-contact-row", "each": "contacts",
              "bind": {"settings.name": "entry.name", "settings.phone": "entry.phone"}}
}
```

- `each` 指定键列表，其中各条目具有 `id`。布局写入 `<x-role name="contact">` 一次，而角色则按其顺序在每条记录中重复。
- 每个部件位于 `contact[<记录标识符>]`；其 `bind` 可读取 `entry.<字段>`。
- 部件按新列表的代码保存：留在列表中的记录条目保存元素、输入值和标识符；已移出列表的记录部件被移除，其区域结束。
- 规则监听 `contact.<事件>` 来自每条记录，而读取 `{"entry": "<字段>"}` 会读取发出事件的部件的记录。
- 步骤列表由 `append` 和 `remove` 或其编写部件进行更改。
- 每个条目重复槽位的内容，页面提供该内容；每个条目重复组合组件所拥有的部件。

### 在容器面板中放置部件

如果 `<x-role>` 角色的 `each` 位于部件-容器面板（具有 `role="tabpanel"`、`<details>`、`sf-accordion` 分区的组件）内部——则与记录一同重复显示整个面板，按记录顺序且带 `data-entry="<记录标识符>"`。该容器使用相同的条目列表，并显示所选记录对应的面板。

```html
<x-role name="tabs">
  <div role="tabpanel"><x-role name="section"></x-role></div>
</x-role>
```

```json
"tabs":    {"part": "sf-tabs", "bind": {"settings.items": "sections", "values.selected": "current"}},
"section": {"part": "sf-field-group", "each": "sections", "start": "opened", "bind": {"settings.group": "entry.id"}}
```

- 面板以一次布局编写；检查4查看其容器获取角色列表（`"settings.items": "<键来自 each>"`）。
- 容器关闭的面板获得 `hidden`，因此其中部件 `opened` 在打开其选项卡时启动。
- 测试环境的记录面板从宿主获取分区：一个选项卡和一个部件对应一个分区。

## 布局

布局：组合组件的 HTML 模板，使用 `<x-role>` 标签分配角色，并可显示键值。当切换布局时，部件会连同其状态一起迁移。`<x-role>` 每条记录重复 `each` 角色。

```html
<section class="flex flex-column gap-1">
  <header class="flex items-cross-center gap-1">
    <x-role name="search"></x-role>
    <span class="text-on-surface-variant">{{total}}</span>
  </header>
  <x-role name="list"></x-role>
  <x-role name="source"></x-role>
</section>
```

## 组合组件的接口

每个组合组件的界面部分获取方式如下：

| 构成部件 | 实现方式 | 组合组件中的实现 |
|:---|:---|:---|
| `settings` | 声明一个由 `parent` 负责写入的键 | 此键；规则可以响应 `outside.<设置>` |
| `values` | 在值中写 `"value": "<键>"` | 这个键仍然只有一个写入方 |
| `events` | 步骤 `emit` 在规则中 | — |
| `actions` | 声明操作 | 规则响应 `outside.<动作>` |

父组件将组合组件当作普通部件使用：关联其设置和值，响应其事件，请求其操作。内部细节，它无从知晓。

宿主页面端口仅传递一次——传递给顶层组合组件，内部部件由运行时传递，参见 [组合组件内的端口](/zh-hans/guide/smart-components/data/#组合组件中的端口)。

## 边界：显式公开成员

- 部件接口事件在组合组件上停止。仅外部传出步骤 `emit` 发送的内容。
- 页面的常规事件边界经过：`change`, `input`, `click`，以及组合组件内表单字段的事件——这些是 DOM 事件，而非界面事件。同时经过由 `"carries": "native"` 声明的界面事件。
- 未匹配任何规则的操作将进入日志，而非传递给上层。
- 页面仅显示组合组件的自身事件。

## 实例标识符

实例码：其 **角色路径**：

| 在哪里 | 标识符 |
|:---|:---|
| 在页面中使用组件 | `page/<id 宿主或 data-sf-role>` |
| 在组合组件内 | `<父组件代码>/<角色>` |
| 每个记录一个部件 | `<父组件代码>/<角色>[<记录标识符>]` |

- 生成模板（用于 `for`、`aria-controls`、`aria-labelledby`）的标识符由路径构成：每一段非字母字符序列被替换为 `-`，然后是 `--<本地名称>`。计数器绝不会作为标识符：在交换两个实例时编号会互换，而服务器标记无法重复这些编号。
- 顶层实例无 `id` 且无 `data-sf-role`：警告；它按文档顺序获得代码 `<标签>[<n>]`。
- 两个相同的路径——日志错误；第二个实例未启动。
- 实例通过DOM中最近的组合组件宿主查找父级，即使该宿主尚未定义，且其行为会等待父级启动完成。

## 组合组件向屏幕阅读器播报的内容

组合组件如同任何组件一样，在`accessibility`中声明了角色和名称。它所报告的值由`accessibility.announces`列出，其标题级别来自`heading-level`的设置。详情请参见页面[无障碍](/zh-hans/guide/smart-components/accessibility/)。

## 实例作用域

每个实例——部件、组合组件、每条记录的部件——有一个**区域**：中止信号（abort signal），运行时将其行为和组合组件提供。

- 实例启动的任何内容均绑定至作用域：页面及其他节点上的监听器、定时器、请求、线程、观察者、已注册的层。
- 区域在实例被移除时结束：从页面中取出且未重新放置在同一帧内，或其记录从角色中移出，或其组合组件被移除。所有关联关系立即取消。
- 等待区域结束的步骤对应 `cancelled`。已发送给宿主的变更不会回滚：其晚到的响应会被记录日志并丢弃。
- 部件因`if`脱离DOM，以及换行布局移动的部件，其区域得以保留。
- `behaviour.js` 获取区域并将其传递给所有启动项：

```js
// scope — 取消信号, 由运行时提供给实例的行为代码
window.addEventListener('resize', onResize, { signal: scope });
const answer = await fetch(url, { signal: scope });
```

测试36重复创建和移除实例100次，并认为仍存在。

## 统一的组合模型

运行时，组合组件为一个——组合组件。Recipe 和 Document，即组合组件的 Docara 和 Larena 文档，要么编译为组合组件——角色、标准类型键、关联和规则，要么保持为存储与发布格式。运行时，它们没有自己的领域、关联、事件和规则。

## 历史记录与保存

在工作模式下，总线仅保存当前状态；其历史记录是开发日志。键可启用：

| 旗帜 | 作用 |
|:---|:---|
| `"undoable": true` | 取消与重试历史 |
| `"persist": "url"` | 深度链接和“返回”按钮 |
| `"persist": "local"` | 人所记住的视图 |
| `"persist": "host"` | 存储应用程序设置的配置 |

- 仅保存顶层组合组件。嵌套组合组件的键保留在内存中，日志会记录此信息。
- **`undoable` 在此执行环境中被延迟：** 键可声明它，无需键也能运行，而定义会记录这一情况。
- **导线的 `persist: "host"` 位置目前尚无：** 既非 `url` 也非 `local` 的位置，存储于内存中，并在日志中发出警告。

## 默认连接点

部件可以声明默认连接点，以便自动绑定到词汇表中的键。声明格式与 `bind` 相同：

```json
"connects": {"settings.items": "items", "settings.state": "state"}
```

- 装配到组合组件时，部件将自动关联。
- 角色可以覆盖默认连接点。
- 默认连接点必须指定固定的键。运行时才选择的键不能用作默认连接点，因为构建时需要能够校验绑定。
- Studio 以灰色显示由默认连接点建立的绑定，并标注“自动”。用户可以打开并修改这些绑定。

## 另请参阅

- [规则](/zh-hans/guide/smart-components/rules/)：关键时刻、步骤和执行顺序。
- [服务器数据](/zh-hans/guide/smart-components/data/)：角色 `source` 及数据状态。
- [插槽](/zh-hans/guide/smart-components/slots/)：页面插入的部件。
