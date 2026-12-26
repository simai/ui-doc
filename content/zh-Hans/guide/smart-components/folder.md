---
title: "组件目录与清单"
description: "智能组件由何处生成，组件文件夹包含五个由人工编写文件，以及构建过程生成的文件；哪些名称已预留，manifest如何编写，以何种形式保存，什么是契约指纹，以及与示例文件同目录的其他内容。"
---

# 组件目录与清单

本页面向组件作者，说明组件的开发位置、目录结构、哪些文件由作者编写、哪些文件由构建生成、哪些名称已保留，以及完整的 `component.json` 清单如何编写和保存。还介绍了构建过程如何跟踪接口的变更。

## 组件的开发位置

层从上到下排列，依赖关系仅向下查看：

:::diagram {engine=mermaid title="组件分层：产品使用组件集和 SIMAI Framework，组件集依赖 SIMAI Framework，依赖关系只指向较低层级"}
flowchart TB
    products["产品和参考应用"]
    partners["合作伙伴与项目包"]
    sets["组件集：view、chat、mail、editor、effects、chart、pro"]
    framework["SIMAI Framework：基础构件"]
    products -->|使用| sets
    products -->|使用| framework
    partners -->|依赖| sets
    sets -->|依赖| framework
:::

产品包括 Larena、Bitrix 解决方案、邮件和聊天功能，标准应用为 ui-admin 和 ui-chat。SIMAI Framework 采用 Apache-2.0 许可证。

- SIMAI 智能组件在 SIMAI 框架及其[组件集合](/zh-hans/sets/)（view、chat、mail、editor、effects、chart、pro）中发挥作用。仅它们提供名称 `sf-`。
- 产品及组件集合的示例应用不予提供。若缺少所需组件，则在集合中创建，基础组件位于 SIMAI Framework 中。
- 产品屏幕是这些组件的**组合组件**，由产品描述，而非新标签。可复用的屏幕作为组件迁移到集合中。
- 集合依赖于 SIMAI Framework；SIMAI Framework 不依赖于其上层任何内容。
- 合作伙伴或项目客户可发布其部件包，使用自定义前缀。该包依赖于 SIMAI Framework 或组件集，但反向不成立——参见 [合作伙伴和项目包](/zh-hans/guide/smart-components/packages/)。

## 组件目录

智能组件位于一个与标签名称相同且无前缀的文件夹中：`sf-button` → `button/`。根据标准 1.4，开发者需在其中编写**五个文件**，其余工作由构建（build）过程完成。

:::diagram {engine=mermaid title="1.4 版组件目录：五个文件由作者编写，其余由构建过程生成"}
flowchart LR
    subgraph authored["作者编写"]
        direction TB
        manifest["component.json：契约"]
        examples["examples.json：示例"]
        code["index.js 和 js：代码"]
        words["lang：各语言的词条"]
        text["docs.md：文档"]
    end
    build(["构建"])
    subgraph generated["构建生成"]
        direction TB
        rule["rule.js 和 aliases.json"]
        registry["smart.manifest.json 和 meta.mjs"]
        studio["studio.fixture.json 和 studio.scenario.json"]
        probe["probe.json"]
        snapshots["static：初始视图快照"]
    end
    manifest ~~~ examples ~~~ code ~~~ words ~~~ text
    rule ~~~ registry ~~~ studio ~~~ probe ~~~ snapshots
    authored --> build
    build --> generated
:::

**有人写道：**

| 文件 | 它存储什么 |
|:---|:---|
| `component.json` | manifest：唯一的契约来源。其中包含加载器（`relations`）、旧名称的别名（`aliases`）、加载器规则（`x-rule`）以及目前仅注册表知晓的内容（`x-registry`） |
| `examples.json` | 以 `{"examples": […]}` 形式示例，Studio 示例（`studio`）和对应页面（`pages`） |
| `index.js` 和文件夹 `js/` | 元素代码：行为与模板 |
| `lang/<语言>.json` | 用于人们的语言，按文件语言 |
| `docs.md` | 一段文档语言文字 |

如果需要 SIMAI Framework 超类和令牌的样式，相关文件夹位于 `scss/`。`skeleton.html` 表示，仅在从截图导出的骨架结构不正确时；目前仅有一个问题——来自 `sf-profile-picker`。

**生成布局：**

