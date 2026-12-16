---
title: "加载与共享运行时"
description: "了解智能组件如何在页面上加载：整个页面如何共用一个运行时及其 ABI，组件构建产物从 component.json 取用哪些数据，加载器如何优先处理声明了端口的元素、在样式就绪后渲染并避免长任务，以及支持哪些浏览器。"
---

# 加载与共享运行时

本页介绍智能组件进入页面后如何运行：哪些代码由组件共享，加载器按什么顺序定义组件，以及 SIMAI Framework 支持哪些浏览器。代码加载前的外观见[首屏渲染与延迟加载](/zh-hans/guide/smart-components/first-paint/)。

## 页面上的共享运行时

使用智能元素的页面只运行**一份**共同的基础代码。每个智能组件的构建产物（`distr/smart/<文件夹>/js/<文件夹>.min.js`）和每个产品软件包都只包含自己的元素。Lit、智能元素基类和元素层均由页面的**共享运行时**提供，即与 `core.min.js` 同目录的 `distr/core/js/smart-base.min.js` 脚本。

:::diagram {engine=mermaid title="共享运行时：组件和软件包从页面获取共享模块，无需各自打包一份"}
flowchart TB
    core["core.min.js：核心与加载器"]
    runtime["smart-base.min.js：共享运行时，包含 lit、基类与元素层"]
    button["sf-button 构建包：只包含自身元素"]
    tree["sf-tree 构建包：只包含自身元素"]
    pro["ui-pro 的 pro 包：只包含自己的元素"]
    core -->|加载| runtime
    button -->|请求模块| runtime
    tree -->|请求模块| runtime
    pro -->|请求模块| runtime
:::

元素层在每个页面上只加载一次。如果将它打包到每个组件中，每个构建产物将多出约 26 KB 的压缩代码，超过组件构建产物平均大小的一半。

**环境的内容.** 列表 ：`core/contracts/shared-runtime.v1.json`签订协议：

| 模块 | 含义 |
|:---|:---|
| `lit`及其指令 (`ref` , `keyed` , `repeat` , `unsafe-html`等) | 模板 |
| `smart-base` | 智能组件的基础 |
| `element-manifest`, `aliases`, `alias-table`, `deprecations`, `instance-path` | 根据清单定义元素、处理旧名称别名，以及获取实例路径。 |
| `host-port`, `page-actions`, `layer-stack`, `open-surface-mark` | 宿主端口，按钮 `data-sf-action`，通用层栈 |
| `page-language`, `position`, `control-spacing` | 页面语言、定位与控件间距。 |

构建包通过 `SF.runtimeModule(id, abi)` 向页面请求模块并等待它们就绪。核心自行执行部分模块，包括别名、已弃用名称、页面语言、浮层栈和定位，并向各个构建包提供**同一个模块实例**，使核心和所有智能元素共享状态。如果页面没有加载核心，例如测试、探针或只加载了 `smart-base.js` 的页面，运行时会使用自带的模块副本。无论采用哪种方式，状态都保存在 `SF` 上。

**构建产物从 `component.json` 取用哪些内容。** 元素导入自己的 `component.json` 并据此初始化。1.4 版文件结构中的部分信息仅供构建工具、注册表和文档使用。打包时只保留运行时读取的顶层键（`id`、`tag`、`version`、`kind`、`settings`、`values`、`events`、`actions`、`form`、`presentation`、`host-states`、`port`、`layer`、`implements`、`traits`、`words`、`css-variables`），并剔除第二层及更深层级的用户文案（`description`、`summary`、`examples` 等）。如果代码需要读取其他清单键，就必须将它加入此列表，否则契约检查会发现并拒绝这项读取。

## 运行时 ABI

运行时用 ABI 编号标识其模块契约，当前为 1。每个构建包使用编译其源码时的 ABI 请求模块。如果 ABI 不匹配，运行时会在控制台报错并拒绝定义元素，避免为其他版本构建的软件包收到 `undefined`。

| 变更 | ABI |
|:---|:---|
| 新增了模块或导出 | 没有变化 |
| 移除或重命名模块或导出项，或更改导出项的含义。 | 递增 ABI 编号，更新契约，并为新版本重新构建每个软件包。 |

运行时模块只导出 `const`、`function` 和 `class`。由于构建包收到的是模块命名空间的冻结副本，如果稍后重新赋值 `export let`，包中仍会保留旧值。契约检查会拒绝这些模块中的 `export let`、`export var` 和 `export *`。

产品软件包复用同一运行时，不会自行附带副本，详见[合作伙伴与项目包](/zh-hans/guide/smart-components/packages/#在共享运行时上运行)。

## 加载顺序

- **提前加载运行时。** 核心只要发现页面上存在尚未定义的 `sf-` 元素，就开始下载 `smart-base.min.js`；加载器将第一个智能元素加入队列时，才执行运行时脚本。页面也可以通过 `<link rel="modulepreload">` 提前获取运行时。如果页面手工引入了运行时脚本，加载器会等待已有脚本，不会再次下载。
- **优先加载声明了端口的元素。** 加载器先请求该元素所需的部分（加载规则、内部部件及其绑定），基类会先单独分批定义这些元素，再定义同一帧中的其他元素。核心发出首次端口请求的时机更早，在任何组件代码执行之前，详见[在元素上声明的端口](/zh-hans/guide/smart-components/data/#在元素上声明的端口)。
- **样式就绪后渲染。** 组件只在其自身、关联组件和模板所用工具类的样式表均已生效后才开始渲染。这是加载器的内部检查。已在 `<head>` 中加载的样式表立即计入，延迟加载的关联项不阻塞。等待期间保留输出的初始视图，避免出现无样式文本。渲染后的工作在样式就绪（`data-sf-style-ready`）后执行。
- **页面加载后避免长任务。** 加载器不应占用主线程超过 50 毫秒。它按类名查找工具规则，分段遍历新增的页面片段，每段最多 16 毫秒（`scheduler.yield`）；就绪组件在一帧中批量定义，样式表也一起插入。

## 浏览器

SIMAI Framework 面向**现代浏览器**，未指定一张最低支持版本表。

- 使用 Chromium、Gecko 和 WebKit 等主流引擎共同支持的 Web 平台功能。
- 单个引擎独有的功能仅作可选增强。即使不支持这些功能，组件也能工作。例如，为同一软件包的两个主版本分别使用独立的元素注册表。

## 另请参阅

- [首屏渲染与延迟加载](/zh-hans/guide/smart-components/first-paint/)介绍代码执行前的空间预留、快照和骨架屏。
- [服务器数据](/zh-hans/guide/smart-components/data/)介绍在元素上声明的端口及后台重新验证。
- [合作伙伴与项目包](/zh-hans/guide/smart-components/packages/)介绍产品包如何使用共享运行时。
- [检查](/zh-hans/guide/smart-components/quality/)介绍管理后台测试环境的第 38 项检查。
