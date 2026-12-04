---
title: "阅读位置"
description: "通过 SF.readingPosition 在信息流、日志或对话中保留阅读位置，并检测滚动是否接近边缘。"
---

# 阅读位置

信息流、日志和对话可能在上方加载历史记录，同时在下方接收新条目。`SF.readingPosition` 让用户正在阅读的内容停在原位。如果用户本来就在底部，列表可跟随新条目；接近边缘时，还可以请求下一批数据。[信息流](/zh-hans/smart/content/list-feed/)和[列表](/zh-hans/smart/content/list/)均使用该行为。

## 用法

```js
const {create, watchEdge, scrollerOf} = SF.readingPosition;

const position = create(scroller, {onStart: () => loadEarlier()});
scroller.addEventListener('scroll', () => position.check());

position.keep(() => column.prepend(earlier));   // 在上方插入历史记录，保持当前阅读位置
const follow = position.atEnd();
column.append(entry);
if (follow) position.toEnd();                   // 仅在原本已到底部时跟随新条目
```

| 成员 | 行为 |
|:---|:---|
| `create(scroller, {nearEnd, nearStart, onStart})` | 为一个滚动区域创建控制器。`nearEnd` 是仍视为已到底部的距离，默认 96 像素。`nearStart` 是距顶部的阈值，默认 240 像素，达到该范围时调用 `onStart`。 |
| `watchEdge(sentinel, callback, {root, margin})` | 观察边缘标记，在距离进入 `margin` 指定的范围（默认 `200px`）时调用 `callback`。返回取消观察的函数。 |
| `scrollerOf(node)` | 返回最近的垂直滚动祖先；如果滚动的是页面本身，则返回 `null`。将结果作为 `root` 传入。 |
| `NEAR_END`, `NEAR_START`, `EDGE_MARGIN` | 默认值分别为 96、240 和 `'200px'`。 |

控制器的 `atEnd()` 和 `atStart()` 检查是否接近边缘。`keep(mutate)` 可在修改内容时保留可见位置。`toEnd({instant, settle, then})` 在下一帧滚动到底部，默认平滑滚动，除非设置 `instant`。滚动时调用 `check()`。用 `hold()` 和 `release()` 暂停和恢复列表起点通知。`element` 属性指向滚动区域，可以重新赋值。

## 可用时机

核心脚本 `core.js` 执行后即可调用。

## 示例

在消息列表底部添加一条新消息。如果已经向上滚动，阅读位置不会改变。在顶部插入历史记录时，当前内容仍留在原位。滚动到接近顶部时，可在日志中看到 `onStart`。

:::example {id="guide/functions/reading-position" label="阅读位置" preview=sandbox log_console=true}
:::

## 特殊情况

- 尚未渲染的列表视为已在末尾。
- `toEnd` 默认平滑滚动；用户启用 `prefers-reduced-motion: reduce` 时会立即跳转。
- 替换滚动区域后，`toEnd({settle: true})` 会暂缓 `onStart` 一帧，避免因短暂处在顶部而错误请求历史记录。
- 位于起点附近时，每次调用 `check()` 都会触发 `onStart`。调用方需自行记录是否已有请求进行中。
- 浏览器不支持 `IntersectionObserver` 时，`watchEdge` 不执行任何操作。请保留“显示更多”按钮。

## 另请参阅

- [信息流](/zh-hans/smart/content/list-feed/)提供支持增量加载的信息流。
- [列表](/zh-hans/smart/content/list/)可在更新时保留用户的阅读位置。
