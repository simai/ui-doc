---
title: "端口与测试套件"
description: "本页介绍宿主端口的声明、测试套件和参考宿主，并列出已发布的端口。"
---

# 端口与测试套件

**宿主端口**定义动态复合组件与应用之间的接口。无论应用以哪种语言编写，都能事先了解组件接受哪些数据、会请求哪些操作，以及应如何证明宿主与该端口兼容。

## 端口声明

每个端口在 Core 契约目录中都有一个 `port.json` 文件。每个版本和它的测试套件放在单独的目录中：源码中的 `src/core/contracts/ports/<port>/<version>/` 对应 `ui` 发行包中的 `distr/core/contracts/ports/<port>/<version>/`。所有端口及其测试套件均由 Framework 提供，产品组件所用的端口也不例外。端口文件包含以下内容：

- **能力**：端口的可选部分，宿主可以针对单个实例决定是否提供。
- **数据**：使用封闭的模式描述组件接受的数据。
- **意图**：组件请求的操作，以及宿主可能给出的响应，包括已应用、与当前修订冲突、拒绝并说明原因、不可用。
- **设置**：需要保存哪些配置层。
- **测试套件**（`conformance`）：套件的引用、哈希值和用例数。
- **兼容性**：此版本兼容哪些端口版本。

声明的格式由单独的端口模式定义（格式为 `simai.composite.host-port`）。测试套件与 `port.json` 放在一起，包括清单 `kit/manifest.json` 和 `kit/cases/` 中的用例。例如，当前数据视图端口的声明和套件清单位于 `distr/core/contracts/ports/simai.dataview-port/1.12.0/port.json` 和 `distr/core/contracts/ports/simai.dataview-port/1.12.0/kit/manifest.json`。

## 测试套件

**一致性测试套件**（conformance kit）包含示例数据、组件发出的意图以及宿主的预期响应，涵盖冲突、拒绝和禁止操作。

套件**独立于传输方式**，描述的是数据和响应，而非地址或传输格式。因此，用任何语言实现的宿主都可以运行套件，包括 PHP 应用、Node 服务器和测试桩。

应用须遵守以下规则：

- 必须先通过对应版本的测试套件，才能声明支持该版本的端口。
- 必须记录套件版本、应用自身的修订号和测试结果。

## 参考宿主

**参考宿主**是组件测试中一个小型的宿主实现。组件所有者（Framework 或产品）使用它运行测试套件。这样，接口故障能在所有者一侧及早发现。参考宿主无法通过的用例，也不会要求使用方产品通过。

组件所有者的检查还须核对以下内容：

- 端口声明是否符合端口模式。
- 端口文件的字节是否与清单锁定的内容一致。
- 每个意图是否对应于组件声明的事件。
- 套件的哈希值是否与套件内容一致。

## 已发布的端口

Framework 已发布数据视图端口（`simai.dataview-port`）、属性视图端口（`simai.property-view-port`）、管理导航端口（`simai.admin-navigation-port`）、聊天端口（`simai.chat-port`）和搜索端口（`simai.search-port`）。前四个端口用于产品的复合智能组件（参见[产品组件包](/zh-hans/guide/introduction/structure/#产品组件包)），搜索端口用于 Framework 发行包中的 [`sf-search`](/zh-hans/smart/composite/search/#自定义结果来源)。端口及其测试套件随 Framework 一起提供，应用可按公开契约实现和测试宿主。每个端口版本都有独立的测试套件。当前版本见标准一览中的[标准层级](/zh-hans/guide/standards/map/#标准层级)；所有已发布版本均位于 `ui` 发行包的 `distr/core/contracts/ports/<port>/<version>/`。

宿主端口是数据适配器。组合路由端口则在组件间传递有类型的值，两者用途不同。参见[角色与连接](/zh-hans/guide/smart-components/assemblies/#角色与绑定)和[布局中的复合组件](/zh-hans/guide/layouts/building/composite-smart-component/)。

## 另请参阅

- [宿主端口（`simai.composite-host-port`）](/zh-hans/guide/standards/map/#宿主端口-simai-composite-host-port)介绍宿主端口标准的要求。
- [服务器数据](/zh-hans/guide/smart-components/data/)介绍智能组件中的宿主端口。
- [项目如何验证 Framework 的使用](/zh-hans/guide/standards/project-checks/)介绍项目如何证明支持某个端口。
