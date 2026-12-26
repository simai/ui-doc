---
title: "接入项目"
description: "在项目中部署 Framework 分发包，将其加载到页面，并验证接入是否成功。"
---

# 接入项目

在页面模板中添加几个标签，并在 Core 加载前设置全局选项，即可接入 Framework。本节说明加载顺序、配置方式以及项目自建组件的职责范围。

## 接入项目

### 分发包的内容

`distr/` 包含五个主要目录：

```text
distr/
├── core/       核心：core.css、core.js 及其模块、Smart 组件共用的
│               smart-base.js、字体和接口约定
├── utility/    实用类模块，按模块和断点分目录
├── component/  普通组件，每个组件一个目录
├── rule/       加载规则注册表（rule.json）
└── smart/      Smart 组件，每个目录包含组件脚本 js/<name>.js
                和清单 smart.manifest.json
```

每个样式和脚本都同时提供可读版和压缩版，例如 `core/css/core.css` 和 `core/css/core.min.css`、`core/js/core.js` 和 `core/js/core.min.js`。模块也是如此（见[压缩文件](/zh-hans/guide/connection/loader/#压缩文件)）。下文中的 `core.css` 和 `core.js` 均指这两种形式。

按发行版完整提交从 `simai/ui` 取得分发包，并按发行记录验证校验和（见[发行版本与发行记录](/zh-hans/guide/connection/delivery/#发行版本与发行记录)）。若使用 CDN，同一版本也以 npm 包 `@simai-studio/ui` 发布。它包含完整核心，实用类、组件和 Smart 组件模块仅提供压缩版（见 [npm 包](/zh-hans/guide/connection/delivery/#npm-包)）。

产品包构建后的结构与 `distr/smart/` 相似：每个组件一个目录，另有加载规则文件 `rule.js`（见[组件包](/zh-hans/guide/connection/loader/#组件包)）。

请复制整个目录。Loader 根据目录结构计算文件地址，手动挑选零散文件无法正常工作。

### 加载顺序

按以下顺序在页面中加入三项内容：

1. 核心样式 `core.min.css`；
2. 全局设置，须在核心脚本前声明；
3. 核心脚本 `core.min.js`。

```html
<link rel="stylesheet" href="/assets/simai-framework/ui/distr/core/css/core.min.css">
<script>
  window.sfPath = '/assets/simai-framework/ui/distr/';
</script>
<script src="/assets/simai-framework/ui/distr/core/js/core.min.js"></script>
```

`core.js` 启动时立即读取设置。稍后才指定 `sfPath` 时，核心已经选定了其他地址。

单独引入 `core.css`。`core.js` 不负责加载它。如果遗漏，即使实用类和组件模块正常加载，设计令牌和基础样式也不会生效。

`core.css` 在 `sf.base` 层为 `body` 设置 `--sf-surface-page` 背景、`--sf-on-surface` 文字颜色以及默认字体、字号和行高（见[层叠层](/zh-hans/guide/colour/cascade-layers/)）。页面无需重复设置。要自定义 `body` 的背景或前景色，可写入项目自己的层。

Framework 的其他 CSS 和 JavaScript 由 Loader 自动加载。

SIMAI Framework 仅支持 UTF-8 编码的页面（`<meta charset="utf-8">`）；不支持其他编码，例如 windows-1251。

### 全局设置

| 设置 | 作用 | 默认值 |
|:---|:---|:---|
| `window.sfPath` | 分发包的 `distr/` 目录地址 | 核心脚本（`core/js/core.js` 或 `core.min.js`）所在分发包的 `distr/`。如果核心无法确定自身地址，将回退到 CDN 上 `simai/ui` 未锁定的 `main` 分支，并在控制台发出警告 |
| `window.sfSmartPath` | 如果 Smart 组件不位于 `distr/smart/`，指定包含 `smart/` 的目录 | 与 `sfPath` 相同，使用 `<sfPath>/smart/` |
| `window.SF_BOOT_CONFIG` | 启动设置：`preloader`；`theme`（仅接受 `false`，可关闭自动选择主题，见[主题](/zh-hans/guide/colour/themes/#页面如何选择主题)）；`icons`；`smart`；`packages`（见[组件包](/zh-hans/guide/connection/loader/#组件包)）；`minified`（见[压缩文件](/zh-hans/guide/connection/loader/#压缩文件)）；`spinner`（旧的页面加载指示器外观，现在只有一种，见[加载指示器](/zh-hans/components/feedback/spinner/#标记结构)）；`cacheVersion`；`pluginListVersion` | 空对象 |
| `window.SF_PRELOADED` | 预先接入的模块清单（见[生产构建的预加载计划](/zh-hans/guide/connection/loader/#生产构建的预加载计划)） | 无 |
| `window.SF_SMART_TEMPLATE_PATH` | 项目外部 Smart 组件模板的目录（见[项目自建组件](#项目自建组件)） | `/local/smart/templates` |

接入时请留意以下细节。

**通常可省略 `sfSmartPath`。** Loader 默认在 `<sfPath>/smart/` 查找 Smart 组件，这正是 `ui` 分发包中的位置。只有项目从其他位置提供组件时才需设置，空值相当于未指定。包中的组件使用包声明的地址，不受此变量影响（见[组件包](/zh-hans/guide/connection/loader/#组件包)）。

**核心各部分从加载 `core.js` 的位置获取。** `core.js` 很小，规则、Loader 和 Smart 组件基类都从其所在目录按同样的形式加载：`core.min.js` 加载压缩版，`core.js` 加载可读版。Loader 从 `sfPath` 获取实用类和组件模块。如果 `core.js` 和 `sfPath` 指向不同的分发包，一个页面会同时使用两个 Framework 版本。因此两个地址必须指向同一个 `distr/`。

**自托管副本的缓存标记使用发行版本标识。** `cacheVersion` 和 `pluginListVersion` 可取任意非空字符串。Loader 将它们与 `localStorage` 中保存的值直接比较（见[缓存与资源地址版本](/zh-hans/guide/connection/loader/#缓存与资源地址版本)）。自托管时，二者都使用发行版本标识，例如 `ui-87018fb0417e`。升级时同步更改标记，Loader 会清除已保存的模块列表，并为模块地址设置新的 `sf_v` 参数。

```html
<script>
  window.sfPath = '/assets/simai-framework/ui/distr/';
  window.SF_BOOT_CONFIG = {
    cacheVersion: 'ui-87018fb0417e',
    pluginListVersion: 'ui-87018fb0417e',
  };
</script>
```

**`sfPath` 可以省略。** 核心从自己的脚本地址推断 `distr/`，如 `…/distr/core/js/core.js` 对应 `…/distr/`。从 npm 包加载核心的页面会使用同一包版本的模块；自托管项目则使用同一副本。本指南仍显式给出 `sfPath`，以便查看模块来源、检查版本锁定，并覆盖核心不在分发包 `distr/core/js/` 中的场景，例如脚本已重命名或已合并到项目文件。

如果未指定 `sfPath` 且无法确定核心脚本地址，核心将从 CDN 上 `simai/ui` 的 `main` 分支获取文件，控制台会发出未锁定分支的警告，其开头如下：

```text
SIMAI Framework: window.sfPath is not set and Core could not tell where it was loaded from, …
```

`main` 不代表固定版本，而且 `simai/ui` 仓库过大，jsDelivr 无法通过 GitHub 提供其中的所有文件。看到警告时，请将 `sfPath` 指向自托管的 `distr/` 或包含确切 npm 版本的地址（见 [CDN 与自托管](#cdn-与自托管)）。嵌入框架中的示例也须遵守此规则，每份文档都有独立的 `sfPath`。

相对 `sfPath` 按文档的基础地址解析（包括 `<base>` 标签），而非按脚本地址解析。

### CDN 与自托管

| 方式 | 适用场景 |
|:---|:---|
| CDN：带发行版本号的 npm 包 `@simai-studio/ui` | 入门试用、原型和文档 |
| 将分发包保存在项目中 | 生产项目，自行管理缓存，无需依赖外部 CDN |

自托管时，将单个发行版的完整 `distr/` 放在项目的公开目录中，例如 `public/assets/simai-framework/ui/distr/`。保留原文件，不混用其他版本。

按完整发行版提交从 `simai/ui` 获取副本。先将归档的校验和与发行记录中的 `runtime_sources.core.archive_sha256` 比对（见[发行版本与发行记录](/zh-hans/guide/connection/delivery/#发行版本与发行记录)），通过后再解压到项目的公开目录。发行记录位于仓库的 `main` 分支中，在发行版提交本身中找不到。本网站的 [`/ai/framework-lock.json`](/ai/framework-lock.json) 的 `runtime.ui.sha256` 字段包含同一校验和：

```bash
git clone https://github.com/simai/ui.git simai-ui
git -C simai-ui archive --format=tar 87018fb0417e44798c45131c1a679827e6b441eb distr | shasum -a 256
# 应与以下字段相等： runtime_sources.core.archive_sha256 ，见发行记录 simai-ui/contracts/releases/ui-87018fb0417e.lock.json
# 以及字段 runtime.ui.sha256 位于 /ai/framework-lock.json （本站）
mkdir -p public/assets/simai-framework/ui
git -C simai-ui archive --format=tar 87018fb0417e44798c45131c1a679827e6b441eb distr | tar -x -C public/assets/simai-framework/ui
```

这会生成 `public/assets/simai-framework/ui/distr/` 目录。

通过 CDN 接入时，页面从 npm 包 `@simai-studio/ui` 加载文件。以下三个地址必须指定同一版本号：

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/css/core.css">
<script>window.sfPath = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/';</script>
<script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/core.js"></script>
```

`5.20261213.2224` 对应发行版 `ui-87018fb0417e`。其他版本及基于发行提交生成版本号的规则见 [npm 包](/zh-hans/guide/connection/delivery/#npm-包)。unpkg 也提供同一个包，`https://unpkg.com/@simai-studio/ui@5.20261213.2224/distr/` 等地址可使用相同方式加载。完整页面见快速开始（见[使用 Core 的页面](/zh-hans/guide/introduction/quick-start/#使用-core-创建页面)）。

npm 包中的实用类、普通组件和 Smart 组件模块只有压缩版，且没有 `.gz` 副本。核心仍可从 CDN 以任一形式加载。调试模式（`?sf-debug`、`data-sf-debug`、`minified: false`）也可使用 npm 包，但模块缺少可读版时 Loader 仍加载压缩版。可读版模块仅包含在完整的自托管副本中（见[压缩文件](/zh-hans/guide/connection/loader/#压缩文件)）。产品包随产品分发，通过包声明接入（见[组件包](/zh-hans/guide/connection/loader/#组件包)）。

静态网站将这些标签放在 HTML 中，Web 应用则放在共用的页面模板中。Framework 无需服务端包装层。

自托管服务器可以长期缓存分发包文件，Loader 会在模块地址中附加版本标记（见[缓存与资源地址版本](/zh-hans/guide/connection/loader/#缓存与资源地址版本)）。用于选择发行版本的 HTML 文档不能长期缓存。

### 检查接入

1. 查看 Network 面板，确认没有 `404`，所有 Framework 文件都来自已锁定的地址。
2. 查看 Console，确认没有加载错误或未锁定 `main` 分支的警告。使用 CDN 时，所有 Framework 地址应包含相同的 `@simai-studio/ui` 版本号。
3. `window.SF?.Loader` 应返回加载器。
4. 在手机和桌面宽度下，分别使用浅色、深色主题检查主要页面。
5. 将发行版本标识以及所有已接入产品包的构建记录和其他项目依赖一起保存。

## 项目自建组件

项目可以基于 Framework 创建自有组件。**Framework 提供基础功能，项目负责自己的文件。**

Loader 只识别 Framework 和已声明组件包的规则，只在分发目录和组件包目录中查找文件（见[组件包](/zh-hans/guide/connection/loader/#组件包)）。它不会自动查找或加载普通项目组件。请勿把项目文件写入 `distr/`（见[源码与构建产物](/zh-hans/guide/connection/delivery/#源码与构建产物)）。

项目可采用以下方式：

- **自定义 Smart 组件。** 项目脚本先 `await SF.ready`，再调用 `SF.loadSmartBase()`，从 `SF.smart.SfBaseElement` 派生类并注册带有项目自身前缀的标签，例如 `ProjectGreeting.define('project-greeting')`。脚本由项目加载。`sf-` 保留给 Framework，擅用此前缀可能与新组件重名。`SF.whenDefined()` 和 `SF.create()` 会给包规则中不存在的名称补上 `sf-`（见[组件包](/zh-hans/guide/connection/loader/#组件包)），所以自建标签应使用 `customElements.whenDefined('project-greeting')` 等待就绪。如需根据标签由 Loader 自动加载，请将其制作成组件包（见[产品组件包](/zh-hans/guide/introduction/structure/#产品组件包)）。
- **为 Framework Smart 组件提供外部模板。** 若需更改外观并保留现有行为，请将模板存入项目目录，并用 `window.SF_SMART_TEMPLATE_PATH` 指定该目录。`<sf-button template="compact">` 将加载 `<目录>/button/compact/index.js`。模板是受信任的项目代码。
- **采用 Framework 类的普通组件。** 使用实用类和组件类编写标记，Loader 会加载其中用到的模块。

创建 Smart 组件与模板的细节见[一个组件一个目录](/zh-hans/guide/smart-components/folder/#组件目录)、[组件的开发位置](/zh-hans/guide/smart-components/folder/#组件的开发位置)和[标记与模板](/zh-hans/guide/smart-components/markup/)。
