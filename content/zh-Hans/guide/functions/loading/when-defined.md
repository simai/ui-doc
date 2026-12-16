---
title: "等待元素定义"
description: "使用 SF.whenDefined 等待页面上的 Smart 元素完成定义，以便访问其属性和方法。"
---

# 等待元素定义

标记中的 Smart 元素需要等到 Loader 加载代码并定义标签后才可使用。`SF.whenDefined` 会一直等待，直到元素的属性和方法可用。可传入 Framework 简称或组件包里的完整元素名，也可同时等待多个标签。

## 用法

```js
const [tag] = await SF.whenDefined('input-date');          // ['sf-input-date']
const tags = await SF.whenDefined(['button', 'dropdown']); // ['sf-button', 'sf-dropdown']
```

| 参数 | 接受的值 |
|:---|:---|
| 标签 | 可传入字符串、字符串数组，或多个字符串参数。简称 `input-date` 表示 `sf-input-date`。对于 `shop-catalog` 这样的完整组件包标签名，只要组件包规则已声明它，就按原样使用。 |

Promise 以完整标签名的数组兑现，顺序与参数相同。即使只传入一个标签，结果也是数组。没有参数时立即以空数组兑现。

## 可用时机

该函数与 `SF.Loader` 一起在 `sf-loader-init` 事件后可用。使用 [`await SF.ready`](/zh-hans/guide/functions/loading/ready/) 等待 Loader。

## 示例

标记中已有一张指标卡。Loader 加载它后，Promise 兑现，示例随即读取元素的值。第二个按钮等待一个不存在的标签。三秒后日志显示仍在等待。

:::example {id="guide/functions/when-defined" label="等待元素定义" preview=sandbox log_console=true}
:::

## 特殊情况

- `SF.whenDefined` 不会启动加载。如果标记中没有目标标签且没有任何代码加载它，Promise 会一直等待。此时可用 [`SF.Loader.ensure()`](/zh-hans/guide/functions/loading/loader/) 或 [`SF.createAsync()`](/zh-hans/guide/functions/loading/create/)。
- 完成定义不代表渲染完毕。读取尺寸或内容之前，还需执行 `await element.whenRendered()`。详见[等待元素定义](/zh-hans/guide/smart-components/page/#等待组件就绪)。
- 组件包的规则尚未加载时，函数会同时等待两种名称，如 `shop-catalog` 和 `sf-shop-catalog`。先定义的标签将使 Promise 兑现。
- 对于没有组件包规则的自定义标签，请使用 `customElements.whenDefined('project-greeting')`。缺少规则时，`SF.whenDefined` 会把该名称视为 Framework 标签。

## 另请参阅

- [加载器事件](/zh-hans/guide/connection/loader/#加载器事件)说明各个 API 何时可用。
- [在页面中使用 Smart 组件](/zh-hans/guide/smart-components/page/)介绍元素的属性、方法和事件。
