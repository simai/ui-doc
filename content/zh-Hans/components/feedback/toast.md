---
title: "轻提示"
description: "简要通知操作结果，不阻塞工作。"
profile: reference
---

# 轻提示

:badge[sf-toast]{variant=outline scheme=on-surface size=1/2} :badge[1.9.1]{variant=outline scheme=on-surface size=1/2}

弹出消息短促地在界面上告知操作结果，且不会阻塞后续工作。对于页面内持续显示的文本内容，请使用 [通知](/zh-hans/components/feedback/alerts/)，对于需要强制确认的选择，请使用 [模态窗口](/zh-hans/components/overlays-media/modal/)。

## 示例

:::example {id="components/toast/basic" label="成功通知"}
:::

## 标记结构

上方示例展示了最小的布局。各部分嵌套关系如下：`sf-toast` → 图标 `sf-icon` 和 `sf-toast-container` → `sf-toast-wrap` → `sf-toast-text` 和 `sf-toast-supporting-text`；操作按钮位于 `sf-toast-bottom`（在 `sf-toast-wrap` 之后），关闭按钮是该区块的最后一个后代。

- 在 `sf-toast` 块中——一个状态类。
- `sf-toast-text`为消息标题，`sf-toast-supporting-text`为说明。仅需标题。
- 图标可选；它具有装饰性，并采用状态的颜色。
- 操作按钮——一个灰调的 `sf-button--tonal sf-button--on-surface` 尺寸的 `1`，低高度 `sf-button--height-low`，位于 `sf-toast-bottom`。当消息宽度大于 24rem 时，单个操作位于文本行内；在更窄的布局或有两个操作时，操作置于文本下方。`sf-toast--actions-under` 在任何宽度下均将操作置于文本下方。
- 关闭按钮为`sf-icon-button--close` 尺寸 `1`，低高度 `sf-icon-button--height-low`，带有十字标 `sf-close--size-1`，由组件脚本负责生成。
- 该组件负责单条消息。屏幕上的位置、消息的显示顺序及同时可见消息的数量由应用容器设定。

## 变体

### 状态类型