| 文件 | 组成 | 谁在阅读 |
|:---|:---|:---|
| `rule.js` | `relations` 和 `x-rule` | 加载器 |
| `aliases.json` | `aliases` | 旧名称的别名（带日期） |
| `smart.manifest.json` | `component.json`, `lang/`, `rule.js` | 目录：本网站的目录，Studio的目录，UI-VSCode的提示 |
| `meta.mjs` | 设置及其术语 | Studio：属性描述 |
| `studio.fixture.json`, `studio.scenario.json` | 示例 `studio` | Studio |
| `probe.json` | 对应页面 `pages` | 浏览器兼容性测试 |
| `static/<模板>/<示例>.html`, `static/sheets.json` | 浏览器捕获的示例 | 初始视图，参见 [第一帧](/zh-hans/guide/smart-components/first-paint/#构建时生成快照) |

- 生成的文件目前暂存于该文件夹中，并与源代码一同提交，但不会手动编辑：构建检查会将每个文件与理想构建结果进行对比，并不允许存在差异。
- 生成器：`scripts/generate-component-files.mjs` 在 simai/ui-source: `--check` 仅用于比较，`--write` 用于记录。键 `--package` 在包目录上触发其运行。
- 初始视图的截图通过一条命令重新获取，当视图发生变更时（参见 [作者规则](/zh-hans/guide/smart-components/authors/))。

组合组件在清单中添加布局文件 `layout.<名称>.html` 和部分 `rules`。

组件文档页面——是文本 `docs.md`，后接生成的索引和生成的示例。对其不再有其他内容：`docs.md` 旁无第二段文本。

没有仅为了入口点而导入其他文件的文件。

**为什么需要五个文件。** 当目录、Studio 和试用版通过各自的文件重复契约内容时，它们在 `component.json` 中出现分歧：在版本 1.3 的登记表中，`sf-button` 缺失了事件 `press`，`sf-tree` 有六个版本 2.0 的事件，`sf-view-table` 有十三项列表设置，这些错误在网站目录、Studio 目录和编辑器提示中均被观察到。根据标准 1.4，所有这些内容均来自一个文件。人工处理更少：`sf-button` 契约文件由 5 个减少为 12 个（1189 行减少为 1728 行），`sf-tree` 由 5 个减少为 11 个。

**今日的组件位置。** SIMAI Framework 中的所有智能组件——均为 1.4 版本：每个组件都会逐字生成所有文件。模板-标记 `template.html` 仍为目标：大多数组件通过 JavaScript（`js/templates/`）绘制标记。初始视图与此无关——快照记录的是动态元素绘制的内容，而将标记转入模板的组件将保存相同的快照。这不被视为独立的转移操作。

## 保留名称

无法命名设置、值、事件、操作、数据键或角色：

- `props`, `api`, `view`, `scope`, `parts`, `receive`, `render`, `connected`, `disconnected`, `updated`, `outside`, `data`;
- 以基础接口的名称（`template`, `focus`, `blur` 等）；
- 名称以 `_` 或 `sf` 开头；
- 名称与 camelCase 形式匹配属性 `HTMLElement.prototype` 或其父级组件：`id`，`role`，`title`，`hidden`，`slot`，`children`，`part`，`lang`，`dir`，`style`，`dataset` 及其他。

最后一点来自实践经验：`id` 的设置会提取 DOM 识别符，`children` 是一个 getter，会抛出错误，而 `role` 被转换为 ARIA 属性。manifest 的检查会从浏览器中的原型获取该列表，而不是从副本中获取。

**无障碍属性——不是设置。** `aria-*` 和 `role` 是宿主属性。基础读取它们以获取无障碍名称，并将其传递给承载角色的元素；清单不将它们声明为设置。其他原型名称，在提供的清单中出现（`title`、`prefix`、`blur`、`spellcheck`），会以带日期的别名进行重命名。

`state` 未预留：这是数据状态的词典字段。运行时的辅助字段保持封闭（`#fields`），对外仅展示基础接口。

## 名称的大小写

| 哪里 | 大小写 | 示例 |
|:---|:---|:---|
| 清单，属性，数据键，规则 | kebab-case | `has-more`, `only-active` |
| JavaScript中的属性 | camelCase | `hasMore` |
| 事件 `detail` 的字段 | camelCase 在元素上，kebab-case 在清单中 | `inheritedValue` / `inherited-value` |

一个由另一个推导得出，在构建过程中；作者仅编写一种形式。

## 完整清单

标准切换器清单示例——并非提供版 `sf-switch`（版本 1.3.4 以及八个 CSS 变量）。该示例包含七项内容、无障碍名称的来源、每键操作行为及一个公开的 CSS 变量（当前组件共有 5–10 个）：

