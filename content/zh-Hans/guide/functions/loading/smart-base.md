---
title: "加载 Smart 组件基础模块"
description: "在还没有 Smart 元素的页面中使用 SF.loadSmartBase 和 SF.smartBaseReady 获取共享基础模块。"
---

# 加载 Smart 组件基础模块

同一页面上的 Smart 组件共用一个基础模块，其中包括基类、模板函数和页面语言。通常由页面中的第一个 Smart 元素加载。如果项目脚本需要提前使用，例如定义自己的组件，请调用 `SF.loadSmartBase()`。无论由谁触发加载，模块就绪后 `SF.smartBaseReady` 都会兑现。

## 用法

```js
const smart = await SF.loadSmartBase();   // 与 SF.smart 为同一对象
const same = await SF.smartBaseReady;      // 无论由谁加载，都会得到基础模块
```

| 成员 | 行为 |
|:---|:---|
| `SF.loadSmartBase()` | 按需加载基础模块，并以 `SF.smart` 兑现。再次调用会复用已加载的模块。 |
| `SF.smartBaseReady` | 当 Smart 元素或 `SF.loadSmartBase()` 加载了模块时，以 `SF.smart` 兑现。Promise 自身不会触发加载。 |

## 可用时机

这两个 API 在 `sf-loader-init` 后可用，基础模块则要等到加载完成。通过 [`await SF.ready`](/zh-hans/guide/functions/loading/ready/) 等待 Loader。

## 示例

点击按钮加载基础模块并列出其成员。两次等待得到同一个 `SF.smart` 对象。

:::example {id="guide/functions/smart-base" label="加载基础模块" preview=sandbox log_console=true}
:::

## 特殊情况

- 没有 Smart 元素的页面不会自动加载基础模块。`SF.smartBaseReady` 将一直等待，直到脚本调用 `SF.loadSmartBase()`。
- 加载失败时，`SF.loadSmartBase()` 以 `null` 兑现，并在控制台输出警告 `smart base load failed`。使用 `extends` 前请检查返回值。
- 模块加载后，`window` 会收到 `sf-smart-base-ready` 事件，每页仅一次。如果脚本可能稍晚运行，请使用 Promise。

## 另请参阅

- [定义 Smart 组件](/zh-hans/guide/functions/loading/smart/)介绍 `SF.smart` 的成员，以及如何编写项目组件。
- [加载与共享运行环境](/zh-hans/guide/smart-components/runtime/)说明页面组件如何共用基础模块。