`sf-toast--neutral`、`sf-toast--info`、`sf-toast--success` · [参考](#类名)

状态定义了填充色、边框、文本和图标的颜色：`sf-toast--neutral`, `sf-toast--info`, `sf-toast--success`, `sf-toast--warning`, `sf-toast--error`为框架的通用状态词典。请根据消息的语义选择状态，而不是根据期望的颜色。

:::example {id="components/toast/overview" label="消息状态"}
:::

### 生命周期

没有 `data-duration` 属性时，消息将保持显示，直到被手动关闭。`data-duration` 指定以毫秒为单位的自动关闭时间；在消息内部的指针或焦点处于活动状态时，计时将暂停。警告和错误消息本身永远不会自动消失，即使设置了 `data-duration`：必须由用户手动关闭。带有操作的消息也应保持持续显示——人们很容易来不及阅读。

:::example {id="components/toast/lifetime" label="生命周期"}
:::

## 无障碍

- 为动态出现的消息，设置 `role="status"` 用于普通结果，设置 `role="alert"` 用于紧急错误；对于页面首次加载时已存在的消息，无需设置动态角色。
- 含义传递文本；颜色和图标仅作辅助。
- 关闭按钮需要一个无障碍名称：`aria-label="关闭消息"`。
- 不要将必需的步骤或信息放入临时消息中，否则将无法继续。
- 如果在关闭时焦点位于消息内部，应用程序会将其转移到下一个有意义的元素：组件会删除包含焦点的块。

## JavaScript

组件脚本在页面加载时查找 `.sf-toast` 块，以及在后续添加的标记中，并处理其中的点击事件：

| 按钮的属性 | 发生了什么 |
| :--- | :--- |
| `data-action="值"` | 在区块上出现事件 `sf-toast-action`；消息保持不变 |
| `data-close` | 在区块上出现事件 `sf-toast-close`，然后区块被删除 |

两个事件都会触发。`sf-toast-action` 在 `detail` 中包含字段 `action`（属性值），`toast` 和 `trigger`；`sf-toast-close`为`toast` 和 `trigger`（在时间关闭时，`trigger` 等于 `null`）。不可用的事件按钮（`disabled` 或 `aria-disabled="true"`）不会触发。在删除块时，块会获得类 `closing` 并平滑消失；在系统设置中若启用了运动减小，则块会立即被删除。该操作由应用程序执行。

:::example {id="components/toast/actions" label="带“撤销”操作的消息"}
:::

功能 `SF.Toast`:

| 函数 | 行为 |
| :--- | :--- |
| `SF.Toast.show(target, options)` | 收集消息并将其添加到 `target`（元素或选择器）末尾；返回块 |
| `SF.Toast.create(options)` | 收集消息并返回块，不将其添加到页面 |
| `SF.Toast.dismiss(toast)` | 同样关闭消息，如同按钮 `data-close` |

```js
SF.Toast.show('#toasts', {
  status: 'success',
  title: '链接已复制',
  duration: 5000,
  role: 'status',
  closeLabel: '关闭消息',
});
```

参数：`status`, `icon`（图标名称），`title`, `supportingText`, `actionText` 和 `action`（操作按钮及其值），`actions`（最多两个按钮：列表 `{text, action}`），`link`（一个简单的跳转操作 `{text, href, target}`，操作按钮为动作位置的链接；与之配合 `actions` 不生效），`actionsLayout`（`auto` 或 `under`），`closable`（默认值为 `true`），`closeLabel`, `duration`（在警告和错误情况下不生效），`role`（`status` 或 `alert`）。`status` 接收通用状态值：`neutral`, `info`, `success`, `warning` 和 `error`；未知值将收集中性消息。该组件还注册了类 `Toast`，具有相同的参数：`SF.Loader.ready('Toast', callback)` 在事件 `sf-loader-init` 后传递之。

### 页面通知页

应通过 `SF.notify` 显示并消失的消息，不应直接置于组件旁边，而应提升至通知区域。页面只有一个通知区域，所有消息都将进入该区域。

### 页面通知示例

:::example {id="components/toast/notify" label="成功和错误页面的通知"}
:::

### 通知参数

```js
const handle = SF.notify({
  status: 'success',         // neutral, info, success, warning, error
  title: '充值完成',
  text: '款项将在一分钟内到账.',
  action: {label: '打开', onSelect: (record) => {}}, // 或者 actions: 直到两个这样的
  duration: 5000,            // 0 — 直到关闭; 无参数 — 5 秒; warning 和 error — 始终直到关闭
  source: 'billing',         // 是谁发了消息
  key: 'topup:42',           // 具有一个密钥的消息被视为一条
});
handle.close();
```

- 该区域位于页面顶部的窗口边缘，默认位于行尾底部。它位于打开的模态框之上，因此可以显示错误信息而无需关闭窗口。`SF.notifications.configure({placement: 'top-end', max: 4})` 将其移动到另一个角落（`top-start`，`top-end`，`bottom-start`，`bottom-end`），并设置一次性显示的消息数量。
- 消息堆叠显示：新消息位于最前，前两个旧消息则从其后露出，每个稍窄一些。鼠标悬停、聚焦或触摸可展开此堆叠为列表，展开期间计时器将暂停。按 Escape 可关闭当前聚焦的消息，并将焦点移至下一个。无堆叠的列表——为设置 `SF.notifications.configure({layout: 'list'})`。同一时刻队列中最多仅能有四个消息，其余将等待。相同键位（或相同状态、标题和文本）的消息不会重复添加，而是递增计数器 `×2`。
- 没有 `duration` 消息会持续五秒。警告和错误不会自动消失，即使有 `duration`。只要消息上存在指针或焦点，计时器就会停止。
- `action` 或 `actions`为最多两个按钮 `{label, onSelect}`。对 `href`（`{label: '打开订单', href: '/orders/42'}`）的一次操作为轻松的跳转：动作处直接使用按钮链接。
- 错误立即抛出（`role="alert"`），其他状态则礼貌地（`role="status"`）提示。
- 在显示每条消息前，该消息将在文档中以事件 `sf-notification` 声明，参数为 `detail`：`id`, `status`, `title`, `text`, `source`, `time`。通知中心会将该事件记录在该处；取消事件（`preventDefault()`）会保留记录，但不显示消息。`SF.notifications.history()` 会返回页面最近的五十条记录。

消息组件在首次调用时加载 `SF.notify`。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-toast` |
| 组成部分 | `sf-toast-bottom`, `sf-toast-container`, `sf-toast-supporting-text`, `sf-toast-text`, `sf-toast-wrap` |
| 修饰类 | `sf-toast--actions-under`, `sf-toast--error`, `sf-toast--info`, `sf-toast--neutral`, `sf-toast--success`, `sf-toast--warning` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-toast`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-toast-background-color` | 通知表面悬停状态的底层。其由状态类（`sf-toast--neutral`，`sf-toast--info` 等）定义；若无状态则无底层，该变量不生效。 | `var(--sf-surface-container)`；取决于状态。 |
| `--sf-toast-color` | 标题和说明文本的颜色。 | `var(--sf-on-surface)`；取决于状态。 |
| `--sf-toast-border-color` | 边框颜色。 | `var(--sf-outline-variant)` |
| `--sf-toast-border-width` | 所有边的边框宽度。 | `var(--sf-px)` |
| `--sf-toast-radius` | 圆角半径。 | `var(--sf-radius--surface)` |
| `--sf-toast-padding-inline` | 沿行轴内容前后的间距。 | `calc(var(--sf-space-1) - var(--sf-toast-border-width, var(--sf-px)))` |
| `--sf-toast-padding-block` | 内容上下边距：第一行位于控件低元素的边框内。 | `var(--sf-space-1/2)` |
| `--sf-toast-gap` | 图标、文本与关闭按钮之间的间距。 | `var(--sf-space-1/2)` |

```css
.sf-toast {
  --sf-toast-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-toast`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-toast--background-color` | 未指定，由修饰类设置，例如 `:is(.sf-toast--neutral, .sf-toast--default)`：`var(--sf-toast-background-color, var(--sf-surface-container))` | `background-image` |
| `--sf-toast--content-color` | 未指定，由修饰类设置，例如 `:is(.sf-toast--neutral, .sf-toast--default)`：`var(--sf-toast-color, var(--sf-on-surface))` | `--sf-close-icon--background-color`, `color`, `--sf-button-close--ink` |
| `--sf-toast--lead` | `var(--sf-ui-1--space-y-tightness-low)` | `margin-top`, `margin-block-start`, `margin-inline-end`, `padding-top`, `padding-bottom`, `padding-block`, `padding-block-end` |
| `--sf-toast-bottom--background-color` | 未指定，由修饰类设置，例如 `.sf-toast .sf-toast-bottom`：`transparent` | `background-color` |
| `--sf-toast-container--background-color` | 未指定，由修饰类设置，例如 `.sf-toast .sf-toast-container`：`transparent` | `background-color` |
| `--sf-toast-container--gap` | 未指定，由修饰类设置，例如 `.sf-toast .sf-toast-container`：`var(--sf-space-1/2)` | `gap` |
| `--sf-toast-supporting-text--color` | 未指定，由修饰类设置，例如 `.sf-toast:is(.sf-toast--neutral, .sf-toast--default) .sf-toast-supporting-text`：`var(--sf-toast-color, var(--sf-on-surface))` | `color` |
| `--sf-toast-supporting-text--font-family` | 未指定，由修饰类设置，例如 `.sf-toast .sf-toast-supporting-text`：`var(--sf-text--family)` | `font-family` |
| `--sf-toast-supporting-text--font-size` | 未指定，由修饰类设置，例如 `.sf-toast .sf-toast-supporting-text`：`var(--sf-text-size-1)` | `font-size` |
| `--sf-toast-supporting-text--font-weight` | 未指定，由修饰类设置，例如 `.sf-toast .sf-toast-supporting-text`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-toast-supporting-text--line-height` | 未指定，由修饰类设置，例如 `.sf-toast .sf-toast-supporting-text`：`var(--sf-text-height-1)` | `line-height` |
| `--sf-toast-text--color` | 未指定，由修饰类设置，例如 `.sf-toast:is(.sf-toast--neutral, .sf-toast--default) .sf-toast-text`：`var(--sf-toast-color, var(--sf-on-surface))` | `color` |
| `--sf-toast-text--font-family` | 未指定，由修饰类设置，例如 `.sf-toast .sf-toast-text`：`var(--sf-text--family)` | `font-family` |
| `--sf-toast-text--font-size` | 未指定，由修饰类设置，例如 `.sf-toast .sf-toast-text`：`var(--sf-text-size-1)` | `font-size` |
| `--sf-toast-text--font-weight` | 未指定，由修饰类设置，例如 `.sf-toast .sf-toast-text`：`var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-toast-text--line-height` | 未指定，由修饰类设置，例如 `.sf-toast .sf-toast-text`：`var(--sf-text-height-1)` | `line-height` |
| `--sf-toast-wrap--background-color` | 未指定，由修饰类设置，例如 `.sf-toast .sf-toast-wrap`：`transparent` | `background-color` |
| `--sf-toast-wrap--gap` | 未指定，由修饰类设置，例如 `.sf-toast .sf-toast-wrap`：`var(--sf-0)` | `gap` |

## 另请参阅

- [通知](/zh-hans/components/feedback/alerts/)
- [弹出消息为智能组件](/zh-hans/smart/feedback/toast/)
