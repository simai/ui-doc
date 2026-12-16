---
title: "JavaScript API"
description: "按加载层级列出 window.SF 中的 Framework 公共函数与对象，并链接到各自的参考页面。"
---

# JavaScript API

Framework 的函数和对象位于 `window.SF`。本页按提供这些名称的模块分组，链接到[函数](/zh-hans/guide/functions/)或相应参考页。组件自身的脚本 API（如 `SF.Input`、`SF.Tabs`）见各组件文档。

公共名称的含义应保持稳定。与 HTML 属性一样，重命名或移除公共名称时必须记录到变更日志（见[变更生命周期](/zh-hans/guide/connection/change-lifecycle/)）。`SF.__internal` 中的运行时内部名称可能随任何发行版变化，页面不应调用。`SF` 上的旧名称（如 `SF.send`、`SF.litHtml`）在日志规定的日期前仍可用，使用情况会记入 `SF.deprecations`。

组件集（pro、view、chat、mail、editor、effects、chart）通过 `SF.package('<组件集>')` 提供函数，详见各组件集文档（见[组件集 API](/zh-hans/guide/functions/loading/package/)）。

## 按层级查看名称

以下内容来自发行版 `ui-87018fb0417e` 的接口约定（`core/contracts/public-js-api.json`），并随发行版更新。

### 核心

`core.js` 执行后立即可用，无需等待。

