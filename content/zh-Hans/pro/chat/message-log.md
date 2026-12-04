---
title: "消息流"
description: "用 SIMAI Framework 的 sf-list-feed 显示聊天记录，以及如何从旧名称迁移。"
---

# 消息流

SIMAI Framework 的[信息流组件](/zh-hans/smart/content/list-feed/) `<sf-list-feed>` 在可滚动的列中显示聊天记录。它会保留阅读位置，将同一作者的连续消息分组，在回复生成时追加文本，并通过屏幕阅读器播报新消息。新代码请使用 `<sf-list-feed>`。其参考页介绍了聊天所需的功能。

`<sf-message-log>` 是 `pro` 包中该组件的旧名称，可用至 2027-01-01。新旧名称对照表见[旧名称](/zh-hans/guide/smart-components/names/#消息列表-sf-message-log)。

## 另请参阅

- [信息流](/zh-hans/smart/content/list-feed/)可显示会话、评论和日志。
- [聊天窗口](/zh-hans/sets/chat/chat-window/)提供完整的聊天界面，其中包含消息流。
