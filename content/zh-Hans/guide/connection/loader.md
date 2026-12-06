---
title: "Loader 的工作原理"
description: "Framework 功能很多，每个页面只需加载其中一部分。"
---

# Loader 的工作原理

Loader 在页面中查找 Framework 类和标签，只加载实际需要的模块。本节介绍加载规则、依赖、缓存、事件和组件包。

## 基本原理

每个页面只使用 Framework 的一小部分。Loader 检查最终标记，识别其中的 Framework 类和标签，然后加载对应模块的 CSS 以及该模块提供的 JavaScript。

因此，编写页面时只需**在标记中使用 Framework 类和标签**，不用手动引入模块文件。Loader 会自行检查标记，包括后续添加的内容（见[监听页面变化](#监听页面变化)）。

## 加载规则

各模块源码中的 `rule.js` 定义 Loader 如何识别需要该模块的标记。构建时，规则汇总到 `SF.RuleLoader` 注册表（分发包中的 `distr/rule/`）。组件包则提供自己的规则文件（见[组件包](#组件包)）。

共有三种规则。

**实用类**规则是匹配类名的正则表达式。键由模块名和断点组成：

```js
SF.RuleLoader["gap/default"] = new RegExp("^(?:gap-(?:0|1(?:\\/(?:2|3|4))?|2|…))(?![\\s\\S])");
```

以上表达式有所简化。`gap-2` 匹配该规则，因此 Loader 会加载 `gap/default` 模块。

**普通组件**规则是一个对象，包含匹配表达式及要加载的资源：

```js
SF.RuleLoader['buttons'] = {
  regex: /class\s*=\s*["'][^"']*\bsf-button\b/i,
  type: 'component',
  css: true,
  js: true,
};
```

**Smart 组件**规则是一个包含标签和依赖的对象：

```js
SF.RuleLoader['cl-input-date'] = {
  tags: ['sf-input-date'],
  type: 'smart',
  mode: 'smart',
  js: true,
  relation: [
    { name: 'datepicker' },
    { name: 'cl-input' },
    { name: 'cl-button' },
    { name: 'cl-button-icon' },
    { name: 'cl-icon' },
    { name: 'cl-drawer', lazy: true },
  ],
};
```

Smart 组件规则名称以 `cl-` 开头，而分发包的目录名不带此前缀，例如 `cl-input-date` 对应 `smart/input-date/`。此名称仅在内部使用，项目标记和代码使用 `<sf-input-date>` 标签。

发行版的完整规则列表位于 `distr/rule/rule.json`，包含各规则的名称、标签、类型和依赖。核心的 `distr/core/js/core-rules.js` 包含同样的规则。

## 实用类模块与断点

实用类按用途分模块（`gap`、`display`、`font-size` 等）。每个模块再按 `default`、`sm`、`md`、`lg`、`xl`、`xxl` 断点分文件，部分模块也按 `hover`、`focus`、`focus-visible`、`active` 状态分文件。`gap-2` 只加载 `utility/gap/default/`，而带 `md:` 条件的类还加载 `utility/gap/md/`。语法见[生效条件](/zh-hans/guide/utilities/conditions/)。

部分模块有扩展版本，例如 `width-ext`、`background-size-ext`。较少使用的值单独存放，仅在页面出现时加载。

Loader 根据模块名和类型计算文件地址：

| 类型 | 地址 |
|:---|:---|
| 实用类 `gap/md` | `<sfPath>/utility/gap/md/css/md.min.css` |
| 组件 `buttons` | `<sfPath>/component/buttons/css/buttons.min.css` 和 `…/js/buttons.min.js` |
| Smart `cl-input-date` | `<sfPath>/smart/input-date/js/input-date.min.js` |
| `shop` 包中的 Smart 组件 `cl-catalog` | `<base>/catalog/js/catalog.min.js`，其中 `<base>` 为包目录（见[组件包](#组件包)） |

表中列出 Loader 默认加载的压缩文件地址。调试模式使用去掉 `.min` 的地址（见[压缩文件](#压缩文件)）。

默认情况下 Smart 组件不单独加载自己的 CSS。作为依赖加载的普通组件通过类提供外观。

## 依赖

`relation` 字段列出组件运行所需的模块。例如 `<sf-input-date>` 依赖日历组件、Smart 输入框、按钮、图标按钮和图标。Loader 先加载依赖并等待其就绪，然后加载组件。页面只需写一个标签。

即使多个组件依赖同一个模块，每页也只加载一次。

**延迟依赖。** 有些依赖只有在后续交互时才显示，例如筛选编辑器、日期选择器，或只在特定单元格类型出现的编辑器。在规则中使用 `lazy: true` 标记这些依赖。下面是 `pro` 包中 `sf-table` 的部分规则：

```js
relation: [
  { name: "cl-checkbox" },
  { name: "cl-input-date", lazy: true },
  { name: "cl-modal", lazy: true },
],
```

组件和页面首屏均不等待延迟依赖。`sf-loader-ready` 后，Loader 利用浏览器空闲时间分批加载。如果显式调用 `SF.Loader.ensurePlugin('cl-input-date')`，或对应元素出现在标记中，则立即加载。代码创建该元素后若需立即使用，应先等待 `customElements.whenDefined('sf-input-date')`。

## 打开页面时的流程

1. **启动核心。** `core.js` 根据 `sf-theme` Cookie 或系统设置为 `<html>` 添加主题类；若未指定 `dir`，则设置方向。就绪前暂时隐藏 `body`，避免未应用样式的内容闪现。
2. **加载规则和 Loader。** 核心加载规则注册表和 Loader 本身。
3. **使用缓存。** 如果之前打开过此页面，且已设置 `cacheVersion` 和 `pluginListVersion`，Loader 会立即根据已保存的列表加载模块，无需等待标记解析（见[缓存与资源地址版本](#缓存与资源地址版本)）。
4. **解析标记。** 文档加载后，Loader 遍历 DOM，将 Smart 组件标签、图标、属性和类与规则匹配。`script`、`style`、`head`、`meta`、`link`、带有 `data-sf-observer="ignore"` 的元素及其后代均跳过。内联 SVG 也会被检查：`<svg>`、`<g>` 和形状元素的 `svg-*`、`fill-*`、`stroke-*` 类会触发相应模块加载。
5. **加载模块。** 匹配到的模块和依赖并行加载，容器、flex、grid、间距和尺寸等布局模块优先。当第一个 Smart 元素进入队列时，核心请求共用基类（见[Smart 组件的共用基类](#smart-组件的共用基类)）。
6. **就绪。** 首批模块以及已请求的共用基类加载完成后，Loader 发出 `sf-loader-ready` 事件，显示 `body`。
7. **加载延迟依赖。** `sf-loader-ready` 之后 Loader 继续加载延迟依赖（见[依赖](#依赖)）。

超过 300 毫秒仍在加载时，会显示进度指示器。可使用 `SF_BOOT_CONFIG = {preloader: {enabled: false}}` 关闭。

## 监听页面变化

首次扫描后，Loader 会用 `MutationObserver` 监听新增节点及类和属性变化。它将约 100 毫秒内的变化合并处理，避免插入一大段内容时触发大量独立扫描。

因此，通过 AJAX 返回、客户端模板生成或脚本插入的标记，与初始标记一样能自动获得所需模块。

不应由 Loader 扫描的区域（如第三方小部件或代码编辑器）可标记 `data-sf-observer="ignore"`。

使用 Hotwire Turbo 时，Loader 会在页面切换时重置状态并重新解析新页面。

## 缓存与资源地址版本

Loader 使用三种不同的缓存机制。

**页面模块列表。** 加载完成后，Loader 将页面所需的模块列表存入 `localStorage`。只有同时设置 `cacheVersion` 和 `pluginListVersion`，模块列表和缺失文件记录才会在刷新后保留；缺少任一标记时，启动会清空记录。键由页面地址生成。若地址以标识符结尾，则去掉最后一段，让同类详情页共用列表。下次访问时即可立即加载这些模块。Loader 仍会扫描标记并补充缺失模块。

**地址版本标记。** 指定 `cacheVersion` 或 `pluginListVersion` 时，各文件地址会带上 `sf_v=<版本>`。更改标记会产生新地址，浏览器和 CDN 将获取新文件。Loader 也会清除已保存的模块列表。

**选择标记值。** 标记可取任意非空字符串，Loader 按原值比较。对自托管分发包，两项均设为发行版本标识（如 `ui-22467e65a6a9`），使标记与发行版本同步变化（见[全局设置](/zh-hans/guide/connection/project-setup/#全局设置)）。

**缺失文件列表。** 找不到模块的 JavaScript 时，Loader 会记录结果，不再重复请求。失败的 CSS 则不会被缓存：未完成的引入会被移除，刷新后可以重试。

打开带 `?loader_clear=Y` 的地址可清除已保存的列表。缓存使用带前缀的专用格式，其他格式的记录将被忽略并重新生成。

## 生产构建的预加载计划

动态扫描很方便，但首屏需要等待 Loader 解析标记。有构建流程的项目可提前计算并引入所需模块。`ui` 提供 `scripts/plan-framework-assets.py`，它读取最终 HTML 和 Loader 使用的同一规则注册表，生成首屏文件清单。

核心启动前，项目通过 `window.SF_PRELOADED` 告知 Loader 已引入的模块。随后 Loader 会：

- 将所列模块标记为已加载；
- 保持 `body` 可见，并立即宣布就绪；
- 跳过 `localStorage` 中的模块列表；
- 继续检测并加载后续添加的页面元素所需资源。

无构建流程的项目无需更改。未设置 `SF_PRELOADED` 时，Loader 正常动态扫描。

## 压缩文件

Loader 默认加载压缩模块 `<name>.min.js` 和 `<name>.min.css`。页面可引入压缩核心 `core/css/core.min.css`、`core/js/core.min.js`，也可引入可读版 `core/css/core.css`、`core/js/core.js`。压缩核心会加载压缩版 Core 模块。没有压缩版的模块只加载一次普通版本。

调试时可用以下任一方式启用可读版模块：

- 在 `core.js` 前设置 `window.SF_BOOT_CONFIG = {minified: false}`；
- 为页面地址添加 `?sf-debug`；
- 在 `<html>` 上设置 `data-sf-debug` 属性。

这些方式只切换 Loader 加载的模块。Core 各部分的形式由页面引入的核心脚本决定：`core.js` 加载可读版，`core.min.js` 加载压缩版。如果页面已自行引入某文件，无论采用哪种形式，Loader 都不会重复加载。

只有 `ui` 仓库的完整分发包提供可读版模块。CDN 上的 npm 包 `@simai-studio/ui` 包含两种形式的核心，但实用类、组件和 Smart 组件模块只有压缩版（见 [npm 包](/zh-hans/guide/connection/delivery/#npm-包)）。若找不到可读文件，Loader 会尝试一次同文件的压缩版，样式和脚本均如此。因此 CDN 页面在调试模式下也能定义 Smart 组件，但模块仍为压缩形式。如需阅读模块源码，请使用自托管的完整分发包。

## Smart 组件的共用基类

页面上的 Smart 组件共用 `core/js/smart-base.js`（压缩版为 `smart-base.min.js`），其中包含 Lit、Smart 组件基类、页面语言、定位和控件间距。首个 Smart 元素入队时，核心会自动加载与自身形式一致的文件：`core.min.js` 使用 `smart-base.min.js`，`core.js` 使用 `smart-base.js`。没有 Smart 元素的页面不会加载它。

各 Smart 组件模块本身不包含共用基类。模块通过 `SF.runtimeModule(id)` 等待其就绪后再注册元素，因此脚本到达并不意味着元素已经定义。应通过 `SF.whenDefined(name)` 或 `customElements.whenDefined(name)` 等待。共用运行时就绪时，`window` 会接收到 `sf-runtime-ready`。

如果页面绕过 Loader 手工引入脚本，应在 `core.js` 之后引入 `smart-base.js`；不用 Core 时，则在 Smart 组件模块之前引入。

## 图标

Material Symbols 字体很大，但一个页面通常只用几十个图标。Loader 检查 `.sf-icon` 和 `<sf-icon>`，向图标服务请求只包含所需图标的字体子集，加载完成后再替换字体。发现新图标时会请求扩大的子集。`outlined`、`rounded`、`sharp` 三种样式分别处理。

扩充子集时，已显示的图标仍然可见。只有新字体全部加载后才会替换旧字体。只需等待新名称的图标会暂时隐藏，例如主题按钮从 `light_mode` 切换到 `dark_mode` 时，页面不会用普通字体把图标名称显示出来。

服务不可用时，Loader 会使用分发包中的完整字体（`<sfPath>/component/icons/fonts/`），并为每种样式输出一次诊断信息。Loader 不使用 `@latest`。无需更改图标标记或提供额外设置。`SF_BOOT_CONFIG` 的 `icons` 键支持指定是否启用、默认样式和服务地址。

每次请求返回一个包含截至当前所有已发现图标的字体。随数据出现的新图标可能额外触发一次请求。可在 `SF_BOOT_CONFIG.icons.preload` 中预先声明名称或 `{icon, weight, filled, grade, opticalSize, type}` 记录，或由运行时才获得图标信息的组件调用 `SF.Loader.preloadIcons([...])`，以便在首批请求中包含它们。加载期间，根元素带有 `data-sf-icons="subset-pending"`，待加载图标暂不渲染。详见[图标](/zh-hans/components/content/icons/#javascript)。

## 加载器事件

| 事件 | 目标 | 触发时机 |
|:---|:---|:---|
| `sf-loader-init` | `window` | Loader 已创建，`SF.Loader`、`SF.create`、`SF.createAsync`、`SF.whenDefined`、`SF.loadSmartBase`、`SF.smartBaseReady`、`SF.whenFieldRenderers` 和 `SF.RuleLoader.registerPackage` 可用。此时 `SF.ready` 也会完成。事后添加的事件监听器不会触发，应等待 `SF.ready` |
| `sf-loader-ready` | `window` | 首批模块加载完毕，只触发一次。事后添加的监听器不会触发 |
| `sf-runtime-ready` | `window` | Smart 组件共用运行时已到达，提供组件脚本构建时依赖的模块（见[Smart 组件的共用基类](#smart-组件的共用基类)） |
| `sf-smart-base-ready` | `window` | 基类加载完成，`SF.smart` 可用。每页一次。更可靠的做法是 `await SF.loadSmartBase()`，即使基类已到达，该 Promise 也会完成 |
| `sf-theme-change` | `window` | 主题或主题偏好发生变化，`detail: {theme, preference}`。Loader 启动并首次选择主题时也会触发一次（见[页面如何选择主题](/zh-hans/guide/colour/themes/#页面如何选择主题)） |
| `component:ready` | `document` | 普通组件已注册（`detail.name` 是注册名，例如 `Inputs`），对应的 `SF.<Name>` 对象已赋值 |

**何时可访问各 `SF.*` 名称。** `core.js` 执行后，只有部分 API 立即可用。其余接口尚在加载，过早访问会得到 `undefined` 或 `TypeError`。

| API | 可用时机 | 等待方式 |
|:---|:---|:---|
| `SF.Composition`、`SF.Position`、`SF.Mask`、`SF.RegionNavigation`（[区域导航](/zh-hans/guide/layouts/building/region-navigation/)）、`SF.Effects`（[背景效果](/zh-hans/guide/layouts/building/background-effects/)）、`SF.Preferences`（[个性化视图](/zh-hans/guide/smart-components/view-preferences/)）、`SF.notify` 和 `SF.notifications`（[通知](/zh-hans/guide/functions/actions/notify/)）、`SF.language`、`SF.pageLanguage`、`SF.pageText`、`SF.deprecations`、`SF.loadRuntime`、`SF.runtimeModule`、`SF.ready`，以及暂时为空的 `SF.RuleLoader` 规则对象 | `core.js` 执行后立即可用 | 无需等待 |
| `SF.Loader`, `SF.create`, `SF.createAsync`, `SF.whenDefined`, `SF.loadSmartBase`, `SF.smartBaseReady`, `SF.whenFieldRenderers`, `SF.RuleLoader.registerPackage` | Loader 异步加载后同时可用 | `await SF.ready`（见下例） |
| `SF.Loader.theme`（实际主题为 `light` 或 `dark`）和 `SF.Loader.themePreference`（用户偏好 `system`、`light` 或 `dark`） | 随 `SF.Loader` 提供，在启动时选定主题后填充值 | 监听 `sf-theme-change`，启动时触发首次事件 |
| `SF.smart`（`SfBaseElement`、`html`、`nothing` 和辅助函数） | 页面出现首个 Smart 元素或 `await SF.loadSmartBase()` 完成后可用。没有 Smart 元素且未显式加载时不存在 | 在 `sf-loader-init` 后调用 `await SF.loadSmartBase()` |
| 普通组件对象，如 `SF.Input`、`SF.Toast` 和 `SF.Tabs` | 仅在 Loader 按页面标记加载组件后可用。没有对应标记时不会生成对象 | 在 `sf-loader-init` 后调用 `SF.Loader.ready('Inputs', () => SF.Input.setState(…))`。已加载时立即执行，否则等待组件注册并为 `SF.<Name>` 赋值。首个参数为注册名（如 `Inputs`、`Modal`），可能与暴露的对象名（如 `SF.Input`）不同 |
| 页面中的 Smart 元素 | 标签加载并完成注册后 | 新元素使用 `await SF.createAsync('input-date')`。已有元素使用 `await SF.whenDefined('sf-input-date')`，然后 `await element.whenRendered()`（见[等待就绪](/zh-hans/guide/smart-components/page/#等待组件就绪)） |

以下示例等待 Loader 和 Smart 组件基类。在 `sf-loader-init` 之前或之后运行均可。

```js
const SF = await window.SF.ready;   // window.SF, Loader 已就绪
await SF.loadSmartBase();           // 此后即可使用 SF.smart
```

**`SF.ready` 表示 Loader 就绪。** `core.js` 执行后，它立即出现在 `window.SF` 上，在下一个脚本运行前即可读取：

- `await SF.ready`、`SF.ready.then(fn)` 和 `Promise.resolve(SF.ready)` 在 Loader 发出 `sf-loader-init` 时以 `window.SF` 为结果完成。之后读取会得到已完成的 Promise，不会被拒绝。
- 以函数方式调用 `SF.ready(fn)` 时，Loader 就绪且文档解析完成后运行 `fn`。如果两个条件均已满足，则同步运行。
- 每页共用一个 `SF.ready`。第二份 `core.js` 或组件构建不会替换它。
- 位于 `core.js` 之前的脚本可以将函数放入 `SF_ON_READY` 队列。`SF.ready` 完成后，函数会接收到 `window.SF`：

  ```html
  <script>
    (window.SF_ON_READY = window.SF_ON_READY || []).push((SF) => SF.loadSmartBase());
  </script>
  <script src=".../distr/core/js/core.js"></script>
  ```

使用时请注意：

- `SF.whenDefined()` 不会加载资源。只有元素已在标记中或已通过其他方式加载并完成定义时，Promise 才会完成。要创建页面中还没有的元素，请使用 `SF.createAsync()`，它会创建元素、加载模块并等待标签注册。
- `SF.create()`、`SF.createAsync()` 和 `SF.whenDefined()` 中的短名称代表 Framework 组件，例如 `'button'` 表示 `sf-button`。当包规则声明了 `shop-catalog` 等完整标签时，保留其全名（见[组件包](#组件包)）。
- **包规则尚未加载时也能等待标签。** 如果尚未注册包规则，`SF.whenDefined('shop-catalog')` 会同时等待 `shop-catalog` 和 `sf-shop-catalog`，任一名称先定义即完成。没有连字符的名称始终按 Framework 名称处理。
- 紧跟 `core.js` 的脚本在调用 `SF.RuleLoader.registerPackage()` 前，应先 `await SF.ready`。

## 组件包

**组件包**是一组位于独立目录中的 Smart 组件，带有自己的加载规则，由同一 Loader 加载。包内组件不在 `ui` 分发包或其规则中。产品可以在自己的名称下声明包，通过这种方式接入[产品组件包](/zh-hans/guide/introduction/structure/#产品组件包)。

当前产品包 `pro` 含 17 个元素，包括 `sf-table`、`sf-data-view`、`sf-property-view`、`sf-admin-menu`、对话元素 `sf-chat-*`、邮件编辑器组件 `sf-mail-*` 和 `sf-content-editor`。它们不在 `ui` 或核心规则中，页面需要时应声明 `pro` 包（见[产品组件包](/zh-hans/guide/introduction/structure/#产品组件包)）。该包的构建产物通过 `simai/ui-pro` 仓库的发行版发布（见[获取 pro 包构建产物](/zh-hans/guide/introduction/structure/#pro-组件包的预构建版本)）。以下使用虚构的 `shop` 包说明相同步骤。

在 2027-01-01 前，Loader 会将旧声明名 `packages.larena` 视为 `pro`，并把使用情况记入 `SF.deprecations`（见[产品组件包](/zh-hans/guide/introduction/structure/#产品组件包)）。

组件包遵循 `simai.component-package` 标准（见[组件包标准](/zh-hans/guide/standards/map/#组件包-simai-component-package)），使用 `sf-build` 构建（见[使用 sf-build 构建包](/zh-hans/guide/introduction/structure/#构建组件包-sf-build)）。包声明和规则文件构成 Loader 的扩展点。包可以添加自己的组件，无需修改 Framework 的文件或代码（见[原则](/zh-hans/guide/introduction/principles/)第 8 条）。标准当前版本为 1.1.1，使用与 Framework 组件相同的 2.5.0 模式验证组件清单。历史版本 1.0.0 锁定 2.2.0 模式，要求本身未变。

**声明包。** 在引入 `core.js` 前，通过 `window.SF_BOOT_CONFIG.packages` 指定各包的位置。以下示例从自托管副本加载 Framework 和 `shop` 包：

```html
<link rel="stylesheet" href="/assets/simai-framework/ui/distr/core/css/core.min.css">
<script>
  window.sfPath = '/assets/simai-framework/ui/distr/';
  window.SF_BOOT_CONFIG = {
    packages: {
      shop: {base: '/assets/shop/smart'},
    },
  };
</script>
<script src="/assets/simai-framework/ui/distr/core/js/core.min.js"></script>
```

使用时请注意：

- 无需在页面上单独引入规则文件。首次解析标记前，Loader 会自行加载 `<base>/rule.js`。
- `<shop-catalog>` 等包组件标签的写法与其他 Smart 组件相同，文件由 Loader 从包目录加载。
- 包组件继承 `SfBaseElement`，因此与 Framework 组件使用相同的页面语言，并会在调用 `SF.language.use()` 后重新渲染。

**包元素前缀。** 包中的元素使用所有者的前缀（如 `shop-catalog`），而非 Framework 的 `sf-`（见[组件包标准](/zh-hans/guide/standards/map/#组件包-simai-component-package)）。Loader 可加载包规则中列出的任意标签，只有包规则能声明不带 `sf-` 的标签，Framework 名称仍有保留。无需单独设置前缀，完整标签由规则声明。`SF.create('shop-catalog')` 会保留原名，短名称（如 `SF.create('button')`）则代表 Framework 元素 `sf-button`。从 Framework 迁入包的组件保留原来的 `sf-` 名称，例如 `pro` 中的 `sf-table`、`sf-data-view`、`sf-property-view` 和 `sf-admin-menu`。

声明字段：

| 字段 | 含义 |
|:---|:---|
| 名称（`packages` 的键） | 小写拉丁字母、数字和连字符，以字母开头。包规则存储在此名称下 |
| `base` | 包组件目录。结构与 `distr/smart/` 相同：`<base>/<dir>/js/<dir>.js` 和 `<base>/<dir>/css/<dir>.css` |
| `rule` | 规则文件的地址。可省略，默认 `<base>/rule.js` |

**规则文件。** 这是一个只需调用一次 `SF.RuleLoader.registerPackage` 的普通脚本：

```js
SF.RuleLoader.registerPackage('shop', {
  rules: {
    'cl-catalog': {
      tags: ['shop-catalog'],
      type: 'smart',
      mode: 'smart',
      js: true,
      css: true,
      relation: [{name: 'cl-icons'}, {name: 'cl-pagination'}],
    },
  },
});
```

包规则与 Framework Smart 组件的规则写法相同（见[加载规则](#加载规则)）。Loader 将规则与包名关联，从而从包目录加载组件文件。每个依赖从其自己的位置解析，例如依赖 `cl-icons` 的包规则会从 Framework 分发包的 `distr/smart/` 获取图标组件。

`registerPackage` 的第二个参数也可包含包目录：`{rules, base}`。如果规则与页面声明都指定了目录，页面声明优先，由部署站点的一方决定文件位置。

页面启动后也可以调用 `registerPackage`。Loader 会重新扫描标记，并加载早于该规则出现在页面中的元素。

**包无法加载时。** Loader 不会转而在 Framework 的 Smart 组件中查找相同组件。它会针对每条规则在控制台警告一次，说明未加载的标签和原因：

- 规则引用页面尚未声明的包；
- 包未指定 `base` 目录；
- 规则文件加载失败，或未注册任何内容。

**缺失文件。** 包的缺失文件记录带有包名（如 `shop::cl-catalog`）。因此包目录返回的 `404` 不会屏蔽 Framework 中同名文件，反之亦然（见[缓存与资源地址版本](#缓存与资源地址版本)）。

**语言。** 包组件和 Framework 组件使用同一页面语言，调用 `SF.language.use()` 会同时切换两者（见[界面语言](/zh-hans/guide/size-and-type/language/)）。

**包参考信息。** Framework 发行版可以包含机器可读的包参考文件 `distr/core/contracts/packages/<name>.package.json`。其中列出包元素、规则、目录以及各组件需要的 Framework 功能，但不包含组件文件。签发包构建记录时，若该参考文件存在，则必须与包规则相符（见[产品组件包](/zh-hans/guide/introduction/structure/#产品组件包)）。

使用规则：

- 在 `core.js` 前通过 `SF_BOOT_CONFIG.packages` 声明包。
- 使用构建记录与页面 Framework 发行版相符的包版本（见[版本管理](/zh-hans/guide/connection/versions/)）。
- 建议为每次包构建使用包含包源代码提交的独立路径，如 `/assets/pro/<包提交>/smart`，文档示例也遵循该约定。包文件与核心文件共用版本标记（见[缓存与资源地址版本](#缓存与资源地址版本)），使用新路径可以确保资源获得新地址。
- 不要将包文件放入 `distr/smart/`，Loader 不会在那里查找包。
