---
title: "图片字段"
description: "提供选择一张图片：缩略图、名称和文件大小，替换、删除和拖放。"
---

# 图片字段

:badge[sf-input-image]{variant=outline scheme=on-surface size=1/2} :badge[1.10.7]{variant=outline scheme=on-surface size=1/2}

图片字段接受一张图片，例如标志、封面、商品照片或员工头像。它显示缩略图、文件名、大小和“替换…”与“移除”按钮，支持拖入或粘贴文件。在字段内还可裁剪图片、设置焦点并填写说明。要处理多个文件，请使用[文件上传](/zh-hans/smart/forms/file-upload/)。

## 示例

:::example {id="smart-components/image-field/overview" label="带缩略图的标志" preview=sandbox log="change sf-input-image-attach sf-input-image-detach sf-input-image-rejected" log_console=true log_open=false}
:::

## 标记

最小标记——带有 `label`、`name` 和（如果已有图像）`value` 的标签：

```html
<sf-input-image label="标志" name="logo" value="/media/logo.svg"></sf-input-image>
```

- `value` 是文件对象 `{value, label, mime, size, href}`：`value` 是应用内部标识，`label` 是文件名（也用作缩略图的 `alt`），`mime` 是类型，`size` 是字节数或已格式化的文字，`href` 是图片地址。在 HTML 特性中可传入相同对象的 JSON 或直接传入地址。
- 选中的文件通过内部的文件 input，以 `name` 指定的名称随表单提交。
- `accept` 限制了所建议的弹出窗口和拖放接受的内容；默认为 `image/*`。

## 变体

### 列表行或图片预览

