---
title: "Recipe、Document 与 HTML"
description: "页面的三种表示：构建规则、完整节点树及最终标记。"
---

# Recipe、Document 与 HTML

一个页面有三种表示：构建规则、完整节点树及最终标记。本页说明各形式存储的内容，以及应保存哪一种。

## 为什么需要三种表示

每种表示各有用途。

| 表示 | 保存的内容 | 使用者 |
|:---|:---|:---|
| **Recipe** | 构建规则：模板、插入点、变体，以及设置和内容的引用 | 作者、编辑器、产品 |
| **Document** | 完整且已校验的树：变体已选定，数据已填充，节点具有稳定 ID | 框架、缓存和发布流程 |
| **HTML** | 最终标记 | 浏览器 |

**Recipe 是说明，Document 是构建结果，HTML 是渲染输出。**

选择规则：

- 页面可能有不同外观时，使用 Recipe。
- 如果没有变体，可以直接保存 Document。
- 不要将 HTML 用作页面的源描述。

Recipe 无需手工编写。产品可以从自身文件生成它，例如静态站点生成器将保存的 Markdown 和设置转换为 Recipe。作者修改源文件，Document 和 HTML 每次重新生成，无需维护两份额外的页面副本。

## 示例：两种页头的文章

文章的 Recipe 指定共用模板、根据设置选择页头，并插入正文。`headerMode` 可以是 `compact` 或 `expanded`。两个变体都从同一来源获取“相同的正文。”这段文字。

```json
"select": {
  "value": {"input": "headerMode"},
  "cases": {
    "compact": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                "ref": "header.compact", "policy": "pinned", "revision": "r1"}},
    "expanded": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                 "ref": "header.expanded", "policy": "pinned", "revision": "r1"}}
  }
}
```

构建后的 Document 已包含选定的页头和正文。选择 `expanded` 时，树结构为“页面 → 包含标题‘展开页头’与说明‘附加页头文字’的区段 → 段落‘相同的正文。’”。选择 `compact` 时没有说明文字。Document 中不含条件选择指令，因为变体已确定。在浏览器中，两种结果都是普通的文章。

在交互示例中切换设置，然后展开“生成的 Document”或“生成的 HTML”，比较同一份数据的三种表示。

:::internal_preview {size="tall" title="文章页头设置"}
[打开交互示例](/zh-hans/demos/guide/composition-recipe/)
:::

:::code {src="../../../../../examples/guide/composition-recipe/index.zh-Hans.js" lang="javascript" title="index.js"}
:::

完整 Recipe、来源、两套设置及预期 Document 都在[可校验的 JSON](/zh-hans/demos/guide/composition-recipe/header-switch.json) 中。开发者和 AI 可据此重复构建并核对结果。项目提供数据和来源引用，框架组装节点树并生成 HTML。

## 布局文档

Document 使用 `simai.composition.document` 格式。无论树的结构如何，其外层字段都相同：

| 字段 | 含义 |
|:---|:---|
| `schema` | 格式名 `simai.composition.document`，见下例。版本由 `schema_version` 指定，也接受带版本标记的名称，见[名称与版本](/zh-hans/guide/standards/map/) |
| `schema_version` | 格式版本：`1` |
| `id` | 文档标识符 |
| `profile` | `ui-layout` 表示界面；`structured-content` 表示独立的结构化内容 |
| `locale` | 可选的文档语言 |
| `root` | 唯一根节点 |
| `extensions` | 带命名空间的可选扩展 |

树中的各节点包括 `id`、`type`、`data`、`props`、`slots`、`presentation`、`bindings` 和 `extensions`。出现未知字段时会拒绝该节点。

- `type`：已注册的[节点类型](/zh-hans/guide/layouts/introduction/levels/#节点类型)。
- `data`：内容，例如标题文字。
- `props`：结构配置，例如列数。
- `slots`：命名的子节点位置，见[插槽与顺序](/zh-hans/guide/layouts/building/slots/)。
- `presentation`：在封闭列表中选择外观，包括 `view`、`preset`、`modifiers`。
- `bindings`：将字段关联到外部数据源，见[数据源绑定](/zh-hans/guide/layouts/content-and-data/data-sources/#数据源绑定)。

下面是最小的信息页示例：

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "about-page",
  "profile": "ui-layout",
  "locale": "ru",
  "root": {
    "id": "page",
    "type": "layout.page",
    "slots": {"default": [
      {"id": "intro", "type": "layout.section", "slots": {"default": [
        {"id": "title", "type": "content.heading",
         "data": {"level": 1, "content": [{"type": "text", "value": "关于我们"}]}}
      ]}}
    ]}
  }
}
```

同一文档中的所有 `id` 必须唯一。文档大小上限为 1 MiB（UTF-8），嵌套深度最多 32 层，节点总数最多 2,000，一个插槽最多 500 个子节点。开发生成器、存储布局和分析顶层错误时，应核对这些字段与限制。

下面是检查器示例中的最小信息页：

:::code {src="../../../../../examples/guide/layout-inspector/assets/information.zh-Hans.json" lang="json" title="最小信息页"}
:::

**扩展。** 扩展键的格式为 `namespace:name`。未知的可选扩展会原样保留，但不会执行。如果处理器未声明支持标有 `required: true` 的扩展，就会停止处理，避免错误解释文档。

商品目录的参考文档同时展示了所有外层字段：包含链接的结构化文本、外部数据绑定、区段外观以及带命名空间的扩展。这是框架测试用例 `tests/fixtures/composition/catalog-page.json`，文档站逐字节核对其副本。

## 另请参阅

- [构建流程](/zh-hans/guide/layouts/introduction/document-flow/)：Recipe 如何转换为 Document 和 HTML。
- [布局层级](/zh-hans/guide/layouts/introduction/levels/)：节点类型。
- [版本与摘要](/zh-hans/guide/layouts/reference/versions/)：版本和摘要的含义。
