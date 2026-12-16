---
title: "从哪里获取规范"
description: "找到 Composition Recipe、区域、路由和编辑器字段的规范套件，并据此检查自己的构建。"
---

# 从哪里获取规范

指南讲解如何使用布局，准确的规则由框架的**规范套件**定义：

- **Recipe**（`simai.composition-recipe` 标准）：包含算法说明、Recipe、输入和依赖清单的模式、限制、带预期结果的参考用例，以及记录所有规范文件摘要的锁文件。
- **Composition Regions**、**Composition Routing** 和**编辑器字段**分别提供区域、路由和属性字段的规范套件。Composition Routing 套件 1.1.0 使用不含版本的值类型名称，旧的带版本标识可读取至 2026-12-01，见[类型名称](/zh-hans/guide/layouts/reference/value-types/#类型名称)。

套件位于 `ui` 发行包（`distr/core/contracts/composition-*`）和 AI 文档目录（`/ai/standards/composition-recipe/<version>/`）中。根索引通过标识符 `urn:simai:framework:composition-recipe:specification` 定位它们。目录提供技术资料，数据权限和发布权限仍由项目控制。

文档站提供以下 Recipe 规范文件：

| 文件 | 校验内容 |
|:---|:---|
| [算法说明](/ai/standards/composition-recipe/1.1.0/README.md) | 完整构建算法，建议首先阅读 |
| [Recipe 模式](/ai/standards/composition-recipe/1.1.0/recipe.schema.json) | 构建计划 |
| [输入模式](/ai/standards/composition-recipe/1.1.0/inputs.schema.json) | 已授权的项目数据与设置快照 |
| [锁文件](/ai/standards/composition-recipe/1.1.0/contract.lock.json) | 所有规范文件的确切摘要 |
| [页头示例](/ai/standards/composition-recipe/1.1.0/fixtures/header-switch.json) | 两种页头变体的预期 Document 与依赖清单 |
| [格式名称](/ai/standards/composition-recipe/1.1.0/fixtures/format-names.json) | 格式名与规范化配置名的两种形式，以及不带版本的形式所对应的摘要 |

1.1.0 版支持不含版本的格式名。Recipe、模板清单、输入和依赖清单的模式均接受以下形式：

- 旧标识 `simai.composition.<name>.v1`，可省略 `schema_version` 或使用 `"schema_version": 1`。
- 不带版本的 `simai.composition.<name>`，必须同时写入 `"schema_version": 1`。

规范化配置可名为 `simai.recipe.canonical-json.v1` 或 `simai.recipe.canonical-json`，两者表示同一算法，生成的字节和摘要相同。构建器接受 `executionContract.canonicalization` 中的任一名称，并在依赖清单中原样记录。未指定时使用旧名；其他名称会导致 `incompatible_profile`。

Recipe 的形式决定结果的形式。旧式 Recipe 生成与 1.0.1 规范一致的 Document 字节及摘要，因此沿用旧式的页头示例未发生变化。采用无版本格式名时，Document（`simai.composition.document`）和依赖清单（`simai.composition.dependencies`）也使用无版本名称。摘要仅因 `schema` 字段不同而改变，示例中记录了对应值。因此 `sf-upgrade` 不会改写已保存的 Recipe、模板清单或输入。是否迁移到新摘要由所有者决定。1.1.0 的算法、限制与值模式均与 1.0.1 相同。

参考用例可用于检查自己的构建器，也可检查 AI 是否编造了字段、节点类型或数据获取方式。页头示例通过 `headerMode` 选择模板，未选变体的来源不会被读取：

| `headerMode` 值 | 使用的模板 | 未使用的来源 |
|:---|:---|:---|
| `compact` | `header.compact` | `header.expanded` |
| `expanded` | `header.expanded` | `header.compact` |

将构建接入站点前，请比较自己的结果与预期的 Document 和依赖清单。在项目中编写 Recipe、开发产品适配器或[向 AI 分派任务](/zh-hans/guide/standards/ai/)时，请查阅此套件。

Recipe 在框架标准中的位置及依赖它的要求见 [Recipe（`simai.composition-recipe`）](/zh-hans/guide/standards/map/)。
