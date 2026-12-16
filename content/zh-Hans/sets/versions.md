---
title: "版本与兼容性"
description: "每个组件包版本均基于特定的 SIMAI Framework 版本构建，并记录在统一发布目录 @simai-studio/sets 中。Loader 根据目录选择与页面兼容的版本。"
---

# 版本与兼容性

组件包独立于 SIMAI Framework 发布，使用自己的版本号。每次发布都会将所需的框架版本记录在统一发布目录中。Loader 据此为页面选择兼容的组件包版本。

## 从哪里获取发布版本

- 每个组件包以 `@simai-studio/<set>` 的名称发布到 npm，例如 `@simai-studio/effects`。可以通过 jsDelivr 地址 `https://cdn.jsdelivr.net/npm/@simai-studio/<set>@<version>/dist/smart/` 获取文件。将 `<set>` 和 `<version>` 分别替换为包名和版本号。
- 所有组件包的全部发布版本都收录在 npm 包 `@simai-studio/sets` 的目录中。只有组件包发布流程会向目录添加记录，无需手动编辑；已经登记的发布记录不会更改。

## 如何判断所需的 SIMAI Framework 版本

目录会为组件包的每个发布版本记录：

- 组件包版本号。
- 构建和测试该包时使用的 SIMAI Framework 版本。
- 支持的最低核心版本（`core.runtime`），例如 `>=1.25.0`。
- 运行时依赖的其他组件包。
- 用于校验发布归档文件的校验和。

发布目录的地址为 `https://cdn.jsdelivr.net/npm/@simai-studio/sets@1/index.json`。以下是其中一条记录的示例：

```json
{
  "set": "effects",
  "release": "effects-ad9823f83a56",
  "version": "1.0.0",
  "framework": {
    "core_runtime": ">=1.25.0",
    "pair": "ui-eea8c0a97cc7"
  },
  "requires_sets": [],
  "published_on": "2026-11-03"
}
```

完整记录还包括源码修订版本、校验和等字段，示例中已省略。

组件包支持其构建时使用的 SIMAI Framework 版本以及更新的版本。如果页面仅声明包名，Loader 会选择当前页面的核心版本能够支持的最新组件包版本。若某个版本所需的框架比页面使用的更新，Loader 会跳过该版本。

## 如何更新

- 如果 `data-sf-sets` 仅指定包名，新的兼容版本发布后，页面就会加载它。这种方式适合草稿和演示。
- 正式项目应固定包版本（例如 `data-sf-sets="effects@1.0.0"`），并将它与所用的 SIMAI Framework 版本一同记录在项目锁文件中，详见[版本管理](/zh-hans/guide/connection/versions/)。
- 升级 SIMAI Framework 时，应检查已固定的组件包是否兼容。升级组件包时，则要检查现有框架是否满足该包的最低版本要求。
