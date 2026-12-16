---
title: "使用 AI"
description: "Framework 提供哪些机器可读的数据源，发生冲突时以哪个为准，以及 AI 在项目中使用和开发 Framework 时应遵守哪些规则。"
---

# 使用 AI

本章介绍 Framework 的机器可读数据源，以及 AI 在项目中使用 Framework 和修改 Framework 本身时须遵守的规则。

## 使用 AI

无需阅读源码即可使用 Framework：每条规则都有机器可读的数据源。AI 助手应依据锁定版本中的标准、清单和变更记录工作，无需猜测。本节介绍这些数据源及其使用规则。

### 机器可读的数据源

| 来源 | 位置 | 提供的内容 |
| :--- | :--- | :--- |
| 文档索引 | 文档站根目录下的 `/ai.json` | AI First 1.0 格式的索引。列出所有已发布的页面与规范文件，以及地址、语言和 SHA-256 哈希值；下文介绍其结构。 |
| 文档页面 | 各页面目录下的 `ai.md` 和 `ai.json` | 页面正文与演示代码，包括 JavaScript |
| 文档所述的发行包 | `/ai/framework-lock.json` | 文档站描述的发行包：`runtime.pair_id` 中的发行标识符，以及交付内容的修订号和哈希值。这是**文档站自身**的锁文件。`runtime.boot` 中的路径（`core.css`、`core.js`、`smart-base.js`）指向可读文件；同目录中还包含页面运行时加载的 `.min` 压缩版本（参见[压缩文件](/zh-hans/guide/connection/loader/#压缩文件)）。`package_projections.<name>.receipt` 是组件包交付凭据的摘要，含 `schema` 和 `framework_source` 字段；完整凭据采用 `package-receipt.json` 格式（参见[产品组件包](/zh-hans/guide/introduction/structure/#产品组件包)）。 |
| 标准 | `/ai/standards/<id>/<version>/` | 标准契约文件，Standard Contract、清单、端口、片段描述文件和效果清单的模式，以及 Composition Recipe 套件。按版本发布，例如 `/ai/standards/simai.interface-fragment/1.1.1/standard.json`、`/ai/standards/simai.effect/1.5.0/standard.json`、`/ai/standards/interface-fragment-schema/1.2.0/descriptor.schema.json` 和 `/ai/standards/effect-schema/1.3.0/effect.schema.json`。 |
| 端口 | `ui` 中的 `distr/core/contracts/ports/<port>/<version>/`，以及文档站上的 `/ai/ports/<port>/<version>/`。 | 端口声明和一致性测试套件。发行包中包含所有已发布的版本。 |
| 组件清单 | 组件目录下的 `smart.manifest.json`：在 `ui` 中为 `distr/smart/<folder>/`，在产品组件包源码中为 `src/smart/<folder>/`。文档站不发布组件清单。对指定的发行版，使用 `https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/smart/<folder>/smart.manifest.json`；对 `pro` 组件包，在 `simai/ui-pro` 中切换到凭据指定的包提交，读取 `components/src/smart/<folder>/smart.manifest.json` | 组件契约与 `ai_guidance` 部分 |
| 组件包参考文件 | `ui` 中的 `distr/core/contracts/packages/<name>.package.json` | 组件包提供的元素，以及每个元素依赖 Framework 的哪些部分 |
| 变更记录 | 公开仓库 `simai/ui-source` 中的 `contracts/changes/journal.json`（参见[变更记录](/zh-hans/guide/connection/change-lifecycle/#变更日志)） | 哪些名称已更改、新名称是什么、何时移除旧名称以及如何替换 |
| 加载规则 | `ui` 中的 `distr/core/js/core-rules.js` 和 `distr/rule/` | 标签与目录的对应关系：`cl-<folder>` 规则的 `tags` 字段列出标签，例如 `cl-buttons` → `sf-button`，目录为 `distr/smart/buttons/`。 |
| 升级报告 | 在 `simai/ui-source` 的工作副本中切换到发行包的源码提交，然后运行 `node scripts/sf-upgrade.mjs <project> --json`（参见[`sf-upgrade` 工具](/zh-hans/guide/connection/updating/#sf-upgrade-工具)）。 | 项目中哪些地方使用了旧名称，以及相应的处理方法 |

`/ai/framework-lock.json` 与项目锁文件（见[版本：如何锁定发行版](/zh-hans/guide/connection/versions/)）是两个不同的文件。项目的发行版取自项目锁文件。AI 将其与 `/ai/framework-lock.json` 的 `runtime.pair_id` 字段比较（例如 `ui-87018fb0417e`）：如果发行版不同，说明网站文档描述的是另一个发行版，AI 应指出这一点，而不是直接照搬文档。

清单的 `ai_guidance` 部分包含以下字段：

- `use_when`：何时使用组件。
- `do_not`：应避免的操作。
- `required_reads`：使用前必读的文档。
- `minimal_example`：可以运行的最简标记。
- `owner_commands`：所有者用来验证变更的命令。

详见[AI 使用指南](/zh-hans/guide/smart-components/ai/)。

`composer docs:build` 从同一组源文件生成网站和面向 AI 的内容。`composer docs:ai:check` 会重新计算文本及其哈希值；文件被更改或缺失均会导致检查失败。导出过程还会逐个核对 Recipe 套件文件与已锁定规范套件的对应文件，并核验整体指纹。导出不能证明每句话都正确：一旦行为发生变化，必须重新审查相关页面的内容。

### 在哪里查阅文档

文档的永久公开地址为 [https://ui.simai.io/](https://ui.simai.io/)。AI 索引位于根目录 [https://ui.simai.io/ai.json](https://ui.simai.io/ai.json)，发行信息位于 `https://ui.simai.io/ai/framework-lock.json`。各页正文位于对应目录的 `ai.md` 中，例如 `https://ui.simai.io/zh-hans/guide/standards/ai/ai.md`。

文档站只描述一个发行包，即 `/ai/framework-lock.json` 中的发行包。助手无法自行发现站点地址，应在任务说明或项目指令文件中提供地址（见下文）。本地构建的站点副本只能在本地环境中访问，外部系统无法读取。

### 索引结构

`/ai.json` 索引采用 AI First 1.0 格式（`"format": "ai-first"`、`"formatVersion": "1.0"`、`"document": "manifest"`）。它描述文档资源，并引用发行包文件（`frameworkLock`）和目录文件 `/ai/catalogs/01.json`、`/ai/catalogs/02.json` 等。每份目录最多包含一百条记录，每个引用均有 SHA-256 哈希值。每条目录记录描述一个知识项：

| 字段 | 内容 |
| :--- | :--- |
| `id` | 稳定标识符，例如 `urn:simai:framework:composition-recipe:specification` |
| `kind` | `knowledge` 表示页面或规范文件，`contract` 表示端口 |
| `title`, `description`, `language` | 标题、说明和语言 |
| `revision` | 内容的 SHA-256 哈希值 |
| `source`, `representations` | 文件地址；每种表示形式都包含 `href`、`mediaType` 和 `sha256` |
| `htmlPage` | 与该知识项对应的站点页面 |

每个页面目录都包含 Markdown 正文（`ai.md`）及 JSON 描述（`ai.json`）。Markdown 包含演示代码和 JavaScript，AI 无需从页面 HTML 猜测各标签页的内容。使用 Composition Recipe 组装页面时，在索引中查找 `urn:simai:framework:composition-recipe:specification`。该条目指向完整算法，旁边还有模式、约束和基准示例（参见[在哪里查找规范](/zh-hans/guide/layouts/reference/specification/)）。

### 权威来源的优先级

各来源不一致时，依照以下优先级处理：

1. **项目锁定的已发布发行包。** 查阅 `simai/ui` 仓库发布提交中的 `distr/` 和 `contracts/`；对于产品组件包，使用其交付凭据指定的构建产物。以这些文件的实际字节为准。所有者在 `ui-source` 中维护源码，并据此生成可复现的发行包（参见[可复现的发布](/zh-hans/guide/standards/framework-checks/#可复现的发布)）。
2. **对应版本的契约。** 包括组件清单、标准文件、端口和变更记录。
3. **参考文档。** 对应组件、工具类或令牌的参考页面。
4. **指南。** 本文及标准页面。
5. **示例和 Playground。** 用于说明用法，不定义契约。

最新分支、其他项目或对其他版本的记忆都不能作为锁定版本的依据。如有差异，请在 [`simai/ui-source` 的 Issues](https://github.com/simai/ui-source/issues) 中注明项目版本、来源所述内容和发行包的实际行为。

### 使用 AI 在项目中应用 Framework

使用 SIMAI Framework 编写项目代码的 AI 助手应遵循以下规则：

- 确认项目锁定的发行包和已安装产品组件包的交付凭据，只使用对应版本的文档和清单。
- 只有项目声明了某个组件包，才能使用其中的组件（参见[组件包](/zh-hans/guide/connection/loader/)）。
- 编写标记前先阅读相应的参考文档。对于智能组件，先阅读 `ai_guidance.required_reads` 指定的内容，并从 `minimal_example` 开始。
- 只使用已有的类、令牌、属性、值和事件。不要类推其他库的用法。给每项选择注明来源。
- 使用规范名称 `appearance`、`status`、`kind`、`size` 和 `scheme`。值和工具类使用逻辑方向 `inline-start`/`inline-end`（例如 `placement="inline-start"` 和 `m-inline-start-2`），属性名使用 `start`/`end`（例如 `icon-start`）。新标记中不使用旧名称。
- 用令牌和角色设置颜色，用逻辑方向表示位置，使用同一套尺寸阶梯。
- 项目数据、权限和决策保留在项目中。不要将生成的 `ui` 代码或构建后的组件包复制到项目源码中。
- 依据变更记录升级项目。先运行 `node scripts/sf-upgrade.mjs <project> --apply` 执行机械替换，再按照相应条目的说明和示例逐项手工处理，不自行猜测映射关系。
- 在浏览器中使用锁定的版本检查加载、控制台、键盘、焦点、两种主题、移动视口宽度、空状态及错误状态。

以下任务示例说明如何指定项目锁定的版本，并要求助手注明来源：

```text
为一个基于 SIMAI Framework 的项目构建操作面板，使用项目锁文件中指定的版本。
只使用该版本参考文档和清单中列出的类和组件。
为每项决定注明来源。不要编造参数或事件。
检查移动视口宽度、键盘操作、两种主题以及控制台错误。
```

示例任务指定了版本、限制了可用来源，并列出检查项。缺少这些信息，助手可能参考其他版本或编造参数。

**助手的指令文件。** 为免在每项任务中重复规则，可在项目根目录添加助手能读取的指令文件，例如 `AGENTS.md`、`CLAUDE.md` 或同类文件：

```markdown
# 本项目中的 SIMAI Framework

- Framework 版本：参见项目锁文件（`simai-framework.lock.json`）。
- 文档：https://ui.simai.io/ （AI 索引为 /ai.json）。
  如果 /ai/framework-lock.json 中的 `runtime.pair_id` 与项目版本不一致，
  请指出差异，不要直接套用该版本的文档。
- 规则：https://ui.simai.io/zh-hans/guide/standards/ai/ai.md 和
  https://ui.simai.io/zh-hans/guide/smart-components/ai/ai.md。
- 只使用已有的类、令牌、属性和事件。为每项决定注明参考页面或清单。
- 仅使用 `node scripts/sf-upgrade.mjs` 并依据变更记录升级版本。
- 完成前，在浏览器中检查控制台、键盘操作、两种主题和移动视口宽度。
```

请根据实际项目替换锁文件名称和路径。

### 使用 AI 开发 Framework

修改 Framework 的规则更严格，因为一个错误就可能影响所有项目。

- **先改契约，再改代码。** 先更新清单、模式、令牌、标准或变更记录，再调整实现。
- **每条新规则都要有测试。** 契约测试验证机制，浏览器测试测量结果。
- **只修改源码。** `ui` 发行包和构建后的组件包由工具生成。
- **暂时保留旧名称。** 将其移入兼容层，并依照策略在变更记录中注明相应条目和日期。
- **测量几何尺寸。** 在桌面和移动视口宽度下测量实际渲染结果。
- **在同一版本中更新文档**（参见[文档发布检查](/zh-hans/guide/standards/framework-checks/#文档发布检查)）。
- **测试候选版本。** 发布前针对已构建的候选产物运行发布检查和浏览器测试。
- **列出跳过的检查。** 说明哪些检查未能执行及其原因。未运行的检查不能算通过。
- **修改标准时发布新版本。** 保留已发布文件的原始内容；将变更连同原因作为新版本发布，并将旧版本保存在历史目录中。
- 公开名称为 SIMAI Framework，技术前缀为 `sf`。

智能组件的专用规则见[AI 使用指南](/zh-hans/guide/smart-components/ai/#使用规则)。

### AI 不应执行的操作

- 修改生成的发行包。
- 根据单个项目通过检查就推断普遍兼容。
- 未在浏览器中检查结果就声称工作已经完成。
- 将 `main` 或最新分支称为已发布版本。
- 为不确定的未来制定要求，或将实现细节写入标准。
- 将跳过或调用方式错误的检查标为通过。

### AI 最终交付的内容

报告应提供可核实的证据，包括：

- 修改了哪些内容、涉及哪些文件及其修订号。
- 运行了哪些检查、各自的结果，以及被检查的候选版本或已发布版本。
- 在浏览器中测量的内容（几何尺寸、焦点、对比度）和视口宽度。
- 变更记录和文档中新增了哪些条目。
- 跳过了哪些检查及其原因。
- 还有哪些未决问题，以及由谁处理。

证据应独立于工作报告进行核实（参见[已发布版本提供哪些保证](/zh-hans/guide/standards/framework-checks/#已发布版本提供哪些保证)）。

### 另请参阅

- [AI 使用指南](/zh-hans/guide/smart-components/ai/)介绍清单的 `ai_guidance` 部分。
- [AI 使用指南](/zh-hans/guide/smart-components/ai/#使用规则)列出智能组件适用的规则。
- [如何升级项目](/zh-hans/guide/connection/updating/#更新项目)介绍依据变更记录升级的方法。
- [Framework 如何自检](/zh-hans/guide/standards/framework-checks/)与[项目如何验证 Framework 的使用](/zh-hans/guide/standards/project-checks/)说明双方各自承担的检查。

## 与其他章节的关系

- 如何锁定版本、升级和查阅变更记录，参见从[如何锁定发布版本](/zh-hans/guide/connection/versions/)到[如何升级项目](/zh-hans/guide/connection/updating/#更新项目)的各节。
- 关于令牌、颜色角色和对比度，参见[设计令牌](/zh-hans/guide/colour/design-tokens/)、[颜色角色](/zh-hans/guide/colour/colour-roles/)和[对比度](/zh-hans/guide/colour/contrast/)。
- [表面](/zh-hans/guide/colour/surfaces/)介绍如何根据上下文（页面、区域、卡片、弹层或反色表面）选择背景。其上只使用半透明叠加层，选中状态则使用 `--sf-primary-container`。关于阴影，参见[表面与阴影](/zh-hans/guide/colour/elevation/)。
- 关于尺寸阶梯、焦点、书写方向和语言，参见[统一的尺寸阶梯](/zh-hans/guide/size-and-type/size-ladder/)，以及从[焦点](/zh-hans/guide/size-and-type/focus/)至[界面语言](/zh-hans/guide/size-and-type/language/)的内容。几何规则见[几何规范与验证](/zh-hans/guide/size-and-type/geometry/#几何尺寸的标准与验证)。
- 关于 Composition Recipe 与组合方式，参见[布局与组合](/zh-hans/guide/layouts/)。
- 关于智能组件的清单、检查和 AI 规则，参见[组件目录与清单](/zh-hans/guide/smart-components/folder/)、[检查](/zh-hans/guide/smart-components/quality/)和[AI 使用指南](/zh-hans/guide/smart-components/ai/#使用规则)。
