---
title: "文件预览"
description: "显示已附加的文件：类型或缩略图、名称、大小及操作。"
profile: reference
---

# 文件预览

:badge[sf-file-preview]{variant=outline scheme=on-surface size=1/2} :badge[1.5.0]{variant=outline scheme=on-surface size=1/2}

预览以单行形式显示所选或已附加的文件：文件类型图标或缩略图、文件名、大小以及文件操作。该功能用于附件列表和表单提交前选定文件的显示；上传进度和重新提交详见[文件上传](/zh-hans/components/forms/file-upload/)。

## 示例

:::example {id="components/file-preview/overview" label="文件预览"}
:::

## 标记结构

上方示例展示了最简标记。`sf-file-preview`部分并排显示：持有者 `sf-file-preview-holder` 带图标 `sf-icon`，主内容部分 `sf-file-preview-main` 包含名称 `sf-file-preview-name` 和尺寸 `sf-file-preview-size`，随后是操作项 `sf-file-preview-actions`。

- 文件名：可见文本。长类名样式会显示在两行，并在末尾以省略号截断；中间分割样式始终会显示扩展名，该样式会绘制智能组件。
- 在文件夹中显示文件类型的图标：`picture_as_pdf` 表示 PDF，`table_chart` 表示表格，`image` 表示图片。文件名后显示类型、大小和日期，用「 · ”分隔。
- 表单提交前，通过点击「删除」图标移除已选择的文件；已保存的文件则通过点击「删除」按钮并确认问题来删除。
- 操作为原生 [带有图标按钮](/zh-hans/components/actions/icon-buttons/)，其无障碍名称中包含文件名。
- 操作块非必需：没有它将仅保留持有者和名称。
- 该组件没有自带的 JavaScript：删除和下载由应用程序执行。
- 加载器会自动查找标注 `sf-file-preview` 并应用组件样式。

## 变体

### 外观

