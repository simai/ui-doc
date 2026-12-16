---
title: "媒体库"
description: "以网格或缩略图布局展示图像，并以全屏模式打开选中的图像。"
---

# 媒体库

:badge[sf-gallery]{value=1.6.0 variant=outline scheme=on-surface size=1/2}

图库在页面上展示图像。选择一张图像可全屏查看。需要显示可滚动的内容序列时，请使用[内容轮播](/zh-hans/smart/content/slider/)；需要显示表单或其他自定义内容时，请使用[模态窗口](/zh-hans/smart/overlays/modal/)。

## 示例

:::example {id="components/gallery/overview" label="项目媒体库" preview=sandbox log="change sf-gallery-opened sf-gallery-closed" log_console=true log_open=false}
:::

## 标记

每个带有 `slot="slide"` 的有效子元素代表一项素材，`heading` 设置图库名称：

```html
<sf-gallery heading="项目">
  <img slot="slide" src="/photos/1.jpg" alt="外观">
  <img slot="slide" src="/photos/2.jpg" alt="大厅">
</sf-gallery>
```

素材之间的空白和注释不计作素材。包含图像、说明和链接的复合卡片应放在同一个根元素（如 `figure`）内。图库不会将相邻元素自动组合成卡片。

说明和替代文本由内容提供。组件不会根据文件名生成文字；每张图像都要有自己的 `alt`。

## 变体

### 禁用模态窗口

