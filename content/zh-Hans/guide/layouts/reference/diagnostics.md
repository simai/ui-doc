---
title: "诊断信息"
description: "每个错误都有代码、问题值路径和消息；构建 Recipe 时的错误还提供模板引用链。"
---

# 诊断信息

每个错误包含**错误码**、指向问题值的**路径**和易读的说明。Recipe 构建失败时还会提供模板的**引用链**。

```json
{
  "code": "reference_cycle",
  "sourcePath": "/root/source/body",
  "referenceChain": ["[\"example-site-17\",\"template\",\"example/library\",\"article\",\"r1\"]"],
  "message": "Reference cycle"
}
```

Document 的校验错误使用 `{code, path, message}` 格式，路径从文档根节点算起：

```json
{
  "code": "type_unknown",
  "path": "$.root.type",
  "message": "Unknown type layout.page"
}
```

错误码稳定，适合自动处理。编辑器可按路径高亮相应字段。

处理诊断信息时：

- 在源 JSON 旁显示诊断结果。
- 存在任何错误时都应阻止发布。
- 提供详细信息，不要只显示“文档无效”。开发者和 AI 需要确切的路径才能修复问题。

错误分为以下几类：

- **Recipe 构建：** JSON 无效、未知字段或参数、缺少输入或来源、循环引用、修订版本、来源或摘要不符、访问被拒、来源错误或超限。
- **Document 校验：** 未知类型、插槽或变体，ID 重复，不安全的链接，禁止使用的字段，或超出限制。
- **渲染：** 类型缺少渲染器（`renderer_unavailable`）。

这些错误都不会生成不完整的 Document。如果文章模板引用自身，构建会返回 `reference_cycle`、引用路径及完整调用链。如果产品拒绝提供正文，则返回 `access_denied`。

完整错误码列表见[规范套件](/zh-hans/guide/layouts/reference/specification/)。
