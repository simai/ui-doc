---
title: "组件集"
description: "组件集将服务于同一任务的智能组件一起发布。在加载 SIMAI Framework 时，可以用一行代码引入管理后台、数据视图、聊天、页面编辑、图表或视觉效果组件集。"
---

# 组件集

免费的 SIMAI Framework 提供通用的界面构件，包括工具类、组件、智能组件、简单列表和简单表格。管理后台、任务看板、聊天、页面编辑器和图表等专门功能通过**组件集**提供。

使用组件集需要 SIMAI Framework `5.20261103.2154`（`core.runtime` 1.25.0）或更高版本。各组件集发行版对核心版本的具体要求见下方目录。已锁定旧版 `pro` 包的项目可继续使用至 2027 年 3 月 1 日，详见 [Pro](/zh-hans/pro/)。

## 什么是组件集

一个组件集包含围绕同一任务开发并一起发布的智能组件：

- 每个组件集都有一个简短的名称，例如 `effects` 或 `chat`。
- 组件集基于 SIMAI Framework 构建，并复用框架已有的组件。
- 组件集自行描述所含组件，因此添加新组件时可以独立于框架发布。
- 每个组件集都有自己的版本号，以 `@simai-studio/<组件集名称>` 的包名发布到 npm。

加载框架时，在同一行指定页面要用的组件集：

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view admin"></script>
```

Loader 只加载页面实际使用的组件。详见[加载组件集](/zh-hans/sets/connect/)。

## 如何在框架和组件集之间选择

- 按钮、字段、菜单、列表、表单、窗口、设计令牌和主题等通用功能由 SIMAI Framework 提供。
- 面向特定任务的组件由组件集提供，它们由框架的基础组件组合而成。
- 组件集也可以相互依赖。例如，聊天组件集通过 `view` 组件集显示会话。页面应列出所有需要的组件集。

简单列表和表格包含在免费框架中。需要排序、筛选、分页或切换展示方式时，请使用 `view` 组件集。

## 组件集目录

以下目录列出各组件集的最新发行版。数据来自 `@simai-studio/sets` 的发行目录和各组件集的清单，并随之更新。

:::card
### 管理后台 — `admin`

管理界面外壳包含管理菜单 `sf-admin-menu`、页面框架 `sf-admin-shell`、通知列表 `sf-admin-notifications` 和后台任务指示器 `sf-admin-activity`。管理菜单通过导航端口读取站点栏目，还支持搜索、对象菜单、编辑模式和设置。

- 版本： **1.2.3**，发行标识 `admin-dfdf718c8ae4`，发布于 2026 年 11 月 27 日，基于 SIMAI Framework `ui-4f5678e8c0ed`（核心版本 `>=1.67.0`）
- 组件： `sf-admin-menu` 1.17.2, `sf-admin-shell` 1.0.1（预览版）, `sf-admin-notifications` 1.0.0（预览版）, `sf-admin-activity` 1.0.0（预览版）
- npm 包： `@simai-studio/admin`，页面配置为 `data-sf-sets="admin"`
- 许可证：Pro，小企业和非商业用途可免费使用，其他用途需要 SIMAI 商业许可证。
- [组件集文档](/zh-hans/sets/admin/) · [组件集网站 admin.simai.io](https://admin.simai.io/)
:::

:::card
### 图表 — `chart`

支持折线图、柱状图、饼图、热力图、漏斗图、仪表图、散点图、箱线图、雷达图、蜡烛图、瀑布图、矩形树图、时间线、桑基图、旭日图和地图。每种图表都提供提示信息、可用键盘移动的光标、文字说明和数据表格。

- 版本： **1.3.0**，发行标识 `chart-105ea59b8819`，发布于 2026 年 11 月 22 日，基于 SIMAI Framework `ui-078a4b4c6f6e`（核心版本 `>=1.38.0`）
- 组件： `sf-chart-bar` 0.6.0（预览版）, `sf-chart-box` 0.2.0（预览版）, `sf-chart-candlestick` 0.1.1（预览版）, `sf-chart-funnel` 0.1.1（预览版）, `sf-chart-gauge` 0.1.1（预览版）, `sf-chart-heatmap` 0.1.2（预览版）, `sf-chart-line` 0.5.0（预览版）, `sf-chart-map` 0.1.1（预览版）, `sf-chart-metric` 1.0.0（预览版）, `sf-chart-parts` 0.4.0（预览版）, `sf-chart-pie` 0.4.0（预览版）, `sf-chart-radar` 0.2.0（预览版）, `sf-chart-sankey` 0.1.1（预览版）, `sf-chart-scatter` 0.2.0（预览版）, `sf-chart-sparkline` 0.2.1（预览版）, `sf-chart-sunburst` 0.1.1（预览版）, `sf-chart-timeline` 0.1.1（预览版）, `sf-chart-treemap` 0.1.1（预览版）, `sf-chart-waterfall` 0.2.0（预览版）
- npm 包： `@simai-studio/chart`，页面配置为 `data-sf-sets="chart"`
- 许可证：Pro，小企业和非商业用途可免费使用，其他用途需要 SIMAI 商业许可证。
- [组件集文档](/zh-hans/sets/chart/)
:::

:::card
### 聊天 — `chat`

在页面中嵌入会话。聊天窗口 `sf-chat-window` 包含会话列表、当前会话、输入区和联系人。组件集还提供消息 `sf-chat-message`、消息输入区 `sf-chat-composer`、联系人选择器 `sf-chat-interlocutor` 以及会话列表 `sf-chat-threads`。

- 版本： **1.1.2**，发行标识 `chat-781e310b0302`，发布于 2026 年 11 月 27 日，基于 SIMAI Framework `ui-4f5678e8c0ed`（核心版本 `>=1.58.0`）
- 组件： `sf-chat-window` 1.14.6, `sf-chat-message` 1.8.2, `sf-chat-composer` 1.3.1, `sf-chat-interlocutor` 1.0.9, `sf-chat-threads` 2.0.5
- npm 包： `@simai-studio/chat`，页面配置为 `data-sf-sets="chat"`
- 许可证：Pro，小企业和非商业用途可免费使用，其他用途需要 SIMAI 商业许可证。
- 依赖的组件集： `view` `>=1.3.0 <2.0.0`
- [组件集文档](/zh-hans/sets/chat/)
:::

:::card
### 页面编辑器 — `editor`

块编辑器 `sf-editor` 将布局和文本保存在同一份文档中。它支持编辑嵌套块，提供块目录、参数设置、数据绑定、块构建器和页面面板。页面、块、主题、权限和数据源由应用提供。

- 版本： **1.6.3**，发行标识 `editor-bf638d73f3ea`，发布于 2026 年 11 月 28 日，基于 SIMAI Framework `ui-4f5678e8c0ed`（核心版本 `>=1.43.0`）
- 组件： `sf-editor` 1.6.3
- npm 包： `@simai-studio/editor`，页面配置为 `data-sf-sets="editor"`
- 许可证：Pro，小企业和非商业用途可免费使用，其他用途需要 SIMAI 商业许可证。
- [组件集文档](/zh-hans/sets/editor/)
:::

:::card
### 视觉效果 — `effects`

为页面添加动态背景，包括 `sf-effect` 元素、效果引擎和效果目录。

- 版本： **1.0.0**，发行标识 `effects-ad9823f83a56`，发布于 2026 年 11 月 3 日，基于 SIMAI Framework `ui-eea8c0a97cc7`（核心版本 `>=1.25.0`）
- 组件： `sf-effect`（预览版）
- npm 包： `@simai-studio/effects`，页面配置为 `data-sf-sets="effects"`
- 许可证：Apache-2.0，与 SIMAI Framework 相同。
- [组件集文档](/zh-hans/sets/effects/) · [组件集网站 effects.simai.io](https://effects.simai.io/)
:::

:::card
### 邮件 — `mail`

邮件编辑器包括邮件列表 `sf-mail-letters`、块库 `sf-mail-library`、邮件结构 `sf-mail-structure`、画布 `sf-mail-canvas` 和属性面板 `sf-mail-inspector`。应用负责提供邮件与块，并保存编辑结果。

- 版本： **1.0.2**，发行标识 `mail-2cc3c5454ba2`，发布于 2026 年 11 月 27 日，基于 SIMAI Framework `ui-4f5678e8c0ed`（核心版本 `>=1.69.0`）
- 组件： `sf-mail-library` 1.0.8, `sf-mail-letters` 1.1.3, `sf-mail-structure` 1.1.2, `sf-mail-canvas` 1.1.10, `sf-mail-inspector` 1.1.5
- npm 包： `@simai-studio/mail`，页面配置为 `data-sf-sets="mail"`
- 许可证：Pro，小企业和非商业用途可免费使用，其他用途需要 SIMAI 商业许可证。
- [组件集文档](/zh-hans/sets/mail/)
:::

:::card
### 数据视图 — `view`

用不同视图展示应用记录。`sf-view` 连接数据端口，`sf-view-table` 提供搜索、筛选、排序、分页、列设置和行操作。其他视图包括记录详情 `sf-view-properties`、信息流 `sf-view-flow`、看板 `sf-view-board`、卡片 `sf-view-cards` 和日历 `sf-view-calendar`。

- 版本： **1.20.1**，发行标识 `view-576ff3348e33`，发布于 2026 年 11 月 28 日，基于 SIMAI Framework `ui-4f5678e8c0ed`（核心版本 `>=1.69.0`）
- 组件： `sf-view` 1.41.1, `sf-view-table` 1.40.1, `sf-view-properties` 1.33.1, `sf-view-flow` 1.3.2（预览版）, `sf-view-board` 1.5.2（预览版）, `sf-view-cards` 1.5.4（预览版）, `sf-view-calendar` 1.3.3（预览版）
- npm 包： `@simai-studio/view`，页面配置为 `data-sf-sets="view"`
- 许可证：Pro，小企业和非商业用途可免费使用，其他用途需要 SIMAI 商业许可证。
- [组件集文档](/zh-hans/sets/view/)
:::

## 使用组件集

- [加载组件集](/zh-hans/sets/connect/)介绍如何用一行代码加载组件集。
- [版本与兼容性](/zh-hans/sets/versions/)介绍如何选择与框架版本兼容的组件集。
- [许可证](/zh-hans/sets/licence/)说明各组件集的授权条件。
- [组件命名](/zh-hans/sets/names/)解释组件集如何避免名称冲突。
