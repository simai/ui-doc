---
title: "Pro"
description: "pro 是早期将 SIMAI Pro 组件一起加载的包。已锁定版本的项目可使用原地址至 2027-03-01。新项目按需加载组件集。"
---

# Pro

> 早期项目通过一个 `pro` 包在 SIMAI Framework 上加载所有 SIMAI Pro 组件。已锁定该包版本的项目可继续使用至 2027-03-01。新页面应加载[组件集](/zh-hans/sets/)。本站演示使用组件集，因此没有旧版 `pro` 包的在线示例。

## 在哪里找到原有组件

| 原 `pro` 包中的组件 | 当前位置 |
|:---|:---|
| `sf-view`、`sf-view-table`、`sf-view-properties` | [数据视图组件集](/zh-hans/sets/view/)（`view`） |
| `sf-chat-window`、`sf-chat-message`、`sf-chat-composer`、`sf-chat-interlocutor`、`sf-chat-threads` | [聊天组件集](/zh-hans/sets/chat/)（`chat`） |
| `sf-mail-letters`、`sf-mail-library`、`sf-mail-structure`、`sf-mail-canvas`、`sf-mail-inspector` | [邮件组件集](/zh-hans/sets/mail/)（`mail`） |
| `sf-editor-content` | `editor` 组件集的[页面编辑器](/zh-hans/sets/editor/editor/) `sf-editor` 可直接打开旧编辑器的文档。详见[内容编辑器](/zh-hans/pro/editor/editor-content/)。 |
| `sf-message-log` | SIMAI Framework 的[信息流组件](/zh-hans/smart/content/list-feed/) `sf-list-feed`。详见[消息流](/zh-hans/pro/chat/message-log/)。 |

每个页面应选择 `pro` 包或包含相同组件的组件集。同时加载两者时，Loader 会在控制台报错。迁移步骤见[加载组件集](/zh-hans/sets/connect/)。

## 聊天

本节介绍消息流的旧名称。聊天组件现位于[聊天组件集](/zh-hans/sets/chat/)。

- [消息流](/zh-hans/pro/chat/message-log/)

## 页面编辑器

本节介绍旧版内容编辑器。统一的块编辑器 `<sf-editor>` 现位于[页面编辑器组件集](/zh-hans/sets/editor/)。

- [内容编辑器](/zh-hans/pro/editor/editor-content/)

## 许可证

SIMAI Framework 使用 Apache-2.0 许可证。Pro 组件对小企业免费（PolyForm Small Business 1.0.0），用于非商业用途时也免费（PolyForm Noncommercial 1.0.0）。其他用途需向 SIMAI 申请商业许可证。作为 Larena 的一部分使用时，组件遵循 Larena 许可证。Pro 组件集适用相同条款，详见[组件集许可证](/zh-hans/sets/licence/)。

## 在已锁定版本的项目中加载

`pro` 包从 `simai/ui-pro` 仓库构建，每个包对应一个 SIMAI Framework 版本，并在仓库发布版本中附带校验和。已锁定包版本的项目应在加载 Core 之前声明该包：

```html
<script>
  window.SF_BOOT_CONFIG = {packages: {pro: {base: '/assets/pro/<包的提交哈希>/smart'}}};
</script>
```

详见[在页面中加载 Smart 组件](/zh-hans/guide/smart-components/page/#在页面上加载组件)。
