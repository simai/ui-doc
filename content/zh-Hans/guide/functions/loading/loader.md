---
title: "按需加载"
description: "使用 SF.Loader 加载标记中没有的元素，等待基于 CSS 类的组件注册，或监听新组件出现的区域。"
---

# 按需加载

Loader 自动发现标记中的组件并加载代码。对于脚本稍后才插入的元素，例如菜单或对话框内的编辑器，可用 `SF.Loader` 提前加载并查看哪些标签已就绪。它还可以返回已注册的 CSS 类组件，并监听元素渲染新内容的区域。

## 用法

```js
const {ready, missing} = await SF.Loader.ensure(['input-date', 'sf-dropdown'], {timeout: 3000});
SF.Loader.ready('Inputs', (Inputs) => { /* 组件的类或对象 */ });
SF.Loader.ensurePlugin('toast');
const stop = SF.Loader.watch(panel);
SF.Loader.preloadIcons([{icon: 'mail'}]);
```

| 成员 | 行为 |
|:---|:---|
| `ensure(tags, {timeout})` | 加载字符串或数组指定的元素。简称 `input-date` 表示 `sf-input-date`。Promise 以 `{ready, missing}` 兑现，分别列出已定义和未定义的标签。默认超时为 3000 毫秒；`Infinity` 表示无限等待。Promise 不会被拒绝。已定义的标签无需重复加载。 |
| `ready(name, callback)` | 基于 CSS 类的组件注册后，调用 `callback` 并传入其类或对象。如果已经注册则立即调用。使用注册表名称（`Inputs`、`Toast`），它可能与对象名称（如 `SF.Input`）不同。此调用不会启动加载。 |
| `ensurePlugin(name)` | 按名称加载组件或实用类的规则，如同在标记中发现了对应的类。规则不存在时返回 `false`。 |
| `watch(root)` | 让 Loader 扫描元素用于渲染内容的区域，例如面板或 `body` 末尾的对话框。以后添加到该区域的组件也会被加载。返回一个函数，调用可停止监听。 |
| `unwatch(root)` | 取消对 `watch` 注册区域的监听。 |
| `preloadIcons(entries)` | 如果组件运行时才知道需要哪些图标，可用此函数让首次图标字体请求包含这些图标。详见[图标](/zh-hans/components/content/icons/#javascript)。 |
| `theme`, `themePreference`, `setTheme`, `changeTheme` | 读取和更改[页面主题](/zh-hans/guide/functions/actions/theme/)。 |
| `clearCache()` | 清除浏览器中保存的规则列表。下次打开页面时 Loader 会重新生成。 |
| `smartPath`, `minified` | 发行包中 Smart 组件目录的 URL，以及是否使用压缩文件的标记。 |

`registerComponent` 和 `ensureSmartElementLoaded` 供组件及 Loader 内部使用，页面脚本无需调用。

## 可用时机

Loader 启动并派发事件后即可使用 `SF.Loader`。该事件名为 `sf-loader-init`，可通过 [`await SF.ready`](/zh-hans/guide/functions/loading/ready/) 等待。

## 示例

按钮请求标记中没有的数量输入框，并请求一个不存在的标签。日志列出哪个标签已定义，数量输入框会出现在按钮下方。

:::example {id="guide/functions/loader" label="按需加载" preview=sandbox log_console=true}
:::

## 特殊情况

- `ensure` 会将没有规则或超时未完成加载的标签列入 `missing`。可以先显示可用组件，为其余组件提供替代内容。
- 标记中已有的元素由 Loader 自动加载。参见[等待元素定义](/zh-hans/guide/functions/loading/when-defined/)。
- 没有调用 `watch` 时，在另一个组件内部动态渲染的标签可能始终未定义。Loader 扫描页面，并不会自动扫描每个元素自行渲染的内容。

## 另请参阅

- [Loader 的工作原理](/zh-hans/guide/connection/loader/)介绍加载规则、依赖关系和缓存。
- [创建元素](/zh-hans/guide/functions/loading/create/)介绍如何创建元素并等待其就绪。
