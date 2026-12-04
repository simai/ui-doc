---
title: "版本管理"
description: "记录 Framework 发行版本标识、各产品包的构建记录以及它们的加载地址。"
---

# 版本管理

在项目的依赖记录中，保存 Framework 发行版本标识、每个已接入产品包的构建记录以及加载地址。可使用仓库根目录下的锁定文件，例如 `simai-framework.lock.json`。格式由项目决定，Framework 不读取此文件。没有锁定文件时，根据页面加载 `distr/` 的地址确认版本：若使用 CDN，可查地址中的 npm 版本，包的 `simai` 字段给出发行版本和提交（见 [npm 包](/zh-hans/guide/connection/delivery/#npm-包)）；自托管时则需找到复制该版本时所用的完整提交哈希。将结果写入锁定文件。单凭 `VERSION` 中的编号无法识别发行版本。以下是 `ui-da57c86bfa12` 和基于该版本构建的 `pro` 产品包所需的最少信息：

```json
{
  "framework": {
    "release": "ui-da57c86bfa12",
    "commit": "da57c86bfa12fe4449c50b5a412028220d5beb3b",
    "npm": "@simai-studio/ui@5.20261128.1600",
    "distr_archive_sha256": "<runtime_sources.core.archive_sha256 来自发行记录>",
    "distr_tree": "<runtime_sources.core.runtime_tree 来自发行记录>"
  },
  "packages": {
    "pro": {
      "receipt": "<path-to-package-receipt>",
      "source_revision": "cfaab360bb397013e3eadec139b60b9d9b9f14e4",
      "framework": "ui-da57c86bfa12",
      "manifest_sha256": "<output.manifest_sha256 来自构建记录>"
    }
  }
}
```

`commit` 是发行记录中 `runtime_sources.core.commit` 的完整提交哈希（见[发行版本与发行记录](/zh-hans/guide/connection/delivery/#发行版本与发行记录)）。自托管时按此提交获取文件，发行版本标识并非 Git 标签。`npm` 记录 CDN 地址中的包名和版本号，版本号由发行版提交确定（见 [npm 包](/zh-hans/guide/connection/delivery/#npm-包)）。自托管时可省略此字段。

尖括号表示占位符。写入锁定文件时请替换为实际值，并去掉尖括号。`distr_archive_sha256` 和 `distr_tree` 来自发行记录，`manifest_sha256` 来自产品包构建记录的 `output.manifest_sha256`。

阅读这份记录时请注意：

- 对人而言，发行版本标识和包名足以识别版本；工具需要确切的修订版本和哈希值。
- 产品包的 `framework` 字段应与所锁定的 Framework 发行版本一致。`source_revision` 是构建记录中的 `package_source.revision`，即用于构建该包的 `simai/ui-pro` 仓库提交。
- 项目锁定文件记录项目使用的版本。文档网站的 `/ai/framework-lock.json` 记录文档描述的版本（见[机器可读的数据源](/zh-hans/guide/standards/ai/#机器可读的数据源)）。

Framework 分发包的归档校验和和 Git 树标识来自发行记录（见[发行版本与发行记录](/zh-hans/guide/connection/delivery/#发行版本与发行记录)），产品包文件的校验和来自其构建记录（见[产品组件包](/zh-hans/guide/introduction/structure/#产品组件包)）。

请遵循以下规则：

1. 按发行版本整体替换分发包，不要混用不同版本的文件。
2. 同时锁定 Framework 和产品包。每个包的构建记录只指定一个 Framework 发行版本，项目必须接入该版本。
3. 升级 Framework 时，一并升级到构建记录中指定该 Framework 版本的产品包。如果尚无匹配的包，请继续使用旧版本。
4. 即使只使用 Core 和实用类，也应锁定确切的发行版本。

分发包的变更列表位于 `ui` 仓库的 `CHANGELOG.md` 中，需要修改项目的变更另见[变更日志](/zh-hans/guide/connection/change-lifecycle/#变更日志)。
