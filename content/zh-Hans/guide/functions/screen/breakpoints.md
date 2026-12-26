---
title: "断点"
description: "使用 SF.breakpoints 按框架的宽度刻度生成媒体查询、监听 MediaQueryList 并检查当前视口宽度。"
---

# 断点

框架样式在 `sm`、`md`、`lg`、`xl` 和 `xxl` 断点处变化。`SF.breakpoints` 向脚本提供相同的阈值。当组件需要判断页面是否较窄时，可直接复用样式所用的刻度，使恰好落在断点上的行为也保持一致。

## 用法

```js
SF.breakpoints.ladder;                       // {xs: '0rem', sm: '32rem', md: '44rem', lg: '60rem', xl: '72rem', xxl: '80rem'}
SF.breakpoints.query('lg');                  // '(min-width: 60rem)'
SF.breakpoints.query('md', {below: true});   // '(max-width: 43.9375rem)'
SF.breakpoints.matches('lg');                // 页面当前是否达到该宽度
SF.breakpoints.media('lg')?.addEventListener('change', redraw);
```

| 成员 | 行为 |
|:---|:---|
| `ladder` | 以 rem 表示的断点宽度，与样式表一致。 |
| `query(name, {below})` | 返回匹配给定宽度及更宽视口的媒体查询。传入 `below: true` 则匹配低于该断点的宽度，对应样式中的 `breakpoint-max`。 |
| `media(name, {below, view})` | 返回查询的 `MediaQueryList`。监听其变化可判断宽度何时越过阈值。可通过 `view` 指定要测量的窗口，默认使用当前窗口。 |
| `matches(name, {below})` | 当前视口匹配查询时返回 `true`。 |

## 可用时机

核心脚本 `core.js` 执行后即可调用。

## 示例

示例列出当前匹配的断点，并在宽度变化时更新。全屏打开后可分别切换到手机、平板和桌面宽度，查看日志中的每次变化。

:::example {id="guide/functions/breakpoints" label="断点" preview=sandbox log_console=true}
:::

## 特殊情况

- 对于未知断点名，`query` 和 `media` 返回 `null`，`matches` 返回 `false`。不会因为名称无效而生成始终匹配的查询。
- 宽度按文档所在的窗口测量，在本示例中即框架的宽度。

## 另请参阅

- [自适应尺寸](/zh-hans/guide/size-and-type/adaptive-sizing/)介绍样式如何随宽度变化。
- [实用类与布局](/zh-hans/guide/utilities/)介绍类名的断点前缀。