| 名称 | 用途 | 文档 |
|:---|:---|:---|
| `SF.aliases` | 元素的事件、选项和属性的旧名称。 | [名称与通用词汇](/zh-hans/guide/smart-components/names/) |
| `SF.Assembly` | 组合组件的运行时。 | [组合组件](/zh-hans/guide/smart-components/assemblies/) |
| `SF.breakpoints` | 在脚本中读取宽度断点。 | [断点](/zh-hans/guide/functions/screen/breakpoints/) |
| `SF.codeCopy` | 点击复制正文中的代码。 | [复制行内代码](/zh-hans/guide/functions/actions/code-copy/) |
| `SF.Composition` | 为界面组装和区块编辑器提供辅助函数。 | [界面组装 API](/zh-hans/guide/layouts/reference/api/) |
| `SF.copyFeedback` | 为自定义复制按钮提供反馈：勾选图标、供屏幕阅读器朗读的“已复制”，以及复制失败时的提示。 | [复制文本](/zh-hans/guide/functions/actions/copy-text/) |
| `SF.copyText` | 将文本写入剪贴板。 | [复制文本](/zh-hans/guide/functions/actions/copy-text/) |
| `SF.deprecations` | 当前仍接受的旧名称及其替代名称。 | [变更生命周期](/zh-hans/guide/connection/change-lifecycle/) |
| `SF.device` | 识别组件所在区域的手机或桌面布局及页面指针类型，并按 devices 标记筛选项目。 | [设备布局与指针](/zh-hans/guide/functions/screen/device/) |
| `SF.displaySettings` | 读取用户为网站选择的字号、配色、间距和动态效果。 | [显示设置](/zh-hans/guide/functions/person/display-settings/) |
| `SF.EarlyPort` | 标记中声明的数据端口，可在组件代码加载前发起首次请求。 | [服务端数据](/zh-hans/guide/smart-components/data/) |
| `SF.Effects` | 背景效果引擎的旧名称。新接口为 `SF.package('effects')`。 | [背景效果](/zh-hans/guide/layouts/building/background-effects/) |
| `SF.format` | 按页面语言格式化日期、星期、数字和文件大小。 | [日期、数字与大小](/zh-hans/guide/functions/text/format/) |
| `SF.FragmentRefresh` | 依据链接或表单刷新区块，无需整页重新加载。 | [刷新区块](/zh-hans/guide/layouts/building/block-refresh/) |
| `SF.icons` | 可供用户选择的图标列表。 | [图标选择](/zh-hans/guide/functions/person/icons/) |
| `SF.language` | 提供页面语言以及为组件添加的词条。 | [页面语言](/zh-hans/guide/functions/text/language/) |
| `SF.loadRuntime` | 加载 Smart 组件共用的运行时，由 Loader 调用。 | [加载与运行时](/zh-hans/guide/smart-components/runtime/) |
| `SF.locales` | SIMAI 语言列表，并从中选择系统语言。 | [页面语言](/zh-hans/guide/functions/text/language/) |
| `SF.longPress` | 列表、卡片和看板共用的触摸长按行为。 | [长按](/zh-hans/guide/functions/screen/long-press/) |
| `SF.Mask` | 为字段设置输入掩码，并按掩码格式化值。 | [字段掩码](/zh-hans/guide/functions/text/mask/) |
| `SF.menu` | 在按钮旁或指定坐标打开操作菜单并返回选中的项目。 | [上下文菜单](/zh-hans/smart/navigation/context-menu/#一页的单个菜单) |
| `SF.newTabLink` | 为在新标签页打开的链接添加图标与说明，支持重新应用标记。 | [链接](/zh-hans/components/navigation/link/#新标签页) |
| `SF.notifications` | 通知区域的设置和已显示的消息。 | [通知](/zh-hans/guide/functions/actions/notify/) |
| `SF.notify` | 在页面的通知区域显示消息。 | [通知](/zh-hans/guide/functions/actions/notify/) |
| `SF.package` | 返回指定组件集注册的 API 函数。 | [组件集 API](/zh-hans/guide/functions/loading/package/) |
| `SF.pageLanguage` | 获取页面节点的有效语言。 | [组件词条](/zh-hans/guide/functions/text/page-text/) |
| `SF.pageText` | 按节点语言获取组件词条。 | [组件词条](/zh-hans/guide/functions/text/page-text/) |
| `SF.Position` | 将弹出面板定位在其锚点旁。 | [锚点定位](/zh-hans/guide/functions/screen/position/) |
| `SF.Preferences` | 保存用户选择的视图设置，包括顺序、宽度和排序。 | [视图偏好](/zh-hans/guide/functions/person/preferences/) |
| `SF.readingPosition` | 记录读者在可滚动栏中的阅读位置。 | [阅读位置](/zh-hans/guide/functions/screen/reading-position/) |
| `SF.ready` | 等待 Loader 启动，可作为 Promise 或函数使用。 | [Loader 就绪](/zh-hans/guide/functions/loading/ready/) |
| `SF.RegionNavigation` | 通过替换内容区域在页面之间导航。 | [区域导航](/zh-hans/guide/layouts/building/region-navigation/) |
| `SF.RuleLoader` | 提供加载规则并注册组件包。 | [组件包](/zh-hans/guide/connection/loader/#组件包) |
| `SF.runtimeModule` | 为已构建的 Smart 组件提供共用运行时模块。 | [加载与运行时](/zh-hans/guide/smart-components/runtime/) |
| `SF.safeHref` | 判断链接地址是否可以保留。 | [外部 HTML](/zh-hans/guide/functions/text/sanitize-html/) |
| `SF.sanitizeHtml` | 将外部来源的 HTML 插入页面前进行清理。 | [外部 HTML](/zh-hans/guide/functions/text/sanitize-html/) |
| `SF.shortcuts` | 页面快捷键：注册、冲突检测和按键录制。 | [提示：快捷键](/zh-hans/smart/feedback/tooltip/) |
| `SF.tags` | 已重命名的 Smart 组件的旧标签。 | [名称与通用词汇](/zh-hans/guide/smart-components/names/) |
| `SF.workspace` | 管理工作区的列表、主体和面板。 | [工作区](/zh-hans/guide/layouts/building/workspace/) |

### Loader

以下接口在 Loader 启动后同时可用：等待 `sf-loader-init` 事件或 `await SF.ready`。

| 名称 | 用途 | 文档 |
|:---|:---|:---|
| `SF.create` | 按名称创建组件元素。 | [创建元素](/zh-hans/guide/functions/loading/create/) |
| `SF.createAsync` | 创建元素并等待其标签完成定义。 | [创建元素](/zh-hans/guide/functions/loading/create/) |
| `SF.Loader` | 按需加载组件并监听页面新增内容。 | [按需加载](/zh-hans/guide/functions/loading/loader/) |
| `SF.loadSmartBase` | 加载 Smart 组件基类。 | [加载 Smart 组件基类](/zh-hans/guide/functions/loading/smart-base/) |
| `SF.smartBaseReady` | 表示 Smart 组件基类就绪的 Promise，与加载方式无关。 | [加载 Smart 组件基类](/zh-hans/guide/functions/loading/smart-base/) |
| `SF.whenDefine` | `SF.whenDefined` 的旧名称。 | [等待元素定义](/zh-hans/guide/functions/loading/when-defined/) |
| `SF.whenDefined` | 等待 Smart 元素完成定义。 | [等待元素定义](/zh-hans/guide/functions/loading/when-defined/) |
| `SF.whenFieldRenderers` | 加载字段渲染器集合。 | [按属性类型渲染字段](/zh-hans/guide/smart-components/field-renderers/) |

### Smart 组件基类

页面出现第一个 Smart 元素时，或 `await SF.loadSmartBase()` 完成后，以下名称可用。

| 名称 | 用途 | 文档 |
|:---|:---|:---|
| `SF.html` | 渲染 Smart 元素时使用的模板标签函数。 | [自定义 Smart 组件](/zh-hans/guide/functions/loading/smart/) |
| `SF.nothing` | 表示模板中的空内容。 | [自定义 Smart 组件](/zh-hans/guide/functions/loading/smart/) |
| `SF.render` | 将模板渲染到节点中。 | [自定义 Smart 组件](/zh-hans/guide/functions/loading/smart/) |
| `SF.SfBaseElement` | Smart 元素的基类。 | [自定义 Smart 组件](/zh-hans/guide/functions/loading/smart/) |
| `SF.smart` | 用于构建自定义 Smart 组件的基类与辅助函数。 | [自定义 Smart 组件](/zh-hans/guide/functions/loading/smart/) |

### 组件脚本

只有当 Loader 根据页面标记加载组件后，对应的对象才可用。方法详见各组件页面。

| 名称 | 文档 |
|:---|:---|
| `SF.AdminMenu` | [Admin Menu 基础](/zh-hans/components/internal/admin-menu/#javascript) |
| `SF.AnchoredBadge` | [徽标](/zh-hans/components/feedback/badges/#锚状徽标) |
| `SF.ButtonGroup` | [按钮组](/zh-hans/components/actions/button-group/#javascript) |
| `SF.Carousel` | [轮播](/zh-hans/components/overlays-media/carousel/) |
| `SF.Checkbox` | [复选框](/zh-hans/components/forms/checkbox/#javascript) |
| `SF.Clipboard` | [复制到剪贴板](/zh-hans/components/actions/clipboard/#javascript) |
| `SF.CompositionOverlay` | [编辑器覆盖层](/zh-hans/smart/editor/composition-overlay/#方法) |
| `SF.CountryCode` | [国家或地区代码](/zh-hans/components/forms/country-code/#javascript) |
| `SF.DownloadFile` | [下载文件](/zh-hans/components/actions/download-file/#javascript) |
| `SF.fieldRenderers` | [按属性类型渲染字段](/zh-hans/guide/smart-components/field-renderers/) |
| `SF.FileUpload` | [上传文件](/zh-hans/components/forms/file-upload/#javascript) |
| `SF.Flag` | [旗帜](/zh-hans/components/content/flag/#javascript) |
| `SF.Gallery` | [图库](/zh-hans/smart/content/gallery/#不使用媒体库直接预览) |
| `SF.Highlight` | [代码高亮](/zh-hans/components/content/highlight/#javascript) |
| `SF.InlineEditor` | [行内编辑器](/zh-hans/smart/editor/inline-editor/#方法) |
| `SF.Input` | [文本输入框](/zh-hans/components/forms/inputs/#javascript) |
| `SF.ProgressBar` | [进度条](/zh-hans/components/feedback/progress-bar/#javascript) |
| `SF.ProgressScale` | [进度刻度](/zh-hans/components/feedback/progress-scale/#javascript) |
| `SF.Radio` | [单选按钮](/zh-hans/components/forms/radio/#javascript) |
| `SF.RangeSlider` | [范围滑块](/zh-hans/components/forms/range-slider/#javascript) |
| `SF.Resizer` | [调整宽度](/zh-hans/smart/overlays/resizer/#方法) |
| `SF.Scrollbar` | [滚动条](/zh-hans/components/tools/scrollbar/#javascript) |
| `SF.Slider` | [内容滑块](/zh-hans/components/overlays-media/slider/#javascript) |
| `SF.Sortable` | [拖动排序](/zh-hans/smart/editor/sortable/#方法) |
| `SF.Spinner` | [加载指示器](/zh-hans/components/feedback/spinner/#javascript) |
| `SF.Switch` | [开关](/zh-hans/components/forms/switch/#javascript) |
| `SF.Tab` | [选项卡旧名称](/zh-hans/components/navigation/tabs/#以前的名称) |
| `SF.Tabs` | [选项卡](/zh-hans/components/navigation/tabs/#javascript) |
| `SF.Textarea` | [多行文本框](/zh-hans/components/forms/textarea/#javascript) |
| `SF.ThemePalette` | [颜色：代码中的主题](/zh-hans/smart/forms/color/#通过代码设置主题) |
| `SF.Toast` | [浮动通知](/zh-hans/components/feedback/toast/#javascript) |
| `SF.Tree` | [树](/zh-hans/components/navigation/tree/#javascript) |
| `SF.Verification` | [验证码](/zh-hans/components/forms/verification/#javascript) |

## 另请参阅

- [函数](/zh-hans/guide/functions/)：按任务查看各函数的示例。
- [Loader 的工作原理](/zh-hans/guide/connection/loader/)：页面打开后发生的步骤以及各名称的可用顺序。
- [变更生命周期](/zh-hans/guide/connection/change-lifecycle/)：公共名称如何重命名或移除。
