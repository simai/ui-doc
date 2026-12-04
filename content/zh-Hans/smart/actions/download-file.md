---
title: "文件下载"
description: "显示可下载文件的名称和大小，并在点击时发送事件。"
---

# 文件下载

:badge[sf-file-download]{variant=outline scheme=on-surface size=1/2} :badge[1.6.3]{variant=outline scheme=on-surface size=1/2}

文件下载组件显示下载图标、文件名、类型和大小。指定地址时，它是一个普通文件链接；省略地址时，它是一个按钮，点击后由应用生成文件。

无 JavaScript 的静态标记可使用[基于 CSS 类的文件下载组件](/zh-hans/components/actions/download-file/)。

## 示例

点击“预算.csv”或“封面.svg”，浏览器会下载文件。点击“对账单.csv”时，应用会先生成文件，再将其交给浏览器下载。示例下方的日志会列出触发的事件。

:::example {id="smart-components/download-file/overview" label="附件" preview=sandbox log_console=true log_open=false}
:::

已准备好的文件可用包含地址、名称和大小的链接展示：

```html
<sf-file-download href="/files/smeta.csv"
  file-name="预算表.csv" file-type="CSV" file-size="112 字节"></sf-file-download>
```

## 适用场景

- **文件已有下载地址**时设置 `href`。组件显示为链接，由浏览器直接下载。
- **文件由应用生成**时省略 `href`。点击会触发事件，告知应用用户需要该文件。见[由应用准备下载文件](#由应用准备下载文件)。

## 不适用的场景

- **不涉及文件的操作**请使用普通[按钮](/zh-hans/smart/actions/buttons/)。
- **还需要展示文件内容**，例如缩略图、删除或替换操作时，请使用[文件预览](/zh-hans/smart/content/file-preview/)。
- **用户需要选择并上传文件**时，请使用[文件上传](/zh-hans/smart/forms/file-upload/)。

## 常见用法

### 文件链接

`href`, `target` · [属性参考](#属性)

文件链接默认在当前标签页下载，以 `file-name` 指定的名称保存。设置 `target="_blank"` 会改为在新标签页中打开预览。链接会显示新标签页图标，读屏软件会播报“将在新标签页中打开”。

:::example {id="smart-components/download-file/link" label="链接" preview=sandbox}
:::

`file-name` 是可见文件名，请始终填写。`file-type` 是“PDF”“XLSX”等类型名称，显示在大小之前，如“PDF · 2.4 MB”。`file-size` 仅填写便于阅读的大小，如“2.4 MB”。未指定时，组件会尝试向文件地址查询一次大小。如果已知，请直接传入，避免额外请求。

### 由应用准备下载文件

`sf-file-download-request`, `state` · [事件参考](#事件)

省略 `href` 时，点击会触发事件，由应用生成报表、导出文件或压缩包。生成期间设置 `state="preparing"`，图标位置会显示加载指示器，旁边显示“正在准备文件…”，再次点击无效。文件准备好后，将大小写入 `file-size`、地址写入 `href`，再恢复 `state="ready"`。用户请求的文件会下载一次。

:::example {id="smart-components/download-file/prepare" label="导出" preview=sandbox log_console=true log_open=false}
:::

```js
file.addEventListener('sf-file-download-request', async (event) => {
  if (file.getAttribute('href')) return;
  event.preventDefault();
  file.setAttribute('state', 'preparing');
  try {
    const {url, size} = await buildReport();
    file.setAttribute('file-size', size);
    file.setAttribute('href', url);
    file.setAttribute('state', 'ready');
  } catch {
    file.setAttribute('state', 'error');
  }
});
```

| 字段 `detail` | 内容 |
|:---|:---|
| `href` | 文件地址；按钮没有地址时为空字符串 |
| `fileName` | 文件名 |

#### 长时间准备文件

`value`, `cancelable`, `sf-file-download-cancel` · [属性参考](#属性)

如果生成文件需要较长时间，可用 `value` 报告进度，其值为 0 到 100 的百分比。图标会变成进度环，旁边显示“正在准备… 45%”。省略 `value` 时，则显示旋转指示器和“正在准备文件…”。

文件准备期间，设置 `cancelable` 会在文件行旁提供“取消”操作。点击会发送 `sf-file-download-cancel`，应用应停止生成，文件行立即回到就绪状态。如果应用取消该事件，则由应用自行恢复 `state="ready"`。

:::example {id="smart-components/download-file/progress" label="长时间准备文件" preview=sandbox log_console=true log_open=false}
:::

## 外观设置

### 尺寸

`size` · 默认值 `1` · [属性参考](#属性)

根据周围文字和按钮选择尺寸。宽屏上各档控件与同尺寸按钮等高，依次为 28、32、40、48 和 56 px。示例在每个文件旁放置了同档位的图标按钮。

:::example {id="smart-components/download-file/sizes" label="尺寸" preview=inline}
:::

### 占满宽度

`full-width` · [属性参考](#属性)

默认按文字内容调整宽度，上限为容器宽度。`full-width` 使文件行横向填满容器，附件列表中的各行便可等宽对齐。

:::example {id="smart-components/download-file/full-width" label="占满宽度" preview=sandbox}
:::

### 文件类型

`file-type` · [属性参考](#属性)

类型名称显示在大小前，帮助用户判断文件格式，下载图标保持原位。

:::example {id="smart-components/download-file/icons" label="文件类型" preview=inline}
:::

## 状态

### 准备中与出错

`state`, `error-text` · 默认值 `state="ready"` · [属性参考](#属性)

应用生成文件时，组件显示准备状态。生成失败时，文件下方显示“无法准备文件”和“重试”按钮。点击会发送 `sf-file-download-retry`，应用可重新生成。通过 `error-text` 补充失败原因及后续操作。

:::example {id="smart-components/download-file/states" label="状态" preview=sandbox log_console=true log_open=false}
:::

### 禁用

`disabled` · [属性参考](#属性)

即使指定了 `href`，禁用的文件也会显示为没有地址的按钮，不发送事件。

:::example {id="smart-components/download-file/state-disabled" label="禁用"}
:::

## 无障碍

链接或按钮的无障碍名称由文件名和大小组成。`aria-label` 会完整替换这个名称，请在其中包含文件名，例如“下载季度报表，PDF，2.4 MB”。

链接和按钮各占一个 Tab 停靠点。链接用 Enter 激活，按钮可用 Enter 或空格激活。图标对读屏软件隐藏。

设置 `target="_blank"` 的链接会自动告知读屏软件将在新标签页打开。准备期间组件设置 `aria-busy`，错误通过文件下方的消息播报；点击动作本身不触发播报。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `size` | 字符串 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 尺寸数值越大，控件越大。 |
| `full-width` | 是/否 | 否 | — | 文件行填满容器宽度。省略时按文字内容调整宽度，最大不超过容器；行为与 sf-button 的 full-width 一致。 |
| `file-name` | 字符串 | 空 | — | 显示的文件名，也是下载时使用的保存名称。为空时优先使用地址最后一段，否则使用页面语言中的“文件”。 |
| `file-size` | 字符串 | 空 | — | 以页面使用的单位填写大小，如“2.4 MB”。读屏软件会念出完整单位，如“2.4 兆字节”。省略大小且 href 与页面同源时，组件发送一次 HEAD 请求，并以页面语言显示结果。跨源、data: 和 blob: 地址不会发起查询，须显式提供大小。 |
| `file-type` | 字符串 | 空 | — | 文件类型名称（PDF、XLSX 等），显示在大小之前，如“PDF · 2.4 MB”。file-size 中不应再包含文件类型。 |
| `href` | 字符串 | 空 | — | 文件路径。 |
| `download` | 是/否 | 否 | — | 保留此属性以兼容旧标记。无论是否设置，文件链接均在当前标签页下载。只有 target="_blank" 会打开新标签页。 |
| `disabled` | 是/否 | 否 | — | 禁用按钮，文件链接不可用。 |
| `state` | 字符串 | `ready` | `ready`, `preparing`, `error` | ready：文件可用。preparing：应用正在生成文件，图标位置显示加载指示器（提供 value 时显示进度环），文字为“正在准备文件…”或“正在准备… 45%”，同时设置 aria-busy 并忽略重复点击。允许取消时旁边显示“取消”，进入准备状态时会播报。若应用在 10 秒内恢复 ready、设置 href，且页面仍可见，文件自动下载；否则显示“已就绪”并提供“下载”。准备完成也会播报。error：生成失败。错误图标与文件名首行对齐，文件名最多占两行，完整名称通过工具提示和读屏软件提供。框内下方以小一档字号显示“无法生成”及 error-text。“重试”默认位于首行末尾；容器窄于 360 px 或留给文件名的空间不足 16 个字符时，会移至文字下方。仍放不下时只显示图标，名称通过 aria-label 和工具提示提供。错误会立即播报。 |
| `error-text` | 字符串 | 空 | — | 解释失败原因和接下来的处理方式，在错误文件行的边框内显示为末行，字号比文件名小一档，例如“服务器未响应。将重新生成文件。” |
| `target` | 字符串 | 空 | — | 链接的打开方式。默认留空，在当前标签页下载。_blank 表示在新标签页中预览，链接会显示新标签页图标，读屏软件会播报“将在新标签页中打开”。 |
| `value` | 数值 | — | 0 至 100 | 准备期间完成的百分比（限制在 0–100）。图标位置显示进度环和“正在准备… 45%”。省略时显示加载指示器和“正在准备文件…”。 |
| `cancelable` | 是/否 | 否 | — | 准备期间在文件行旁显示“取消”。点击发送可取消的 cancel 事件；如果处理程序没有取消该事件，文件行恢复就绪，与 sf-progress-run 的取消行为一致。 |
| `aria-label` | 字符串 | 空 | — | 替代文件名和大小的无障碍名称，适用于链接或按钮。请在名称中包含文件名。 |

#### 所有组件共用的属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

没有公开方法。

### 事件

事件在元素自身触发并冒泡。事件名中的动词遵循[公共词汇表](/zh-hans/guide/smart-components/names/)。基础元素的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `sf-file-download-request` | `{ href: string, fileName: string, download: boolean }` | 用户点击文件后发出的下载请求（sf-file-download-request），可以取消。如果页面取消事件，应自行管理下载：准备期间设置 state="preparing" 并按需更新 value，然后设置带 href 的 ready 状态或切换到 error。旧名称 sf-file-download-download 在 2027-01-01 之前仍然有效。 |
| `sf-file-download-retry` | `{ href: string, fileName: string }` | 用户在生成失败的文件行点击“重试”。应用应重新准备文件并更新状态，准备就绪后按首次点击时的方式下载。 |
| `sf-file-download-cancel` | `{ href: string, fileName: string }` | 用户在正在准备的文件旁点击“取消”。该事件可取消，应用应停止生成。如果处理程序没有取消事件，文件行立即恢复就绪；若取消，则须由应用自行设置 ready。两种情况下都会播报已取消。 |

### CSS 变量

公开变量名称保持稳定，可在组件元素或任意祖先元素上赋值。

| 变量 | 含义 |
|:---|:---|
| `--sf-file-download-background-color` | 默认背景填充。悬停、按下和禁用状态各有自己的填充设置。 |
| `--sf-file-download-border-color` | 空闲状态下的边框颜色。 |
| `--sf-file-download-radius` | 圆角。 |
| `--sf-file-download-padding` | 内边距。 |
| `--sf-file-download-gap` | 图标、文件名和大小之间的间距。 |
| `--sf-file-download-icon-size` | 图标大小。 |
| `--sf-file-download-icon-color` | 图标颜色。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-file-download>`，契约 `smart.file-download`，版本 `1.6.3` |
| 发行版本 | Framework 发行版 `ui-da57c86bfa12` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已编写文档并通过专门的场景检查，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 没有占位元素。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 读屏软件将其识别为链接。建议提供标签或 `aria-label`。支持 `Tab`、`Enter` 和空格。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/file-download` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-file-download` |

## 另请参阅

- [按钮](/zh-hans/smart/actions/buttons/)：不涉及文件的操作。
- [基于 CSS 类的文件下载组件](/zh-hans/components/actions/download-file/)：在静态标记中使用相同的控件。
