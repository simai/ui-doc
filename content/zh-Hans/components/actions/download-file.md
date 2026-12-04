---
title: "文件下载"
description: "显示下载文件：图标、名称和大小，位于单行可点击区域。"
profile: reference
---

# 文件下载

:badge[sf-download-file]{variant=outline scheme=on-surface size=1/2} :badge[1.7.3]{variant=outline scheme=on-surface size=1/2}

组件以单独操作的形式呈现文件链接：包含下载图标、文件名和大小，位于同一行。适用于附件、报告和读者自行保存的文档。

## 示例

:::example {id="components/download-file/overview" label="文件链接"}
:::

## 标记结构

上方示例展示了最简标记。各部分嵌套关系为：`a.sf-download-file` → `sf-download-file__body` → `sf-download-file__main`，并带有图标 `sf-download-file__icon` 和文本 `sf-download-file__text`。文本中包含名称 `sf-download-file__name` 以及一条类型为 `sf-download-file__type`、尺寸为 `sf-download-file__size` 的行 `sf-download-file__meta`。

- 类型和尺寸在 `sf-download-file__meta` 中肉眼可见，但对屏幕阅读器来说是隐藏的（`aria-hidden="true"`）。对屏幕阅读器而言，它们会以 `sf-download-file__said` 中的词语出现在名称内：“PDF，2.4 兆字节”。
- 生成的文件为链接 `<a>` 与当前文件 `href`。属性 `download` 指定保存文件的名称。
- 如果地址尚不存在且应用正在准备文件，请使用 `<button type="button">`：脚本会发送事件，应用自身将启动准备流程（参见「JavaScript」）。当地址已存在时，不要将链接替换为按钮。
- 请直接提供大小。如果 `sf-download-file__size` 为空，脚本将通过 `HEAD` 请求 `content-length` 按 `href`；对于外部域名，这取决于其 CORS 设置。
- 装饰图标：`aria-hidden="true"`。
- 最简单的方法不是手动编写字符串，而是由类 `DownloadFile`（参见「JavaScript」）来组装：它会自动为播音员拼接所有部分和词语。

## 变体

### 尺寸

尺寸 `1/3`、`1/2`、`1`、`2` 和 `3` 一致地调整了缩进、文本、间距和图标。每个尺寸与相同尺寸按钮的高度一致：在大屏幕上为 28、32、40、48 和 56 px。不使用尺寸类时，组件将采用阶梯 `1`。根据周围文本选择尺寸：在密集的附件列表中使用 `1/2`，在文档卡片中使用 `1` 或 `2`。

:::example {id="components/download-file/sizes" label="下载行的尺寸"}
:::

### 宽度

下载行的宽度与文本一致，但不会超过容器宽度。`sf-download-file--full-width` 会将其拉伸至容器的全宽。文件名不会被截断：它会按空格进行换行，而文件类型和大小会在名称空间不足时移至文件名下方。在手机上，它们始终位于文件名下方。

:::example {id="components/download-file/width" label="行宽"}
:::

进度环文件的准备，重复按钮出现错误，且文件已位于按钮旁为参见 [智能组件](/zh-hans/smart/actions/download-file/)。

## 状态

悬停和点击组件会自动显示：背景和边框会改变颜色。

### 禁用

带有原生 `disabled` 的按钮，而链接则无 `href`，并带有类 `disabled` 和 `aria-disabled="true"`：文本为灰色，点击无反应。状态应在脚本加载前的标记中正确设置，因此请勿为不可访问的链接保留有效的 `href`。

:::example {id="components/download-file/disabled" label="禁用"}
:::

### 焦点

按 Tab 键切换时，行会获得聚焦环，依据 `:focus-visible`。示例中聚焦由类 `focus-visible` 表示，该类在 CSS 中与 `:focus-visible` 一同被读取。

:::example {id="components/download-file/state-focus" label="下载行处于焦点状态"}
:::

## 无障碍

- 无障碍名称为文件的可见名称；如果太短，请添加 `aria-label` 并附上名称和格式，例如「下载报告，PDF，2.4 MB」。
- 链接和按钮保持原生元素：链接通过按 Enter 键触发，按钮通过按 Enter 和空格键触发。
- 禁用的链接若没有 `href`，就不会进入 Tab 顺序。请在旁边用可见文字说明无法下载文件的原因。
- 当应用程序通过按钮准备文件时，请在状态区域报告进度和结果（`role="status"`）。
- 文本对齐应遵循书写方向。

## JavaScript

脚本连接页面加载时存在的 `.sf-download-file` 元素。之后添加的标记由 `SF.DownloadFile.bind(element)` 连接；`SF.DownloadFile.unbind(element)` 会禁用该行，而 `SF.DownloadFile.initAll(root)` 会连接 `root` 内部的所有行（默认为整个文档）。当点击行时，会触发一个冒泡事件 `sf-download-file:click` 并携带 `detail`：

| 字段 | 值 |
| :--- | :--- |
| `href` | 文件地址或空字符串 |
| `fileName` | 属性 `download`，然后 `data-file-name`，然后文本名称 |
| `download` | 有没有属性 `download` 或 `data-download="true"` |

链接触发事件时仍会正常跳转。如果按钮的 `href` 属性中有地址，脚本会启动下载。如果没有地址，按钮只派发事件，文件由应用准备。禁用的条目不会派发事件。

:::example {id="components/download-file/action" label="由应用生成文件的下载按钮"}
:::

