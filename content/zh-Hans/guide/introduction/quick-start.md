---
title: "快速入门"
description: "创建第一个页面，无需安装软件包、使用打包工具或编写后端。"
---

# 快速入门

第一个页面无需安装软件包、使用打包工具或编写后端。准备浏览器、编辑器和任意本地 HTTP 服务器即可：页面从 CDN 获取 Framework 文件。页面必须使用 UTF-8 编码：SIMAI Framework 仅支持这种编码，不支持其他编码（例如 windows-1251）。

## 使用 Core 创建页面

这个最小示例使用了样式、设计令牌、工具类，以及由 CSS 类构成的组件。

新建一个空目录，将以下内容保存为 `index.html`。Framework 通过 CDN 从 npm 包 `@simai-studio/ui` 引入。示例锁定在发行版 `ui-87018fb0417e`，因此三个地址中都使用对应的包版本 `5.20261213.2224`。如需切换发行版，请同时更新这三个地址中的版本（见[版本：如何锁定发行版](/zh-hans/guide/connection/versions/)）：

```html
<!doctype html>
<html lang="zh-Hans">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>第一个 SIMAI Framework 页面</title>
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/css/core.css">
</head>
<body>
  <main class="p-4">
    <article class="p-4 bg-surface-container radius-2">
      <h1 class="sf-h-2 m-bottom-2">SIMAI Framework 已加载</h1>
      <p class="sf-body-medium color-on-surface">
        样式、设计令牌和工具类均已生效。
      </p>
      <button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
        <span class="sf-button-text-container">使用 CSS 类的按钮</span>
      </button>
    </article>
  </main>

  <script>window.SF_BOOT_CONFIG = {preloader: {enabled: false}};</script>
  <script>window.sfPath = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/';</script>
  <script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/core.js"></script>
</body>
</html>
```

在该目录中启动服务器：

```bash
python3 -m http.server 8080
```

然后打开 `http://localhost:8080`。你应当看到一张带有内边距、背景色、圆角、框架排版和按钮的卡片。

示例中的类来自不同的[框架层级](/zh-hans/guide/introduction/levels/#框架层级)：`p-4`、`radius-2` 和 `bg-surface-container` 是工具类，`sf-h-2` 和 `sf-body-medium` 来自 Core 的排版系统，`sf-button` 是组件。基于类的按钮必须有四个类：根类 `sf-button`、外观类（此处为 `sf-button--default`，还支持 `tonal`、`outline` 和 `ghost`，见[按钮外观](/zh-hans/components/actions/buttons/)）、**配色方案**（`sf-button--primary`）以及尺寸（`sf-button--size-1`）。按钮文字放在 `<span class="sf-button-text-container">` 中。缺少配色方案类时，按钮不会应用颜色。核心样式表提供排版样式，加载器则通过页面上的类名自动加载工具类和组件模块。

`window.sfPath` 是可选项。省略时，核心会根据自身脚本的地址定位同版本包中的 `distr/` 目录。此处显式指定该路径是为了展示模块的来源，见[全局设置](/zh-hans/guide/connection/project-setup/)。

页面引入未压缩的 `core.css` 和 `core.js`。加载器会使用压缩版工具类和组件模块。npm 包仅提供压缩版模块，因此页面在调试模式（`?sf-debug`）下仍可运行，但模块依然是压缩的。可读版本只随自托管的发行副本提供，见[压缩文件](/zh-hans/guide/connection/loader/)。`<link rel="icon" href="data:,">` 用于避免控制台出现请求网站图标时的 `404`。

`window.SF_BOOT_CONFIG = {preloader: {enabled: false}}` 仅为此示例关闭加载指示器。卡片会立即显示，从打开页面到 `sf-loader-ready` 之间都不会出现指示器。实际项目通常省略该设置，保留默认行为：加载时间超过 300 毫秒才显示指示器，见[打开页面时会发生什么](/zh-hans/guide/connection/loader/)。

## 验证引入是否成功

在浏览器开发者工具中检查：

- “网络”（Network）标签页中没有 `404` 响应，所有框架文件都来自 `cdn.jsdelivr.net/npm/@simai-studio/ui@<版本>`。
- 控制台（Console）中没有加载错误，也没有关于未锁定 `main` 分支的警告。
- 表达式 `window.SF?.Loader` 返回加载器对象，而非 `undefined`。

## 首次从 CDN 加载

首次打开页面时，浏览器会从 CDN 下载许多小文件，智能组件有时需要几秒才会出现。再次访问时会使用浏览器缓存，延迟很小。正式项目建议自行托管框架文件，见[CDN 与自托管副本](/zh-hans/guide/connection/project-setup/)。

## 添加智能组件

智能组件位于同一发行包的 `distr/smart/` 目录下。加载器通过 `window.sfPath` 查找它们，因此只需在上面的 [Core 页面](#使用-core-创建页面)中添加标签：

```html
<sf-button text="保存" scheme="primary" size="1"></sf-button>
```

发现 `<sf-button>` 时，加载器会加载智能按钮、提供其外观的按钮组件，以及整个页面只需加载一次的[智能组件公共基础](/zh-hans/guide/connection/loader/)。自托管发行包的完整步骤见[引入顺序](/zh-hans/guide/connection/project-setup/)，npm 包、CDN 或本地文件的选择见[CDN 与自托管副本](/zh-hans/guide/connection/project-setup/)。要引入组件包，见[组件包](/zh-hans/guide/connection/loader/)。锁定和更新版本请参阅[如何锁定发布版本](/zh-hans/guide/connection/versions/)和[如何更新项目](/zh-hans/guide/connection/updating/)。

## 无需项目即可试用

在 [SIMAI Playground](https://play.simai.io/) 打开现成示例，修改类名即可直接在浏览器中查看效果。这一步是可选的。要在自己的项目中引入框架，上面的页面示例就足够了。
