---
title: "通知"
description: "使用 SF.notify 和 SF.notifications 在共享通知区域显示消息，并设置状态、标题、操作与显示时长。"
---

# 通知

调用 `SF.notify` 可告知用户操作结果，例如保存成功、消息已发送或操作失败。所有组件共用视口边缘的通知区域，消息依次排队显示，不会重叠。使用 `SF.notifications` 可以配置该区域并读取消息历史。

## 用法

```js
const handle = SF.notify({status: 'success', title: '已保存', text: '所有人都可以看到这些更改。'});
SF.notify('链接已复制');      // 包含通知正文的字符串
handle.close();

SF.notifications.configure({placement: 'top-end', max: 3});
SF.notifications.history();          // 最近 50 条消息，按从新到旧排序
```

| 参数 | 行为 |
|:---|:---|
| `status` | 可选值为 `neutral`（默认）、`info`、`success`、`warning` 和 `error`。未知值会回退至 `neutral`。 |
| `title`, `text` | 通知的标题和正文。至少提供一项。 |
| `action` | 添加一个由 `{label, onSelect(record)}` 描述的按钮。选择它后会关闭通知。 |
| `actions` | 通过数组 `[{label, onSelect}, …]` 添加两个按钮。 |
| `duration` | 通知的显示时长，以毫秒为单位。设为 `0` 时一直显示，直到手动关闭。默认显示五秒，警告和错误则默认一直显示。 |
| `icon` | 替换状态图标。 |
| `key` | 相同键的消息共用一条通知，重复出现时计数加一。如果没有键，则按状态、标题和正文分组。 |
| `source` | 标识通知的来源，保存在历史记录中。 |
| `silent` | 设为 `true` 时只记录消息并派发事件，不在屏幕上显示。 |

`SF.notify` 返回 `{id, close()}`。使用 `SF.notifications.configure({placement, max})` 可选择显示位置（`top-start`、`top-end`、`bottom-start` 或默认的 `bottom-end`）和最多同时显示的消息数（默认四条）。用 `close(id)` 关闭消息，用 `history()` 读取包含 `{id, status, title, text, source, time}` 的记录。

## 可用时机

核心脚本 `core.js` 执行后即可调用。首次调用时加载通知组件。

## 示例

三个按钮分别触发三种状态的通知，第三条还包含可执行的操作。日志记录每条消息显示前派发的 `sf-notification` 事件，以及用户选择操作的结果。

:::example {id="guide/functions/notify" label="通知" preview=sandbox log_console=true}
:::

## 特殊情况

- 如果既没有标题也没有正文，`SF.notify` 返回 `null`，在控制台输出警告，页面不显示通知。
- 显示前，文档会收到 `sf-notification` 事件，其 `detail` 包含通知记录。通知中心可保存记录并调用 `preventDefault()`，此时历史记录会保留，但通知不会显示。
- 屏幕阅读器会立即播报错误，其他状态则等待合适的间隙播报。
- 指针停在通知上或键盘焦点位于通知内时，计时器暂停。

## 另请参阅

- [消息提示](/zh-hans/components/feedback/toast/#页面通知页)介绍消息的外观和选项。
- [窗口与面板](/zh-hans/guide/smart-components/layers/)介绍通知区域如何保持在对话框上方。