`sf-file-preview--chip`、`sf-file-preview--tile` · [参考](#类名)

无修饰符预览为文件列表中的行。`sf-file-preview--chip`为消息中的附件：位于边框内、高 48px（在手机上为 44px）、宽不超过 18rem 的标签，持有区高 32px，文件名单行显示，其下方为类型和尺寸，删除图标大小为 1/2。`sf-file-preview--tile`为媒体贴片：顶部为 4:3 比例的图片，其下方为单行文件名和类型及按钮行，按钮大小为 1/2。

:::example {id="components/file-preview/looks" label="附件和瓷砖"}
:::

### 缩略图

在容器中显示文件类型的图标，或对于图片则显示缩略图 `<img class="sf-file-preview-thumbnail">`：它会填充容器并保留边框裁剪。

:::example {id="components/file-preview/thumbnail" label="图标类型和缩略图"}
:::

### 表面

`sf-file-preview--surface` · [参考](#类名)

没有修饰符时，该行是透明的，并融入列表或字段中。`sf-file-preview--surface` 为它提供背景填充和内边距——用于页面上单独的文件。

:::example {id="components/file-preview/surface" label="表面"}
:::

### 紧凑视图

`sf-file-preview--compact` · [参考](#类名)

紧凑视图使字符串仅保留一个文件类型占位符 `sf-file-preview-extension`为用于密集的嵌套网格或输入字段。屏幕上没有显示名称，因此该占位符获取 `role="img"` 并将文件名置于 `aria-label`。

:::example {id="components/file-preview/compact" label="三个文件的紧凑预览"}
:::

## 状态

### 禁用

`disabled` 或 `aria-disabled="true"` 类会隐藏整行。操作按钮额外设置原生 `disabled`：该类不会作用于其所在的行。

:::example {id="components/file-preview/disabled" label="不可用的文件"}
:::

### 加载中

文件正在发送时，名称处显示 [进度](/zh-hans/components/feedback/progress-bar/) `sf-file-preview-progress`，带有百分比比例，该行获得 `aria-busy="true"`，而操作选项中仅保留一项——取消加载。

:::example {id="components/file-preview/uploading" label="文件正在上传"}
:::

### 错误

`sf-file-preview--error` · [参考](#类名)

文件未上传：第 `sf-file-preview--error` 行获取，文件名为为原因在 `sf-file-preview-error`，操作选项包括“重新尝试”（`sf-file-preview-retry`）和“删除”。请用文字描述原因：颜色本身无法解释。

:::example {id="components/file-preview/error" label="文件未上传"}
:::

## 无障碍

- 每条按钮的无障碍名称会标明操作和文件名：“删除：报告.pdf”。
- 隐藏图标类型（`aria-hidden="true"`）；为与可见名称相邻的缩略图设置 `alt=""`。
- 请用列表形式标注多个文件，格式如下：`<ul>`，元素为`<li>`。
- 删除文件后，请将焦点转移到相邻文件或文件选择按钮，并在状态区域中提示结果。
- 在高对比模式下，夹持件和表面会获得文本颜色的边框。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-file-preview` |
| 组成部分 | `sf-file-preview-actions`, `sf-file-preview-badge`, `sf-file-preview-error`, `sf-file-preview-extension`, `sf-file-preview-fit`, `sf-file-preview-full`, `sf-file-preview-holder`, `sf-file-preview-holder--picture`, `sf-file-preview-list`, `sf-file-preview-list-add`, `sf-file-preview-list-hint`, `sf-file-preview-list-input`, `sf-file-preview-list-message`, `sf-file-preview-main`, `sf-file-preview-name`, `sf-file-preview-play`, `sf-file-preview-progress`, `sf-file-preview-question`, `sf-file-preview-retry`, `sf-file-preview-retry-icon`, `sf-file-preview-said`, `sf-file-preview-size`, `sf-file-preview-thumbnail` |
| 修饰类 | `sf-file-preview--chip`, `sf-file-preview--compact`, `sf-file-preview--error`, `sf-file-preview--surface`, `sf-file-preview--tile` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-file-preview`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-file-preview-background-color` | 行填充：静息时无，`surface`为容器颜色。 | `transparent`；取决于 surface |
| `--sf-file-preview-padding` | 行内缩进：静止时无，`surface`处为一级台阶。 | `var(--sf-space-0)`；取决于 surface |
| `--sf-file-preview-radius` | 行的角。 | `var(--sf-radius--ui)` |
| `--sf-file-preview-gap` | 迷你图、姓名和操作之间的间距。 | `var(--sf-space-1/2)` |
| `--sf-file-preview-holder-size` | 缩略图的正方形。 | `var(--sf-ui-2--control-height)` |
| `--sf-file-preview-holder-background-color` | 图标旁的缩略图填充。 | `var(--sf-surface-container)` |
| `--sf-file-preview-holder-color` | 文件的缩略图标志。 | `var(--sf-on-surface-variant)` |

```css
.sf-file-preview {
  --sf-file-preview-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-file-preview`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-file-preview--background-color` | `var(--sf-file-preview-background-color, transparent)` | `background-color` |
| `--sf-file-preview--gap` | `var(--sf-file-preview-gap, var(--sf-space-1/2))` | `grid-gap`, `gap` |
| `--sf-file-preview--inset` | 未指定，由修饰类设置，例如 `.sf-file-preview.sf-file-preview--chip`：`calc((var(--sf-ui-2--control-height) - var(--sf-ui-1/2--control-height)) / 2)` | `--sf-file-preview--gap`, `--sf-file-preview--padding` |
| `--sf-file-preview--padding` | `var(--sf-file-preview-padding, var(--sf-space-0))` | `--sf-file-preview--padding-block`, `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `padding-inline-start`, `padding-inline-end` |
| `--sf-file-preview--padding-block` | `var(--sf-file-preview--padding)` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end` |
| `--sf-file-preview--radius` | `var(--sf-file-preview-radius, var(--sf-radius--ui))` | `border-start-start-radius`, `border-start-end-radius`, `border-end-start-radius`, `border-end-end-radius` |
| `--sf-file-preview-holder--background-color` | 未指定，由修饰类设置，例如 `.sf-file-preview .sf-file-preview-holder`：`var(--sf-file-preview-holder-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-file-preview-holder--color` | 未指定，由修饰类设置，例如 `.sf-file-preview .sf-file-preview-holder`：`var(--sf-file-preview-holder-color, var(--sf-on-surface-variant))` | `color` |
| `--sf-file-preview-holder--radius` | 未指定，由修饰类设置，例如 `.sf-file-preview .sf-file-preview-holder`：`var(--sf-radius--ui)` | `border-radius` |
| `--sf-file-preview-holder--size` | 未指定，由修饰类设置，例如 `.sf-file-preview .sf-file-preview-holder`：`var(--sf-file-preview-holder-size, var(--sf-ui-2--control-height))` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-file-preview-list--inset` | 未指定，由修饰类设置，例如 `.sf-file-preview-list`: `calc((var(--sf-file-preview-list--rung) - var(--sf-file-preview-list--tile)) / 2)` | `--sf-file-preview--gap`, `--sf-file-preview--padding`, `gap`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-file-preview-list--rung` | 未指定，由修饰类设置，例如 `.sf-file-preview-list`: `var(--sf-ui-3--control-height)` | `--sf-file-preview-list--inset`, `height`, `block-size`, `min-height`, `min-block-size` |
| `--sf-file-preview-list--tile` | 未指定，由修饰类设置，例如 `.sf-file-preview-list`: `var(--sf-ui-1--control-height)` | `--sf-file-preview-list--inset`, `--sf-file-preview-holder--size`, `margin-inline-start` |
| `--sf-file-preview-name--color` | 未指定，由修饰类设置，例如 `.sf-file-preview .sf-file-preview-name`：`var(--sf-on-surface)` | `color` |
| `--sf-file-preview-name--font-family` | 未指定，由修饰类设置，例如 `.sf-file-preview .sf-file-preview-name`：`var(--sf-text--family)` | `font-family` |
| `--sf-file-preview-name--font-size` | 未指定，由修饰类设置，例如 `.sf-file-preview .sf-file-preview-name`：`var(--sf-text-size-1)` | `font-size` |
| `--sf-file-preview-name--font-weight` | 未指定，由修饰类设置，例如 `.sf-file-preview .sf-file-preview-name`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-preview-name--line-height` | 未指定，由修饰类设置，例如 `.sf-file-preview .sf-file-preview-name`：`var(--sf-text-height-1)` | `line-height` |
| `--sf-file-preview-size--color` | 未指定，由修饰类设置，例如 `.sf-file-preview .sf-file-preview-size`：`var(--sf-on-surface-variant)` | `color` |
| `--sf-file-preview-size--font-family` | 未指定，由修饰类设置，例如 `.sf-file-preview .sf-file-preview-size`：`var(--sf-text--family)` | `font-family` |
| `--sf-file-preview-size--font-size` | 未指定，由修饰类设置，例如 `.sf-file-preview .sf-file-preview-size`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-file-preview-size--font-weight` | 未指定，由修饰类设置，例如 `.sf-file-preview .sf-file-preview-size`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-preview-size--line-height` | 未指定，由修饰类设置，例如 `.sf-file-preview .sf-file-preview-size`：`var(--sf-text-height-1/2)` | `line-height` |

## 另请参阅

- [文件下载](/zh-hans/components/actions/download-file/)
- [文件上传](/zh-hans/components/forms/file-upload/)
- [文件预览智能组件](/zh-hans/smart/content/file-preview/)
