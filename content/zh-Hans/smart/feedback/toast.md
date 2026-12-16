---
title: "浮动通知"
description: "在界面上方短暂显示操作结果，不打断用户当前的工作。"
---

# 浮动通知

:badge[sf-toast]{variant=outline scheme=on-surface size=1/2} :badge[1.4.10]{variant=outline scheme=on-surface size=1/2}

浮动通知简短地反馈用户操作的结果，例如“更改已保存”或“文件已删除 · 撤销”。它出现在屏幕角落，可在一段时间后自行消失。

页面或分区的状态需要一直显示到问题解决时，请用[提示框](/zh-hans/smart/feedback/alert/)；要在页眉上方说明整个产品的状态，请用[通知横幅](/zh-hans/smart/feedback/alert-bar/)；用户必须做出决定才能继续时，应打开确认对话框。

[浮动通知的 CSS 类](/zh-hans/components/feedback/toast/)介绍无需 Smart 元素的用法和页面级通知区域 `SF.notify`。

## 示例

:::example {id="smart-components/toast/overview" label="结果"}
:::

## 标记

通知需要一个标题；根据用途添加补充说明、图标和操作。

```html
<sf-toast status="success" icon="check_circle" heading="更改已保存"
  supporting-text="项目成员可以使用新版本。"></sf-toast>
```

`heading` 简述操作结果，`supporting-text` 以正文字号提供说明，`icon` 指定装饰性图标。

## 变体

### 状态

