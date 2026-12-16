---
title: "名称与共享词汇"
description: "了解智能组件标签、组件族和名称注册表，以及共享词汇表 simai.smart-vocabulary 中的记录界面角色、键、动词及对应俄语词条、数据术语、事件名称模式和带有效期限的旧名称别名。"
---

# 名称与共享词汇

组件和事件遵循统一的命名规则。动词、键和数据术语取自共享词汇表 `simai.smart-vocabulary` 1.1.5。这样，相同的动作在各个组件中使用相同的名称，Studio 与宿主端口也能使用同一套词汇。

## 从标签名看组件类型

- 标签按从通用到具体的顺序命名：`sf-[套装]-<家族>[-<变体>]`。**组件族在前**，变体在后，例如 `sf-button-icon`、`sf-input-date`、`sf-menu-context`、`sf-header-page`、`sf-view-table`。
- **组件族**表示部件的种类，例如 `button`、`input`、`menu`、`header`、`view`、`slider`。主要成员直接使用族名，如 `sf-button`、`sf-input`、`sf-menu`、`sf-view`。其他成员追加变体名，如 `sf-button`、`sf-button-icon`、`sf-button-copy`、`sf-button-close`。
- 仅当组件专属于某个**组件集**时，才在族名前加上组件集名称，如 `sf-admin-menu`、`sf-chat-threads`、`sf-chat-composer`。共用部件省略组件集名称。
- 独立的部件也可以使用单个单词自成一族，例如 `sf-modal`、`sf-tabs`。面包屑、步骤、分页等部件虽然用途相近，仍可属于不同的组件族。
- 应通过设置调整同一部件的外观。即使表格改用了不同样式，其标签仍是 `sf-view-table`。
- 后缀：不超过三个词。

## 标签名中应避免的内容

| 不允许 | 为什么 | 相反 |
|:---|:---|:---|
| 视图或布局：紧凑型、水平、深色、大尺寸 | 这是设置和模板 | `sf-admin-menu` 与 `compact`，而非 `sf-admin-menu-compact` |
| 位置或产品：`larena`, `bitrix`, `simai`, 屏幕名称 | 智能组件在屏幕与产品间切换 | 按用途命名 |
| `--`, `__`, `.` | CSS 类标记中使用这些形式标识修饰符和元素，例如 `.sf-menu--compact`。 | 一个词用连字符 |
| 版本 | 版本存在于清单中 | 字段 `version` |

## 组件族、前缀与注册表

- 清单声明组件族，例如 `"family": "menu"`。目录、文档和 Studio 均按组件族分组，所以名称各异的菜单组件会显示在同一组中。
- **SIMAI Framework 和 SIMAI 的所有[组件集](/zh-hans/sets/)共用前缀 `sf-`。**
- **每个组件族只由一方维护。** 组件集说明列出它拥有的组件族（`admin`、`chat`、`mail`、`view` 等）。共享注册表会拒绝多个组件集重复声明同一族，也会拒绝已经占用的名称。详见[组件集中的名称](/zh-hans/sets/names/)。
- **共用部件放在 SIMAI Framework 中。** 如果多个组件集都需要某个部件，应将它移入框架作为共用智能组件，再由各组件集在自己的界面中使用。
- 产品自行开发的组件可以迁入组件集或 SIMAI Framework，采用 `sf-` 名称，并为旧名称提供带有效期限的别名。例如，`sf-chat-composer` 最初在 UI Chat 中开发，后来迁入 `chat` 组件集。
- **合作伙伴包或项目包**使用自己的前缀，不能使用 `sf-`，详见[合作伙伴与项目包](/zh-hans/guide/smart-components/packages/)。
- 名称检查会根据标准随附的 `naming-words.json` 列表，识别禁止在名称中使用的产品、位置和外观词汇。
- 在组合组件内部，通过**角色**（`search`、`list`、`source`）标识各部件。角色名仅在所属组合组件中有效，与标签名相互独立。

## 记录界面的角色

记录界面可以是 Larena 后台栏目、聊天窗口或邮箱。产品可以从以下角色中选择需要的角色来构建界面。

| 角色 | 作用 | 现在的位置 |
|:---|:---|:---|
| `source` | 根据 `collection`、`query`、`filters`、`sort` 和 `page` 通过端口请求宿主数据，只应用最新响应（`concurrency: latest`），计算数据状态，并通过事实事件报告主动推送的数据和数据流。 | 数据和属性的展示端口，聊天端口 |
| `search` | 文本请求 | 查找表格和管理菜单 |
| `filter` | 记录条件 | 表格过滤器 |
| `list` | 显示记录；打开一个，选择多个 | `sf-view-table`, `sf-view`, `sf-chat-threads` |
| `pagination` | 页面，页面大小，批量操作条带 | `sf-pagination` |
| `feed` | 条带，新内容在底部，请求时提前显示 | `sf-list-feed` |
| `record` | 显示并管理一个条目 | `sf-view-properties` |
| `actions` | 选定或记录的命令 | 工具面板，行操作 |
| `composer` | 写入新记录 | UI聊天输入框 |
| `confirm` | 变更前询问，回复指纹 | `sf-confirm-change` |
| `navigation` | 人机交互；各部分间切换 | `sf-admin-menu` |

## 界面中的键

| 键 | 类型 | 词条 | 普通房主 |
|:---|:---|:---|:---|
| `query` | string | 搜索文本 | search |
| `filters` | object | 滤波器 | filter |
| `sort` | 列表 `[{key, direction}]`, `direction`：`asc` 或 `desc`；首先为主列 | 顺序 | 列表；人工修改：请求，顺序由宿主编写 |
| `sort-hint` | object | 顺序提示 | source |
| `page` | 编号，从 1 开始 | 页面 | 由 pagination 使用。新查询本身不会改变页码，而是监听 `data.query` 的规则将其重置到首页。按续传标记导航时读取记录键 `cursor`。 |
| `page-size` | number | 页面上的记录数 | pagination |
| `items` | list | 记录 | source |
| `total` | 数字或 null | 记录数量 | source |
| `total-exact` | boolean | 确切数字 | source |
| `has-more` | boolean | 还有 | source |
| `state` | state | 状态 | source |
| `capabilities` | list | 功能 | 由 source 提供；只有宿主声明支持相应能力时才显示控件。 |
| `selected` | string | 记录标识符 | list |
| `selection` | list of string | 记录代码 | list |
| `record` | object | 记录 | source |
| `address` | string | 地址 | source |
| `saved-view` | `{id, layer, target}` | 已保存的视图 | 列表；层 `package`, `shared`, `personal`；名称 `view` 已被标准预留 |
| `settings` | `{layer, …}` | 设置 | list |
| `draft` | object | 草稿 | composer 或 record |
| `unread` | number | 未读 | source |
| `caption` | string | 标签 | source |
| `message` | string | 服务器消息 | source |
| `reason` | string | 原因 | source |

