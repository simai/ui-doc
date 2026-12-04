---
title: "邮件"
description: "mail 组件集提供邮件列表、块库、邮件结构、画布和属性面板。应用提供并保存邮件。"
---

# 邮件

应用可以使用 `mail` 组件集构建邮件编辑器。左侧是[邮件列表](/zh-hans/sets/mail/mail-letters/)，旁边是块库和邮件结构，中间的画布展示邮件，右侧的属性面板显示所选块的属性。应用负责保存和修改邮件。组件显示应用传入的数据，并通过事件报告用户的选择。

## 加载组件集

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="mail"></script>
```

## 相关页面

- [邮件列表](/zh-hans/sets/mail/mail-letters/)：按名称搜索邮件、调整顺序，或通过行操作打开、复制、重命名和删除邮件。
- [邮件块库](/zh-hans/sets/mail/mail-library/)：按组浏览可添加到邮件中的块。支持分类标签和搜索，并提供多种页眉和页脚样式。
- [邮件结构](/zh-hans/sets/mail/mail-structure/)：查看邮件设置和按顺序排列的块，选择要添加的块。应用负责执行修改。
- [邮件画布](/zh-hans/sets/mail/mail-canvas/)：在禁止执行脚本的框架中预览邮件，切换预览宽度，查看备注，或通过选择层选中块。
- [邮件属性面板](/zh-hans/sets/mail/mail-inspector/)：依据应用提供的数据渲染带操作的标题栏、路径、选项卡、分区和字段。

## 组件集发行信息

以下信息来自 `@simai-studio/sets` 发行目录和组件集清单。

- 版本： **1.0.2**，发行标识 `mail-2cc3c5454ba2`，发布于 2026 年 11 月 27 日，基于 SIMAI Framework `ui-4f5678e8c0ed`（核心版本 `>=1.69.0`）
- 组件： `sf-mail-library` 1.0.8, `sf-mail-letters` 1.1.3, `sf-mail-structure` 1.1.2, `sf-mail-canvas` 1.1.10, `sf-mail-inspector` 1.1.5
- npm 包： `@simai-studio/mail`，页面配置为 `data-sf-sets="mail"`
- 许可证：Pro，小企业和非商业用途可免费使用，其他用途需要 SIMAI 商业许可证。
