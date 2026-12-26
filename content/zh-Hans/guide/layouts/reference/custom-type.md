---
title: "自定义类型"
description: "为内置类型未涵盖的可复用结构定义、注册和测试自定义节点类型。"
---

# 自定义类型

内置类型不足以表达可复用结构时，可以定义自定义类型：

1. 先说明该元素在页面中的用途，以及为何不能使用内置类型组合出它。
2. 在清单中描述数据、配置、插槽、外观选项、渲染器和资源。
3. 注册同名渲染器。
4. 添加有效的参考用例和无效用例（例如未知插槽或不安全链接），并验证后者会被拒绝。
5. 文档直接引入经过测试的示例文件。

规则：

- 通用类型在框架仓库中定义，领域专用类型放在项目维护的扩展中。
- 不允许在文档内嵌入渲染器或任意代码。

内容块作者工具包包含模板、生成器和校验工具，见[如何创建自己的内容块](/zh-hans/sets/editor/blocks/)。

## 示例：商品网格

`project.product-grid` 类型允许使用 `items` 插槽、`cards` 预设和 `project/product-grid` 资源。清单采用 `simai.composition.type-manifest` 格式（见[类型清单](/zh-hans/guide/layouts/reference/type-manifest/)）。正向用例验证卡片的顺序，反向用例验证未知插槽和不安全链接会被拒绝。

1. 在清单中描述 `project.product-grid`。
2. 注册同名渲染器。
3. 添加一个包含两张卡片的有效参考用例。
4. 添加含未知插槽的用例，并确认校验失败。
5. 在文档中引入经过测试的示例文件。

## 注册类型

将类型和渲染器一起注册。`SF.Composition.extendRegistry(manifests, renderers)` 创建包含内置类型（`layout.page`、`layout.columns`、`content.paragraph` 等）及自定义类型的注册表。`renderers` 中的键须与清单的 `renderer.name` 相同。

```js
const registry = SF.Composition.extendRegistry(
  [productGridManifest],
  {
    'project.product-grid': ({node, slots}) =>
      `<div class="project-product-grid" data-sf-composition-id="${node.id}">${slots.items}</div>`,
  },
);

const {html, diagnostics} = await SF.Composition.render(compositionDocument, {registry});
```

渲染器接收包含以下字段的对象：

- `node`：已校验的节点。
- `slots`：已生成的插槽 HTML，可通过插槽名获取字符串，或通过 `slots.<name>List` 获取数组。
- `manifest`：类型清单。
- `context`：`render()` 上下文。
- `resolvedBindings`：`resolveBinding` 的结果，以绑定的 `target` 为键。

渲染器返回 HTML 字符串。插槽 HTML 已经安全处理，节点数据和配置则必须由自定义渲染器负责转义，框架会直接插入其输出。如果节点需要在编辑器中选中，自定义渲染器应添加 `data-sf-composition-id`。示例中可以直接插入 `id`，因为模式只允许拉丁字母、数字、`.`、`_`、`:` 和 `-`；文本数据不能这样插入。文档错误会写入 `diagnostics`，而非作为异常抛出。

`SF.Composition.createRegistry(manifests, renderers)` 只使用传入的类型，不自动包含内置类型，适合测试单一类型。内置类型的清单列表位于 `SF.Composition.BUILTIN_TYPE_MANIFESTS`。
