---
title: "项目如何验证 Framework 的使用"
description: "基于 SIMAI Framework 的项目如何验证锁定的版本、集成方式以及发布后的实际结果。"
---

# 项目如何验证 Framework 的使用

项目可以直接使用 Framework 自身的检查结果（参见[Framework 如何自检](/zh-hans/guide/standards/framework-checks/)）。项目需要确认三件事：运行的是锁定的版本、使用方式正确、线上网站提供的正是这个版本。

Framework 没有提供适用于所有项目的通用检查程序。每个项目应根据下述规则，在自己的仓库中实现版本锁定和线上网站检查。需要使用的 Framework 工具是 `sf-upgrade`，应在 Framework 源码的工作副本中运行，并将副本切换到升级目标版本的修订。参见[`sf-upgrade` 工具](/zh-hans/guide/connection/updating/#sf-upgrade-工具)。

## 锁定发布版本

项目应在锁文件中用精确的修订号和文件哈希值锁定 Framework 版本；如果引入产品组件包，还应锁定相应的交付凭据。项目检查应拒绝以下情况：

- 锁定的版本落后于交付包中的实际文件。
- 产品组件包的交付凭据所指的 Framework 发行包与项目锁定的发行包不同。

## 以浏览器实际收到的内容为准

仓库中的文件和成功的测试都无法证明浏览器实际使用同一份发行包，因此必须直接检查发布后的网站。

- 将发行包标识符写入文件路径，或写入缓存标记 `cacheVersion` 和 `pluginListVersion`（参见[在项目中集成](/zh-hans/guide/connection/project-setup/)）。这样，每次发布的资源地址都会变化，浏览器不会复用旧副本。
- 检查程序通过 HTTP 请求每个已发布的页面，读取发行包地址，然后对服务器实际返回的文件计算哈希值。
- 必须检查已发布的网站。仅检查仓库中的文件并不足够。

## 页面中的用法

对每个修改过的页面，检查以下各项：

- `SF.deprecations.list()` 为空，表示组件未通过别名读取旧名称。该列表无法覆盖所有情况，参见[运行中页面的弃用项](/zh-hans/guide/connection/change-lifecycle/#查看运行页面中的弃用项)。
- 在 Framework 的源码目录中运行 `node scripts/sf-upgrade.mjs <project>`，未找到匹配项。
- 控制台没有加载错误，所有组件均已定义。
- 已检查键盘操作和焦点、两种主题、桌面和移动视口宽度；如果项目支持两种书写方向，也应分别检查。
- 每个宿主端口都已通过所声明版本的测试套件，并记录了测试套件版本、项目修订号和测试结果。

## 哪些结果不足以作为证明

- 示例能够在 Playground 中运行，无法证明它兼容项目使用的版本。
- 项目曾在另一个版本上通过检查。
- 未检查视觉结果，只确认控制台没有错误。例如，缺少外部模板时，组件会显示内置模板，但不会报错。

## 项目中发现的 Framework 缺陷

- 请前往 [`simai/ui-source` 的 Issues](https://github.com/simai/ui-source/issues) 报告缺陷，并附上受影响的版本和测量结果。这样就能在源头修复问题，避免在项目中长期保留补丁。
- 如果项目需要临时解决办法，应记录从哪个版本起可以移除它。

## 另请参阅

- [交付与版本记录](/zh-hans/guide/connection/delivery/#发行版本与发行记录)和[如何锁定发布版本](/zh-hans/guide/connection/versions/)介绍发行包标识符和版本锁定。
- 从[变更生命周期与兼容性](/zh-hans/guide/connection/change-lifecycle/)到[如何升级项目](/zh-hans/guide/connection/updating/#更新项目)，了解旧名称、`SF.deprecations` 和 `sf-upgrade`。
- [端口与测试套件](/zh-hans/guide/standards/ports/)介绍宿主端口及其一致性测试。
- [Framework 如何自检](/zh-hans/guide/standards/framework-checks/)介绍 Framework 已完成的检查。