`layout` · 默认值 `row` · [属性参考](#属性)

`row` 将缩略图、文件名、大小和按钮放在同一行，适合表单、设置页和窄面板。`preview` 在边框内显示图片，下方以相同宽度显示信息和按钮行，适合封面、头像、标志或商品照片。按钮始终位于图片外。

:::example {id="smart-components/image-field/layout" label="文本和图片在框中"}
:::

### 形状与边框

`shape`、`aspect`、`fit` · [属性参考](#属性)

`shape="circle"` 使用圆形边框，适合人物；方框适合物品。`aspect` 指定框的宽高比，例如 `16/9`、`1/1` 或 `1.91/1`。`fit="cover"` 使图片铺满框体；`fit="contain"` 完整显示图片，适合标志和白底商品图。图片始终保持比例。

:::example {id="smart-components/image-field/shape" label="圆代表人，方代表商品"}
:::

### 尺寸

`size` · 默认值 `1` · [属性参考](#属性)

`size` 设置表单字段的尺寸档位：`1/2`、`1` 或 `2`。

:::example {id="smart-components/image-field/sizes" label="1/2、1 和 2 三种尺寸"}
:::

## 状态

### 空状态

`empty-text` · [属性参考](#属性)

没有图片时，字段显示 `empty-text`（默认为“未选择图片”）和“选择…”按钮。

:::example {id="smart-components/image-field/empty" label="封面字段为空"}
:::

### 错误

`invalid`、`error-message`、`required` · [属性参考](#属性)

`invalid` 和 `error-message` 显示错误而不是说明。`required` 不允许在没有图片的情况下提交表单。

:::example {id="smart-components/image-field/state-error" label="带错误的必填字段"}
:::

### 禁用

`disabled` · [属性参考](#属性)

`disabled` 显示图片并禁用按钮，不接受拖入文件。

:::example {id="smart-components/image-field/state-disabled" label="不可用字段"}
:::

### 只读

`readonly` · [属性参考](#属性)

`readonly` 显示图片并隐藏按钮，不接受拖入文件。

:::example {id="smart-components/image-field/state-readonly" label="只读字段"}
:::

## 行为

### 图片来源

`sources`、`library-label` · 默认值 `device` · [属性参考](#属性)

`sources` 列出图片来源：`device` 为设备文件，`library` 为页面媒体库，`url` 为图片地址。只有一个来源时，“选择…”和“替换…”直接进入该来源；有多个时，“替换 ▾”打开菜单。选择媒体库会触发 `sf-input-image-library`。页面打开自己的媒体库，然后调用 `setValue()` 传入选中的图片。`library-label` 可更改菜单项的文字。

打开「替换 ▾」并选择「从网站文件中」：日志将显示事件，页面将从库中放置图片。

:::example {id="smart-components/image-field/sources" label="设备、库和地址" preview=sandbox log="change sf-input-image-library" log_console=true log_open=false}
:::

### 裁剪与焦点

`edit` · [属性参考](#属性)

`edit="crop,focus"` 添加“编辑”按钮，点击后在页面上方打开单独的对话框，手机上以全屏显示。可移动或缩放裁剪框，并设置取景时应保留在画面内的焦点。“完成”将 `crop` 和 `focus` 写入字段值；“取消”、`Escape` 或关闭按钮均保留原值。原图不会被裁剪，使用该图片的一方负责应用裁剪参数。

:::example {id="smart-components/image-field/edit" label="16:9 裁剪与焦点" preview=sandbox log="change" log_console=true log_open=false}
:::

### 图片描述

`alt` · 默认值 `none` · [属性参考](#属性)

`alt="field"` 在字段内显示“图片说明”和“装饰性图片”选项，后者适用于不传达信息的图片。设为 `alt="required"` 时，必须填写说明或将图片标记为装饰性，才能提交表单。字段值包含 `alt` 和 `decorative`。

:::example {id="smart-components/image-field/alt" label="必填说明" preview=sandbox log="change" log_console=true log_open=false}
:::

### 文件校验

`accept`、`max-size`、`min-width`、`min-height` · [属性参考](#属性)

字段会拒绝类型不符、超过 `max-size` 字节、宽度小于 `min-width` 或高度小于 `min-height` 像素的图片。原因显示在字段下方，`sf-input-image-rejected` 事件列出各文件及原因：`type`、`size`、`min-width`、`min-height`、`empty`、`unreadable` 或 `count`（同时拖入多个文件时的多余文件）。

将小图片或文档拖到字段：日志将显示原因。

:::example {id="smart-components/image-field/checks" label="类型、大小和文件宽度" preview=sandbox log="sf-input-image-rejected" log_console=true log_open=false}
:::

### 上传与事件

未设置上传函数时，字段仅通知应用有文件可用：触发携带 `file` 的 `sf-input-image-attach`，应用上传后调用 `setValue()` 设置已保存值。“移除”触发带有旧值的 `sf-input-image-detach`。每次更改还会触发 `input` 和 `change`，携带 `value`、`file`、`source` 和 `name`。

```js
const logo = document.querySelector('sf-input-image[name="logo"]');
logo.addEventListener('sf-input-image-attach', async (event) => {
  try {
    const stored = await upload(event.detail.file);
    logo.setValue(stored);
  } catch {
    logo.setError({message: '无法加载文件'});
  }
});
```

### 上传处理器

`uploader` · [属性参考](#属性)

通过 `uploader` 属性可让字段负责调用上传函数，与[文件上传](/zh-hans/smart/forms/file-upload/)的契约一致。函数接收文件、`signal` 和 `onProgress`，返回已保存的值。上传时，图片上显示环形进度和“取消”，表单暂时无法提交。失败时在字段下方显示错误文字和“重试”。上传完成后触发 `source: "upload"` 的 `change`，取消时则为 `source: "cancel"`。

请选择示例中的任意一张图片：此处的演示持续两秒。

:::example {id="smart-components/image-field/upload" label="带环形进度指示器的上传" preview=sandbox log="change" log_console=true log_open=false}
:::

## 无障碍

- 字段 — 一组，称为 `label`（没有它则为“图像”），带有说明或错误描述。
- “替换…”、“移除” 和 “选择…” — 这是真正的带有文件名称的按钮：“替换图像 “logo.png””。
- 裁剪编辑器是对话框：打开时焦点进入其中，关闭后回到“编辑”。用方向键移动裁剪框或焦点，用 `+` 和 `−` 缩放。`Enter` 表示“完成”，`Escape` 表示“取消”。
- 拖放区域不参与焦点顺序。移除图片后焦点移至“选择…”。选择、移除和拒绝文件的结果均会以礼貌模式播报。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
|:---|:---|:---|:---|:---|
| `name` | 字符串 | 空 | — | 内部文件 input 随表单提交已选文件时使用的字段名称。 |
| `label` | 字符串 | 空 | — | 图片上方的标签，也是组的名称。省略时默认为“图片”（英语为“Image”）。 |
| `hint` | 字符串 | 空 | — | 字段说明；插槽 `hint` 接受标记而不是字符串。 |
| `help` | 字符串 | 空 | — | 标签后显示“?”帮助标记（sf-help-mark，样式 C133，位置见 C153 (8)）。标记和标签比字段值小一档，标签行高度不变。其无障碍名称包含主题，如“了解更多：<标签>”。没有标签或说明时不显示。 |
| `accept` | 字符串 | `image/*` | — | 文件选择窗口提供了什么，以及通过拖放接受什么：`.ext`，`type/*` 或 `type/sub`，用逗号分隔。 |
| `max-size` | 数值 | `0` | — | 最大文件大小，以字节为单位。0 表示不限制。超出时拒绝文件，在字段下方提示原因 size。名称与 sf-file-upload 一致。 |
| `min-width` | 数值 | `0` | — | 图片最小宽度，以像素为单位。0 表示不限制。接收文件前先读取图片，过窄时在字段下方提示原因 min-width。 |
| `min-height` | 数值 | `0` | — | 以像素为单位的图片最小高度；0 — 无限制（原因 min-height） |
| `size` | 字符串 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 表单字段尺寸档位与 sf-input 一致（`1/3`、`1/2`、`1`、`2`、`3`）。行内边距和文件名文字使用当前档位；标签、帮助标记、文件大小和消息小一档。缩略图高度对应大一档的控件高度（字段为 `2` 或 `3` 时使用控件档位 `3`）；按钮比字段小一档。 |
| `layout` | 字符串 | `row` | `row`, `preview` | row 将缩略图、文件名、大小和按钮排成一行，适合表单、设置页和窄面板。preview 在框内显示图片，下方放置相同的信息行，其宽度与图片一致且不小于名称和按钮所需宽度，适合封面、头像、标志和商品照片。按钮不会覆盖图片。 |
| `shape` | 字符串 | `square` | `square`, `circle` | 缩略图和边框：circle — 用于人，square — 用于物品。 |
| `aspect` | 字符串 | 空 | — | 预览框和编辑框的宽高比，例如“16/9”、“1/1”或“1.91/1”。留空时圆形框使用 1/1，其他形状采用图片原始比例（加载前为 16/9）。 |
| `fit` | 字符串 | `cover` | `cover`, `contain` | cover 使图片铺满框体，保留焦点在框内，适合照片和封面；contain 显示完整图片，适合标志。两者均保持原始比例。 |
| `sources` | 字符串 | `device` | — | 图片来源，以逗号或空格分隔：device 打开文件选择器；library 打开页面媒体库（字段发出 library 事件，由页面调用 setValue()）；url 允许输入地址。只有一个来源时，“选择…”或“替换…”直接进入；多个时，“替换 ▾”打开菜单。 |
| `library-label` | 字符串 | 空 | — | 菜单中库的条目文字，“来自邮件”；默认为“来自库”。 |
| `edit` | 字符串 | 空 | — | 允许的编辑操作，以逗号或空格分隔：crop 可调整指定 `aspect` 比例的裁剪框、缩放和位置，focus 可设置焦点。点击“编辑”打开覆盖页面的 sf-modal（窄于 md 时全屏）。“完成”将 crop {aspect, zoom, x, y} 和 focus {x, y} 写入值；“取消”、Escape、点击遮罩或 × 保留原值，然后焦点返回“编辑”。原图不会改变。 |
| `alt` | 字符串 | `none` | `none`, `field`, `required` | 图片说明模式。field 显示“图片说明”和“装饰性图片”；required 还会在说明为空且图片未标记为装饰性时阻止提交。字段值包含 alt 和 decorative。 |
| `meta` | 字符串 | 空 | — | 文件名下方的说明行，默认显示加载后的图片尺寸及文件大小，如“450×300 · 2 KB”。 |
| `empty-text` | 字符串 | 空 | — | 空字段的提示文字，默认为“未选择图片”（英语为“No image chosen”）。 |
| `required` | 布尔值 | 否 | — | 要求字段包含图片，否则无法提交。空字段失焦或表单校验时，下方提示“请选择图片”。必填字段不显示移除按钮。 |
| `disabled` | 布尔值 | 否 | — | 显示图片但禁止修改，沿用 sf-input 的禁用外观：无填充，线条和文字使用禁用色。按钮禁用，拖放和粘贴均不被接受。 |
| `readonly` | 布尔值 | 否 | — | 没有按钮，边缘以区域线显示，如同 sf-input 仅用于阅读；拖放和插入被拒绝。 |
| `invalid` | 布尔值 | 否 | — | 错误状态：边框和消息使用错误色，组获得 aria-invalid。 |
| `error-message` | 字符串 | 空 | — | 字段无效时取代说明的错误消息。`error` 插槽可接受自定义标记。 |
| `aria-label` | 字符串 | 空 | — | 没有内部可见标签时，为字段组提供无障碍名称。对于自行在旁边显示标签的表单（Framework 字段渲染器），可避免重复显示标签。 |
| `uploader` | 对象 | `null` | — | 由页面提供的上传函数，仅通过元素属性设置，契约与 sf-file-upload 相同。异步函数 (file, {signal, onProgress, value}) 返回已保存的值（{value, href} 或 id）。设置后，字段上传每个接受的文件，并在图片上显示 onProgress(done, total) 报告的环形进度和“取消”。异常时在字段下方显示错误消息和“重试”。上传期间不能提交表单。若无此函数，应用自行从事件获取 File、上传并调用 setValue()。 |
| `value` | 对象 | `null` | — | 图片值为文件对象 {value, label, mime, size, href, file?}，并可包含已知的 width、height、alt、decorative、focus {x, y} 和 crop {aspect, zoom, x, y}。字段为空时值为 null。HTML 特性接受地址或相同对象的 JSON。 |

#### 通用属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
|:---|:---|:---|:---|:---|
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 说明 |
|:---|:---|:---|
| `clear()` | 对象 | 通过代码清空字段，相当于 setValue(null)。返回元素本身。 |
| `choose()` | 布尔值 | 打开系统文件选择器，相当于以设备为来源点击“选择…”或“替换…”。禁用或只读时返回 false。 |
| `removeImage()` | 布尔值 | 像“移除”按钮一样移除图片，触发 input、change 和 sf-input-image-detach，随后聚焦“选择…”。必填字段会提示缺少图片。返回此前是否有图片。 |
| `takeFile(args: object)` | 布尔值 | 接收 File，如同用户选中该文件。来源可为 input、drop、paste 或应用命名的其他来源。依次检查 accept、max-size、min-width 和 min-height，通过后使用 object URL 显示缩略图，并触发 input、change 和 sf-input-image-attach。拒绝时在字段下方和 rejected 事件中报告原因。设置 min-width 或 min-height 时先读取图片，返回一个表示结果的 Promise。 |
| `setError(args: object)` | 对象 | 显示错误消息并进入错误状态，或传入空消息同时清除两者。设置 error-message 和 invalid。返回元素本身。 |
| `setValue(value: object\|string\|null)` | 对象 | 通过代码设置图片，可传入文件对象或地址，传入 null 清空字段。通过代码赋值不触发事件。返回元素本身。 |

### 事件

事件在元素上触发并向上冒泡。事件名中的动词遵循[通用词汇表](/zh-hans/guide/smart-components/names/)。基类事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `change` | `{ value: object\|null, file: object\|null, source: "input" \| "drop" \| "paste" \| "url" \| "alt" \| "edit" \| "remove" \| "upload" \| "cancel", name: string }` | 用户选择、拖入、粘贴、从地址导入、描述、编辑或移除图片时，每次更改在组件上触发一次 CustomEvent。事件携带值、File 和表单字段名，source 表示来源。设置上传函数时，上传完成后还会触发 source 为 upload 的 change，值中包含已保存的 id；取消上传时 source 为 cancel。内部文件输入框及其他内部字段的原生 change 不向外传播。 |
| `input` | `{ value: object\|null, file: object\|null, source: "input" \| "drop" \| "paste" \| "url" \| "alt" \| "edit" \| "remove" \| "upload" \| "cancel", name: string }` | 每次用户更改时先于 change 触发，detail 与 change 相同，类似普通文件字段会同时触发 input 和 change。输入图片说明时每次按键都触发。 |
| `sf-input-image-attach` | `{ files: array, file: object, source: "input" \| "drop" \| "paste", value: object, name: string }` | 已选择或拖入文件，事件携带供上传的 File。应用负责上传并设置已保存的值。 |
| `sf-input-image-detach` | `{ value: object, name: string }` | 用户移除了图片；detail 包含之前的值。 |
| `sf-input-image-rejected` | `{ files: array, rejected: array, accept: string, source: string }` | 列出被拒绝的文件及原因，并在字段下方提供说明：rejected [{file, name, reason, message}]。reason 为 type \| empty \| size \| min-width \| min-height \| unreadable \| count（同时拖入多个文件时，第一个之后的文件）。旧事件名 sf-image-field:reject 在 2026-12-01 之前仍携带相同的 detail。 |
| `sf-input-image-library` | `{ value: object\|null, name: string }` | 用户选择“从媒体库中选择”（来源 library）时触发。页面打开自己的媒体库，例如 Larena 的“文件”或邮件图片库，再调用 setValue() 传入选中的图片。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-input-image>`，契约 `smart.input-image` 版本 `1.10.7` |
| 发行版本 | Framework 发行版 `ui-da57c86bfa12` |
| [就绪条件](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：后续版本可能调整。已可在 Studio 中使用，尚未在产品中验证。 |
| 代码加载前 | 代码加载期间，组件位置会显示块状占位元素（服务端输出 `data-sf-skeleton="block"`）。详见[代码加载前的占位框](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其读作一组。建议提供标签或 `aria-label`，支持 `Tab`、`Enter` 和空格键。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-image` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-image` |

## 另请参阅

- [文件上传](/zh-hans/smart/forms/file-upload/) — 多个文件，带有传输列表和进度。
