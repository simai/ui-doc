---
title: "分发与发行版本"
description: "Framework 在同一个源码仓库 ui-source 中开发。"
---

# 分发与发行版本

项目接入的是同一发行版本中已构建的文件。本节介绍分发包与源码、发行版本与发行记录、npm 发布方式，以及为什么不能将 `main` 当作固定版本。

## 源码与构建产物

Framework 在 `ui-source` 仓库中开发。`ui-builder` 使用确切的源码修订版本生成分发包。构建产品包时，同一构建器将产品组件目录与锁定的 Framework 源码版本一起构建（见[产品组件包](/zh-hans/guide/introduction/structure/#产品组件包)）。

| 仓库 | 内容 | 产物根目录 |
|:---|:---|:---|
| `ui`（Framework） | 核心、令牌、实用类、普通组件、Smart 组件、Loader 和加载规则 | `distr/` |

`ui` 是**自动生成的仓库**。需要修复问题时修改源码并重新构建。直接修改项目里的 `distr/` 也会在下次升级时丢失更改。

使用 Framework 的项目不需要构建器。分发包包含可直接使用的 CSS、JavaScript、字体和 JSON，可由任何静态服务器或 CDN 提供。模块的样式和脚本有两种形式：Loader 默认加载的压缩版（`<name>.min.css`、`<name>.min.js`），以及便于调试的可读版（见[压缩文件](/zh-hans/guide/connection/loader/#压缩文件)）。`ui` 仓库还为各文件提供 `.gz` 副本，供支持预压缩文件的服务器使用。npm 包更精简，不含 `.gz` 或可读版模块（见 [npm 包](#npm-包)）。

## 发行版本与发行记录

Smart 组件通过普通组件的类渲染，并依赖 Core 中的基类（见[组件目录与清单](/zh-hans/guide/smart-components/folder/)）。因此整个分发包作为一个**发行版本**统一验证和发布。项目只需锁定这个版本，无需分别指定 Core 和 Smart 组件版本。

一个发行版本对应 `ui` 中的一次构建提交。版本标识取自提交哈希的前 12 位：

| 项目 | 发行版本 `ui-da57c86bfa12` 的值 |
|:---|:---|
| 发行版本标识 | `ui-da57c86bfa12` |
| 完整 `ui` 提交（用于自托管和锁定项目版本） | `da57c86bfa12fe4449c50b5a412028220d5beb3b` |
| npm 包 `@simai-studio/ui` 的版本（用于 CDN 地址） | `5.20261128.1600` |
| `ui-source` 源码提交（产品包的 `framework.lock.json`） | `a3c7589a8d328ec67a2e7293aa83067c07e32c4a` |
| `ui-builder` 构建器提交 | `58fc73027f3b40a9f6fcc82f67e89542e4f1fb05` |
| 发行记录 | `ui` 仓库中的 `contracts/releases/ui-da57c86bfa12.lock.json`，由提交 `cd0a3bce4da73a3abcaa319add5a94bb8c5c3e11` 添加 |
| 针对此版本构建的 `pro` 产品包 | 源码为 `simai/ui-pro`，提交为 `cfaab360bb397013e3eadec139b60b9d9b9f14e4`（见[产品组件包](/zh-hans/guide/introduction/structure/#产品组件包)） |

**发行版本标识不能作为 Git 标签。** 发行记录的 `tag` 为 `null`，因此 `simai/ui@ui-da57c86bfa12` 这样的地址不存在。自托管时使用完整提交哈希，CDN 使用对应的 npm 包版本（见 [npm 包](#npm-包)）。

每个版本在 `ui/contracts/releases/` 中都有**发行记录** `ui-<revision>.lock.json`，其模式为 `contracts/schema/framework-release-lock.v2.schema.json`。记录包含发行版本、最后写入分发包各部分（`distr` 和 `distr/smart`）的提交、构建使用的源码和构建器修订版本，以及归档校验和。可据此验证服务器文件确实来自已通过检查的发行版本。

**发行记录在发行版提交之后写入。** 记录由 `ui` 中的下一次独立提交添加，发行版提交中尚无 `contracts/releases/ui-<revision>.lock.json`。因此，应从 `ui` 当前 `main` 分支读取记录，旧版本记录也保存在这里。

**发行顺序。** 记录中没有日期，哈希也不能表示先后。请按添加发行记录的提交顺序查看，最新记录在前：

```bash
git log --diff-filter=A --format='%cs %s' -- 'contracts/releases/ui-*.lock.json'
```

发行记录中的相关字段：

| 字段 | 内容 |
|:---|:---|
| `compatibility_id` | 发行版本标识 `ui-<revision>` |
| `runtime_sources.core.commit` | `ui` 完整提交，用于获取自托管副本。该提交的时间决定 npm 包版本 |
| `runtime_sources.core.tag` | `null`，表示发行版没有 Git 标签 |
| `runtime_sources.core.runtime_tree` | 此提交中 `distr/` 目录的 Git 树标识 |
| `runtime_sources.core.archive_sha256` | `git archive --format=tar <commit> distr` 生成的归档的 SHA-256 |
| `runtime_sources.smart` | `distr/smart/` 对应的同类信息 |
| `build_inputs.source.commit` | 构建发行版所用的 `ui-source` 完整提交，产品包在 `framework.lock.json` 中锁定它（见[产品组件包](/zh-hans/guide/introduction/structure/#产品组件包)） |
| `build_inputs.builder.commit` | 构建发行版所用的 `ui-builder` 提交 |

**获取发行文件。** 按完整发行版提交从 `simai/ui` 获取 `distr/` 目录，并与发行记录比对：

```bash
git archive --format=tar da57c86bfa12fe4449c50b5a412028220d5beb3b distr | shasum -a 256
# 应与以下字段相等： runtime_sources.core.archive_sha256
git rev-parse da57c86bfa12fe4449c50b5a412028220d5beb3b:distr
# 应与以下字段相等： runtime_sources.core.runtime_tree
```

`VERSION` 中的编号有助于阅读更新日志。判断兼容性时使用发行版本标识，而非最大的编号。

**产品包构建记录**包含各文件的校验和，以及构建和验证该包时使用的 Framework 发行版本。产品包基于该发行版使用的 Framework 源码版本构建（见[产品组件包](/zh-hans/guide/introduction/structure/#产品组件包)）。

## npm 包

每个发行版都以 npm 包 [`@simai-studio/ui`](https://www.npmjs.com/package/@simai-studio/ui) 发布。通过 CDN 接入时，jsDelivr 和 unpkg 可按包含版本号的地址提供包中的任意文件。

| CDN | 发行版本 `ui-da57c86bfa12` 的 `distr/` 地址 |
|:---|:---|
| jsDelivr | `https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261128.1600/distr/` |
| unpkg | `https://unpkg.com/@simai-studio/ui@5.20261128.1600/distr/` |

将目录地址设为 `window.sfPath`。核心样式和脚本分别位于该目录下的 `core/css/core.css` 和 `core/js/core.js`（见[加载顺序](/zh-hans/guide/connection/project-setup/#加载顺序)）。

**包版本。** 使用发行版提交的 UTC 时间按 `5.<年><月><日>.<小时><分钟>` 生成。最后一段去掉前导零：09:05 UTC 对应 `905`，15:59 对应 `1559`。提交唯一确定发行版本，npm 版本供寻址使用。包的 `package.json` 中的 `simai` 字段记录对应关系：

```bash
npm view @simai-studio/ui@5.20261128.1600 simai
# { release: 'ui-da57c86bfa12', commit: 'da57c86bfa12fe4449c50b5a412028220d5beb3b' }
```

**包内容。** npm 包包含发行版的 `distr/`。与 `ui` 仓库相比有两点区别：核心（`distr/core/`）保留可读和压缩两种形式，实用类、组件和 Smart 组件模块仅保留压缩形式（`<name>.min.css`、`<name>.min.js`）；同时省略所有 `.gz` 副本。Loader 默认使用压缩模块，调试模式找不到可读版时也会使用压缩版，因此两种模式下的页面行为一致。调试所需的可读模块见 `ui` 仓库的完整分发包（见[压缩文件](/zh-hans/guide/connection/loader/#压缩文件)）。`distr/` 旁的 `package-manifest.json` 列出发行版本、提交、npm 版本及每个文件的 SHA-256，哈希使用 `integrity` 属性支持的 `sha256-…` 格式。

**请先确认版本已出现在 npm 列表中，再访问 CDN。** jsDelivr 会缓存 `404`，包发布后该地址仍可能无法获取文件。使用 `npm view @simai-studio/ui versions` 确认版本已发布。

自托管时请按完整发行版提交从 `simai/ui` 获取副本，其中的 `distr/` 包含可读模块和 `.gz` 文件（见 [CDN 与自托管](/zh-hans/guide/connection/project-setup/#cdn-与自托管)）。

## 产品包与发行版本的对应关系

SIMAI Pro 针对特定的 Framework 发行版本构建。[releases.json](https://github.com/simai/ui-pro/releases/download/package-index/releases.json) 列出各版本的兼容包。`by_framework` 按发行版列出包，最新的排在前面；`packages` 中每个包都有可读的版本号，如 `1.20261030.1242`，便于比较新旧。项目使用 `pro-<12>` 标识锁定包。

## 为什么不能用 main 或 latest 锁定版本

`main` 分支和 `latest` 地址指向仓库当前内容，日后可能改变。如果项目引用 `main`，页面可能在没有明显提示的情况下切换到未经该项目验证的构建。

生产项目始终锁定发行版本：自托管副本使用完整提交，CDN 使用确切的 npm 版本。npm 的 `latest` 标签也不能代替项目锁定版本。已接入产品包时，其构建记录必须指向同一 Framework 发行版本。