单条记录使用的键见[记录、行与节点](/zh-hans/guide/smart-components/entries/)。

## 事件名称

- 请求使用 `<标签>-<动词>`，事实使用 `<标签>-<动词>ed`。名称中使用**组件标签**，例如 `sf-view-properties-close`、`sf-view-table-apply`、`sf-chat-threads-open`、`sf-view-properties-saved`。重命名标签时也应重命名其事件。旧事件名随新名一起发出，直至旧标签的截止日期。合作伙伴包中的组件使用自己的标签，如 `acme-map-pick`。
- 清单用动词（`close`、`saved`）声明事件，DOM 事件全名由构建过程生成。
- 数据流事实保留各自的标准名称。例如 `chunk` 是事实，即使它并非过去式（`sf-message-log-chunk`）。
- 角色名（`list`、`record`）仅出现在清单和 Studio 中，不放入 DOM 事件名。宿主需要能够通过标识符查找组件。
- 没有 `-intent` 和冒号。
- 如果特征向多个组件提供同一事件，该事件按特征命名：`sf-field-reset`，并在 `detail` 中携带 `tag`。
- 通过宿主端口工作的组件可以不发出事实事件，因为执行结果会作为宿主响应返回。只有页面脚本需要收到通知时才发出事实事件。

## 动词

动词表示**请求**，例如“删除”。表示请求已完成的事实携带执行结果，并采用过去式（`deleted`、`saved`）。组件负责发出请求，数据源或宿主负责实际执行。

| 动词 | 内容 | 词条 | 端口意图 |
|:---|:---|:---|:---|
| `open` | `{id}` | 打开 | `record.open`, `conversation.open`, `view.open` |
| `open-full` | `{id}` | 全部展开 | `list.open`；无端口：按 `address` |
| `close` | `{reason, unsaved}`，被拒绝的 | 关闭 | — |
| `cancel` | — 或 `{id}` 用于流 | 取消 | —；在面板中表示 `close {reason: cancelled}`；在数据流中，请求宿主停止写入（聊天端口的 `reply-cancel`）。 |
| `toggle` | `{id?}` | 切换 | — |
| `expand` | `{id}` | 展开 | `tree.expand` |
| `select` | `{ids}` | 选择 | — |
| `refresh` | — | 更新 | `query.change` |
| `count` | — | 计算 | `query.count` |
| `load-more` | `{direction: after 或 before, parent?}` | 显示更多 | `query.change`, `tree.expand {cursor}`, `history.older` |
| `save` | `{id?, values, revision}` | 保存 | `record.mutate {action_id: edit}`, `group.save`, `record.save` 和其他 |
| `delete` | `{ids, revisions}` | 删除 | `record.mutate {action_id: delete}`, `record.delete` 等 |
| `targets` | `{id}` | 可以移动到哪里 | `node.targets` |
| `create` | `{kind?, parent?}` | 创建 | `view.create_record`, `record.create`, `conversation.create` |
| `rename` | `{id, title}` | 重命名 | `conversation.rename` |
| `archive` | `{ids}` | 归档 | `conversation.archive` |
| `restore` | `{ids}` | 返回 | `conversation.archive` (关闭) |
| `move` | `{ids, parent, before, revisions}` | 移动 | `tree.move_targets` |
| `apply` | `{action, scope: entry, selection 或 filter, ids?, revisions?}` | 应用 | `bulk.apply_selected`, `bulk.apply_under_filter` |
| `reset` | — | 重置 | — |
| `query` | `{query}`：整个请求：过滤、搜索、排序、页面 | 修改请求 | `query.change` |
| `navigate` | `{id, href}` | 前往 | 导航 `admin-navigation-port` |
| `download` | `{id}` | 下载 | 下载文件 |
| `rejected` (事实) | `{files, reason}` | 已拒绝 | — ; 智能组件拒收文件至记录 |
| `submit` | `{values, client-key}` | 发送 | `message.send` |
| `retry` | `{key}` | 重复 | `message.retry`, `file.retry` |
| `read` | `{id}` | 已读 | `message.read` |
| `rate` | `{id, value, reason?}` | 评估 | `message.rate` |
| `attach` | `{files}` | 附上 | 文件加载 |
| `detach` | `{id 或 key}` | 解除连接 | 删除文件 |
| `answer` | `{accepted, digest?}` | 回复 | `proposal.decide` |
| `settle` | `{id, answer, record?}` | 完成记录 | — ; 宿主对记录变更的响应 |
| `minimize` | — | 折叠 | — |
| `reset` 在字段处 | `{tag, value, inherited-value, name}`, 事件 `sf-field-reset`, 被拒绝 | 恢复为继承的 | — |

