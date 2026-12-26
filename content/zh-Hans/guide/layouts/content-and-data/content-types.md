---
title: "内容块类型"
description: "使用 structured-content 配置描述文章页面，了解各种内容块、框架的渲染方式，以及如何把页面嵌入布局。"
---

# 内容块类型

文章、说明和新闻等页面内容使用与布局相同的文档格式，但采用 `structured-content` 配置。两者共享 Document v1 模式、ID、校验规则、规范形式和摘要。框架类型注册表收录了各类内容块，新增类型的版本均为 1.0.0。Recipe 契约及其摘要保持不变。

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "guide",
  "profile": "structured-content",
  "root": {
    "id": "root",
    "type": "content.document",
    "data": {"title": "快速入门"},
    "slots": {"default": [
      {"id": "a", "type": "content.alert", "props": {"status": "warning"},
       "data": {"title": [{"type": "text", "value": "开始之前"}]},
       "slots": {"default": [{"id": "a1", "type": "content.paragraph",
         "data": {"content": [{"type": "text", "value": "请先保存当前工作。"}]}}]}}
    ]}
  }
}
```

每个内容块类似一次调用：`data` 提供内容，`props` 提供参数，只有偏离默认值时才写入参数。有对应 SIMAI Framework 组件参数的，沿用该组件的命名，其余采用 Docara 的命名。

可使用[页面编辑器](/zh-hans/sets/editor/editor/)编写这些页面。

## 内容块类型

| 类型 | 内容（`data`） | 参数（`props`） | 插槽 | 渲染方式 |
|:---|:---|:---|:---|:---|
| `content.document` | `title` | | `default` | `article`，标题使用 `h1` |
| `content.paragraph`、`content.heading` | `content`（文本），标题另有 `level`（1–6） | | | `p`、`h1`–`h6` |
| `content.list` | | `ordered`, `start` | `items`: `content.list-item` | `ul` / `ol` |
| `content.list-item` | `content`（文本） | | `default`：嵌套内容块 | `li` |
| `content.quote` | | | `default` | `blockquote` |
| `content.code` | `code` | `lang`、`title`、`numbers` | | `highlight` 组件 |
| `content.divider` | | | | [分隔线](/zh-hans/components/content/content-divider/)组件 |
| `content.table` | `rows`（单元格为文本）、`caption` | `header`（row、column、both、none）、`align`（start、center、end，按列）、`widths`（每列的相对权重，用于页面输出） | | `table-frame` 工具类 |
| `content.figure` | `src`、`alt`、`width`、`height`、`caption` | `ratio`（auto、1/1、4/3、3/2、16/9、21/9、3/4）、`fit`（cover、contain） | | [插图](/zh-hans/components/content/figure/)组件 |
| `content.file` | `href`、`label`、`mime`、`size`（字节）、`value`（存储键） | | | 一行 [`sf-file-download`](/zh-hans/smart/actions/download-file/)：按类型显示图标、名称和大小；既无地址又无名称时不显示任何内容 |
| `content.alert` | `title`（文本） | `status`（neutral、info、success、warning、error）、`appearance`（default、outlined、flat） | `default` | `sf-alert` 类 |
| `content.details` | `summary`（文本） | `open`、`layout`（surface、lines） | `default` | `details`，无需脚本即可展开 |
| `content.tabs` | `label` | | `tabs`：`content.tab` | `tabs` 组件 |
| `content.tab` | `label` | | `default` | 标签页面板 |
| `content.steps` | | `current`、`layout`（timeline、list） | `steps`：`content.step` | [操作步骤](/zh-hans/components/content/procedure/)组件 |
| `content.step` | `title`（文本） | | `default` | 单个操作步骤 |
| `content.grid` | | `columns`（1–4）、`gap`（0–4） | `default` | `grid` 工具类，手机上为单列；不渲染任何内容的块不占用单元格 |
| `content.card` | `title`（文本）、`action_icon`、`action_label`、`action_href`。卡片页头包括标题和末尾的图标按钮，仅在三个操作字段齐全时显示按钮 | `variant`（default、plain） | `default` | [卡片](/zh-hans/components/content/card/)组件 |
| `content.media` | `src`、`alt`、`width`、`height` | `side`（left、right）、`ratio` | `default` | `grid` 工具类与 `figure` 组件 |
| `content.html` | `markup` | | | html@1 子集 |
| `content.diagram` | `source` | `engine`（mermaid）、`title` | | 由宿主注册的渲染器 |
| `content.math` | `source`（TeX） | `label` | | 由宿主注册的渲染器 |
| `content.outlet` | | | | 布局渲染外部页面的位置 |

文本字段（`content`、`title`、`summary`、`caption` 和表格单元格）采用[结构化文本](/zh-hans/guide/layouts/content-and-data/structured-text/)。每个链接和图片地址都必须符合文档地址规则，否则会返回 `unsafe_url`。

没有数据的块不显示任何内容。既无地址又无名称的文件在页面上不渲染，就像空段落一样：它不占位置，不成为网格单元格，也不影响相邻元素的间距。存储地址（`media:<id>`）绝不会代替名称显示。在编辑器中，这样的文件仍显示为带图标、名称为空的一行，以便看出需要填写什么。网格（`content.grid` 和 `layout.grid`）不会为不渲染任何内容的块分配单元格。

## 类型模式之外的规则

- `content.list-item`、`content.tab` 和 `content.step` 只能置于各自对应的父节点中，否则返回 `content_parent_invalid`。
- 一个布局最多包含一个 `content.outlet`（`outlet_duplicate`）。此类型只能用于布局。
- `content.html` 用于显式嵌入已有标记。渲染时使用与 `sf-input-rich` 相同的 html@1 清理规则，仅允许 `p h2 h3 h4 strong em a[href] ul ol li blockquote br`，除安全的 `href` 外不允许任何属性。字段名为 `markup`，文档中任何位置都禁止使用 `html` 键。转换器只有在作者明确要求时才创建此类内容块。

## 渲染器一致性测试

框架渲染器（`SF.Composition.validate` 和 `SF.Composition.render`）是参考实现。其他语言的渲染器，包括服务端渲染器，可通过 `simai/ui-source` 中的 `contracts/conformance/structured-content/` 测试。各用例给出输入文档、预期 HTML、诊断信息和 HTML 比较规则。通过测试的渲染器应输出一致的页面。

## 图表与公式

框架不附带图表引擎或公式排版引擎。`content.diagram` 和 `content.math` 使用由宿主注册的渲染器。宿主自行加载所需文件，结果的 `assets` 列表会包含 `composition/diagram` 和 `composition/math`。

```js
const registry = SF.Composition.extendRegistry([], {
  'content.diagram': ({ node }) => drawDiagram(node.data.source, node.props),
  'content.math': ({ node }) => typeset(node.data.source, node.props),
});
const { html } = await SF.Composition.render(document, { registry });
```

没有渲染器时，`render` 会报告 `renderer_unavailable`，该内容块的位置不显示任何内容。

## 在布局中显示页面

`layout.region` 是包含布局自身内容块的区域。外部传入的页面在 `content.outlet` 中显示，因此多个页面可以共用一个布局，页面作者无需修改布局。

```js
const { html } = await SF.Composition.render(layout, { content: pageDocument });
```

页面文档必须使用 `structured-content` 配置，否则会报告 `outlet_content_invalid`。页面使用同一注册表进行校验和渲染，诊断信息位于 `$.content` 下，资源文件合并到布局资源中。如果页面无效，输出位置会留空。

## 编辑器中的参数

带有参数的类型都有编辑器清单。每个参数对应一个字段，包含 `key`、`choices`、`default` 和可见性条件。字段采用已发布的类型之一：选择、整数、文本或开关。内容编辑器据此生成内容块的参数表单。

`content.table` 的对齐方式 `align` 和宽度 `widths` 按列设置：在清单中它们是带 `each: "column"` 的字段，编辑器直接在表格中修改。用单个值代替列表（`"align": "center"`、`"widths": 40`）时，该值适用于每一列，校验不会改写文档本身。图片和文件的地址字段标有 `property.format: "media"`：编辑器可以在此提供上传，而普通地址依然有效。详见[编辑器清单](/zh-hans/sets/editor/blocks/#编辑器清单)。
