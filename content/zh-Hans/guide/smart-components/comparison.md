---
title: "与旧模型对照"
description: "对应表：SIMAI Framework 智能组件旧概念——SfBaseElement 类与 smart.manifest.json 配置文件——及其在智能组件标准中的位置。"
---

# 与旧模型对照

采用现行标准之前，SIMAI Framework 的智能组件是基于 `SfBaseElement` 的类，其 `smart.manifest.json` 清单由作者编写。下表列出旧结构中的概念及其在现行标准中的对应项。每次发布配套版本时迁移一个组件族；从 `ui-8e0b5505db8f` 到 `ui-363de49bdfa8`，全部智能组件均已完成迁移。自 `ui-e84590925e63` 起，所有智能组件都采用 1.4 版目录结构。旧事件名和方法名仍可作为别名使用，有效期限见[名称与共享词汇](/zh-hans/guide/smart-components/names/)。

新组件从首次发布即遵循标准。尚未拥有清单的组件，在过渡期间由适配器提供接口；适配器无其他任务。

## 结构与接口

| 旧的概念 | 在标准中的位置 | 在哪里有说明 |
|:---|:---|:---|
| 属性和特性（`static props`, `inputs`） | **设置** (`settings`) 和 **值** (`values`)；用户修改的值在 `values` 中说明一次 | [组件模型](/zh-hans/guide/smart-components/model/) |
| 组件状态 | 通过值向外公开状态，通过宿主属性 `host-states` 表达可见状态。 | [标记与模板](/zh-hans/guide/smart-components/markup/#从标记读取状态) |
| 公共方法（`methods`） | **操作** (`actions`) 以 `applied` 或 `refused` 为结果；方法被生成；无读取方法 | [组件模型](/zh-hans/guide/smart-components/model/#动作及其结果) |
| 继承自 `SfBaseElement` 的类，以及 `index.js`、`rule.js` 和 `meta.mjs` | 作者在一个目录中维护五个文件：`component.json`、`examples.json`、`index.js`（可配合 `js/` 子目录）、`lang/<语言>.json` 和 `docs.md`。构建过程生成加载器规则、注册表等产物 | [组件目录与清单](/zh-hans/guide/smart-components/folder/) |
| 用于重定义的方法（`onConnected`, `beforeRender`…） | `behaviour.js` 具有计算值和操作码；渲染事件——仅基础事件 | [组件模型](/zh-hans/guide/smart-components/model/#基础接口) |
| Lit 模板和 `templateContext()` | 标准的目标是 **HTML模板** 与 `{{…}}`、`:attr`、`@event`、`if`、`each … key`，这些模板由编译器构建为 Lit；目前大多数组件在 JavaScript 中绘制标记（`js/templates/`） | [标记与模板](/zh-hans/guide/smart-components/markup/) |
| 外部模板（`template="compact"`） | `template.<名称>.html` 在组件文件夹中；模板按位置命名 | [外观](/zh-hans/guide/smart-components/look/) |
| 基础元素的公共 `refresh(reason)`、`set()` 和 `state` | 在 `rerender`、`assign` 和私有 `#state` 中重命名并保留别名，以确保名称 `refresh` 仍来自词典中的操作 | [组件模型](/zh-hans/guide/smart-components/model/#基础接口) |
| 从标签的子节点取得插槽内容 | 内容被放置且不进行复制；`accepts` 和 `each` 的插槽 | [插槽](/zh-hans/guide/smart-components/slots/) |
| 代码到达前的准备，骨架结构 | 每个示例的静态标记及其在单帧内的捕获 | [标记与模板](/zh-hans/guide/smart-components/markup/#静态标记) |
| 组件版本及屏幕兼容性 | 契约印鉴在注册表和锁定文件中；角色可分配 `part@<主版本>`；使用成员的变更会导致部件在加载时被拒绝 | [组件目录与清单](/zh-hans/guide/smart-components/folder/#契约指纹) |
| 组件自行移除的处理器和定时器 | **实例领域**：所有已启动的组件均绑定至取消信号，并以实例结束 | [组合组件](/zh-hans/guide/smart-components/assemblies/#实例作用域) |
| 通过工具保存清单 | 保存视图：新文件——规范命名，现有文件——保留字节；AI管理JSON Patch补丁 | [组件文件夹和清单](/zh-hans/guide/smart-components/folder/#清单的保存格式), [用于AI](/zh-hans/guide/smart-components/ai/#通过补丁编辑清单) |

## 事件

| 旧的概念 | 在标准中的位置 | 在哪里有说明 |
|:---|:---|:---|
| 带冒号的事件（`sf-menu:navigate`，`modal:after-close`） | `<标签>-<动词>` 和 `<标签>-<动词>ed`；旧名称——带日期的别名 | [名称与共享词汇](/zh-hans/guide/smart-components/names/#事件名称) |
| manifest 事件名称作为 DOM 名称（`events.sf-modal-closed`） | 事件以动词形式声明（`closed`），DOM名称输出构建结果 | [在页面中使用组件](/zh-hans/guide/smart-components/page/#事件名称) |
| 后缀 `-intent` (`sf-table-query-intent`) | 词典动词：`sf-view-table-query`, `sf-view-table-apply` | [名称与共享词汇](/zh-hans/guide/smart-components/names/#组件专用动词) |
| 协议 `change` | `change` 仅报告人为变更；外部变更通过 `data.<键>` 监听 | [在页面中使用组件](/zh-hans/guide/smart-components/page/#change-事件) |
| `modal:before-close` 以及类似的「前」 | 被拒请求 `<标签>-close {reason, unsaved}` | [对话框与面板](/zh-hans/guide/smart-components/layers/#带原因的关闭) |
| 阶段 `sf-connected`, `sf-before-render`, `sf-disconnected` | 基础事件 `sf-props-change`, `sf-updated`, `sf-after-render`, `sf-component-error`；不生成阶段的副本 | [组件模型](/zh-hans/guide/smart-components/model/#基础接口) |
| `data-sf-modal-*`, `data-sf-drawer-*` | 一个按钮 `data-sf-action="<id>.<动作>"` | [在页面中使用组件](/zh-hans/guide/smart-components/page/#data-sf-action-按钮) |

## 组合组件与数据

| 旧的概念 | 在标准中的位置 | 在哪里有说明 |
|:---|:---|:---|
| 组合组件 (`kind: "composite"`) | **组合组件** (`kind: "assembly"`): 按角色的部件，单主数据，规则 | [组合组件](/zh-hans/guide/smart-components/assemblies/) |
| 项目无代码组件间的连接，`composition` | `roles` 和 `bind`；时刻：`rules` «何时 → 仅当 → 执行» | [规则](/zh-hans/guide/smart-components/rules/) |
| 嵌套元素事件冒泡 | 部件事件在组合组件框架上停止；外部仅`emit` | [组合组件](/zh-hans/guide/smart-components/assemblies/#边界-显式公开成员) |
| 产品组件包（厂商前缀） | SIMAI 智能组件在 SIMAI 框架及其组件集合（view、chat、mail、editor、effects、chart、pro）中使用，统一前缀为 `sf-`；产品界面称为组合组件；合作伙伴或项目以自身前缀发布包，并通过接口集成至组合组件中。 | [组件文件夹和清单](/zh-hans/guide/smart-components/folder/#组件的开发位置), [合作伙伴和项目包](/zh-hans/guide/smart-components/packages/) |
| 项目代码中的计算与标志 | **派生键** 来自读取和条件的封闭键列表；步骤 `append` 和 `remove`；其余部分为部件代码 | [组合组件](/zh-hans/guide/smart-components/assemblies/#派生键), [规则](/zh-hans/guide/smart-components/rules/) |
| 样式隐藏字段 | `if` 从 DOM、表单和验证中移除部件；`hidden` 保留该部件并禁用其内部字段 | [组合组件](/zh-hans/guide/smart-components/assemblies/#显示和隐藏部件) |
| 修改失败时处理宿主返回的拒绝结果 | 分支 `otherwise` 通过读取 `{"outcome": "answer"}`、`"reason"` 或 `"message"` 实现读取；`from` 读取事件 | [规则](/zh-hans/guide/smart-components/rules/#备选分支读取的内容) |
| 一个处理器处理多个事件 | `on` 列出原因；`from` 仅读取通用字段 | [规则](/zh-hans/guide/smart-components/rules/#触发条件) |
| 代码中收集的通知文本或问题 | 该规则传递代码和数字，复数形式的词语位于 `roles.<角色>.words` 词汇文件中 | [语言](/zh-hans/guide/smart-components/language/#在规则中按键名查找文案) |
| 选项、选项卡和设置列的标签 | 在清单中仅包含 `value` 和 `key`；词典项为 `roles.<角色>.items` 和 `roles.<角色>.columns` | [语言](/zh-hans/guide/smart-components/language/#固定选项列表的文案) |
| 列表记录的标签，通过方法指定 | 每条记录内的面板角色重复面板；容器采用相同的列表 | [组合组件](/zh-hans/guide/smart-components/assemblies/#在容器面板中放置部件) |
| 重试发送，直到收到响应 | 一个设置 `concurrency`：`parallel`, `queue`, `drop`, `latest`：与 `timeout` 和 `retry`；原始 `cancelled` | [规则](/zh-hans/guide/smart-components/rules/#并发执行) |
| 聊天响应增长，文件加载（`upsert`，`file-complete`） | 一个流的生命：`begun`, `chunk`, `completed`, `failed`, `cancelled`; 记录键 `growing` | [服务器数据](/zh-hans/guide/smart-components/data/#数据流) |
| 检查整个表单仅普通 `<form>` | 组合组件作为形式：`form.aggregates` 提供 `valid`、`value`、`check-validity` 和 `reset` | [表单字段](/zh-hans/guide/smart-components/forms/#将组合组件用作表单) |
| 配方与文档作为第二类组合模型 | 一个组合模型——组合组件；Recipe 和 Document 编译为组合组件，或保持为存储格式 | [组合组件](/zh-hans/guide/smart-components/assemblies/#统一的组合模型) |
| 宿主端口和意图 | `port` 在清单和生成的适配器中；数据由 **源** `sf-source` 提供；**四个答案** 来自宿主 | [服务器数据](/zh-hans/guide/smart-components/data/) |
| 手动传递给每个智能组件的端口 | `connect-port` 一次上层组合组件；运行时将端口连接到任意深度的部件 | [服务器数据](/zh-hans/guide/smart-components/data/#组合组件中的端口) |
| 请求列表：视图、顺序、页码 | 键值 `saved-view`、`sort`，列表 `[{key, direction}]`，数字 `page` 和 `page-size`；旧形式——截至 2026-12-01 的别名 | [名称与共享词汇](/zh-hans/guide/smart-components/names/#界面中的键) |
| 重新读取关闭标签页的数据 | 处于封闭容器中的启动部件会延迟读取，并在打开时仅读取一次 | [首屏渲染与延迟加载](/zh-hans/guide/smart-components/first-paint/) |
| 数据状态（`populated`及其他） | 字典的七种状态；`ready` 代替 `populated` | [服务器数据](/zh-hans/guide/smart-components/data/#七种数据状态) |
| 个人视图（`persistence.view_preference`） | 智能组件在清单中保留`persistence.view_preference`；组合组件键中具有`"persist": "local"`或`"host"`标志 | [组合组件](/zh-hans/guide/smart-components/assemblies/#历史记录与保存) |
| 属性类型字段，表格单元格 | 显示值的单元格——基于类的标记；智能组件——仅在编辑时；单元格中的记录等待 `settle` | [记录、行与节点](/zh-hans/guide/smart-components/entries/) |

## 清单从 `smart.manifest.json` 迁移到 `component.json`

| 以前 | 标准中的对应项 |
|:---|:---|
| `inputs` (JSON示意图) | `settings` 和 `values` |
| `events` | `events` 以字典中的名称 |
| `methods` | `actions`; 读者离开 |
| `state.machines` | 智能组件——数据状态 `state`；字段——可见状态（`at-min`，`inherited`）作为宿主属性 |
| `persistence` | `persist` 按键 |
| `composition` | `roles` 和 `bind`；`uses` 输出构建；`declarative.slots` → `slots`；`declarative.host_port` → `port` |
| `capabilities`, `tags`, `reuse_mode`, `lifecycle` | 目录 `catalogue.json` |
| `provenance`, `runtime_pair` | 构建锁定文件 |
| Studio 数据 | `examples.json` |
| `readiness` | 标准检测 |
| `contracts.*` (自由文本) | `docs.md` 或示例 |
| `accessibility.keyboard`, `accessible_name` | `accessibility.keys` 与操作和 `accessibility.name.from` |
| `aria-label`, `role` 作为输入设置 | 宿主属性，而非设置 |
| 数值型设置（`min`, `max`, `step`, `heading-level`） | `number` 与 `integer`、`min`、`max` 和 `step` |
| `keys` 为部件的键盘配置 | `keyboard`; `keys`：仅组合组件数据 |
| 副作用（自由形式） | `side-effects` |
| `announces` 在顶层 | `accessibility.announces` |
| `security`, `ownership`, `presentation`, `ai_guidance` | 保持原样 |

使用 1.4 版目录结构时，作者不再编写 `smart.manifest.json`；该文件连同 `rule.js`、`aliases.json`、`meta.mjs`、Studio 所需的文件及 `probe.json` 均由构建过程根据 `component.json`、`examples.json` 和 `lang/` 生成。

旧视图清单翻译脚本；它无法安置的内容按组件列出并经过翻译后清单的验证。关于清单的详细信息请参见 [组件文件夹和清单](/zh-hans/guide/smart-components/folder/)。

## 当前发行版的已知差异

标准列出了当前供货的组件尚不匹配的位置。每个问题随其家族的过渡一起得到修复。

已关闭并从表格中移除：

- 核心不再隐藏整个页面，组件元素不会与静态部件并列渲染——在基础层实现捕获（simai/ui-source#39, #40，版本 `ui-133dc02b833d`）；
- `sf-tree` 平面绘制记录，按键值在类上以行形式展示，当可见记录超过300条时——仅显示窗口内的记录（simai/ui-source#43，`sf-tree` 2.0，版本`ui-363de49bdfa8`）；
- `sf-view-properties` 为每条记录保存一个版本，并通过 `group.load` 读取各分区（迁移清单第 25 和 35 项；`ui-dde3ef154c34` 发行版中的端口版本为 1.15.0，ui-pro 为 `c6f3cfc`）；
- 部件位于假 `if`，在封闭容器或含 `start` `opened` 或 `visible` 时不会加载代码，而字段编辑器 `sf-view-properties` 会懒加载（simai/ui-source#47，版本 `ui-6d7ee4232223`；ui-pro `41956dc`）；
- 基本操作 `connect-port` 是每个智能组件的属性，而 `SF.Assembly` 将端口传递至部件（版本 `ui-8ae9162049f4`）；
- 检查36：浏览器在候选者上的测试：移除的智能组件不会留下任何处理器、定时器或请求（移植点36，版本 `ui-5b5b8543358e`）；
- 元素代码仅持有页面提供的边框，其样式在之后绘制，加载器不会持有主线程超过50毫秒（站台25，版本`ui-f528fb4a3c0a`）；
- 页面上一个通用的智能组件环境，而非每个组合组件中都复制元素层（版本 `ui-1fe369009512`）；
- 端口，声明于部件中：核心在组件代码之前查询第一行（`SF.EarlyPort`，版本 `ui-9d72994c3163`）
- 注册表 `smart.manifest.json` 已不再与 `component.json` 一致：其由构建生成（标准 1.4，所有 SIMAI Framework 智能组件自版本 `ui-e84590925e63` 起）。

剩余：

| 类别 | 任务 |
|:---|:---|
| `sf-modal` 通过 `outerHTML` 复制槽位内容，页面处理器会丢失 | simai/ui-source#42 |
| 计数器标识在类字段和智能组件字段中相同 | simai/ui-source#41 |
| 三个图层列表和两个 z-index 基础 | simai/ui-source#36, #37 |
| `sf-view-table` 每行绘制超过一百个节点，且没有窗口 | simai/ui-pro#2 |
| `sf-switch` 的描述包含在名称中；`Escape` 在 `sf-menu` 中对所有布局可见 | simai/ui-source#44 |
| `SF.language.use` 获胜 `[lang]`；无复数形式；配对不提供单词典文件 | simai/ui-source#45 |
| `sf-modal` 在 `body` 中丢失了语言、主题和宿主变量；启用的 `sf-switch` 颜色仅包含角色令牌 | simai/ui-source#46 |
| 启用 `sf-switch` 无 `value` 会向表单发送空字符串，而非 `on` | simai/ui-source#38 |
| 字段错误，由操作指定仅标记该字段，表单仍提交 | 标准 A2 场景 |
| 设置部分采用原型名称命名：`aria-label`, `title`, `role`, `blur`, `prefix`, `spellcheck`；`aria-label` 和 `role` 退出设置，其余改用别名命名 | 迁移清单第 26 项 |
| 事件翻译器将事件键写为DOM名称；它转为动词形式 | 迁移清单第 27 项 |
| 字段 `keys`（键盘），副作用和 `announces` 在旧位置；旧形式在 1.4.0 之前读取并伴有警告 | 迁移清单第 28 项 |
| 设置部分以字符串形式存储数字；它们变为 `number` | 迁移清单第 29 项 |
| 对于部分组件，在文档中与 `docs.md` 旁有第二个文本，而目录是从发布版本构建，而非从候选版本构建 | 迁移清单第 30 项 |
| `sf-message-log` 将消息节点替换为每个响应部分，并将焦点置于 `body`；卷轴仅通过方法设置 | 迁移清单第 31 项 |
| `sf-chat-composer` 在产品中实现；其事件 `sf-chat-send` 和 `sf-chat-stop` 变为 `sf-chat-composer-submit` 和 `sf-chat-composer-stop` | 迁移清单第 32 项 |
| Studio不打开清单，单次保存会丢失部分清单：`id`，`version`，`family`，角色名称，标记「自身」，词典文件 | 迁移清单第 33 项 |
| 所有标签均定义于一个通用的元素目录中，因此页面上无法同时加载两个标签的主版本 | 迁移清单第 34 项 |
| ui-admin 手动为每个智能组件传递端口（`setHostPort`）并自行响应 `sf-host-port-request`；运行时组合组件负责端口同步，重复面板操作，延迟读取，并按代码输出语句 | 迁移清单第 37 项 |
| 数据展示端口 1.12 不允许 `confirm` 进入批量 `bulk.apply_selected`，尽管宿主请求确认；端口 1.13.0 增加了字段 | simai/ui-source#48，第38条移动 |
| `sf-view-properties` 不通知 `saved` 且 never 被关闭，因此页面会自行创建和移除面板 | simai/ui-pro#4，第39条移动条款 |
| ui-admin 测试环境在启动时会刷新列表两次。参考宿主使用连字符书写原因代码，Larena 使用下划线。参考宿主不响应 `record.delete`。 | simai/ui-admin#1，第40条移动项 |
| 键 `view` 使用了保留名称，顺序被写成 `{field, dir}`。 | 迁移清单第 41 项 |
| `sf-tabs` 通过 `setItems` 方法获取条目，并将 `items` 声明为字符串；`sf-modal` 和 `sf-toast` 没有读取 `code` 和 `count`。 | 迁移清单第 42 项 |
| 部件目录中，有些事件使用 DOM 事件全名，有些事件字段保存元素本身，有些设置其实是宿主属性，有些成员与原型上的名称重名，还有若干字符串设置实际保存列表。数据流事实 `started` 的名称是 `begun`。 | 迁移清单第 43 项 |
| 部件的字符串设置属于用户文案，其默认文案移入词典的 `runtime`。替代部件 `sf-source` 以前以对象形式接收 `page`。 | 迁移清单第 44 项 |

## 标准中待解决的问题

以下问题不在 1.3.12 版标准的定义范围内：

- UI-Pro 的较新版本相对于 SIMAI 框架的 PAR；
- 组合文档中的值类型如何映射到数据键类型。转换方向已确定，具体对照表将在 Docara 或 Larena 编译第一份此类文档时制定；
- `sf-source` 之后要提供的行为组件，包括 `sf-form-state`（浮层的 `unsaved` 会读取表示“表单已修改”的键）和快捷键；
- 如何对行中的单个键进行乐观更新，并在 Studio 验证栏中回滚；
- 如何在同一页面上为同一标签的两个主版本生成静态标记；
- `debounce` 以外的绑定运算符以及现有允许列表之外的读取操作。每项扩展都要等测试环境验证后再引入；
- `do` 步骤不会向规则返回值。目前，规则通过数据源的值获取宿主确认摘要和指纹；如果像 `ask` 一样为 `do` 提供可选的 `answer`，就可以从数据源接口移除这两项；
- `persist: "host"` 如何接入宿主：宿主需要提供什么，才能由它而非浏览器保存设置；
- 当组合组件自身就是浮层时，是否应声明 `layer` 并加入共享浮层栈；
- 如何检查清单引用的文件（`docs.md`、布局和词典）确实存在；
- 特征文案如何声明。`field-inherit@1` 为六种字段提供 `inherited-text` 和 `reset-label` 两个文案设置；特征接口是否需要单独列出自己的词条尚未确定。

## 另请参阅

- [智能组件](/zh-hans/guide/smart-components/)：分节开始。
- [名称与共享词汇](/zh-hans/guide/smart-components/names/#旧名称的别名)列出旧名称的别名和有效期限。
