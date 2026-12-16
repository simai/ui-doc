---
title: "版本与摘要"
description: "在 Node.js、浏览器和 PHP 中规范化同一文档会得到相同的 JSON 和摘要。"
---

# 版本与摘要

- **格式**由 `schema` 字段中的名称（如 `simai.composition.document`、`simai.composition.recipe`）和主版本标识。兼容性新增不改变这两者，只有格式规则发生不兼容变化时才升级主版本，见[名称与版本](/zh-hans/guide/standards/map/)。
- **确切内容**通过 SHA-256 摘要（digest）确认，每次内容变化都会改变摘要。
- **可复现性**由依赖清单中契约、类型注册表和渲染器的执行摘要确认。仅凭包版本号无法保证结果可复现。

在 Node.js、浏览器和 PHP 中规范化同一文档会得到相同的 JSON 和摘要。键顺序、数字和转义等规范化规则在规范套件中确定。

执行摘要与文档摘要共同保存在依赖清单中：

```json
{
  "schema": "simai.composition.dependencies.v1",
  "documentDigest": "sha256:normalized-result",
  "executionContract": {
    "contractDigest": "sha256:contract",
    "registryDigest": "sha256:type-registry",
    "rendererDigest": "sha256:renderer"
  }
}
```

格式标识（`schema`）和依赖清单与结果一并保存。只有规则不兼容时才改变格式主版本；具体内容一旦改变，摘要就会变化。精确校验以机器可读契约为准，而非正文中的版本号。

契约变更规则：

- 增加可选能力可以是兼容的。
- 移除类型、插槽或允许值需要新的契约版本及数据转换计划。
- 项目按[发布版本](/zh-hans/guide/connection/versions/)锁定框架发行包。升级时先运行参考用例，再启用新结果。
