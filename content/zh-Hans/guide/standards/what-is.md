---
title: "什么是标准"
description: "本页介绍 Framework 标准的含义、与其他文档的区别及其书写格式。"
---

# 什么是标准

本章说明 Framework 标准的含义，以及编写各项标准时使用的统一格式。

## 什么是标准

**标准**是一组书面要求，规定必须满足哪些条件，而非具体如何实现。组件、应用和检查程序可以依照同一套要求，明确判断是否符合标准。

### 标准包含哪些内容

标准只包含与实现无关的要求。例如，同一页上的两个实例不共用标识符、每次变更都带有修订号、旧名称按计划退出使用。

事件名称、CSS 类、列宽等组件实现细节应写在组件文档中。

Framework 要求每项标准包含 15 至 20 条要求，并通过检查强制执行此限制。如果超过此范围，说明有实现细节混入了标准。

### 标准与其他文档的区别

1. **已发布的标准不可变。** 已发布文件的字节不再修改。修正在新版本中发布，旧版本继续可用。
2. **使用哈希值锁定标准。** 依赖某项标准时，须指明版本和文件确切字节的 SHA-256 哈希值，单凭地址不足以确定内容。
3. **标准有两种形式。** 文档页面供人阅读；程序读取 `standard-contract` 格式的 JSON 封装文件。文档站在 `/ai/standards/<id>/<version>/standard.json` 发布这些文件。Framework 源码（`contracts/standards/`）是权威来源；如果内容不一致，以源文件的字节为准。

### 由谁证明符合标准

标准本身不能证明符合性。具体组件和应用需要运行检查，或逐条说明如何满足要求。

### 另请参阅

- [标准的格式：Standard Contract](#标准的格式-standard-contract)介绍每项标准使用的格式。
- [标准一览](/zh-hans/guide/standards/map/)列出 Framework 的各项标准。
- [变更生命周期与兼容性](/zh-hans/guide/connection/change-lifecycle/)说明旧名称如何从 Framework 中移除。

## 标准的格式：Standard Contract

**Standard Contract**（`standard-contract`）是所有 Framework 标准采用的统一格式。一个检查程序因此可以读取任何标准，并明确核对其字段、要求和依赖。

该格式由 AI First 项目定义和维护。Framework 保存已锁定的模式副本（`contracts/standards/standard-contract-1.0.schema.json`），并记录副本的来源修订号和哈希值。标准检查因此不依赖外部仓库。文档站也发布同一份模式：[`/ai/standards/standard-contract/1.0.0/standard.schema.json`](/ai/standards/standard-contract/1.0.0/standard.schema.json)。

### 标准封装文件

每项标准都封装为一个文件。必填字段如下：

| 字段 | 内容 |
| :--- | :--- |
| `format`, `formatVersion` | 格式名称始终为 `standard-contract`，以及该格式的版本。 |
| `id` | 标识符，例如 `simai.composite-component`。 |
| `version` | 标准的完整版本号：`<major>.<minor>.<patch>`。 |
| `title` | 名称 |
| `appliesTo` | 适用对象，例如 `simai.framework.component`、`simai.framework.composite-component`。 |
| `requirements` | 要求列表 |

可选字段如下：

- `extends`、`uses`、`references`：与其他契约的关系，参见[标准之间的关系](#标准之间的关系)。
- `specification`：指向本格式模式的引用。
- `extensions`：所有者和版本信息。

文件路径必须与标识符和版本对应：`contracts/standards/<id>/<version>/standard.json`。

### 要求及其级别

每条要求都有标识符、级别、正文和验证方式。示例如下：

```json
{
  "id": "mutation-carries-revision",
  "level": "must",
  "text": "Every mutation carries the revision the client last saw…",
  "verification": "manual"
}
```

要求的级别如下：

| 级别 | 中文表述 | 含义 |
| :--- | :--- | :--- |
| `must` | 必须 | 违反要求时，组件即不符合标准。 |
| `should` | 应当 | 允许例外，但必须在组件文档中记录理由。 |
| `may` | 可以 | 允许使用的功能，并非必须实现。 |

验证方式如下：

- `manual`：作者说明通过何种方式满足要求。
- `equals`：机器检查属性 `property` 的值是否等于 `value`。此方式只用于强制要求。

`guidance` 字段提示代码中落实要求的位置，例如“Framework: held by tests/change-lifecycle.contract.test.mjs”。

### 标准之间的关系

| 关系 | 含义 | 义务 |
| :--- | :--- | :--- |
| `extends` | 继承 | 父标准的所有要求均适用于子标准，不得取消或重复声明。 |
| `uses` | 依赖另一个契约（模式、策略或语法） | 不继承任何要求，但锁定所依赖文件的字节。 |
| `references` | 参考资料 | 无 |

引用规则如下：

- `extends` 中的引用必须包含路径和 SHA-256 哈希值。
- `uses` 和 `references` 中的路径可选；如果给出路径，也必须给出对应的哈希值。没有哈希值的本地文件引用不被接受。

### 使用哈希值锁定版本

格式的核心规则是：**使用方通过本地副本的路径及其 SHA-256 哈希值来锁定标准。** 单凭地址无法完整确定规范依据，因为同一地址日后可能返回不同的字节。

Framework 还规定以下三条规则：

1. **现行标准只能锁定冻结的副本。** 依赖文件位于 `contracts/standards/pinned/`，不直接引用工作文件。否则，下一次修改工作模式时就会使已发布的标准失效。
2. **锁定的版本必须与文件自身声明的版本一致。** 模式通过 `x-simai-version` 声明版本，锁文件则使用 `version`。如果同一版本号对应两个不同的文件，检查程序会拒绝此次锁定。
3. **历史目录保存已发布的原始字节。** 被取代的版本仍保留在 `contracts/standards/history/<id>/<version>/standard.json`，锁定旧版本的使用方仍然有效。

因此，即使要求文本完全相同，只要所锁定依赖的字节发生变化，也须更新标准的版本。

### 如何验证标准格式

`tests/standards.contract.test.mjs` 属于所有者的发布检查（参见[所有者的发布检查](/zh-hans/guide/standards/framework-checks/#所有者的发布检查)）。它读取各标准封装文件并执行以下检查：

- 文件是否符合锁定的模式副本，且不含多余字段。
- 文件路径是否与标识符和版本号一致。
- 要求的标识符是否唯一，级别是否合法。
- 要求的数量是否在 15 至 20 条之间。
- 逐个读取文件字节，重新计算每个已锁定文件的哈希值。
- 子标准是否仅适用于父标准所覆盖的类型，且未重复声明继承的要求。
- 现行标准是否只锁定 `pinned/` 中的文件，历史目录是否保留已发布版本。
- 模式副本的来源是否已有记录。

### 另请参阅

- [什么是标准](#什么是标准)解释标准的含义。
- [标准一览](/zh-hans/guide/standards/map/)列出使用此格式的标准。
- [所有者的发布检查](/zh-hans/guide/standards/framework-checks/#所有者的发布检查)介绍包含格式检查在内的发布检查。
