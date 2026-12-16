---
title: "作者指南"
description: "了解 SIMAI Framework 智能组件作者如何在契约变更后重新生成文件、在外观变更后更新初始视图快照，以及在文件变更后更新版本。发布检查会按 simai.linkage 1.0.0 核对组件信息。"
---

# 作者指南

智能组件的作者负责三件事。发布检查会自动核验这三项要求，只要有一项未满足，就无法发布配套的 SIMAI Framework 版本。

| 更改了什么 | 需要做什么 | 遗漏后的结果 |
|:---|:---|:---|
| `component.json`、`examples.json` 或 `lang/` | 重新生成组件文件。 | 构建检查会发现生成的文件与源文件不一致，拒绝接受该组件目录。 |
| 组件的外观，如模板、样式、文案或图标 | 重新生成初始视图快照。 | 快照检查会发现快照过期，候选版本无法通过。 |
| 组件内的任意文件 | 在 `component.json` 中更新版本。 | 如果内容哈希已变而版本未变，发布检查会拒绝该版本。 |

## 更改契约后重新生成文件

根据 1.4 版标准，组件有五个文件由作者编写，而 `rule.js`、`aliases.json`、`smart.manifest.json`、`meta.mjs`、Studio 使用的文件及 `probe.json` 由构建生成，详见[组件目录与清单](/zh-hans/guide/smart-components/folder/#组件目录)。修改源文件后，在 `simai/ui-source` 中重新生成相关文件：

```sh
node scripts/generate-component-files.mjs --write --component tree
```

- `--check` 只做比对，发现差异就以失败状态退出。契约测试通过这个选项检查文件。
- 使用 `--package <包目录>` 可以对指定包中的组件执行同样的操作。
- 请修改源文件。手工修改生成文件会导致检查失败，而且改动会在下次生成时丢失。

## 更改视图后重新生成快照

构建过程在浏览器中捕获组件的初始视图快照，快照与源文件一同提交，详见[首屏渲染与延迟加载](/zh-hans/guide/smart-components/first-paint/#构建时生成快照)。修改组件的渲染结果后，在 `simai/ui-source` 中对构建产物执行：

```sh
node scripts/snapshot-first-paint.mjs <构建目录> tree
```

- 末尾的目录名将范围限定为单个组件（例如 `tree` 对应 `sf-tree`）。省略目录名会为所有组件生成快照。
- `--check` 不写入文件，遇到过期或缺失的快照就失败。候选版本运行的正是这项检查。
- 将 `static/` 中新增或修改的文件与本次更改一起提交。
- 如果推导出的骨架屏不正确，例如依设置重复生成的行数有误，请编写 `skeleton.html` 并在 `presentation.skeleton.file` 中声明。标准只提供这一种修正方式。

## 更改文件后更新版本

SIMAI Framework 的每个单元都有一份符合 `simai.linkage` 1.0.0 的说明，包含标识符、版本、所有文件内容的哈希和依赖项。智能组件的这些信息从 `component.json` 推导，无需单独存放说明文件。

- **版本随文件一起更新。** 只要有一个组件文件发生变化，就要更新版本。接口不变的修复递增补丁版本，向后兼容的功能增加递增次版本，需要使用方采取行动的更改递增主版本。
- **命令重新计算哈希和依赖，版本由作者更新。** 修改文件并更新版本后，在 `simai/ui-source` 中执行：

  ```sh
  npm run linkage:write
  ```

  使用 `npm run linkage:check` 可以检查说明信息，且不会写入文件。
- 版本不能倒退。单元标识符不能更改或重复使用。如需重命名，应分配新标识符，并在变更日志中记录旧名称及日期。
- 如果单元的哈希已改变但版本未变，发布检查就会失败。

## 这些步骤的作用

每个配套版本都提供一份单元清单，列出每个单元的标识符、版本和哈希。文档站点、Figma 组件库和各项目记录自己使用的单元版本与哈希。`ui-builder` 的核对命令将这些记录与新版清单比较，分别指出哪些仍是最新版本、哪些可更新、哪些需要采取行动，以及哪些旧名称将在指定日期前有效、哪些单元已移除。只有版本随文件更新、快照随外观更新，比较结果才准确。

## 另请参阅

- [首屏渲染与延迟加载](/zh-hans/guide/smart-components/first-paint/)介绍快照、骨架屏与第 24 项检查。
- [检查](/zh-hans/guide/smart-components/quality/)介绍第 27a 项检查如何确保版本随文件更新。
- [组件目录与清单](/zh-hans/guide/smart-components/folder/)介绍 `component.json` 及其版本。
