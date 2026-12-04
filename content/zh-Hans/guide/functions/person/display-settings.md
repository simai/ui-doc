---
title: "显示设置"
description: "使用 SF.displaySettings 在全站应用文字大小、配色、间距、图片和动画偏好。"
---

# 显示设置

用户可以放大文字、更换配色、增加间距、隐藏图片或减少动画。`SF.displaySettings` 将选择保存在当前浏览器中，并应用到全站，包括没有设置面板的页面。这些偏好仅保存在浏览器中。

## 用法

```js
SF.displaySettings.write({textScale: 150, scheme: 'black-on-white'});
const now = SF.displaySettings.current();                // 当前生效的设置
const stop = SF.displaySettings.subscribe((settings) => redraw(settings));
SF.displaySettings.reset();                              // 恢复网站默认外观
```

| 成员 | 行为 |
|:---|:---|
| `read()` | 返回浏览器中保存的偏好；若尚未保存，则返回当前页面设置。 |
| `current()` | 从 `<html>` 的属性中读取当前生效的设置。 |
| `write(settings)` | 将偏好保存在浏览器中并立即应用。忽略未知字段和值。 |
| `reset()` | 清除保存的偏好并恢复网站默认外观。 |
| `subscribe(listener)` | 偏好变化时调用 `listener(settings)`，包括同一网站其他标签页所做的更改。返回用于取消订阅的函数。 |
| `reducedMotion()` | 当设备设置或用户在网站上的偏好要求减少动画时，返回 `true`。 |
| `forcedColors()` | 当颜色由操作系统控制时（如 Windows 对比度主题），返回 `true`。 |
| `installSkipLink(doc?)` | 如果页面还没有“跳至正文”链接，则添加一个。 |
| `storageKey` | 浏览器存储使用的键：`sf-display-settings`。 |
| `schemes`, `textScales`, `defaults` | 支持的配色方案、文字缩放档位和默认设置。 |

## 字段

| 字段 | 取值 | `<html>` 上的属性 |
|:---|:---|:---|
| `scheme` | `''`（网站配色）、`black-on-white`、`white-on-black`、`yellow-on-black`、`blue-on-sky`、`brown-on-cream` | `data-sf-scheme` |
| `textScale` | `100`、`125`、`150`、`175`、`200`，表示相对于浏览器文字大小的百分比 | `data-sf-text-scale` |
| `textSpacing` | `normal`、`wide` | `data-sf-text-spacing` |
| `images` | `colour`、`grey`、`hide` | `data-sf-images` |
| `motion` | `system`、`reduce` | `data-sf-motion` |
| `font` | `site`、`sans`、`serif` | `data-sf-font` |
| `links` | `site`、`underline` | `data-sf-links` |

使用默认值时不会设置对应属性。核心样式直接读取这些属性。如果服务器在 `<html>` 上预先设置了某个属性，首屏绘制时就能看到效果。浏览器中保存的偏好优先。

## 可用时机

核心脚本 `core.js` 执行后即可调用。

## 示例

按钮通过 `write()` 保存偏好，恢复按钮调用 `reset()`。下方一行通过 `current()` 读取当前设置，日志显示订阅回调。示例框架不能使用浏览器存储，刷新后设置会重置。

:::example {id="guide/functions/display-settings" label="用脚本修改显示设置" preview=sandbox log_console=true}
:::

## 特殊情况

- 页面包含主内容区且没有跳转链接时，核心会在 `<body>` 开头添加“跳至正文”作为第一个链接。设置 `<html data-sf-skip-link="off">` 可禁用这一行为。
- 浏览器存储不可用时，偏好在用户离开当前页面前仍会生效。
- 在 2027 年 1 月 1 日前，旧版无障碍配色名称（`white`、`black`、`yellow`、`blue`、`green`）会映射到最接近的现有配色，使用情况记录在 `SF.deprecations` 中。
- 仅提供显示设置，不足以证明网站符合无障碍标准。

## 另请参阅

- [无障碍](/zh-hans/guide/accessibility/)介绍框架的行为、适用标准和显示设置面板。
- [视图偏好](/zh-hans/guide/functions/person/preferences/)介绍如何保存表格或列表的首选视图。
