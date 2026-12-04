---
title: "聊天"
description: "chat 组件集基于 SIMAI Framework 和 view 组件集，提供聊天窗口、消息、输入框、联系人选择器和会话列表。"
---

# 聊天

`chat` 组件集用于将会话嵌入页面。使用 `<sf-chat-window>` 可以一次加入完整的聊天窗口，包括会话列表、当前会话、消息输入框、联系人选择器和“我的文件”。也可以单独使用这些组件，将它们整合到应用自己的界面中。消息流由 [SIMAI Framework 信息流组件](/zh-hans/smart/content/list-feed/)渲染。

## 加载组件集

聊天组件集依赖 `view`，因此需要在页面中同时声明两个组件集：

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view chat"></script>
```

## 相关页面

- [聊天窗口](/zh-hans/sets/chat/chat-window/)：通过宿主应用的端口连接会话列表、当前会话、消息输入框、联系人选择器和“我的文件”。
- [会话列表](/zh-hans/sets/chat/chat-threads/)：按日期分组显示用户的会话，最新的排在最前面。支持标记当前会话、重命名、归档和加载更多会话。
- [消息输入框](/zh-hans/sets/chat/chat-composer/)：输入问题并附加文件。按 Enter 发送消息，输入时显示字符数，附件标签显示上传进度或拒绝原因。
- [聊天消息](/zh-hans/sets/chat/chat-message/)：显示带格式、来源和评分的助手回复、用户附带文件的问题，或用户之间的消息。
- [联系人选择器](/zh-hans/sets/chat/chat-interlocutor/)：按钮显示当前联系人的姓名，打开菜单即可选择其他人。

## 组件集发行信息

以下信息来自 `@simai-studio/sets` 发行目录和组件集清单。

- 版本： **1.1.2**，发行标识 `chat-781e310b0302`，发布于 2026 年 11 月 27 日，基于 SIMAI Framework `ui-4f5678e8c0ed`（核心版本 `>=1.58.0`）
- 组件： `sf-chat-window` 1.14.6, `sf-chat-message` 1.8.2, `sf-chat-composer` 1.3.1, `sf-chat-interlocutor` 1.0.9, `sf-chat-threads` 2.0.5
- npm 包： `@simai-studio/chat`，页面配置为 `data-sf-sets="chat"`
- 许可证：Pro，小企业和非商业用途可免费使用，其他用途需要 SIMAI 商业许可证。
- 依赖的组件集： `view` `>=1.3.0 <2.0.0`