```js
document.addEventListener('sf-download-file:click', (event) => {
  console.log('请求的文件', event.detail.fileName);
});
```

组件注册类 `DownloadFile`，用于收集参数构成的字符串：`fileName`，`fileSize`，`fileType`（用于眼睛和播音员的类型：`PDF`），`href`，`download`，`disabled`，`size`，`icon`，`target` 和 `fullWidth`（全宽字符串）。根据地址创建链接，若无地址或处于不可用状态则创建按钮。`SF.Loader` 在事件 `sf-loader-init` 发生于 `window` 时出现；`SF.Loader.ready('DownloadFile', callback)` 在类注册时传递该类。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('DownloadFile', (DownloadFile) => {
  const file = new DownloadFile({
    param: {fileName: '第三季度报告.pdf', fileType: 'PDF', fileSize: '2.4 MB', href: '/files/report-q3.pdf', download: true},
  });
  document.querySelector('#attachments').append(file.render());
}));
```

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-download-file` |
| 组成部分 | `sf-download-file__body`, `sf-download-file__end`, `sf-download-file__icon`, `sf-download-file__line`, `sf-download-file__live`, `sf-download-file__main`, `sf-download-file__meta`, `sf-download-file__name`, `sf-download-file__reason`, `sf-download-file__ring`, `sf-download-file__said`, `sf-download-file__size`, `sf-download-file__spinner`, `sf-download-file__stack`, `sf-download-file__stack--full-width`, `sf-download-file__status`, `sf-download-file__tab`, `sf-download-file__tab-words`, `sf-download-file__text`, `sf-download-file__tip`, `sf-download-file__type` |
| 修饰类 | `sf-download-file--error`, `sf-download-file--full-width`, `sf-download-file--narrow`, `sf-download-file--offer`, `sf-download-file--preparing`, `sf-download-file--ready`, `sf-download-file--retry-icon` |
| 尺寸 | `sf-download-file--size-1/2`, `sf-download-file--size-1/3`, `sf-download-file--size-2`, `sf-download-file--size-3` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

准备状态和错误状态（`--preparing`，`--offer`，`--ready`，`--error`，`--retry-icon`，`--narrow` 和 部分 `__ring`，`__spinner`，`__stack`，`__status`，`__reason`，`__tip`，`__live`，`__end`）由 [智能组件](/zh-hans/smart/actions/download-file/) 绘制并自动设置；无需手动编写。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-download-file`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-file-download-background-color` | 卡片在空闲状态下的填充；在悬停、点击及不可用状态下的行为各不相同。 | `transparent` |
| `--sf-file-download-border-color` | 卡片在空闲状态下的边框；在悬停和不可用状态下具有不同的边框。 | `var(--sf-outline-variant)` |
| `--sf-file-download-radius` | 卡片角的圆角。 | `var(--sf-radius--ui)` |
| `--sf-file-download-padding` | 内容与卡片边框的间距：等于高度方向的步长减去按钮侧边栏的宽度，因此卡片的高度与按钮高度相同。 | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)) calc(var(--sf-ui-1--space-x) - var(--sf-px))`；取决于尺寸。 |
| `--sf-file-download-gap` | 图标与文件名之间、文件名与大小之间：同按钮标签的边距。 | `var(--sf-ui-1--text-space-x)`；取决于尺寸。 |
| `--sf-file-download-icon-size` | 下载图标大小：与按钮图标相同大小（文本高度）。 | `var(--sf-text-height-1)`；取决于尺寸。 |
| `--sf-file-download-icon-color` | 下载图标颜色；在不可用状态时使用该属性。 | `var(--sf-primary)` |

```css
.sf-download-file {
  --sf-file-download-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-download-file`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-download-file--accent` | `var(--sf-primary)` | `color` |
| `--sf-download-file--background-color` | `var(--sf-file-download-background-color, var(--sf-download-file-background-color, transparent))` | `background-color` |
| `--sf-download-file--border-color` | `var(--sf-file-download-border-color, var(--sf-download-file-border-color, var(--sf-outline-variant)))` | `border-color` |
| `--sf-download-file--border-width` | `var(--sf-px)` | `padding` |
| `--sf-download-file--end-inset` | `var(--sf-ui-1--space-y-tightness-low)` | `margin-top`, `margin-bottom`, `margin-block`, `margin-inline-start` |
| `--sf-download-file--error-gap` | `var(--sf-space-1/2)` | `grid-column-gap`, `-moz-column-gap`, `column-gap` |
| `--sf-download-file--error-padding` | `var(--sf-space-1/2)` | `padding` |
| `--sf-download-file--gap` | `var(--sf-ui-1--text-space-x)` | `gap`, `margin-inline-start` |
| `--sf-download-file--icon-size` | `var(--sf-text-height-1)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size`, `--sf-progress-ring--step-size`, `font-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `margin-inline-start` |
| `--sf-download-file--note-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-download-file--note-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-download-file--padding-block` | `var(--sf-ui-1--space-y-tightness-default)` | `padding`, `margin-inline-start` |
| `--sf-download-file--padding-inline` | `var(--sf-ui-1--space-x)` | `padding`, `margin-inline-start` |
| `--sf-download-file--text-height` | `var(--sf-text-height-1)` | `line-height`, `--sf-download-file--icon-size` |
| `--sf-download-file--text-size` | `var(--sf-text-size-1)` | `font-size` |

## 另请参阅

- [查看文件](/zh-hans/components/content/file-preview/)
- [文件下载为智能组件](/zh-hans/smart/actions/download-file/)