`refresh` 重新读取数据，而 `retry` 使用相同的键重试同一次修改。关于哪些动词会修改宿主数据、修改携带哪些信息，详见[服务器数据](/zh-hans/guide/smart-components/data/#变更与冲突)。

数据流事实包括 `begun`（已开始）、`chunk`（分块）、`completed`（已完成）、`failed`（失败）和 `cancelled`（已取消）。AI 响应、文件上传和长时间任务共用这些事实，顺序见[数据流](/zh-hans/guide/smart-components/data/#数据流)。

## 组件专用动词

只有共享词汇表确实没有对应含义时，组件才能自定义事件动词。应在清单中声明该动词并提供文案；如果它只是已有动词的同义词，检查就会失败。事实采用过去式（`-ed`），请求使用动词原形。复制渲染阶段的通知（`ready`、`update`）不属于接口事件。

| 旧名称 | 新名称 |
|:---|:---|
| `sf-table-query-intent` | `sf-view-table-query` |
| `sf-table-tree-toggle`, `sf-table-tree-more` | `sf-view-table-expand`, `sf-view-table-load-more` |
| `sf-table-tree-intent` | `sf-view-tree` |
| `sf-table:column-settings-change` | `sf-view-table-save {kind: columns}` |
| `sf-sortable-intent` | `sf-sortable-move` |
| `sf-tree:activate`, `sf-tree:selection-change` | `sf-tree-open`, `sf-tree-select` |
| `sf-menu:navigate` | `sf-menu-navigate` |
| `sf-download-file:click` | `sf-file-download-download` |
| `sf-file-upload:select`, `:remove`, `:reject` | `sf-file-upload-attach`, `-detach`, `-rejected` |
| `sf-file-upload:file-complete`, `:file-error`, `:complete` | `sf-file-upload-completed {id}`（流结束），`-failed {id, reason}`，`-finished` |
| `sf-image-field:reject`, `:remove` | `sf-input-image-rejected`, `-detach` |
| `sf-code-input:complete` | `sf-input-code-completed` |
| `sf-hide-show:change`, `sf-theme-change` | `change` |
| `drawer:snap` | `sf-drawer-snapped {point}` |
| `drawer:ready`, `drawer:update` | 无替换退出 |
| `sf-admin-menu-intent` | `sf-admin-menu-<动词>` 按 `detail.intent` |
| `sf-chat-send`, `sf-chat-stop` | `sf-chat-composer-submit`, `sf-chat-composer-stop`：根据输入字段的标签 |

聊天功能使用一些不属于共享词汇表的术语：`check`、`stop` 以及记录字段 `wait`。它们遵循 `simai.chat-port` 1.0.0 端口契约：`stop {conversation, id?}` 表示“停止等待”；`wait` 接受 `delayed`、`stopped`、`network` 或 `none`。

## 数据词汇

事件携带的字段和动作参数使用词汇表术语作为标签，Studio 根据这些术语进行匹配：

文本、搜索文本、数值、记录数、确切数量、是/否、日期、值、记录标识符、多个记录标识符、记录、记录集合、状态、页码、顺序、排序提示、筛选、视图、设置、能力、地址、消息、多条消息、服务器消息、原因、会话、多个会话、文件、多个文件、用户、草稿、记录键、版本、发送状态、已删除、未读、标签、父项、位置、包含子项、已展开、还有更多、已启用、表单字段名、继承值、是否继承、更改来源、不可用、只读、字段错误、当前记录、所选项、允许的动作、是否可编辑、层级、路径、续传标记、完成写入、关闭原因、未保存状态、用户回答、保存的视图、消息键、方向、每页记录数。

## 旧名称的别名

**标签。** 2026 年 11 月的标签重命名（`sf-table` → `sf-view-table`、`sf-datepicker` → `sf-input-date` 等）列在[升级](/zh-hans/guide/connection/updating/)页面的对照表中。旧标签可使用到 **2027-01-01**，控制台会提示应使用哪个新标签。

**词条键。** 语言文件和 `SF.language.register()` 中的词条键使用连字符，例如 `pages-label`、`show-more-text`。`sf-pagination` 在 **2026-12-01** 前也接受旧的 camelCase 键（`pagesLabel`）。其他组件不会用旧键覆盖文案。

**阴影。** 阴影按使用位置（`shadow-raised`、`--sf-shadow-overlay`）命名，不使用编号。旧名称可使用到 **2027-01-01**，详见[升级](/zh-hans/guide/connection/updating/#新的阴影名称)页面的“旧名称 → 位置”对照表。

**事件和键** 第一波（2026年10月）：

组件族迁移到新名称后，每个旧名都有一个带截止日期的别名。兼容层先发出新名，再发出各旧名，共用同一个 `detail` 和同一次取消操作。它为每个别名记录 `since` 和 `remove_after`；过期后旧名被视为 `expired`。

| 类别 | 值 |
|:---|:---|
| 重命名全部 | 共 72 项：52 项已解决，10 项已在 SIMAI Framework 中，8 项未列入任何迁移计划而由词汇表统一解决，2 项移除且不提供替代项。 |
| 同样的 `detail` | 61; 又有8个添加字段，3个将一个旧名称拆分为多个 |
| 被拒绝的 | 12; 旧名称和新名称共享一个取消操作 |
| `since` | 2026-10-26 |
| `remove_after` | 2026-12-01：不少于30天，每月第一天进行清理 |

ui-admin、bx-simai.main、bx-simai.property 和 Larena 的宿主代码仍监听旧名，共 16 个名称。在别名到期前应通知相关宿主。`populated` 仍作为 `ready` 的别名。

键和事实也有带日期的别名（`since` 2026-10-27、`remove_after` 2026-12-01）。数据源和表格可以读取两种形式，清单只声明新名：

| 旧表单 | 新的 |
|:---|:---|
| 键 `view` | `saved-view` |
| 记录顺序 `{field, dir}` | `{key, direction}` |
| `page` 对象 `{number, size}` | 数字 `page` 和 `page-size` |
| `page` 对象 `{cursor}` | 记录键 `cursor` |
| 流事实 `started` | `begun` |

不属于记录界面动词的名称保留在词汇表之外：`sf-updated`、`sf-after-render`、`sf-region-load`、`sf-props-change`、`sf-notification`。输入状态、在线状态、对方已读回执和表情回应留待后续定义。长时间任务的进度通过数据流的 `chunk {id, done, total}` 表达，不使用 `progress`。

**以像素定义加载指示器尺寸。** 在 2026-12-01 前，`<sf-spinner>` 还会读取 `width`、`height`、`stroke-width`、`dot-radius` 属性；基于类的加载指示器还会读取 `data-width`、`data-height`、`data-stroke-width`、`data-dot-radius`（及构造函数参数 `width`、`height`、`strokeWidth`、`dotRadius`）。使用任意旧参数都会以像素渲染并记入 `SF.deprecations.list()`。请改用尺寸档位 `size` 或类 `sf-loader--size-…`。

**清单以外的名称。** `<sf-admin-menu>` 的 `setHostPort` 方法是 `connectPort` 的别名。页面以端口响应的 `sf-host-port-request` 请求，以及菜单设置事件中取代 `baseRevision` 的旧字段 `base_revision`，会继续提供至 2026-12-01。到 2026-12-01 为止，`data-sf-drawer-container` 属性按 `data-sf-overlay-container` 读取（日志项 `attribute-overlay-container`）。

**即将移除的组件。** `<sf-theme-generator>` 可使用到 **2027-01-01**。在“外观”界面中改用 `<sf-input-color variant="brand">` [颜色字段](/zh-hans/smart/forms/color/#品牌色)，在站点页眉中改用 `variant="theme"`。颜色字段的 `change` 事件与生成器事件一样携带 `theme`、`variables` 和 `css`。生成器自身事件的旧名称 `sf-theme-generator-change` 和 `sf-theme-change` 对应 `change`，`sf-theme-generator-apply` 和 `sf-theme-apply` 对应 `sf-theme-generator-committed`，均会继续发出至 2026-12-01。

### 消息列表 `sf-message-log`

`pro` 包中的 `<sf-message-log>` 是[消息列表](/zh-hans/smart/content/list-feed/) `<sf-list-feed>` 的旧名称。旧名称可使用到 2027-01-01，使用情况记录在 `SF.deprecations` 中。页面第一次使用 `<sf-message-log>` 时会出现一次控制台提示。

| 旧名称 | 卷的名称 |
|:---|:---|
| `<sf-message-log>` | `<sf-list-feed>` |
| `messages` | `items` |
| `setMessages(messages, {hasMore})` | `setItems(items, {hasMore})` |
| `prependMessages(messages, {hasMore})` | `prependItems(items, {hasMore})` |
| `renderMessage(message, context)` | `renderItem(entry, context)`; 在 `context` 中替代 `log`：`feed` |
| `announceMessage(message, context)` | `announceItem(entry, context)` |
| `sf-message-log-load-more`, `-begun`, `-chunk`, `-completed`, `-failed`, `-cancelled` | `sf-list-feed-load-more`, `-begun`, `-chunk`, `-completed`, `-failed`, `-cancelled` |
| `setHasMore(value)` | 设置 `has-more` (`hasMore`) |
| `isNearBottom()` | `isAtLatest()` |
| `cl-message-log` | `cl-list-feed` |
| `--sf-message-log-column-width`, `-inset`, `-run-gap`, `-turn-gap`, `-fade-size` | `--sf-list-feed-column-width`, `-inset`, `-run-gap`, `-turn-gap`, `-fade-size` |

消息列表的每个事件也按旧名发出，共用 `detail`，一次 `preventDefault()` 即可取消两者。在 2026-12-01 前还可使用更早的名称：事件 `sf-message-log-load-earlier` 对应 `-load-more`，消息字段 `pending` 和 `author_name` 对应 `growing` 和 `author-name`，`remove(id)` 对应 `detach(id)`。页面中针对 `.sf-message-log`、`.sf-message-log__*`、`--sf-message-log--*` 的样式应迁移到 `.sf-list-feed`、`.sf-list-feed__*`、`--sf-list-feed--*`。

### 按组件列出的旧名称

本节根据 `ui-22467e65a6a9` 和各软件包发行版本的清单生成，随发行版同步更新。旧名称在最后一列所示日期前有效，使用情况会记入 `SF.deprecations`。新标记应使用第一列中的名称。

#### `<sf-accordion>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| 事件 `sf-accordion-toggle` | `sf-accordion:toggle` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-admin-menu>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| 事件 `sf-admin-menu-refresh` | `sf-admin-menu-intent` | 用作别名 | — |

#### `<sf-alert>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `appearance` | `variant` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status` | `type` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="neutral"` | `status="clear"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `sf-alert--error` | `sf-alert--danger` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `sf-alert--neutral` | `sf-alert--clear` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 方法 `dismiss()` | `close()` | 用作别名 | — |

#### `<sf-alert-bar>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `items.level="error"` | `items.level="danger"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `sf-alert-bar--error` | `sf-alert-bar--danger` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `--sf-alert-bar-error-background-color` | `--sf-alert-bar-danger-background` | 正常运行，见 `SF.deprecations` | 2027-01-01 |

#### `<sf-avatar>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `hue` | `tone` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `tone="pink"` | `tone="rose"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `hue="pink"` | `hue="rose"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `tone="purple"` | `tone="violet"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `--sf-avatar-offline-background-color="var(--sf-on-surface-variant)"` | `--sf-avatar-offline-background-color="var(--sf-surface-place)"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `--sf-avatar-offline-overlay="none"` | `--sf-avatar-offline-overlay="linear-gradient(var(--sf-on-surface-disabled) 0 0)"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `heading` | `title` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-avatar-group>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `sf-avatar-group--size-1/4` | `sf-avatar-group--size-xs` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `sf-avatar-group--size-1/3` | `sf-avatar-group--size-sm` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `sf-avatar-group--size-1/2` | `sf-avatar-group--size-md` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `fields` | `data` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-badge>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `appearance` | `type` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status` | `scheme`：仅 `info`、`success`、`warning`、`error` 的值 | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `icon-start` | `icon-left` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `icon-end` | `icon-right` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `sf-badge--error` | `sf-badge--danger` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `icon-only` | `compact` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `sf-badge--icon-only` | `sf-badge--compact` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `appearance="tonal" (or no appearance: tonal is the default)` | `appearance="main" (with a colour other than error)` | 正常运行，见 `SF.deprecations` | 2027-01-01 |

#### `<sf-breadcrumbs>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| 事件 `sf-breadcrumbs-press` | `sf-breadcrumb-click` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-button>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `appearance` | `type` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `icon-start` | `icon-left` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `icon-end` | `icon-right` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `spacing` | `tightness` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `spacing="compact"` | `tightness="low"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `spacing="comfortable"` | `tightness="high"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `spacing="spacious"` | `tightness="highest"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `sf-button--link` | `sf-button--ghost` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `appearance="link"` | `appearance="ghost"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="danger"` | `status="error"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `status="danger"` | `status="critical"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `appearance="ghost"` | `appearance="link"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `height` | `spacing` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `scheme="on-surface"` | `scheme="on-surface-variant"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `sf-button--danger` | `sf-button--error` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `sf-button--ghost` | `sf-button--link` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `scheme="on-surface"` | `scheme="secondary"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `appearance="tonal"` | `appearance="surface"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="tonal"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `sf-button--on-surface` | `sf-button--secondary` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `sf-button--tonal sf-button--on-surface` | `sf-button--surface` | 正常运行，见 `SF.deprecations` | 2027-01-01 |

#### `<sf-button-copy>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `appearance="ghost"` | `appearance="link"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| 事件 `sf-button-copy-copied` | `sf-copy` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-button-copy-copy-failed` | `sf-copy-error` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-button-copy-copied` | `sf-copy-button-copied` | 用作别名 | — |
| 事件 `sf-button-copy-copy-failed` | `sf-copy-button-copy-failed` | 用作别名 | — |

#### `<sf-button-icon>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `appearance` | `type` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `kind` | `variant` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `spacing` | `tightness` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `spacing="compact"` | `tightness="low"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `spacing="comfortable"` | `tightness="high"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `spacing="spacious"` | `tightness="highest"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="danger"` | `status="error"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `appearance="ghost"` | `appearance="link"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `appearance="tonal"` | `appearance="surface"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `scheme="on-surface-variant"` | `scheme="secondary"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="tonal"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |

#### `<sf-chat-composer>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| 事件 `sf-chat-composer-submit` | `sf-chat-send` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-chat-composer-stop` | `sf-chat-stop` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-chat-composer-attach` | `sf-chat-files` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-chat-composer-detach` | `sf-chat-action` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-chat-interlocutor>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| 事件 `sf-chat-interlocutor-select` | `sf-chat-interlocutor` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-chat-message>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| 事件 `sf-chat-message-retry` | `sf-chat-action` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `display` | `view` | 用作别名 | 2026-12-01 |

#### `<sf-chat-threads>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-chat-threads-open` | `sf-thread-list-select` | 用作别名 | — |
| 事件 `sf-chat-threads-restore` | `sf-thread-list-unarchive` | 用作别名 | — |
| 事件 `sf-chat-threads-apply` | `sf-thread-list-action` | 用作别名 | — |
| 事件 `sf-chat-threads-toggle` | `sf-thread-list-view` | 用作别名 | — |
| 事件 `sf-chat-threads-create` | `sf-thread-list-create` | 用作别名 | — |
| 事件 `sf-chat-threads-open` | `sf-thread-list-open` | 用作别名 | — |
| 事件 `sf-chat-threads-rename` | `sf-thread-list-rename` | 用作别名 | — |
| 事件 `sf-chat-threads-archive` | `sf-thread-list-archive` | 用作别名 | — |
| 事件 `sf-chat-threads-restore` | `sf-thread-list-restore` | 用作别名 | — |
| 事件 `sf-chat-threads-apply` | `sf-thread-list-apply` | 用作别名 | — |
| 事件 `sf-chat-threads-load-more` | `sf-thread-list-load-more` | 用作别名 | — |
| 事件 `sf-chat-threads-toggle` | `sf-thread-list-toggle` | 用作别名 | — |

#### `<sf-chat-window>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| 事件 `sf-chat-window-open` | `chat-port:open` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-chat-window-load-more` | `chat-port:older` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-chat-window-submit` | `chat-port:send` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-chat-window-retry` | `chat-port:retry` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-chat-window-save` | `chat-port:edit` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-chat-window-delete` | `chat-port:delete` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-chat-window-read` | `chat-port:read` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-chat-window-rate` | `chat-port:rate` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-chat-window-retry` | `chat-port:file-retry` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-chat-window-answer` | `chat-port:decide` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-chat-window-check` | `chat-port:check` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-chat-window-stop` | `chat-port:stop` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-chat-window-create` | `chat-port:create` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-chat-window-rename` | `chat-port:rename` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-chat-window-archive` | `chat-port:archive` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-chat-window-select` | `chat-port:interlocutor` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-chat-window-open` | `chat-window:view` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-chat-window-load-more` | `chat-window:more` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-chat-window-query` | `chat-window:search` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-chat-window-pin` | `chat-window:pin` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-chat-window-attach` | `chat-window:attach` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-chat-window-detach` | `chat-window:detach` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-chat-window-open` | `chat-window:files` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-chat-window-delete` | `chat-window:file-remove` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-checkbox>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `invalid` | `error` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-confirm>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status` | `destructive` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| 新增 `state="waiting"` 和 `waiting-text` 属性 | 原有状态： `open`, `pending`, `accepted`, `declined`, `expired` | 仍可使用，使用情况记入 `SF.deprecations` | 2027-01-01 |

#### `<sf-confirm-change>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 新增 `state="waiting"` 和 `waiting-text` 属性 | 原有状态： `open`, `pending`, `accepted`, `declined`, `expired` | 仍可使用，使用情况记入 `SF.deprecations` | 2027-01-01 |
| 事件 `sf-confirm-change-answer` | `sf-change-confirm-accept` | 用作别名 | — |
| 事件 `sf-confirm-change-answer` | `sf-change-confirm-decline` | 用作别名 | — |
| 事件 `sf-confirm-change-expired` | `sf-change-confirm-expire` | 用作别名 | — |
| 事件 `sf-confirm-change-answer` | `sf-change-confirm-answer` | 用作别名 | — |
| 事件 `sf-confirm-change-expired` | `sf-change-confirm-expired` | 用作别名 | — |

#### `<sf-contents>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `layout="sheet"` | `layout="compact"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |

#### `<sf-drawer>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `size="1/2"` | `size="small"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `size="1"` | `size="medium"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `size="2"` | `size="large"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `placement="inline-start"` | `placement="left"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `placement="inline-end"` | `placement="right"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-drawer-open` | `drawer:before-open` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-drawer-opened` | `drawer:after-open` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-drawer-close` | `drawer:before-close` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-drawer-closed` | `drawer:after-close` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-drawer-snapped` | `drawer:snap` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-dropdown>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `appearance` | `type` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `size="1/2"` | `size="1/3"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `size="2"` | `size="3"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `appearance="bordered"` | `appearance="outlined"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `appearance=band fill="--sf-surface-container-low (8)"` | `appearance=band fill="--sf-surface-container (12)"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| 事件 `change` | `sf-dropdown:change` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-field-reset` | `sf-field:reset` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-editor-inline>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| 事件 `sf-editor-inline-input` | `sf-inline-edit-input` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-editor-inline-change` | `sf-inline-edit-commit` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-editor-inline-cancel` | `sf-inline-edit-cancel` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-editor-inline-input` | `sf-inline-editor-input` | 用作别名 | — |
| 事件 `sf-editor-inline-change` | `sf-inline-editor-change` | 用作别名 | — |
| 事件 `sf-editor-inline-cancel` | `sf-inline-editor-cancel` | 用作别名 | — |

#### `<sf-editor-overlay>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| 事件 `sf-editor-overlay-apply` | `sf-composition-overlay-action` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-editor-overlay-change` | `sf-composition-overlay-edit` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-editor-overlay-select` | `sf-composition-overlay-select` | 用作别名 | — |
| 事件 `sf-editor-overlay-apply` | `sf-composition-overlay-apply` | 用作别名 | — |
| 事件 `sf-editor-overlay-insert` | `sf-composition-overlay-insert` | 用作别名 | — |
| 事件 `sf-editor-overlay-move` | `sf-composition-overlay-move` | 用作别名 | — |
| 事件 `sf-editor-overlay-change` | `sf-composition-overlay-change` | 用作别名 | — |
| 事件 `sf-editor-overlay-open` | `sf-composition-overlay-open` | 用作别名 | — |

#### `<sf-empty-state>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `heading` | `title` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-file-download>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `file-type` | `icon` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| 事件 `sf-file-download-request` | `sf-download-file:click` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-file-download-request` | `sf-download-file-download` | 用作别名 | — |
| 事件 `sf-file-download-retry` | `sf-download-file-retry` | 用作别名 | — |
| 事件 `sf-file-download-request` | `sf-file-download-download` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| 事件 `sf-file-download-request` | `sf-download-file-request` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| 事件 `sf-file-download-cancel` | `sf-download-file-cancel` | 正常运行，见 `SF.deprecations` | 2027-01-01 |

#### `<sf-file-preview>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `kind` | `type` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `file-size` | `size` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `kind="auto"` | `kind="default"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `target=""" (default, same tab)"` | `target="_blank (default)"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| 事件 `sf-file-preview-download` | `sf-file-preview:download` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-file-preview-detach` | `sf-file-preview:remove` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `file-name` | `name` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-file-upload>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `size="1/2"` | `size="1/3"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `size="2"` | `size="3"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-file-upload-finished` | `sf-file-upload:complete` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-file-upload-attached` | `sf-file-upload:file-add` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-file-upload-completed` | `sf-file-upload:file-complete` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-file-upload-failed` | `sf-file-upload:file-error` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-file-upload-rejected` | `sf-file-upload:reject` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-file-upload-detach` | `sf-file-upload:remove` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-file-upload-retry` | `sf-file-upload:retry` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-file-upload-attach` | `sf-file-upload:select` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-form>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `fields[].width="short"` | `fields[].width="s"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `fields[].width="medium"` | `fields[].width="m"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |

#### `<sf-gallery>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `lightbox-class` | `root-class` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `dots-type="primary-container"` | `dots-type="primary-dark"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `dots-type="primary"` | `dots-type="primary-light"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="light"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="clear"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-inverse"` | `dots-type="dark"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| 事件 `change` | `sf-change` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-gallery-closed` | `sf-close` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-gallery-opened` | `sf-open` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `backdrop-blur` | `blur` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| — | `modal-id` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `text` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `arrows` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `dots` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `thumbs` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `space-between` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `speed` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `button-type` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `button-size` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `dots-type` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `dots-size` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `thumbs-class` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `thumb-class` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `slide-class` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `inline-class` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `overlay` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `show-header` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `show-close` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `close-on-esc` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `close-on-overlay` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `preserve-scroll-gap` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `position` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `fullscreen` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `width` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `height` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `blur-type` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `overlay-class` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `close-class` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `surface-class` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `surface-padding` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `panel-class` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `header-class` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `body-class` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `content-class` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `footer-class` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |
| — | `getModal()` | 已移除：无操作，标注于 `SF.deprecations` | 2026-12-01 |
| — | `getInlineSlider()` | 已移除：无操作，标注于 `SF.deprecations` | 2026-12-01 |
| — | `getLightboxSlider()` | 已移除：无操作，标注于 `SF.deprecations` | 2026-12-01 |

#### `<sf-header-page>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| 事件 `sf-header-page-toggle` | `sf-page-header-star` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-header-page-toggle` | `sf-page-header-toggle` | 用作别名 | — |

#### `<sf-header-site>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `collapse <step> fit: from the step up the bar fits its row in the C372 order` | `collapse <step>: the nav's sf-menu moves sections into «更多» by itself, the tools stay whole` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| 事件 `sf-header-site-open` | `sf-site-header-open` | 用作别名 | — |
| 事件 `sf-header-site-opened` | `sf-site-header-opened` | 用作别名 | — |
| 事件 `sf-header-site-close` | `sf-site-header-close` | 用作别名 | — |
| 事件 `sf-header-site-closed` | `sf-site-header-closed` | 用作别名 | — |

#### `<sf-help-mark>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| 事件 `sf-help-mark-opened` | `sf-help-mark-open` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-help-mark-closed` | `sf-help-mark-close` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-icon>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `type="outlined"` | `type="rounded"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `type="outlined"` | `type="sharp"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `type="outlined"` | `type="shape"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/3""` | `size="1"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/2""` | `size="2"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1""` | `size="3"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/3" (14 has no ladder step; 16 is the smallest)"` | `size="1/2"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/3" (12 has no ladder step; 16 is the smallest)"` | `size="1/3"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/4" (12, kept)"` | `size="1/4"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |

#### `<sf-input>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `appearance` | `type` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `size="1/2"` | `size="1/3"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `size="2"` | `size="3"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-field-reset` | `sf-field:reset` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `invalid` | `error` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `icon-start` | `left-icon` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `text-end` | `right-text` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-input-code>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| 事件 `sf-input-code-completed` | `sf-code-input:complete` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-input-code-completed` | `sf-code-input-completed` | 用作别名 | — |
| `invalid` | `error` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-input-color>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| 事件 `sf-field-reset` | `sf-field:reset` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-input-country>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `fixed-country` | `multi-country="false"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `fixed-mask` | `use-country-masks="false"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `hide-code` | `show-code="false"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `eager-flags` | `lazy-flags="false"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |

#### `<sf-input-date>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `icon-start` | `left-icon` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `size` | `input-size` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `appearance` | `input-type` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| 事件 `change` | `sf-datepicker-change` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `change` | `sf-change` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-input-image>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| 事件 `sf-input-image-attach` | `sf-image-field:select` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-input-image-detach` | `sf-image-field:remove` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-input-image-rejected` | `sf-image-field:reject` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-input-image-attach` | `sf-image-field-attach` | 用作别名 | — |
| 事件 `sf-input-image-detach` | `sf-image-field-detach` | 用作别名 | — |
| 事件 `sf-input-image-library` | `sf-image-field-library` | 用作别名 | — |
| 事件 `sf-input-image-rejected` | `sf-image-field-rejected` | 用作别名 | — |
| `invalid` | `error` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-input-lookup>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| 事件 `sf-input-lookup-create` | `sf-lookup-create` | 用作别名 | — |

#### `<sf-input-quantity>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| 事件 `sf-field-reset` | `sf-field:reset` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-input-quantity-remove` | `sf-quantity-remove` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `invalid` | `error` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-input-textarea>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `appearance` | `type` | 用于兼容性 | — |
| 事件 `sf-field-reset` | `sf-field:reset` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `spell-check` | `spellcheck` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `invalid` | `error` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-language>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `labels="code"` | `compact` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `shrink="code": code and arrow while data-shrunk` | `the code trigger never shrinks` | 正常运行，见 `SF.deprecations` | 2027-01-01 |

#### `<sf-list>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `sf-pagination appearance="more"` | `has-more` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| — | `requestMore()` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |
| — | `moreFailed()` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |
| — | `sf-list-load-more` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |

#### `<sf-list-attention>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `data-sf-density` | `size` | 正常运行，见 `SF.deprecations` | 2027-01-01 |

#### `<sf-list-description>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `.sf-list-description-empty in --sf-on-surface-not-set` | `.sf-list-description-empty in the label's colour` | 正常运行，见 `SF.deprecations` | 2027-01-01 |

#### `<sf-list-item>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `kind` | `type` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-list-item-open` | `sf-list-item-activate` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-list-timeline>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `data-sf-density` | `density` | 正常运行，见 `SF.deprecations` | 2027-01-01 |

#### `<sf-mail-library>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |

#### `<sf-menu>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `appearance="rail"` | `appearance="compact"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `sf-menu--rail` | `sf-menu--compact` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `first-level="rail"` | `appearance="rail"` | 仍可使用，使用情况记入 `SF.deprecations` | 2027-01-01 |
| 事件 `sf-menu-navigate` | `sf-menu:navigate` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-menu-toggle` | `sf-menu:toggle` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-menu-context>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `entries.status="danger"` | `entries.status="error"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| 事件 `sf-menu-context-select` | `sf-context-menu-select` | 用作别名 | — |
| 事件 `sf-menu-context-change` | `sf-context-menu-change` | 用作别名 | — |
| 事件 `sf-menu-context-changed` | `sf-context-menu-changed` | 用作别名 | — |
| 事件 `sf-menu-context-reset` | `sf-context-menu-reset` | 用作别名 | — |
| 事件 `sf-menu-context-open` | `sf-context-menu-open` | 用作别名 | — |
| 事件 `sf-menu-context-opened` | `sf-context-menu-opened` | 用作别名 | — |
| 事件 `sf-menu-context-close` | `sf-context-menu-close` | 用作别名 | — |
| 事件 `sf-menu-context-closed` | `sf-context-menu-closed` | 用作别名 | — |
| 事件 `sf-menu-context-search` | `sf-context-menu-search` | 用作别名 | — |
| 事件 `sf-menu-context-tab` | `sf-context-menu-tab` | 用作别名 | — |
| — | `position` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | — |
| — | `tooltip` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | — |
| — | `tabs` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |

#### `<sf-modal>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `sf-modal--position-center` | `sf-modal--positon-center` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-left` | `sf-modal--positon-left` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-right` | `sf-modal--positon-right` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-inline-start` | `sf-modal--positon-inline-start` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-inline-end` | `sf-modal--positon-inline-end` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-top` | `sf-modal--positon-top` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-bottom` | `sf-modal--positon-bottom` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-modal-closed` | `modal:after-close` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-modal-minimized` | `modal:after-hide` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-modal-opened` | `modal:after-open` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-modal-expanded` | `modal:after-show` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-modal-close` | `modal:before-close` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-modal-minimize` | `modal:before-hide` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-modal-open` | `modal:before-open` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-modal-expand` | `modal:before-show` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-modal-content-upload` | `modal:before-content-upload` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-modal-content-uploaded` | `modal:after-content-upload` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `backdrop-blur` | `blur` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `minimizable` | `hide` | 用作别名 | 2026-12-01 |
| `dismissible` | `unclose` | 用作别名 | 2026-12-01 |

#### `<sf-pager>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `appearance="sf-wizard"` | `appearance="steps"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |

#### `<sf-pagination>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `appearance="field"` | `appearance="(none)"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `appearance="more"` | `top` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| 事件 `sf-pagination-apply` | `sf-action-apply` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-pagination-action-change` | `sf-action-change` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-pagination-action-for-all-change` | `sf-action-for-all-change` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-pagination-count` | `sf-count-request` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-pagination-change` | `sf-page-change` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-pagination-size-change` | `sf-page-size-change` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-pagination-selection-clear` | `sf-selection-clear` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-pagination-load-more` | `sf-show-more` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| — | `bottom` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |
| — | `top-class` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |
| — | `bottom-class` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |
| — | `pages-label` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |
| — | `total-label` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |
| — | `selected-label` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |
| — | `selected-count` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |
| — | `page-sizes` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |
| — | `show-page-size` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |
| — | `show-actions` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |
| — | `actions` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |
| — | `action` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |
| — | `action-apply-text` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |
| — | `show-action-for-all` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |
| — | `action-for-all` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |
| — | `action-for-all-label` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |
| — | `actions-label` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |
| — | `action-choose-label` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |
| — | `actions-region-label` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |
| — | `clear-selection-label` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-size-change` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-selection-clear` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-action-change` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-action-for-all-change` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-apply` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |

#### `<sf-popover>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `surface-role` | `role` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-profile-picker>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| 事件 `sf-profile-picker-select` | `sf-profile-select` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-profile-picker-create` | `sf-profile-create` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-profile-picker-rename` | `sf-profile-rename` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-profile-picker-delete` | `sf-profile-delete` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-profile-picker-reset` | `sf-profile-reset` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-progress-bar>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `status` | `tone` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="neutral"` | `status="primary"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `text-position="top"` | `text-position="bottom"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `text-position="inline-end"` | `text-position="right"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |

#### `<sf-progress-ring>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="(no status)"` | `status="primary"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |

#### `<sf-progress-run>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `look="row"` | `look="compact"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |

#### `<sf-progress-scale>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `status` | `tone` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="neutral"` | `status="primary"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-radio>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `invalid` | `error` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-resizer>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| 事件 `sf-resizer-resize` | `sf-resize` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-segmented>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `appearance="track"` | `appearance="segmented"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `appearance="buttons"` | `appearance="default"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `height` | `spacing` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| 事件 `change` | `sf-button-group-change` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `spacing` | `tightness` | 用作别名 | — |

#### `<sf-settings>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `head = search (48 / 40 / 40), close in the checks' column` | `head 45 / 41 / 37, close 8 px past the checks` | 正常运行，见 `SF.deprecations` | 2027-01-01 |

#### `<sf-skeleton>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `kind` | `variant` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-slider>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `dots-type="primary-container"` | `dots-type="primary-dark"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `dots-type="primary"` | `dots-type="primary-light"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="light"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="clear"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-inverse"` | `dots-type="dark"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| 事件 `change` | `sf-slide-change` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-slider-range>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `value-display` | `label="none\|text\|tooltip"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `precision` | `decimals` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| 事件 `change` | `sf-range-slider-change` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `change` | `onSliderChange` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `prefix-text` | `prefix` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| — | `text-position` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | — |

#### `<sf-sortable>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| 事件 `sf-sortable-move` | `sf-sortable-intent` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-spinner>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `kind` | `variant` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `size` | `width` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `size` | `height` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `size` | `stroke-width` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `size` | `dot-radius` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `kind="arc"` | `kind="breathing"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `kind="arc"` | `kind="comet"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `kind="arc"` | `kind="dots"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |

#### `<sf-steps>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `items.state="done"` | `items.state="completed"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `items.state="ahead"` | `items.state="default"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `items="items as JSON [{label, state}]"` | `items="label::flag\|label"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `items[i].state = "error"` | `error-step` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| 事件 `sf-steps-change` | `sf-step-change` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| — | `separator-icon` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | — |

#### `<sf-switch>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| 事件 `sf-field-reset` | `sf-field:reset` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-tabs>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `type="underline"` | `type="full"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `scheme="(none)"` | `scheme="outline"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `scheme="(none)"` | `scheme="link"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| 事件 `sf-tabs-change` | `sf-tab-change` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| — | `scheme` | 已移除：无操作，标注于 `SF.deprecations` | 2027-01-01 |

#### `<sf-tag>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `kind` | `type` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status` | `type` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `kind="default"` | `kind="quantity"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `height` | `spacing` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `sf-tag--appearance-outline` | `sf-tag--appearance-surface` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| `kind="checkbox"` | `kind="(none) as a toggle"` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| 事件 `sf-tag-close` | `close` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-tile-metric>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-toast>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `status` | `type` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="neutral"` | `status="default"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `status="info"` | `status="primary"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `sf-toast--neutral` | `sf-toast--default` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `sf-toast--info` | `sf-toast--primary` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-tooltip>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `appearance` | `type` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-tree>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `selection="one"` | `selection="single"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `selection="many"` | `selection="multiple"` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-tree-select` | `sf-tree-selection-change` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-tree-move` | `sf-tree-records-drop` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-tree-attach` | `sf-tree-files-drop` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-tree-open` | `sf-tree-item-click` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-tree-toggle` | `sf-tree-item-toggle` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-tree-item>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `kind` | `type` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| 事件 `sf-tree-item-open` | `sf-tree-item-click` | 正常运行，见 `SF.deprecations` | 2026-12-01 |
| `label` | `text` | 正常运行，见 `SF.deprecations` | 2026-12-01 |

#### `<sf-view>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| `columns[].list` | `list-roles` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| 事件 `sf-view-tree` | `sf-table-tree-intent` | 用作别名 | — |
| 事件 `sf-view-open` | `sf-data-view-open` | 用作别名 | — |
| 事件 `sf-view-deleted` | `sf-data-view-deleted` | 用作别名 | — |
| 事件 `sf-view-answer` | `sf-data-view-answer` | 用作别名 | — |
| 事件 `sf-view-state` | `sf-data-view-state` | 用作别名 | — |
| 事件 `sf-view-tree` | `sf-data-view-tree` | 用作别名 | — |
| 事件 `sf-view-files-drop` | `sf-data-view-files-drop` | 用作别名 | — |
| 事件 `sf-view-save` | `sf-data-view-saved-view-intent` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| 事件 `sf-view-save` | `sf-view-saved-view-intent` | 正常运行，见 `SF.deprecations` | 2027-01-01 |
| 事件 `sf-view-list-open` | `sf-data-view-list-open` | 用作别名 | — |

#### `<sf-view-properties>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| 事件 `sf-view-properties-delete` | `sf-property-view-delete-record` | 用作别名 | — |
| 事件 `sf-view-properties-open` | `sf-property-view-open-record` | 用作别名 | — |
| 事件 `sf-view-properties-close` | `sf-property-view-close` | 用作别名 | — |
| 事件 `sf-view-properties-open-full` | `sf-property-view-open-full` | 用作别名 | — |
| 事件 `sf-view-properties-saved` | `sf-property-view-saved` | 用作别名 | — |
| 事件 `sf-view-properties-failed` | `sf-property-view-failed` | 用作别名 | — |
| 事件 `sf-view-properties-open` | `sf-property-view-open` | 用作别名 | — |
| 事件 `sf-view-properties-delete` | `sf-property-view-delete` | 用作别名 | — |
| 事件 `sf-view-properties-created` | `sf-property-view-created` | 用作别名 | — |
| 事件 `sf-view-properties-cancel` | `sf-property-view-cancel` | 用作别名 | — |
| 事件 `sf-view-properties-state` | `sf-property-view-state` | 用作别名 | — |
| 事件 `sf-view-properties-address-copy` | `sf-property-view-address-copy` | 用作别名 | — |
| 事件 `sf-view-properties-favourite` | `sf-property-view-favourite` | 用作别名 | — |
| — | `unplaced-hint-text` | 已移除：无操作，标注于 `SF.deprecations` | — |
| — | `panel-width` | 旧的：为兼容性而读取，标注于 `SF.deprecations` | 2027-01-01 |

#### `<sf-view-table>`

| 名称 | 旧名称 | 状态 | 移除后 |
|:---|:---|:---|:---|
| 事件 `sf-view-table-select` | `sf-port-output` | 用作别名 | — |
| 事件 `sf-view-table-apply` | `sf-table-action-intent` | 用作别名 | — |
| 事件 `sf-view-table-save` | `sf-table-column-settings-change` | 用作别名 | — |
| 事件 `sf-view-table-create` | `sf-table-create-intent` | 用作别名 | — |
| 事件 `sf-view-table-query` | `sf-table-query-intent` | 用作别名 | — |
| 事件 `sf-view-table-refresh` | `sf-table-retry` | 用作别名 | — |
| 事件 `sf-view-table-expand` | `sf-table-tree-toggle` | 用作别名 | — |
| 事件 `sf-view-table-load-more` | `sf-table-tree-more` | 用作别名 | — |
| 事件 `sf-view-table-move` | `sf-table-rows-reorder` | 用作别名 | — |
| 事件 `sf-view-table-save` | `sf-table:column-settings-change` | 用作别名 | — |
| 事件 `sf-view-table-save` | `onColumnSettingsChange` | 用作别名 | — |
| 事件 `sf-view-table-search-change` | `onSearchEnd` | 用作别名 | — |
| 事件 `sf-view-table-template-save` | `onTemplateSave` | 用作别名 | — |
| 事件 `sf-view-table-filter-change` | `onFilterUpdate` | 用作别名 | — |
| 事件 `sf-view-table-select` | `sf-table-select` | 用作别名 | — |
| 事件 `sf-view-table-apply` | `sf-table-apply` | 用作别名 | — |
| 事件 `sf-view-table-save` | `sf-table-save` | 用作别名 | — |
| 事件 `sf-view-table-column-settings-reset` | `sf-table-column-settings-reset` | 用作别名 | — |
| 事件 `sf-view-table-create` | `sf-table-create` | 用作别名 | — |
| 事件 `sf-view-table-filter-change` | `sf-table-filter-change` | 用作别名 | — |
| 事件 `sf-view-table-query` | `sf-table-query` | 用作别名 | — |
| 事件 `sf-view-table-refresh` | `sf-table-refresh` | 用作别名 | — |
| 事件 `sf-view-table-search-change` | `sf-table-search-change` | 用作别名 | — |
| 事件 `sf-view-table-sort-change` | `sf-table-sort-change` | 用作别名 | — |
| 事件 `sf-view-table-template-delete` | `sf-table-template-delete` | 用作别名 | — |
| 事件 `sf-view-table-template-save` | `sf-table-template-save` | 用作别名 | — |
| 事件 `sf-view-table-template-select` | `sf-table-template-select` | 用作别名 | — |
| 事件 `sf-view-table-toolbar-action` | `sf-table-toolbar-action` | 用作别名 | — |
| 事件 `sf-view-table-reference-open` | `sf-table-reference-open` | 用作别名 | — |
| 事件 `sf-view-table-expand` | `sf-table-expand` | 用作别名 | — |
| 事件 `sf-view-table-load-more` | `sf-table-load-more` | 用作别名 | — |
| 事件 `sf-view-table-rows-drag` | `sf-table-rows-drag` | 用作别名 | — |
| 事件 `sf-view-table-move` | `sf-table-move` | 用作别名 | — |
| 事件 `sf-view-table-cell-set` | `sf-table-cell-set` | 用作别名 | — |
| 事件 `sf-view-table-view-change` | `sf-table-view-change` | 用作别名 | — |
| 事件 `sf-view-table-window` | `sf-table-window` | 用作别名 | — |

## 另请参阅

- [在页面中使用组件](/zh-hans/guide/smart-components/page/)介绍事件在元素上的表现。
- [服务器数据](/zh-hans/guide/smart-components/data/)介绍宿主响应和数据状态。
- [检查](/zh-hans/guide/smart-components/quality/)介绍名称检查。
