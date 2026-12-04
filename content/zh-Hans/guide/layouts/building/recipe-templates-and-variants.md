---
title: "模板、插入点与变体"
description: "Recipe 使用可复用的模板和片段构建页面，并根据设置选择变体。"
---

# 模板、插入点与变体

Recipe 使用可复用的模板和片段构建页面，并根据设置选择变体。本节介绍 Recipe 的术语，以及插入内容、选择分支和引用来源的规则。

## Recipe 术语

Recipe（`simai.composition.recipe`）包含五个概念。

| 概念 | 含义 |
|:---|:---|
| **模板**（template） | 可复用的页面或分区结构，带有参数和命名插入点 |
| **片段**（fragment） | 可复用的部分，**没有**参数或插入点 |
| **插入点**（insertSlot） | 模板中接收调用方内容的位置 |
| **选择**（select） | 根据设置值选择一个分支 |
| **输入**（input） | 已声明的外部值，例如参数、站点设置或内容 |

如果可复用的部分需要接收参数或子元素，无论它在库中叫什么，都应视为模板。向片段引用传入参数会报错。这样每类来源都只有一种可校验的形式。

## Recipe 条目

Recipe 树的每个条目都含有 `id`，并且只使用以下三者之一：

- `node` — 未来 Document 中的常规节点。
- `ref` — 对模板或片段的引用。
- `select` — 分支选择。

节点的插槽中还允许使用 `insertSlot`，表示模板的插入点（参见 [Recipe 术语](#recipe-术语)）。它不能作为 Recipe 的根。

节点内的值也只用一层包装：`literal`（现成的 JSON，不对其内部进行替换）、`input`（已声明的 Recipe 输入），或 `parameter`（最近一次模板调用的参数）。不进行类型转换或表达式求值。

## 示例：带两种页眉的文章

文章模板声明 `header` 和 `main` 两个插入点。Recipe 将简洁和扩展两种页眉的选择传入 `header`，将正文传入 `main`：

```json
"slots": {
  "header": [{
    "id": "header-choice",
    "select": {
      "value": {"input": "headerMode"},
      "cases": {
        "compact": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                    "ref": "header.compact", "policy": "pinned", "revision": "r1"}},
        "expanded": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                    "ref": "header.expanded", "policy": "pinned", "revision": "r1"}}
      }
    }
  }],
  "main": [{
    "id": "body",
    "node": {
      "type": "content.paragraph",
      "data": {"content": {"input": "body"}},
      "bindings": [{"input": "body", "target": "content"}]
    }
  }]
}
```

当 `headerMode = expanded` 时，Document 的结构为：页面 → 含“扩展页眉”标题和“页眉附加行”的分区 → 正文段落。使用 `compact` 时没有附加行。Document **不含选择变体的指令**，因为构建时已完成选择。

完整的 Recipe、来源和两种模式的预期结果见[用于验证的 JSON](/zh-hans/demos/guide/composition-recipe/header-switch.json)。可运行示例见[示例：带两种页眉的文章](/zh-hans/guide/layouts/introduction/recipe-document-html/#示例-两种页头的文章)。

## 插入规则

- 传入的插槽内容会**替换**模板中的默认内容。
- 未传入插槽时，**使用**默认内容。
- 显式传入空数组 `[]` 表示**清空**插入点。
- 如果传入的插槽没有被使用，则报错，以免丢失作者提供的数据。
- 展开后校验插槽限制，然后按最终节点类型的清单再次校验。

## 分支选择规则

- 选择值必须是预先列出的字符串。Recipe 不使用 JavaScript 条件。
- 如果没有传入某个输入，先使用其默认值，然后才考虑显式声明的 `missingCase` 分支。
- 遇到未知值、访问被拒绝或来源错误时会报错，不会悄悄退回默认分支。
- **所有分支都校验语法，但只读取所选分支的来源。** Framework 只加载当前变体的来源。因此，修改未使用的页眉不必重新构建页面。

## 固定引用与跟随发布的引用

对模板或片段的引用须指定所有者、名称和策略：

- `pinned`（推荐） — 在 `revision` 中指定确切修订版本，不匹配时返回 `revision_mismatch`。
- `follow-published` — 通过 `pointer` 跟随已发布版本。这需要显式选择，并在依赖项清单中单独记录。

`policy` 为必填字段。省略它的引用会被拒绝。

直接或间接引用自身时，返回 `reference_cycle` 和完整的调用链。

## 稳定标识符

每个 Document 节点的标识符由构建路径推导：前缀 `n-` 加上 Recipe 标识符和步骤链（节点、引用、选择、插槽、插入）的 SHA-256。由此可知：

- 调整同级节点的顺序时，其标识符**保持不变**。
- 将节点移至其他位置会**改变**标识符。
- 标识符不含来源修订版本，更新模板不会破坏节点引用。

## 使用 Recipe 作为站点页面内容

Recipe 可以作为文档站点中普通页面的内容。在 Docara 中，页面的 Markdown 文件只保存标题和 JSON 描述文件的路径：

```markdown
---
title: 商品目录
composition_recipe: composition/catalog/descriptor.json
---
```

构建时，Docara 通过固定版本的 Framework 发行包中的组合模块获取 HTML，然后添加文档站点通常使用的菜单、主题、搜索和导航。此过程无需 Framework 源代码。

## 另请参阅

- [构建过程](/zh-hans/guide/layouts/introduction/document-flow/) — 构建步骤。
- [输入与数据源](/zh-hans/guide/layouts/content-and-data/data-sources/) — Recipe 输入。
- [快照与缓存](/zh-hans/guide/layouts/content-and-data/snapshots-and-cache/) — 依赖项清单。
- [诊断](/zh-hans/guide/layouts/reference/diagnostics/) — 诊断信息。
