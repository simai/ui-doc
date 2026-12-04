---
title: "管理后台"
description: "admin 组件包在 SIMAI Framework 上提供后台导航菜单、页面框架、通知列表和后台任务指示器。"
---

# 管理后台

`admin` 组件包提供管理后台的界面框架。管理菜单 `<sf-admin-menu>` 根据应用通过导航端口返回的数据，显示站点分区图标栏、分区侧栏、搜索、收藏夹、通知和个人菜单。有关页面框架 `<sf-admin-shell>`、通知列表 `<sf-admin-notifications>` 和后台任务指示器 `<sf-admin-activity>`，请参阅[组件包网站 admin.simai.io](https://admin.simai.io/)。

## 引入组件包

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="admin"></script>
```

管理后台的表格和记录卡片由 `view` 包提供。页面需要这些组件时，同时声明两个包：`data-sf-sets="admin view"`。

## 本节页面

- [管理菜单](/zh-hans/sets/admin/admin-menu/)：根据应用响应显示分区图标栏、分区侧栏、搜索、收藏夹、通知和个人菜单。

## 组件包版本

以下信息来自 `@simai-studio/sets` 发布目录及组件包清单。

- 版本为 **1.2.3**，发布标识为 `admin-dfdf718c8ae4`，发布于 2026 年 11 月 27 日，基于 SIMAI Framework `ui-4f5678e8c0ed` 构建（核心版本 `>=1.67.0`）。
- 组件包括 `sf-admin-menu` 1.17.2、`sf-admin-shell` 1.0.1（预览版）、`sf-admin-notifications` 1.0.0（预览版）和 `sf-admin-activity` 1.0.0（预览版）。
- npm 包为 `@simai-studio/admin`。在页面中使用 `data-sf-sets="admin"` 引入。
- 采用 Pro 许可。小型企业和非商业用途可免费使用，其他情形需购买 SIMAI 商业许可。
- [admin 组件包网站](https://admin.simai.io/)