`status` • 默认值 `neutral` • [参考](#属性)

`status` 使用通用状态值 `neutral`、`info`、`success`、`warning`、`error`。应根据消息含义选择状态。状态不自动添加图标，需要时用 `icon` 指定。

:::example {id="smart-components/toast/status" label="通知状态"}
:::

## 行为

### 显示时长

默认情况下，通知会一直保留到关闭。`duration` 指定显示时长（毫秒）；当指针悬停于通知上或焦点位于通知内时，计时暂停。有操作按钮的通知请省略 `duration`，留足用户完成操作的时间。

```html
<sf-toast status="success" heading="链接已复制" duration="5000" role="status"></sf-toast>
```

### 操作和关闭

`action-text`, `action`, `actions-layout`, `closable` • [参考](#属性)

`action-text` 显示操作按钮，`action` 是事件传递的操作标识符。按钮使用与通知状态相符的柔和填充。浮动通知中的操作应可安全执行，例如删除操作在对话框内确认，通知只提供“撤销”。

单个操作且通知宽度超过 20rem 时，按钮与文字同行；宽度不足时移到下方。`actions-layout="under"` 始终将按钮放到文字下方。设置第二个操作（`secondary-action-text`）时，两个按钮都会显示在文字下方。

正文中最多放一个“了解更多”帮助链接，其他操作使用按钮。

:::example {id="smart-components/toast/actions" label="操作按钮与文字同行或置于下方" log="sf-toast-action sf-toast-close" log_open=false}
:::

点击操作时发出携带 `detail.action` 的 `sf-toast-action`。关闭时发出 `sf-toast-close` 并移除元素。业务操作由应用执行。

```js
const toast = document.querySelector('sf-toast');
toast.onAction((action) => {
  if (action === 'undo') restoreFile();
});
toast.onClose(() => console.log('通知已关闭'));
```

示例中的“撤销”可在通知仍显示时将已删除的文件放回列表。

:::example {id="smart-components/toast/undo" label="撤销删除" preview=sandbox log="sf-toast-action sf-toast-close" log_console=true log_open=true}
:::

`closable="false"` 隐藏关闭按钮，此时只能通过计时器或 `close()` 方法关闭通知。

### 放置位置

通常使用 [`SF.notify`](/zh-hans/guide/functions/actions/notify/) 显示操作结果。页面只有一个共享通知区域，位于已打开的模态框之上。仅当应用需要自行管理通知位置与集合时，才需建立自己的 `<sf-toast>` 容器。

每个 Toast 只负责一条消息；由应用容器控制屏幕位置、顺序及同时显示的数量。常见做法是在角落设置固定的纵向容器：`fixed block-end-b6 inline-end-b6 z-9 flex flex-col gap-2`。通过 `append()` 插入通知；手动关闭或 `duration` 到期后通知自动移除。

示例用一个高 12rem 的框模拟屏幕。`contain: layout` 使固定定位的容器以该框为边界，因而通知出现在框的角落。实际页面无须此包装层，直接将容器定位到窗口角落即可。

:::example {id="smart-components/toast/container" label="放置位置"}
:::

上述层叠规则仅针对自定义容器。打开的模态框位于 `z-9` 之上，自定义通知会被盖住。因此，请在窗口调用 `close()` 后显示其中操作的结果。`SF.notify` 的通知区域高于模态框，窗口打开时也可直接调用。

## 无障碍

- 动态插入的消息需要实时区域。最可靠的做法像示例一样，让带 `role="status"` 的容器随页面首次加载；之后插入的通知即可播报，无须在每条消息上重复指定角色。实时区域和文字同时插入时，部分屏幕阅读器不会播报。无此容器时，普通动态通知可使用 `role="status"`，紧急错误使用 `role="alert"`。首次加载时已存在的消息无须实时区域角色。
- `close-label` 指定关闭按钮的无障碍名称。默认使用页面语言的关闭通知标签，只有需要替换文案时才传入。
- 不要将必需的步骤或不可错过的信息放入会消失的通知。虽然焦点进入或指针悬停时会暂停计时，但通知不会等待用户先到达它。
- 操作和关闭按钮均为原生按钮，按正常的 `Tab` 顺序获取焦点。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `status` | 字符串 | `neutral` | `neutral`, `info`, `success`, `warning`, `error` | 语义颜色，例如 `success` 或 `error`。兼容值 `default` 和 `primary` 分别等同于 `neutral` 和 `info`。 |
| `icon` | 字符串 | 空 | — | 装饰性图标的名称，可选。 |
| `heading` | 字符串 | 空 | — | — |
| `supporting-text` | 字符串 | 空 | — | 以正文字号显示的简短补充说明。 |
| `action-text` | 字符串 | 空 | — | 第一个可选操作的可见标签。默认提供按钮；仅此一个操作且设置了 action-href 时，按钮改用指向该地址的链接。 |
| `action` | 字符串 | `action` | — | 通过 sf-toast-action 传递的操作标识符。 |
| `action-href` | 字符串 | 空 | — | 单个导航操作（如“打开”“查看”“详情”）的目的地址。若没有第二个操作且设置了此属性，操作位置会渲染带按钮样式的 &lt;a&gt;，按链接导航，并发出 sf-toast-action。 |
| `secondary-action-text` | 字符串 | 空 | — | 第二个操作的可见标签。两个操作均渲染为按钮，位于文字下方，此时 action-href 不生效。 |
| `secondary-action` | 字符串 | `secondary` | — | 通过 sf-toast-action 传递的第二个操作的固定标识符。 |
| `actions-layout` | 字符串 | `auto` | `auto`, `under` | 操作的位置。auto 在宽度足够时与文字同行，空间不足时移至其下；under 适用于长文案，始终在下方。其他值按 auto 处理。 |
| `closable` | 布尔值 | 是 | — | 显示带有明确名称的关闭按钮。 |
| `close-label` | 字符串 | — | — | 页面语言中的关闭操作名称。留空时使用本地化默认标签，英语为“Close message”。 |
| `duration` | 数值 | `0` | 最小值为 0 | 明确指定显示时长，以毫秒计。设为 0 时保留通知直到关闭。 |
| `role` | 字符串 | 空 | 空，`status`，`alert` | 实时区域角色，仅用于动态插入的反馈。 |

#### 通用属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板的名称，`default` 为内置模板。 |
| `root-class` | 字符串 | 空 | — | 为渲染的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个 HTML 属性都有对应的驼峰式元素属性，例如 `icon-start` 对应 `iconStart`。例外是 `template`，其元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 说明 |
| :--- | :--- | :--- |
| `close()` | 对象 | 与 dismiss 相同：发送 sf-toast-close 并移除通知。 |
| `show(args?: object\|string)` | 对象 | 执行 show 操作。 |
| `setState(nextState: object)` | 对象 | 将各键以 kebab-case 写为属性。false、null、undefined 或空值会移除属性，true 会设置为空属性值，其他值转为字符串。 |
| `onAction(handler: function, options?: object\|boolean)` | 对象 | 添加 sf-toast-action 处理函数，接收 (action, detail, event)。忽略非函数值。 |
| `onClose(handler: function, options?: object\|boolean)` | 对象 | 添加 sf-toast-close 处理函数，接收 (detail, event)。忽略非函数值。 |

### 事件

事件在元素本身触发并冒泡，事件名中的动词来自[统一词汇表](/zh-hans/guide/smart-components/names/)。基类提供的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-toast-action` | `{ action: string }` | 激活可选的无障碍操作时仅发送一次。 |
| `sf-toast-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | 通过脚本请求关闭通知时，在关闭之前仅发送一次。 |
| `sf-toast-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | — |

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-toast>`，契约 `smart.toast`，版本 `1.4.10` |
| 发行版本 | Framework 版本 `ui-22467e65a6a9` |
| [可用程度](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段，后续版本可能调整。已按组件自身的使用场景编写文档并完成测试，尚未在产品中验证。 |
| 代码加载前 | 没有占位视图。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其识别为状态区域，名称由组件提供。键盘操作使用 `Tab`。 |
| 源文件 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/toast` |
| 类名规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-toast` |

## 另请参阅

- [浮动通知的 CSS 类](/zh-hans/components/feedback/toast/)：不使用 Smart 元素的静态消息。
- [提示框](/zh-hans/smart/feedback/alert/)：保留在页面正文中的消息。
- 界面配方：[结账](/zh-hans/recipes/edit/checkout/)、[删除](/zh-hans/recipes/remove/delete/)、[设置表单](/zh-hans/recipes/edit/settings-form/)。
