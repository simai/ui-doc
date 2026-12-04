---
title: "长按"
description: "使用 SF.longPress 识别持续 500 毫秒的触摸，滚动时取消长按、抑制浏览器菜单，并忽略长按后的点击。"
---

# 长按

用户用手指按住元素 500 毫秒后，`SF.longPress` 会调用指定的函数。框架的列表、卡片和看板使用同一种手势。用法见触摸屏指南中的[长按](/zh-hans/guide/size-and-type/touch-screens/#长按)。

## 用法

```js
const watch = SF.longPress.watch(card, {
  accepts: (event) => !event.target.closest('button, a, input'),
  press: () => openMenu(card),
});

card.addEventListener('click', (event) => {
  if (watch.swallowed()) return;   // 本次松开紧接在长按之后
  openCard(card);
});

watch.stop();                      // 停止监听
```

| 成员 | 行为 |
|:---|:---|
| `ms` | `500`，默认长按时长，单位为毫秒。 |
| `watch(target, {accepts, press, ms})` | 当主触点停留在 `target` 上达 `ms` 毫秒，且 `accepts(event)` 接受了起始 `pointerdown` 事件时，调用 `press(event)`。默认情况下，`accepts` 接受所有起始目标，`ms` 为 500。返回 `{swallowed(), stop()}`。 |
| `swallowed()` | 对浏览器在一次已识别长按后发送的点击返回一次 `true`。据此可跳过元素通常的点击操作。 |
| `stop()` | 移除所有监听器。 |

## 行为

- 只有 `pointerType` 为 `touch` 的主触点才能触发长按。鼠标和触控笔均不会触发。
- 如果浏览器将触摸识别为滚动，则 `pointercancel` 会在 `press` 执行前取消手势。
- 按住期间不会打开浏览器的长按上下文菜单。
- 由 `press` 回调决定执行什么操作。在支持多选的区域中，选中该项并进入选择模式；其他区域打开该项的“⋯”菜单。请始终提供可见的替代入口，例如“选择”或“⋯”按钮。

## 可用时机

核心脚本 `core.js` 执行后即可调用，早于 `core.runtime` 的版本没有此对象。兼容旧版本时请先检查 `window.SF?.longPress`。

## 示例

在手机上打开页面，或在开发者工具中模拟触摸，然后按住卡片。日志会记录长按。轻触会打开卡片，长按后松开则不会再次打开。

:::example {id="guide/functions/long-press" label="长按卡片" preview=sandbox log_console=true}
:::

## 另请参阅

- [触摸屏](/zh-hans/guide/size-and-type/touch-screens/)介绍手势及其可见的替代入口。
- [设备布局与指针](/zh-hans/guide/functions/screen/device/)介绍 `SF.device`。
