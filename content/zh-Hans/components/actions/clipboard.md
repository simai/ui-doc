---
title: "复制"
description: "将元素的值或文本复制到剪贴板并报告结果。"
profile: reference
---

# 复制

:badge[sf-clipboard]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

任何按钮都可以把预设的值或另一元素的文字复制到剪贴板，例如命令、密钥或订单编号。将按钮放在读者要复制的文字旁，并保持文字可见，以便读者也能手动选中它。需要带标签和工具提示的现成组件时，请使用[复制按钮](/zh-hans/smart/actions/copy-button/)；本页介绍如何为自己的按钮添加复制功能。

## 示例

:::example {id="components/clipboard/overview" label="复制命令"}
:::

## 标记结构

上面的示例展示了最简标记：原生 `<button type="button">` 包含图标 `sf-icon`，并通过属性指定要复制的内容。任何带此属性的按钮都可以执行复制，无需添加专属类。按钮类决定其外观；未添加时，组件显示为没有背景的图标按钮 `sf-icon-button sf-icon-button--icon sf-icon-button--plain`。

- `data-sf-copy`为自身值：`data-sf-copy="DD-2048"`.
- `data-sf-copy-target`为`#id` 元素，其文本被完整复制（在 `<input>` 和 `<textarea>` 中取 `value`，在代码块中取无行号的文本）。如果两个源均指定，则复制操作将出错。
- 相同的属性也适用于 `sf-button` 和 `sf-button-icon`。
- 没有可见文本的按钮需要 `aria-label`，该内容说明了被复制的内容：“复制订单代码”。
- 消息触发 `data-success` 和 `data-error`；若没有它们，则显示「已复制」。对于屏幕阅读器，文本会输出到 `data-status="#id"` 元素中；若没有该元素，则输出到按钮之后创建的不可见状态区域。
- `data-duration` 指定图标返回初始状态的毫秒间隔：范围为 1000 到 10000， 默认值为 2000。

## 变体

### 外观

