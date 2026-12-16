---
title: "文件上传"
description: "通过系统窗口或拖放接收文件，并显示传输进度。"
profile: reference
---

# 文件上传

:badge[sf-file-upload]{variant=outline scheme=on-surface size=1/2} :badge[1.8.1]{variant=outline scheme=on-surface size=1/2}

文件上传通过系统窗口或拖放操作接收一个或多个文件，并显示所选文件的列表以及传输进度。组件本身不会发送这些文件：这是由应用程序通过自身请求完成的。

## 示例

:::example {id="components/file-upload/overview" label="图片加载区域" preview=sandbox log="sf-file-upload:select sf-file-upload:file-add sf-file-upload:remove sf-file-upload:retry sf-file-upload:file-error sf-file-upload:file-complete sf-file-upload:complete" log_console=true log_open=false}
:::

## 标记结构

上方示例展示了最简标记。各部分嵌套关系如下：`sf-file-upload` → 图标 `sf-featured-icon` 和 `sf-file-upload-bottom` → `sf-file-upload-block` → `sf-file-upload-block-text`（带链接 `sf-file-upload-link`），提示 `sf-file-upload-text`。紧接在该区域之后是一个空列表 `sf-file-upload-files`。

- 区域为`<div class="sf-file-upload">` 为尺寸类。组件脚本根据 `.sf-file-upload` 查找区域，为其设置 `role="button"` 和 `tabindex="0"`，并添加隐藏的 `<input type="file">`：点击区域将弹出系统窗口。
- `accept` 和 `multiple` 在区域（或 `data-accept` 和 `data-multiple`）传递到系统窗口。脚本检查 `accept`，在通过窗口选择时，以及在拖拽过程中：如果文件类型不同，则不会选取该文件。
- 限制定义了以字节为单位的区域属性：`data-max-size` 和 `data-min-size`为单个文件的大小，`data-max-files`为列表中文件数量（包含 `multiple`），`data-max-total-size`为列表的总大小。未通过检查的文件不会被加入列表：脚本会在消息 `sf-file-upload-message`（`role="status"`）中注明原因，并发送事件 `sf-file-upload:reject`。这并不能替代服务器端的检查。
- 该区域的文本成为其无障碍名称；没有文本的区域需要 `aria-label`。
- 列表 `sf-file-upload-files` 脚本通过 `sf-upload-progress` 自行填充条目：文件类型图标、名称、大小或状态字符串，以及按钮。条目不会手动填写——它们由 `SF.FileUpload.setItems`（参见「JavaScript」）指定。它位于区域之后或内部；页面其他位置的列表通过 `data-target` 指定选择器。

## 变体

### 尺寸

