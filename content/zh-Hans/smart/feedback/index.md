---
title: "通知与状态"
description: "根据要传达的消息、状态、进度或等待情况，为界面选择通知、提示或空状态组件。"
profile: reference
---

# 通知与状态

这些组件告诉用户发生了什么、现在正在做什么。根据消息内容及紧急程度选择合适的组件。

| 场景 | 推荐组件 |
| :--- | :--- |
| 在正文中显示消息 | [提示框](/zh-hans/smart/feedback/alert/) |
| 在整页上方提醒用户处理重要事项 | [通知横幅](/zh-hans/smart/feedback/alert-bar/) |
| 列出需要人工处理的问题 | [待处理事项](/zh-hans/smart/feedback/list-attention/) |
| 短暂显示操作结果并自动消失 | [浮动通知](/zh-hans/smart/feedback/toast/) |
| 在对象旁显示状态或计数 | [徽标](/zh-hans/smart/feedback/badges/) |
| 展示已知完成比例的操作 | [进度条](/zh-hans/smart/feedback/progress-bar/)、[进度环](/zh-hans/smart/feedback/progress-ring/)、[刻度进度条](/zh-hans/smart/feedback/progress-scale/) |
| 分步骤展示耗时任务 | [任务进度](/zh-hans/smart/feedback/progress-run/) |
| 等待数据加载 | [骨架屏](/zh-hans/smart/feedback/skeleton/)；如果还不知道内容的形状，可用[加载指示器](/zh-hans/smart/feedback/spinner/) |
| 简要解释界面元素 | [工具提示](/zh-hans/smart/feedback/tooltip/)；问号按钮则使用[问号帮助提示](/zh-hans/smart/feedback/help-mark/) |
| 列表或页面为空 | [空状态](/zh-hans/smart/feedback/empty-state/) |

## 本节组件

- [提示框](/zh-hans/smart/feedback/alert/)：在页面内容中持续显示一条消息，可包含状态、文字、最多两个操作和一个关闭按钮。
- [通知横幅](/zh-hans/smart/feedback/alert-bar/)：在页眉上方显示通栏通知，提示当前需要处理的错误、警告或信息。
- [待处理事项](/zh-hans/smart/feedback/list-attention/)：列出需要人工处理的问题，最严重的问题排在前面。每项都有状态、说明和一个操作。
- [浮动通知](/zh-hans/smart/feedback/toast/)：在界面上方短暂显示操作结果，不打断用户当前的工作。
- [徽标](/zh-hans/smart/feedback/badges/)：在对象旁显示简短的非交互式标记，用于表示状态、类别、版本或数量。
- [进度条](/zh-hans/smart/feedback/progress-bar/)：用连续的横条显示已知进度，范围从 0% 到 100%。
- [进度环](/zh-hans/smart/feedback/progress-ring/)：在控件大小的圆环内显示完成比例，可放在面板中、行内或头像周围。
- [刻度进度条](/zh-hans/smart/feedback/progress-scale/)：用分段刻度显示已知进度：百分比使用十段，等级使用 2 至 10 段。
- [任务进度](/zh-hans/smart/feedback/progress-run/)：展示耗时任务的各个步骤、状态、用时、输出及结果，提供“取消”“重试”和“隐藏”按钮。
- [骨架屏](/zh-hans/smart/feedback/skeleton/)：数据加载期间，用与待显示内容形状相同的占位元素预留空间。
- [加载指示器](/zh-hans/smart/feedback/spinner/)：使用带标签的旋转圆弧，表示结束时间未知的等待状态。
- [工具提示](/zh-hans/smart/feedback/tooltip/)：为自行控制显示时机的组件绘制带文字、说明和箭头的工具提示。
- [问号帮助提示](/zh-hans/smart/feedback/help-mark/)：标签旁的问号标记。点击可查看简短说明，支持触摸屏，说明中可包含链接。
- [空状态](/zh-hans/smart/feedback/empty-state/)：当列表、面板或整页没有内容时，说明原因：暂无数据、未找到匹配项、无访问权限或发生错误。