```json
{
  "id": "smart.switch",
  "tag": "sf-switch",
  "version": "1.2.0",
  "kind": "leaf",
  "family": "switch",
  "traits": ["field-inherit@1"],
  "settings": {
    "size": {"type": "enum", "values": ["1/2", "1", "2"], "default": "1"},
    "label": {"type": "string", "slot": "label"},
    "help": {"type": "icon"},
    "name": {"type": "string"},
    "value": {"type": "string", "default": "on"}
  },
  "values": {
    "checked": {"type": "boolean", "optional": true, "default-from": "checked", "reflect": true},
    "effective-checked": {"type": "boolean", "summary": "What the person sees, the inherited state included"}
  },
  "events": {
    "change": {"carries": "native"}
  },
  "actions": {},
  "form": {"value": "checked", "submits": "value", "reset": "default"},
  "templates": {"default": {"file": "template.html"}},
  "styles": "styles.scss",
  "examples": "examples.json",
  "docs": "docs.md",
  "lang": "lang/",
  "accessibility": {"role": "switch", "name": {"from": ["label", "slot:label", "aria-label"]},
                    "keys": {"Tab": "reach", "Space": "toggle:checked"}},
  "host-states": {"data-inherited": "boolean"},
  "css-variables": {"--sf-switch-checked-background-color": {"type": "color", "state": "checked"}}
}
```

