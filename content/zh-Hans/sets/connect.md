---
title: "引入组件包"
description: "使用核心脚本的 data-sf-sets 属性引入一个或多个 SIMAI Framework 组件包、固定版本，或通过配置指定自己的加载地址。"
---

# 引入组件包

在 SIMAI Framework 核心脚本上添加 `data-sf-sets` 属性，值为组件包名称，即可引入该包。无需逐一列出组件：Loader 会找到兼容的版本，并且只加载页面实际用到的组件。

SIMAI Framework `5.20261103.2154`（`core.runtime` 1.25.0）及更高版本的 Loader 支持 `data-sf-sets`。

## 用一个属性引入组件包

下面的示例为 SIMAI Framework `5.20261128.1600` 引入特效包，并在页面上显示一个特效：

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261128.1600/distr/core/css/core.min.css">
<script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261128.1600/distr/core/js/core.min.js" data-sf-sets="effects"></script>

<sf-effect effect="aurora-curtain" speed="200"></sf-effect>
```

请将示例中的 `5.20261128.1600` 换成项目锁定的 `@simai-studio/ui` 版本，最低为 `5.20261103.2154`，详见[版本管理](/zh-hans/guide/connection/versions/)。未指定组件包版本时，Loader 从统一发布目录中选择与当前 SIMAI Framework 兼容的最新版本。在本例中，Loader 会找到 `effects` 1.0.0，并从 jsDelivr 加载它。

## 固定组件包版本

要让页面始终加载同一版本，在包名后添加 `@` 和版本号：

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="effects@1.0.0"></script>
```

固定版本后，Loader 跳过发布目录，直接从 npm 包 `@simai-studio/effects@1.0.0` 加载。正式项目采用这种方式，只有项目主动调整版本号时才会更新。

## 引入多个组件包

多个包名用空格分隔，每个包可以独立指定版本：

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view chat@1.1.1"></script>
```

如果一个包依赖另一个包，页面需要明确列出两者。例如，聊天界面使用 `view` 包的组件显示会话，因此页面应同时声明聊天包和 `view`。Loader 不会自动引入依赖包。

## 指定组件包地址

组件包也可以来自自己的服务器或本地副本。在加载核心脚本前，通过 `SF_BOOT_CONFIG` 指定地址：

```html
<script>
  window.SF_BOOT_CONFIG = {packages: {effects: '/assets/sets/effects/dist/smart'}};
</script>
<script src=".../distr/core/js/core.min.js"></script>
```

`SF_BOOT_CONFIG.packages` 支持以下写法：

| 写法 | 含义 |
|:---|:---|
| `effects: true` | 从发布目录选择版本，等同于 `data-sf-sets="effects"` |
| `effects: '1.0.0'` | 使用 npm 包的指定版本，跳过发布目录 |
| `effects: '/assets/sets/effects/dist/smart'` | 从指定地址加载组件包 |

如果在 `SF_BOOT_CONFIG` 与 `data-sf-sets` 中同时声明同一个包，以 `SF_BOOT_CONFIG` 为准。

## 排查加载问题

组件包加载失败时，页面上的其他组件仍能使用。Loader 会在浏览器控制台输出警告。

| 情况 | 结果 |
|:---|:---|
| 页面没有声明组件包 | 包中的组件标签不会注册。调用 `SF.package('effects')` 会报错，并给出需要添加的代码 |
| 发布目录没有该包，或没有与当前 SIMAI Framework 兼容的版本 | Loader 说明原因，不加载该包的组件。可以固定一个兼容的版本，或指定自己的加载地址 |
| `data-sf-sets` 中包含无效的包名 | Loader 跳过该项并输出警告 |
| 包文件加载失败 | 警告会列出加载失败的地址，该包的组件不会加载 |
| 当前包依赖的另一个包未在页面上声明 | 在调试模式（`?sf-debug`）下，Loader 会指出缺少的组件包 |
