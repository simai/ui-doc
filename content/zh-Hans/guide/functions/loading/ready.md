---
title: "等待 Loader 就绪"
description: "用 SF.ready 等待 Loader 启动，或在 Loader 和文档均就绪后执行回调。"
---

# 等待 Loader 就绪

`SF.ready` 表明 Loader 已启动，页面脚本可以访问 `SF.Loader`、`SF.create`、`SF.whenDefined`、`SF.loadSmartBase` 等 API。既可将其作为 Promise 等待，也可传入回调。无论页面脚本先运行还是 Loader 先启动，两种写法都适用。

## 用法

```js
const SF = await window.SF.ready;      // Loader 启动后的 window.SF
window.SF.ready((SF) => { /* … */ });  // 就绪后调用函数
```

| 形式 | 行为 |
|:---|:---|
| `await SF.ready`, `SF.ready.then(fn)` | Loader 派发 `sf-loader-init` 后 Promise 以 `window.SF` 兑现，且不会被拒绝。 |
| `SF.ready(fn)` | Loader 启动且文档已解析后调用一次 `fn(window.SF)`。如果两个条件都已满足，回调会在当前调用中同步执行。 |
| `window.SF_ON_READY.push(fn)` | 如果脚本在 `core.js` 前运行，可以先将回调加入队列。它的调用时机与 `SF.ready` 的回调一致。 |

## 可用时机

核心脚本在下一个页面脚本运行前就会提供 `SF.ready`。它位于 `window.SF` 上，`core.js` 执行后即可用。每个页面只有一个实例，重复加载 `core.js` 或组件包不会替换它。

## 示例

示例在加载时检查一次，点击按钮时再检查一次。第二次立即完成，因为 Loader 已启动。

:::example {id="guide/functions/ready" label="等待 Loader 就绪" preview=sandbox log_console=true}
:::

位于 `core.js` 前的脚本可将回调加入队列：

```html
<script>
  (window.SF_ON_READY = window.SF_ON_READY || []).push((SF) => SF.loadSmartBase());
</script>
<script src=".../distr/core/js/core.js"></script>
```

## 特殊情况

- 在 `sf-loader-init` 派发之后才注册监听器会错过事件。使用 `SF.ready` 可兼容两种启动顺序。
- 组件和 Smart 基础模块有各自的就绪条件。等待单个组件请参见[等待元素定义](/zh-hans/guide/functions/loading/when-defined/)；等待基础模块请调用 [`SF.loadSmartBase()`](/zh-hans/guide/functions/loading/smart-base/)。

## 另请参阅

- [加载器事件](/zh-hans/guide/connection/loader/#加载器事件)列出事件及各 API 出现的顺序。
- [按需加载](/zh-hans/guide/functions/loading/loader/)介绍 `SF.Loader` 提供的功能。