`lightbox`, `inline` · [参考](#属性)

`lightbox="false"` 将图库保留在页面内，适用于无需放大图像或内容已占据较大区域的情况。启用全屏查看后，`inline="false"` 隐藏页面内的图库，此时可通过脚本在模态窗口中打开图库。

:::example {id="components/gallery/inline" label="不使用全屏预览"}
:::

## 行为

### 来自数据源的数据

`data-sf-source` • `data-sf-fields`

带 `data-sf-source` 属性时，图库会自行从服务器上的数据源读取照片：`image` 角色的字段作为图片（没有角色时为第一个 `file` 类型字段）。第一批数据加载期间，显示带加载指示器的一行“正在加载照片”。读取失败时显示“无法加载照片”及“重试”、“无访问权限”或服务器返回的文字。使用 `inline="false"` 时图库在页面上不渲染任何内容，因此既看不到加载，也看不到错误。没有数据源时，可通过 `loading` 设置和 `loadFailed()` 方法实现相同效果。详见[页面数据](/zh-hans/guide/smart-components/data/#页面数据-data-sf-source)。

```html
<sf-gallery data-sf-source="product-photos" data-sf-endpoint="/data"></sf-gallery>
```

### 用链接创建媒体库

无需将已有的缩略图网格改写为 `<sf-gallery>`。给链接设置相同的 `data-sf-gallery` 值，点击其中任意链接即可打开整组链接的模态图库，并定位到点击的素材。素材地址取自 `data-sf-src`、`href` 或内嵌图像，说明文字取自 `data-caption`、`title` 或图像的 `alt`。

:::example {id="components/gallery/delegated" label="链接网格"}
:::

在链接上用 `data-sf-gallery-title` 设置查看器标题，用 `data-sf-gallery-loop` 控制能否在最后一张图像与第一张图像之间循环切换。

### 轮播与模态窗口

`layout` 设置图像在页面上的排列方式，可选 `grid`、`thumbnails` 或 `masonry`。`heading` 设置查看器标题，`loop` 控制能否在最后一张与第一张图像之间循环切换。

### 当前位置与事件

位置从 1 开始编号。`current` 指定初始项，`goTo(n)`、`next()` 和 `prev()` 切换项目。`open(n)` 在指定项目处打开模态窗口，`close()` 将其关闭，`toggle()` 切换开关状态。点击页面图库中的项目，会在窗口中打开该项目。

切换素材会发出 `change`，打开和关闭窗口分别发出 `sf-gallery-opened` 和 `sf-gallery-closed`。三种事件均可冒泡，`event.detail` 均包含 `current` 和 `total`。`change` 还含有 `previous` 及表示切换来源的 `from`，其值为 `inline`、`lightbox` 或 `api`。

:::example {id="components/gallery/counter" label="媒体项计数器" preview=sandbox log="change sf-gallery-opened sf-gallery-closed" log_open=false}
:::

通过 `gallery.current` 读取从 1 开始的当前位置。`change` 事件通过 `event.detail.current` 和 `event.detail.total` 传递当前位置和项目总数。旧方法 `getInlineSlider()`、`getLightboxSlider()` 和 `getModal()` 均返回 `null`。

### 不使用媒体库直接预览

全屏查看器是图库的一部分。即使页面中没有 `<sf-gallery>` 元素，也可以通过 `SF.Gallery` 脚本打开图片、视频和 PDF 文件列表。图库加载后即可使用该对象：

```js
await SF.Loader.ensure(['sf-gallery']);
const viewer = SF.Gallery.view([
  {src: '/upload/plan.jpg', alt: '楼层布局计划', caption: '楼层 2'},
  {src: '/upload/tour.mp4', name: 'tour.mp4'},
  {src: '/upload/contract.pdf', name: '协议.pdf', download: true, open: true},
], {start: 1, opener: document.activeElement});
viewer.next();
```

示例中的文件链接在对应的素材处打开查看器，关闭后焦点返回该链接。

:::example {id="components/gallery/viewer" label="预览文件列表" preview=sandbox}
:::

`SF.Gallery.view(items, options)` 打开预览，或在已打开的预览中更换媒体，返回 `{close(), goTo(n), next(), prev(), current, total, open}`。`SF.Gallery.close()` 关闭预览，`SF.Gallery.current` 和 `SF.Gallery.open` 可读取当前预览状态。媒体项可以是地址，也可以是 `{src, type, alt, caption, name, meta, download, open}`。`type` 可取 `image`、`video`、`pdf`，省略时从地址推断。视频和 PDF 分别使用浏览器自带的播放器和查看器。选项包括从 1 开始的起始项 `start`、用于恢复焦点的 `opener`、预览名称 `label`、计数格式 `counter`（`slash` 显示“3 / 12”，`words` 显示“第 3 项，共 12 项”），以及 `loop`、`zoom`、`onChange`、`onClose`。[文件预览](/zh-hans/smart/content/file-preview/)也会打开同一查看器。

## 无障碍

- 设置 `heading` 可为模态窗口提供标题和对话框名称。默认标题为“图库”。
- 能打开查看器的图库项目采用按钮角色，并列入 `Tab` 顺序。按 `Enter` 或空格可打开相应项目。无障碍名称来自项目内容，因此请为图像提供有意义的 `alt`，为卡片提供标签。
- 焦点停留在模态窗口内。按 `Escape` 可关闭窗口，使用带有无障碍名称的箭头按钮可切换项目。
- 从链接创建图库时，应将标记加在链接上。键盘可以聚焦并打开链接，普通图像没有这一行为。
- 系统启用“减少动态效果”时，幻灯片切换不使用动画。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `layout` | 字符串 | `grid` | `grid`, `thumbnails`, `masonry` | 图片布局（C150 (1)、(11)）。默认的 `grid` 显示图片网格。`thumbnails` 在框中完整显示主图，下方为缩略图栏和“3 / 12”位置指示，适用于商品详情。`masonry` 使用网格列与间距，至少两列，每张图保留原比例且不裁剪（`ratio` 无效）。依次将图片放入当前最短的列，因此阅读和 Tab 顺序按行由左向右、由上向下。支持的浏览器使用 `display: grid-lanes`，其余浏览器由脚本根据图片的宽和高布局。请提供宽高，否则加载前按方形占位。可滚动的横排使用 sf-slider（C143）。 |
| `loading` | 是/否 | 否 | — | 首次读取进行中：代替空图库显示 sf-empty-state processing inline、加载指示器和“正在加载照片”（`loading-text`），并带 `aria-busy`。`slide` 插槽中的图片和 `load-failed` 会结束该状态；sf.data 数据源（`data-sf-source`）会自行设置它。使用 `inline false` 时图库在页面上不渲染任何内容，因此既看不到加载，也看不到错误。 |
| `tile-size` | 字符串 | `m` | `s`, `m`, `l` | 网格中最小图块的宽度（C150 (2)）：`s` 为 6rem（96），`m` 为 10rem（160，默认），`l` 为 15rem（240）。网格会尽可能多地排列满足最小宽度的列，但至少保留三列（`s`）、两列（`m`）或一列（`l`；`masonry` 视图为两列），因此手机上也保持网格。间隙使用组间距 `--sf-space-1/3`（8，紧凑密度下为 4，C150 (3)）。 |
| `ratio` | 字符串 | `1/1` | `1/1`, `4/3`, `16/9`, `auto` | 所有图片块的比例（C150 (4)）：默认 `1/1`，也可选 `4/3` 或 `16/9`。图片根据焦点填满容器，图片字段将焦点 `{x, y}` 转为 `object-position`（C94 (3)）。`auto` 保留各自的原始比例，不裁剪。在 `layout` 为 `thumbnails` 时，指定比例用于主图外框，省略时为 4/3，框内图片完整显示。 |
| `caption` | 字符串 | `viewer` | `viewer`, `under` | 指定图像说明的位置（C150 (5)）。`viewer`（默认）仅在查看器的图像下方显示说明。`under` 还在每个图块下方显示可换行的小号弱化文字，适合新闻或作品集。说明优先使用 `figure` 的 `figcaption`，否则使用子元素的 `data-caption` 或 `title`。 |
| `selection` | 字符串 | `none` | `none`, `many` | 媒体库选图（C150 (9)）。`many` 在每个图片块的起始角放置浮动复选框。悬停或聚焦时显示；一旦有选中项，所有框都显示。此后点击图片块即可选择，按住 Shift 可选中一段。网格上方的“已选 N 项”操作栏包含页面传入的操作（`actions` 插槽）和“清除选择”。手机上长按可选择。Escape 清除选择。读取 `selected` 获取结果，监听 `select` 响应变化。 |
| `heading` | 字符串 | — | — | 素材集名称，作为网格、缩略图和查看器的无障碍名称。留空时，俄语页面使用俄语“图库”，英语页面使用“Gallery”。 |
| `inline` | 是/否 | 是 | — | 在页面上显示图像（默认 `true`）。设为 `false` 时，页面内不显示图像，只能在 `open()` 打开的查看器中浏览。 |
| `lightbox` | 是/否 | 是 | — | 点击图像打开全屏查看器（默认为 `true`，C150 (7)）。设为 `false` 时，图块仅显示图像。 |
| `loop` | 是/否 | 否 | — | 在查看器中或调用 `next()` / `prev()` 时，支持末尾与开头之间循环切换。 |
| `open` | 是/否 | 否 | — | 表示查看器已打开。设置该特性可在当前图像处打开全屏查看器，移除则关闭。 |
| `current` | 整数 | `1` | 不小于 1 | 从 1 开始的图像编号，决定 `thumbnails` 视图显示哪张图像以及查看器打开的位置。用户翻页时图库会回写此值，范围为 1 至图像总数。 |
| `selected` | 列表 | `[]` | — | 当 `selection` 为 `many` 时，按顺序列出所选图像的编号（从 1 开始）。页面可写入列表以选中图像；通过 HTML 特性传入时，以逗号或空格分隔数字。 |

#### 所有组件的通用属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 行为 |
| :--- | :--- | :--- |
| `open(args?: object\|number)` | 对象 | 如果传入编号（从 1 开始），先切换至指定图像，然后设置 `open` 并打开全屏查看器。返回操作结果。 |
| `close()` | 对象 | 关闭查看器并移除 `open`。焦点移回最后查看的图像所在图块。返回操作结果。 |
| `toggle(args?: object\|number)` | 对象 | 查看器已打开时调用 `close()`，否则调用 `open(index)`。返回操作结果。 |
| `goTo(args: object\|number)` | 对象 | 跳转至从 1 开始的图像编号，将其限制在图像总数以内，并同步更新 `current` 及已打开的查看器。位置发生变化时发出 `change`。返回操作结果。 |
| `next()` | 对象 | 调用 `goTo(current + 1)`。未启用 `loop` 时，到最后一张图像便停止。返回操作结果。 |
| `prev()` | 对象 | 调用 `goTo(current - 1)`。未启用 `loop` 时，到第一张图像便停止。返回操作结果。 |
| `clearSelection()` | 对象 | 清除选择（`selection` 为 `many`）并发出 `select`。返回操作结果。 |
| `loadFailed(args: object)` | 对象 | 首次读取失败且没有可显示的内容：代替空图库显示错误，与 sf-list 相同（sf-empty-state）。`error`：数据源不可用，显示“无法加载照片”和发送 `retry` 的“重试”；`no-access`：无访问权限；`refused`：宿主的文字（`text`），没有可点击的按钮。`slide` 插槽中的图片会清除错误。sf.data 数据源（`data-sf-source`）会自行调用它。 |

### 事件

事件由元素自身发出并冒泡，事件名中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `change` | `{ previous: number, current: number, total: number, from: "api" \| "inline" \| "lightbox" }` | — |
| `sf-gallery-opened` | `{ current: number, total: number }` | — |
| `sf-gallery-closed` | `{ current: number, total: number }` | — |
| `sf-gallery-select` | `{ selected: array, count: number, total: number }` | — |
| `sf-gallery-retry` | 空对象 | 错误中的“重试”（`load-failed error`；词表 §5，`retry`）：组件显示加载标志，宿主重复同一请求（sf.data 数据源会自行完成）。取消该事件会保留错误。 |

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-gallery>`，契约 `smart.gallery`，版本 `1.6.0` |
| 发行版本 | Framework 版本 `ui-87018fb0417e` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已编写文档并通过专门的场景检查，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 代码加载时，服务器通过 `data-sf-skeleton="block"` 为组件预留块状骨架。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其识别为列表。建议提供说明或 `aria-label`。可用按键包括 `Tab`、`Enter`、`空格`、`←`、`→`、`Home`、`End`、`Esc`。 |
| 源文件 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/gallery` |
| 类名规则 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-gallery` |

## 另请参阅

- [内容轮播](/zh-hans/smart/content/slider/) — 页面中的素材序列，无模态窗口。
- [模态窗口](/zh-hans/smart/overlays/modal/) — 用于展示自定义内容。