| 字段 | 用途 | 在哪里更详细 |
|:---|:---|:---|
| `id`, `tag`, `version`, `kind`, `family`, `package` | 这是谁？家庭、包和界面版本 | [名称和通用术语](/zh-hans/guide/smart-components/names/), [合作伙伴和项目包](/zh-hans/guide/smart-components/packages/) |
| `traits`, `implements` | 连接的通用特性与接口，该组件实现的 | [表单字段](/zh-hans/guide/smart-components/forms/), [插槽](/zh-hans/guide/smart-components/slots/) |
| `settings`, `values`, `events`, `actions` | 接口 | [组件模型](/zh-hans/guide/smart-components/model/) |
| `form`, `validity` | 智能组件如何参与表单？ | [表单字段](/zh-hans/guide/smart-components/forms/) |
| `templates`, `presentation`, `styles` | 标记、骨架和样式 | [标记与模板](/zh-hans/guide/smart-components/markup/) |
| `relations`, `aliases`, `x-rule`, `x-registry` | 加载器的连接、旧名称的别名、加载器规则以及目前仅由注册表知晓的内容；从中构建出 `rule.js`、`aliases.json` 和 `smart.manifest.json` | 上面，[名称和通用词](/zh-hans/guide/smart-components/names/) |
| `examples`, `docs`, `lang` | 示例、文本、词语 | 如下及 [语言](/zh-hans/guide/smart-components/language/) |
| `accessibility`, `keyboard` | 角色、名称、键位操作、按部件的键盘、公告 | [无障碍](/zh-hans/guide/smart-components/accessibility/) |
| `host-states`, `css-variables`, `parts` | 宿主的可见状态以及页面可能覆盖的内容 | [外观](/zh-hans/guide/smart-components/look/) |
| `side-effects`, `port`, `connects` | 组件在自身边界之外执行的操作、宿主端口与默认连接点 | [智能组件模型](/zh-hans/guide/smart-components/model/#副作用), [服务器数据](/zh-hans/guide/smart-components/data/) |

顶层字段——封闭列表。标准顺序：`id`, `tag`, `version`, `kind`, `family`, `package`, `traits`, `implements`, `settings`, `values`, `events`, `actions`, `keys`, `roles`, `rules`, `layouts`, `slots`, `form`, `validity`, `selection`, `entry-state`, `window`, `computed`, `layer`, `side-effects`, `keyboard`, `port`, `connects`, `templates`, `presentation`, `styles`, `examples`, `docs`, `lang`, `accessibility`, `host-states`, `css-variables`, `parts`.

- `keys`、`roles`、`rules` 和 `layouts` 仅存在于组合组件；`keys` 始终是组合组件的数据，键盘记录在 `keyboard`。
- 视图 1.4 的文件夹增加了manifest中的`relations`和`aliases`——之前位于`rule.js`和`aliases.json`的内容。
- 非列表字段——若不以 `x-` 开头则报错。`x-` 字段属于工具（`x-studio` 存储画布位置，`x-rule` 和 `x-registry` 读取构建信息）：它们会被保存，但不会在运行时进行验证或读取。
- `$comment` 在任意对象中均可使用。

切换器的操作 `set-checked` 无：将 `checked` 作为设置记录相同内容。

## 清单的保存格式

manifest 由人员、Studio 和 AI 编写，因此文件格式遵循标准：

- JSON 文件使用 UTF-8 编码、LF 换行、不含 BOM，并在文件末尾保留换行符。
- **新文件** 以规范形式打印：缩进两个空格，顶层字段按闭合列表顺序，`settings`、`values`、`events`、`actions`、`keys` 和 `roles` 成员按作者顺序，`rules` 按列表顺序。两个工具打印同一清单时输出完全相同的字节。
- **现有文件** 以字节方式保存：所有未变更的内容均保持字节不变——空格、如 `0.50` 的数字记录、转义字符。仅输出变更部分，并附邻近内容的缩进。打开并保存而不做修改——保持完全相同的字节。
- 规则顺序保持不变。新规则置于作者指定的位置，与同一事件的其他规则相邻。规则按 `id` 匹配，而非按列表位置。
- **同一键值在对象中被记录两次**，将被拒绝。检查从文本中读取：`JSON.parse` 默默保留最后一个。

简单“拆解并打印”在保存时会无改动地覆盖数百行清单；打印并保存字节不会覆盖任何内容。

## 契约指纹

构建计算接口的**指纹**——SHA-256哈希值，基于规范视图 `settings`, `values`, `events`，包含可移植字段，`actions`，带参数，`slots`, `traits` 和 `implements`。名称和类型纳入指纹，默认值、词语和示例不纳入。指纹写入注册表记录，位于 `version` 旁；作者不填写。

- **构建锁定文件** 为每项组合组件所包含的部件，保存了组合组件构建时使用的版本和指纹。
- **在加载和更新时**，运行时与Studio会将所安装部件的指纹与锁定文件中的指纹进行对比：
  - 相等：无需操作；
  - 接口通过成员进行比较，并在日志中记录变更内容：成员被删除或添加，类型变更，可迁移字段或参数变更；
  - 智能组件的成员发生变更（关联关系、规则触发条件 `on`、可传递字段读取规则、规则请求的操作），——部件因原因 `missing-setting`、`missing-event`、`carries-mismatch` 或 `major-mismatch` 被拒绝，并在两个版本中均生效；
  - 任何其他变更——记录在日志中。
- 每个规则的触发条件和可传递字段在加载时会与所分配部件声明的事件进行比对，而不仅限于首次事件。

角色可为其部件指定较新版本：`"part": "sf-view-table@2"`。加载时，另一较新版本的部件因`major-mismatch`被拒绝，且两个版本均被保留。若无版本，角色将取锁定文件中的版本。角色如何指定部件，详见[组合组件](/zh-hans/guide/smart-components/assemblies/#角色与绑定)页面。

## 示例及其配套文件

`examples.json`：命名示例：设置和预期结果（`expect`）。一个文件同时支持 Studio、文档和测试。

组合组件的示例中有一个场景——一系列步骤，每一步是以下三种之一：

| 场景步骤 | 作用 |
|:---|:---|
| `{"fire": "<角色>.<事件>", "with": {…}}` | 部件事件 |
| `{"set": "<设置>", "to": …}` | 父组件设置配置 |
| `{"act": "<动作>", "with": {…}}` | 父组件请求操作 |

`expect` 该示例包含 `values`：场景后的组合组件值：和 `events`：其发送出去的命令，按顺序列出。

```json
{"name": "open-a-record",
 "settings": {"collection": "orders"},
 "script": [{"fire": "list.open", "with": {"id": "42"}}],
 "expect": {"values": {"selected": "42"}, "events": ["open"]}}
```

在组件文件夹中，位于 `examples.json` 旁：

| 文件 | 为何 |
|:---|:---|
| `probe.json` | 兼容性测试：组件以与标准测试台相同的方式在浏览器中进行验证；由 `pages` 到 `examples.json` 的构建生成 |
| 宿主记录的响应 | 对于带端口的智能组件：通过生成的适配器进行检查 |
| `baseline.json` | 已知故障，如有 |

每个在 `baseline.json` 中已知的故障均需注明一个检查、示例或可验证场景及其引用：允许该故障的任务或标准章节。无引用的故障不被视为已知故障。

## 另请参阅

- [检查](/zh-hans/guide/smart-components/quality/)：该文件夹中检查的内容。
- [标记和模板](/zh-hans/guide/smart-components/markup/)：在 `template.html` 中书写。
- [组合组件](/zh-hans/guide/smart-components/assemblies/)介绍组合组件清单中的各个分区。
- [Studio](/zh-hans/guide/smart-components/studio/)：Studio如何打开和保存清单。
