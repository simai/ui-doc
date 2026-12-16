---
title: "组件集 API"
description: "通过 SF.package 获取 pro、view、chat、mail、editor、effects 和 chart 等组件集导出的函数。"
---

# 组件集 API

组件集（pro、view、chat、mail、editor、effects、chart）需要在页面中单独接入。每个组件集可为页面脚本导出自己的函数。`SF.package('<set>')` 返回 Promise，以组件集注册的对象兑现。具体函数和参数见相应组件集的文档。

## 用法

```js
const effects = await SF.package('effects');
```

| 参数 | 作用 |
|:---|:---|
| `name` | 组件集名称，与核心脚本的 `data-sf-sets` 属性或 `SF_BOOT_CONFIG.packages` 中声明的名称一致。 |

Promise 以组件集通过 `SF.RuleLoader.registerPackage(name, {exports})` 提供的函数对象兑现。如果组件集代码尚未加载，Loader 会加载其 API 元素。

## 可用时机

核心脚本提供 `SF.package`。`core.js` 执行后即可调用；如果 Loader 尚未启动，此调用会等待它启动。

## 示例

第一个按钮请求页面已声明的 `pro` 组件集，第二个请求未声明的 `chart`。日志分别显示前者的导出项与后者的错误消息。

:::example {id="guide/functions/package" label="组件集 API" preview=sandbox log_console=true}
:::

在核心脚本上声明组件集：

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="effects"></script>
```

## 特殊情况

- 如果页面没有声明组件集，Promise 会被拒绝。错误中会提示在核心脚本上添加 `data-sf-sets="<set>"`，或设置 `SF_BOOT_CONFIG.packages.<set> = true`。
- 如果组件集已声明但十秒内仍未导出函数，Promise 会被拒绝，错误信息为 `gave no exports within 10000 ms`。

## 另请参阅

- [接入组件集](/zh-hans/sets/connect/)介绍组件集的声明、版本和地址。
- [组件集](/zh-hans/sets/)列出可用的组件集及其文档。