`sf-file-upload--size-1/2`、`sf-file-upload--size-1`、`sf-file-upload--size-2` · [参考](#类名)

三步为`sf-file-upload--size-1/2`、`sf-file-upload--size-1` 和 `sf-file-upload--size-2`。列表项的区域大小为：`sf-upload-progress--size-*`。采用相同形状的字段层级。

:::example {id="components/file-upload/sizes" label="区域和列表项的尺寸"}
:::

### 区域组成

完整区域为带说明“或直接拖放至此” 的图标链接和文件类型提示为适用于表单的主要操作。在紧凑布局中，仅需一个链接 `sf-file-upload-link`：直接拖放到区域即可完成。

:::example {id="components/file-upload/composition" label="完整且紧凑的区域"}
:::

### 一个或多个文件

在没有 `multiple` 的情况下，窗口会选择一个文件，而拖放操作会选取被丢弃的第一个文件，并将其余文件通知到该区域。在有 `multiple` 的情况下，新的选择会将文件添加到列表中，而已经存在于列表中的文件不会被重复添加。取消系统窗口时，列表不会发生改变。

:::example {id="components/file-upload/selection" label="一个或多个"}
:::

## 状态

列表项的状态由应用设置为字段 `state`（参见 JavaScript），区域则使用原生属性 `disabled` 或类。组件悬停时会自动显示。

### 选中

`sf-upload-progress--ready` · [参考](#类名)

刚刚选择的文件尚未传输：在条目中，名称、大小和删除按钮部分缺失进度条。在此状态下，条目保持存在，直到应用开始传输并设置 `process`。

:::example {id="components/file-upload/state-ready" label="所选文件"}
:::

### 传递

`sf-upload-progress--process` · [参考](#类名)

`sf-upload-progress--process`为文件传输：以进度条命名，右侧为删除按钮。

:::example {id="components/file-upload/state-process" label="文件正在传输中"}
:::

### 已传递

`sf-upload-progress--done` · [参考](#类名)

`sf-upload-progress--done` 表示传输完成：名称下显示“84 KB · 已上传”，旁边显示成功色对勾和删除按钮，进度条消失。数值达到 100 本身并不代表上传成功；收到服务器响应后，应用才设置 `done` 状态。

:::example {id="components/file-upload/state-done" label="已传递的文件"}
:::

### 错误

`sf-upload-progress--error` · [参考](#类名)

`sf-upload-progress--error`为传输失败：原类型图标被错误图标替代，错误名称为「未加载：原因」，旁边设有删除按钮和重试按钮 `sf-upload-progress-repeat`。原因由 `errorMessage` 字段指定，重试按钮的标签为 `retryText`（默认为「重试」）。

:::example {id="components/file-upload/state-error" label="传输错误"}
:::

### 禁用

属性 `disabled` 或类 `disabled` 会抑制该区域并禁用选择与拖动；脚本会将该区域移出焦点顺序并禁用列表按钮。已选中的文件应用不会丢失。

:::example {id="components/file-upload/state-disabled" label="不可访问区域"}
:::

### 焦点

按 Tab 键切换时，该区域将获得焦点环（依据 `:focus-visible`）。示例中，焦点以类 `focus-visible` 的形式显示在区域上。

:::example {id="components/file-upload/state-focus" label="聚焦区域"}
:::

## 无障碍

- 区域为按钮：按 Enter 和空格键可打开系统窗口。区域文本说明操作；若无文本，则使用 `aria-label`。
- 拖放——另一种方式：所有内容均可通过选择窗口访问。
- 删除按钮获取名称「删除」，进度条获取文件名作为名称，若作者未指定则：屏幕阅读器将通过文件名区分不同文件。
- 在区域提示中注明允许的文件类型和大小；在列表项中以文本形式报告检查结果。
- 选择或错误信息可以像示例中一样在 `aria-live="polite"` 区域中重复显示。

## JavaScript

组件通过在区域上触发事件来通知选择和操作；所有事件都会冒泡：

| 事件 | 什么时候 | `detail` |
| :--- | :--- | :--- |
| `sf-file-upload:select` | 已选择或放弃的文件 | `files`为列表中的条目，`source`（`input` 或 `drop`），`multiple` |
| `sf-file-upload:file-add` | 每个选定文件的 | `item`, `index`, `items`, `source`, `multiple` |
| `sf-file-upload:remove` | 点击了删除按钮 | `item`, `index`, `items` |
| `sf-file-upload:retry` | 点击了“重复”按钮 | `item`, `index`, `items` |
| `sf-file-upload:file-error` | 该点转入 `error` | `item`, `index`, `items` |
| `sf-file-upload:file-complete` | 该点转入 `done` | `item`, `index`, `items` |
| `sf-file-upload:complete` | `done` 中的所有条目 | `items` |
| `sf-file-upload:reject` | 文件未通过检查且未添加 | `files`为被拒绝的 `File`, `rejected`为按文件记录（`file`, `name`, `reason`: `type`, `empty`, `size`, `min-size`, `count`, `total` 或 `duplicate`, `message`为区域内文本）, `accept`, `source` |

列表中的条目为包含字段 `name`、`fileSize`（尺寸文本）、`progress`（范围 0 到 100）、`state`（`ready`、`process`、`done`、`error`）、`errorMessage`（第二行错误原因）、`retryText`（重试按钮的标签）和 `file`为为已选择的 `File`。删除会从列表中移除该条目，重试会将其返回到 `process` 且进度为零；取消操作会取消或重复应用。

每个条目都需指定 `state` 和 `progress`。没有它们，界面将把条目渲染为已传递状态（`done`，进度 100），事件也将将其视为已传递（`process`），这样的条目将永远无法触发 `sf-file-upload:file-complete`。进度超出 0–100 范围时会被裁剪至边界，非数值类型将被解读为 0。

:::example {id="components/file-upload/actions" label="删除"}
:::

`SF.FileUpload` 管理列表；`target`为区域或其内部的元素：

| 函数 | 行为 |
| :--- | :--- |
| `SF.FileUpload.getItems(target)` | 返回列表项 |
| `SF.FileUpload.setItems(target, items)` | 替换条目并重新绘制列表 |
| `SF.FileUpload.removeItem(target, index)` | 删除条目并创建 `sf-file-upload:remove` |
| `SF.FileUpload.clear(target)` | 清除列表 |

组件不会将所选文件添加到原生`FormData`表单中：选择后文件字段会被清空，因此常规的表单文件提交将不包含文件。文件由应用程序传输：从`File`字段中获取`file`项——从`detail`事件的`sf-file-upload:select`和`sf-file-upload:file-add`，或通过`SF.FileUpload.getItems(target)`——通过自身请求发送，并通过`setItems`更新项：

```js
const upload = document.querySelector('.sf-file-upload');

upload.addEventListener('sf-file-upload:select', async (event) => {
  const items = event.detail.files;
  for (const [index, item] of items.entries()) {
    const response = await fetch('/upload', {method: 'POST', body: item.file});
    items[index] = {...item, progress: 100, state: response.ok ? 'done' : 'error', errorMessage: '服务器未响应'};
    SF.FileUpload.setItems(upload, items);
  }
});
```

## 类名

**`sf-file-upload`**

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-file-upload` |
| 组成部分 | `sf-file-upload-block`, `sf-file-upload-block-text`, `sf-file-upload-bottom`, `sf-file-upload-drag`, `sf-file-upload-error`, `sf-file-upload-error--size-1/2`, `sf-file-upload-error--size-2`, `sf-file-upload-files`, `sf-file-upload-item`, `sf-file-upload-label`, `sf-file-upload-label--size-1`, `sf-file-upload-label--size-1/2`, `sf-file-upload-label--size-1/3`, `sf-file-upload-label--size-2`, `sf-file-upload-label--size-3`, `sf-file-upload-link`, `sf-file-upload-message`, `sf-file-upload-status`, `sf-file-upload-text` |
| 尺寸 | `sf-file-upload--size-1`, `sf-file-upload--size-1/2`, `sf-file-upload--size-1/3`, `sf-file-upload--size-2`, `sf-file-upload--size-3` |

**`sf-upload-progress`**

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-upload-progress` |
| 组成部分 | `sf-upload-progress-content`, `sf-upload-progress-left`, `sf-upload-progress-mark`, `sf-upload-progress-name`, `sf-upload-progress-repeat`, `sf-upload-progress-text`, `sf-upload-progress-top` |
| 修饰类 | `sf-upload-progress--done`, `sf-upload-progress--error`, `sf-upload-progress--process`, `sf-upload-progress--ready` |
| 尺寸 | `sf-upload-progress--size-1`, `sf-upload-progress--size-1/2`, `sf-upload-progress--size-2` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-file-upload`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-file-upload-background-color` | 在空闲状态下填充区域；在悬停、聚焦、拖动其上及关闭状态时保持。 | `var(--sf-transparent)` |
| `--sf-file-upload-border-color` | 静息状态下的区域边界。 | `var(--sf-outline)` |
| `--sf-file-upload-radius` | 区域角的圆角处理；个别角的钩状效果仍然更重要。 | `var(--sf-radius--surface)` |
| `--sf-file-upload-link-color` | 打开文件对话框时，文字的颜色。 | `var(--sf-primary)` |
| `--sf-file-upload-text-color` | 链接后文字的颜色。 | `var(--sf-on-surface-variant)` |
| `--sf-file-upload-dragged-over-background-color` | 在持有文件期间填充该区域。 | `var(--sf-primary-state-select)` |
| `--sf-file-upload-dragged-over-border-color` | 该区域的边界，只要在其上持有文件。 | `var(--sf-primary-outline)` |

```css
.sf-file-upload {
  --sf-file-upload-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类设置、由组件各部分读取。变量名称和结构可能随版本变化，项目不应直接赋值。默认值来自区块的基础规则（`.sf-file-upload`、`.sf-upload-progress`），没有默认值的变量只由修饰类设置。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-file-upload--background-color` | `var(--sf-file-upload-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-file-upload--border-color` | `var(--sf-file-upload-border-color, var(--sf-outline))` | `border-color` |
| `--sf-file-upload--gap` | 未指定，由修饰类设置，例如 `.sf-file-upload--size-1`：`var(--sf-space-1/3)` | `gap` |
| `--sf-file-upload--padding-bottom` | 未指定，由修饰类设置，例如 `.sf-file-upload--size-1`：`var(--sf-space-1)` | `padding-bottom` |
| `--sf-file-upload--padding-inline-end` | 未指定，由修饰类设置，例如 `.sf-file-upload--size-1`：`var(--sf-space-3)` | `padding-inline-end` |
| `--sf-file-upload--padding-inline-start` | 未指定，由修饰类设置，例如 `.sf-file-upload--size-1`：`var(--sf-space-3)` | `padding-inline-start` |
| `--sf-file-upload--padding-top` | 未指定，由修饰类设置，例如 `.sf-file-upload--size-1`：`var(--sf-space-1)` | `padding-top` |
| `--sf-file-upload-block--background-color` | 未指定，由修饰类设置，例如 `.sf-file-upload .sf-file-upload-block`：`transparent` | `background-color` |
| `--sf-file-upload-block--gap` | 未指定，由修饰类设置，例如 `.sf-file-upload .sf-file-upload-block`：`var(--sf-space-1/4)` | `gap` |
| `--sf-file-upload-block-text--color` | 未指定，由修饰类设置，例如 `.sf-file-upload .sf-file-upload-block-text`：`var(--sf-file-upload-text-color, var(--sf-on-surface-variant))` | `color` |
| `--sf-file-upload-block-text--font-family` | 未指定，由修饰类设置，例如 `.sf-file-upload .sf-file-upload-block-text`：`var(--sf-text--family)` | `font-family` |
| `--sf-file-upload-block-text--font-size` | 未指定，由修饰类设置，例如 `.sf-file-upload--size-1 .sf-file-upload-block-text`：`var(--sf-text-size-1)` | `font-size` |
| `--sf-file-upload-block-text--font-weight` | 未指定，由修饰类设置，例如 `.sf-file-upload .sf-file-upload-block-text`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-upload-block-text--line-height` | 未指定，由修饰类设置，例如 `.sf-file-upload--size-1 .sf-file-upload-block-text`：`var(--sf-text-height-1)` | `line-height` |
| `--sf-file-upload-bottom--background-color` | 未指定，由修饰类设置，例如 `.sf-file-upload .sf-file-upload-bottom`：`transparent` | `background-color` |
| `--sf-file-upload-bottom--gap` | 未指定，由修饰类设置，例如 `.sf-file-upload .sf-file-upload-bottom`：`var(--sf-space-1/4)` | `gap` |
| `--sf-file-upload-label--font-size` | 未指定，由修饰类设置，例如 `.sf-file-upload-label--size-1/3`：`var(--sf-text-size-1/3)` | `font-size` |
| `--sf-file-upload-label--line-height` | 未指定，由修饰类设置，例如 `.sf-file-upload-label--size-1/3`：`var(--sf-text-height-1/3)` | `line-height`, `height`, `block-size` |
| `--sf-file-upload-link--color` | 未指定，由修饰类设置，例如 `.sf-file-upload .sf-file-upload-link`：`var(--sf-file-upload-link-color, var(--sf-primary))` | `color` |
| `--sf-file-upload-link--font-family` | 未指定，由修饰类设置，例如 `.sf-file-upload .sf-file-upload-link`：`var(--sf-text--family)` | `font-family` |
| `--sf-file-upload-link--font-size` | 未指定，由修饰类设置，例如 `.sf-file-upload--size-1 .sf-file-upload-link`：`var(--sf-text-size-1)` | `font-size` |
| `--sf-file-upload-link--font-weight` | 未指定，由修饰类设置，例如 `.sf-file-upload .sf-file-upload-link`：`var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-file-upload-link--line-height` | 未指定，由修饰类设置，例如 `.sf-file-upload--size-1 .sf-file-upload-link`：`var(--sf-text-height-1)` | `line-height` |
| `--sf-file-upload-link--margin-bottom` | 未指定，由修饰类设置，例如 `.sf-file-upload .sf-file-upload-link`：`var(--sf-text--margin)` | `margin-bottom` |
| `--sf-file-upload-message--color` | 未指定，由修饰类设置，例如 `.sf-file-upload-message`：`var(--sf-error)` | `color` |
| `--sf-file-upload-message--font-size` | 未指定，由修饰类设置，例如 `.sf-file-upload-message`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-file-upload-message--line-height` | 未指定，由修饰类设置，例如 `.sf-file-upload-message`：`var(--sf-text-height-1/2)` | `line-height` |
| `--sf-file-upload-text--color` | 未指定，由修饰类设置，例如 `.sf-file-upload .sf-file-upload-text`：`var(--sf-on-surface-variant)` | `color` |
| `--sf-file-upload-text--font-family` | 未指定，由修饰类设置，例如 `.sf-file-upload .sf-file-upload-text`：`var(--sf-text--family)` | `font-family` |
| `--sf-file-upload-text--font-size` | 未指定，由修饰类设置，例如 `.sf-file-upload--size-1 .sf-file-upload-text`：`var(--sf-text-size-1)` | `font-size` |
| `--sf-file-upload-text--font-weight` | 未指定，由修饰类设置，例如 `.sf-file-upload .sf-file-upload-text`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-upload-text--line-height` | 未指定，由修饰类设置，例如 `.sf-file-upload--size-1 .sf-file-upload-text`：`var(--sf-text-height-1)` | `line-height` |
| `--sf-upload-progress--gap` | 未指定，由修饰类设置，例如 `.sf-upload-progress--size-1`：`var(--sf-space-1/2)` | `gap`, `--sf-upload-progress-top--gap` |
| `--sf-upload-progress-content--background-color` | 未指定，由修饰类设置，例如 `.sf-upload-progress .sf-upload-progress-content`：`transparent` | `background-color` |
| `--sf-upload-progress-content--gap` | 未指定，由修饰类设置，例如 `.sf-upload-progress--size-1 .sf-upload-progress-content`：`var(--sf-space-1/4)` | `gap` |
| `--sf-upload-progress-left--background-color` | 未指定，由修饰类设置，例如 `.sf-upload-progress .sf-upload-progress-left`：`transparent` | `background-color` |
| `--sf-upload-progress-name--color` | 未指定，由修饰类设置，例如 `.sf-upload-progress .sf-upload-progress-name`：`var(--sf-on-surface)` | `color` |
| `--sf-upload-progress-name--font-family` | 未指定，由修饰类设置，例如 `.sf-upload-progress .sf-upload-progress-name`：`var(--sf-text--family)` | `font-family` |
| `--sf-upload-progress-name--font-size` | 未指定，由修饰类设置，例如 `.sf-upload-progress--size-1 .sf-upload-progress-name`：`var(--sf-text-size-1)` | `font-size` |
| `--sf-upload-progress-name--font-weight` | 未指定，由修饰类设置，例如 `.sf-upload-progress .sf-upload-progress-name`：`var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-upload-progress-name--line-height` | 未指定，由修饰类设置，例如 `.sf-upload-progress--size-1 .sf-upload-progress-name`：`var(--sf-text-height-1)` | `line-height` |
| `--sf-upload-progress-repeat--color` | 未指定，由修饰类设置，例如 `.sf-upload-progress--error .sf-upload-progress-repeat`：`var(--sf-on-surface)` | `color` |
| `--sf-upload-progress-repeat--font-family` | 未指定，由修饰类设置，例如 `.sf-upload-progress--error .sf-upload-progress-repeat`：`var(--sf-text--family)` | `font-family` |
| `--sf-upload-progress-repeat--font-size` | 未指定，由修饰类设置，例如 `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-upload-progress-repeat--font-weight` | 未指定，由修饰类设置，例如 `.sf-upload-progress--error .sf-upload-progress-repeat`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-upload-progress-repeat--inset` | 未指定，由修饰类设置，例如 `.sf-upload-progress .sf-upload-progress-repeat`：`max(var(--sf-upload-progress-repeat--padding-inline), var(--sf-focus--width))` | `max-width`, `max-inline-size`, `margin-left`, `margin-right`, `margin-inline`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-upload-progress-repeat--line-height` | 未指定，由修饰类设置，例如 `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`：`var(--sf-text-height-1/2)` | `line-height` |
| `--sf-upload-progress-repeat--padding-block` | 未指定，由修饰类设置，例如 `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`：`var(--sf-ui-1--space-y-tightness-default)` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-upload-progress-repeat--padding-inline` | 未指定，由修饰类设置，例如 `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`：`var(--sf-ui-1--space-x)` | `--sf-upload-progress-repeat--inset` |
| `--sf-upload-progress-repeat--radius` | 未指定，由修饰类设置，例如 `.sf-upload-progress .sf-upload-progress-repeat`：`var(--sf-radius--ui)` | `border-radius` |
| `--sf-upload-progress-text--color` | 未指定，由修饰类设置，例如 `.sf-upload-progress--ready .sf-upload-progress-text`：`var(--sf-on-surface-variant)` | `color` |
| `--sf-upload-progress-text--font-family` | 未指定，由修饰类设置，例如 `.sf-upload-progress .sf-upload-progress-text`：`var(--sf-text--family)` | `font-family` |
| `--sf-upload-progress-text--font-size` | 未指定，由修饰类设置，例如 `.sf-upload-progress.sf-upload-progress--size-1 .sf-upload-progress-text`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-upload-progress-text--font-weight` | 未指定，由修饰类设置，例如 `.sf-upload-progress .sf-upload-progress-text`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-upload-progress-text--line-height` | 未指定，由修饰类设置，例如 `.sf-upload-progress.sf-upload-progress--size-1 .sf-upload-progress-text`：`var(--sf-text-height-1/2)` | `line-height` |
| `--sf-upload-progress-top--background-color` | 未指定，由修饰类设置，例如 `.sf-upload-progress .sf-upload-progress-top`：`transparent` | `background-color` |
| `--sf-upload-progress-top--gap` | 未指定，由修饰类设置，例如 `.sf-upload-progress.sf-upload-progress--process.sf-upload-progress--size-1/2 .sf-upload-progress-top`：`var(--sf-space-1/3)` | `gap` |

## 另请参阅

- [进度条](/zh-hans/components/feedback/progress-bar/)
- [文件上传为智能组件](/zh-hans/smart/forms/file-upload/)