复制按钮——是普通按钮。在文本旁、代码块内以及输入框中，使用 [无背景图标按钮](/zh-hans/components/actions/icon-buttons/#无背景) `sf-icon-button--plain`：无底板，静止时图标变暗，悬停时为正常状态，点击时为默认状态。如果该按钮位于面板中的其他操作之间，请将其设计为带底板的图标按钮，或作为 [按钮](/zh-hans/components/actions/buttons/) 并附带标签：行为相同。

:::example {id="components/clipboard/appearance" label="外观"}
:::

### 尺寸

按钮的尺寸由执行复制操作的按钮类决定：对于图标按钮，尺寸为 `sf-icon-button--size-1/3`、`--size-1/2`、`--size-1`、`--size-2` 和 `--size-3`，遵循统一的高度线性规范。在文本尺寸行中，采用 `1/2` 处的按钮尺寸 `1/2`。

:::example {id="components/clipboard/sizes" label="复制按钮的尺寸"}
:::

### 位置

`sf-clipboard--overlay` · [参考](#类名)

`sf-clipboard--overlay` 将按钮紧贴带有多行文本的块的右上角；该块需要 `position: relative`（工具 `relative`）。对于单行情况——如命令、代码或链接——按钮置于文本之后的流中：第 `flex items-cross-center gap-1/2` 行，按钮位于最后。

:::example {id="components/clipboard/position" label="按钮位于块上方和行中"}
:::

## 状态

### 复制

在缓冲区记录过程中，脚本会将按钮 `aria-disabled="true"` 设置为：再次点击将不起作用。记录完成后，该属性将被移除。

此时按钮看起来不可用：图标被淡化，不会对悬停或点击作出响应，光标为默认状态。焦点仍保留在按钮上。

:::example {id="components/clipboard/state-pending" label="复制"}
:::

### 结果

成功后，图标在2秒内变为 `check`，语音礼貌地朗读来自 `data-success` 的文本（默认为“已复制”）。出错时，图标变为 `error`，按钮上方出现来自 `data-error` 的文本；若浏览器未将内容存入缓冲区，脚本会高亮源文本并提示“已选中——请按 Ctrl+C”（Mac 用户为 ⌘C）。相邻元素不会发生位移。点击示例中的按钮：第二个按钮没有源内容，因此会显示错误。

:::example {id="components/clipboard/state-result" label="成功与失败的复制"}
:::

## 无障碍

- 使用原生 `<button>`：它会获得焦点，并在按 Enter 或空格键时触发。
- 无障碍名称指定该对象为：“复制命令”，而非“复制”。
- 状态区域获取 `role="status"`、`aria-live="polite"` 和 `aria-atomic="true"`：屏幕阅读器将读出结果。
- 无标签的按钮名称在悬停和获取焦点时会显示 Framework 提示；无需使用属性 `title`。
- 复制的文本仍可见且高亮显示在页面上。
- 在高对比模式下，图标和焦点环会使用系统颜色。
- 按钮位于块的末端，并在从右向左书写时镜像显示。

## JavaScript

脚本在页面加载时连接 `data-sf-copy` 和 `data-sf-copy-target` 按钮，以及之后添加的按钮。对象 `SF.Clipboard` 提供三个功能：

- `SF.Clipboard.bind(button)`为手动启用按钮；
- `SF.Clipboard.copy(button)`为复制按钮值，如同点击时一样；
- `SF.Clipboard.unbind(button)`为关闭按钮并删除已创建的状态区域。

复制通过 `navigator.clipboard` 在受保护的页面上进行，如果不可用，则通过临时隐藏字段实现。相同记录在没有按钮的情况下由函数 `SF.copyText` 实现。

按钮会派发以下可冒泡的事件：

| 事件 | 什么时候 | `detail` |
| :--- | :--- | :--- |
| `sf:copy-success` | 值已写入缓冲区 | `method`为`native` 或 `legacy`；`text`为复制的文本 |
| `sf:copy-error` | 值未记录 | `code`为`missing_source`, `missing_target`, `ambiguous_source`, `empty_source` 或 `denied`（浏览器未允许录音） |

在示例中，页面监听两个事件，并在按钮下方显示已复制或未复制的原因。

:::example {id="components/clipboard/events" label="复制事件" preview=sandbox log="sf:copy-success sf:copy-error" log_open=true}
:::

组件注册类 `Copy`，该类从参数中整合按钮（`text`, `copy`, `done`, `error`, `label`, `size`, `type`, `scheme`）。`SF.Loader` 在事件 `sf-loader-init` 发生于 `window` 时出现；`SF.Loader.ready('Copy', callback)` 在类注册时传递该类。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Copy', (Copy) => {
  const copy = new Copy({param: {copy: 'DD-2048', label: '复制订单代码', done: '订单代码已复制'}});
  document.querySelector('#order').append(copy.render());
}));
```

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 组成部分 | `sf-clipboard-fallback`, `sf-clipboard-holder`, `sf-clipboard-name`, `sf-clipboard-result`, `sf-clipboard-status` |
| 修饰类 | `sf-clipboard--overlay` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

组件会读取由修饰类赋值的变量。下表说明外观的组成。这些变量供内部使用，名称和实现可能变化。项目应通过共用令牌调整外观；若需深度定制智能组件，请修改其模板（见[组件变量](/zh-hans/guide/components/what-is/#组件变量)）。默认值来自区块的基础规则（`.sf-clipboard`）；无默认值时仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-clipboard--box` | 未指定，由修饰类设置，例如 `.sf-clipboard--size-1/3:not(.sf-button):not(.sf-icon-button)`：`var(--sf-ui-1/3--control-height)` | `--sf-clipboard--overlay-box`, `height`, `block-size`, `min-height`, `min-block-size`, `min-width`, `min-inline-size` |
| `--sf-clipboard--icon` | 未指定，由修饰类设置，例如 `.sf-clipboard--size-1/3:not(.sf-button):not(.sf-icon-button)`：`var(--sf-text-height-1/3)` | `--sf-clipboard--overlay-glyph`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-clipboard--overlay-box` | 未指定，由修饰类设置，例如 `.sf-clipboard--overlay`：`var(--sf-clipboard--box, var(--sf-ui-1--control-height))` | `top`, `inset-block-start`, `inset-inline-end` |
| `--sf-clipboard--overlay-glyph` | 未指定，由修饰类设置，例如 `.sf-clipboard--overlay`：`var(--sf-clipboard--icon, var(--sf-text-height-1))` | `inset-inline-end` |
| `--sf-clipboard--overlay-inset` | 未指定，由修饰类设置，例如 `.sf-clipboard--overlay`：`var(--sf-clipboard-overlay-inset, var(--sf-space-2))` | `top`, `inset-block-start`, `inset-inline-end` |

## 另请参阅

- [复制按钮](/zh-hans/smart/actions/copy-button/)为智能组件：复制另一个元素的内容并通知结果
- [图标按钮](/zh-hans/components/actions/icon-buttons/)
- [代码高亮](/zh-hans/components/content/highlight/)
