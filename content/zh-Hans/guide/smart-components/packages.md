---
title: "合作伙伴与项目包"
description: "合作伙伴或客户项目如何为 SIMAI Framework 发布自己的智能组件包：使用独立前缀、在清单中声明 package、通过接口加入 SIMAI 组合组件、按主版本注册元素，并执行与框架组件相同的检查。"
---

# 合作伙伴与项目包

SIMAI 在 SIMAI Framework 及其[组件集](/zh-hans/sets/)中提供组件。合作伙伴和客户项目也可以发布**自己的组件包**。本页介绍哪些主体可以发布软件包、如何为包内组件命名、如何将它们加入 SIMAI 的组合组件，以及需要通过哪些检查。

## 谁可以发布软件包

| 谁 | 能否发布自己的组件 |
|:---|:---|
| SIMAI Framework | 是：通用组件，前缀 `sf-` |
| SIMAI 智能组件集合（`view`, `chat`, `mail`, `editor`, `effects`, `chart`, `pro`） | 可以：提供属于自己组件族的组件，并使用 `sf-` 前缀。 |
| SIMAI 产品：Larena、Bitrix 解决方案。 | 不单独发布：所需组件应在组件集或 SIMAI Framework 中开发。 |
| 合作伙伴或客户项目。 | 可以：使用自有前缀发布软件包。 |

软件包依赖 SIMAI Framework 及其组件集，依赖关系不反向：SIMAI 组件无需知道合作伙伴包的存在。包内组件共享同一前缀，一起发布并使用同一版本号。

## 独立前缀

- 软件包有自己的前缀，包内每个标签都要使用它，例如 `acme-map`、`acme-route-list`。
- 前缀不能是 `sf-`、`simai-`，也不能是 `naming-words.json` 列表中的任何词。
- 其余命名规则不变：组件族在前、变体在后，前缀后最多三个单词，并在 `family` 字段声明组件族。详见[名称与共享词汇](/zh-hans/guide/smart-components/names/)。
- 包内组件按其标签命名事件，例如 `acme-map-pick`。

## 清单中的 `package` 字段

包内组件在清单中声明所属软件包：

```json
{
  "id": "acme.map",
  "tag": "acme-map",
  "version": "1.4.0",
  "kind": "leaf",
  "family": "map",
  "package": {"name": "acme-widgets", "version": "1.2.0", "prefix": "acme"},
  "implements": ["acme-map-view@1"],
  "settings": {"points": {"type": "list", "of": {"id": "id", "title": "string"}}},
  "events": {"pick": {"carries": {"id": "id"}}}
}
```

SIMAI 组件可以省略 `package` 字段。

## 仅通过公开接口交互

包中的组件只能通过 `<名称>@<主版本>` 接口加入 SIMAI 组合组件：

- 使用**带有 `accepts` 的插槽**，由页面放入组件；
- 使用**带有 `accepts` 的角色**，由组合组件自身放置部件。角色还可以指定具体部件及其主版本，例如 `"part": "acme-map@1"`。

```json
"roles": {
  "map": {"accepts": "acme-map-view@1", "part": "acme-map@1",
          "bind": {"settings.points": "points"}}
},
"rules": [
  {"id": "r-pick", "on": "map.pick", "steps": [{"set": "chosen", "to": {"from": "id"}}]}
]
```

由软件包定义的接口使用包前缀，如 `acme-map-view@1`；SIMAI 发布的接口不带前缀，如 `record-view@1`。如果部件未实现所需接口，或实现的是不同主版本，就会被拒绝。原因与插槽使用同一列表，例如 `no-interface`、`other-interface`、`major-mismatch`。

:::diagram {engine=mermaid title="合作伙伴包中的组件只能通过 acme-map-view@1 接口加入 SIMAI 组合组件"}
flowchart LR
    subgraph pkg["acme-widgets 软件包：前缀为 acme"]
        map["acme-map — implements acme-map-view@1"]
    end
    subgraph asm["SIMAI 组合组件"]
        role["map 角色：accepts acme-map-view@1"]
        points(["points"])
        chosen(["chosen"])
    end
    map -- "根据 implements 检查" --> role
    points -- "settings.points" --> role
    role -- "map.pick 事件" --> chosen
:::

## 按包的主版本管理元素注册表

- 运行时为软件包的每个主版本建立**独立的自定义元素注册表**（scoped custom element registry），并将该版本的标签定义在其中。因此同一软件包的两个主版本可以在同一页面共存。
- 浏览器解析静态标记时使用全局注册表，因此在页面首帧中，每个标签只能对应一个主版本。
- 如果浏览器不支持独立注册表，则同一页面上的每个标签只能使用一个主版本。独立注册表属于可选增强。对其他尚未被所有主流引擎支持的功能，SIMAI Framework 也采用同样的策略，详见[加载与共享运行时](/zh-hans/guide/smart-components/runtime/#浏览器)。

测试环境在 Chromium 149 中使用独立注册表，在同一页上运行 `acme-widgets` 的 1.2.0 和 2.0.0 两个版本。在只提供 `@2` 的页面上，针对 `@1` 构建的组合组件会被拒绝，并报告 `major-mismatch` 及两个版本号。

## 在共享运行时上运行

**软件包不附带自己的元素层。** 产品软件包（如 ui-pro 的 `pro` 包或项目自有的组件）基于所锁定 SIMAI Framework 版本的 ui-source 构建，并使用该版本的运行时。它们的构建产物向页面请求 Lit、智能元素基类和元素层（`SF.runtimeModule(id, abi)`），不会重复打包这些模块。

- ui-builder 负责这一点：生成软件包时，会将共享运行时模块排除在包代码之外。
- 软件包的构建凭据通过 `framework.runtime` 记录所需的 ABI 编号、模块和导出名称。如果目标版本的 ABI 不同，或缺少所需的模块或名称，就不会生成凭据。
- 包中的智能元素如果依赖另一个智能元素，应按标签请求，由加载器从对应构建产物中定义。不要直接导入其他元素的 `index.js`，否则构建产物会再次包含该元素的代码。

运行时的结构及 ABI 的含义见[加载与共享运行时](/zh-hans/guide/smart-components/runtime/)。

## 相同的检查要求

软件包需要通过与 SIMAI 组件相同的检查，只有名称检查有所不同：它使用包自己的前缀和名称列表，取代 `sf-` 注册表，且清单必须声明 `package`。详见[检查](/zh-hans/guide/smart-components/quality/)。

## 另请参阅

- [组件目录与清单](/zh-hans/guide/smart-components/folder/)介绍 SIMAI 组件的开发位置和清单结构。
- [插槽](/zh-hans/guide/smart-components/slots/)介绍带有 `accepts` 的插槽及拒绝原因。
- [组合组件](/zh-hans/guide/smart-components/assemblies/)介绍角色字段，包括 `accepts` 及带主版本的 `part`。
- [加载与共享运行时](/zh-hans/guide/smart-components/runtime/)介绍同页智能元素共用的代码及其 ABI。
