---
title: "创建元素"
description: "使用 SF.create 或 SF.createAsync 按名称创建组件元素，并设置属性、事件处理函数和子内容。"
---

# 创建元素

脚本要创建元素时，例如在表格行中添加按钮或在对话框里添加输入框，可以使用 `SF.create`。一次调用即可指定简短标签名、属性、事件处理函数和子内容。`SF.createAsync` 还会加载组件代码并等待标签完成定义。

## 用法

```js
const button = SF.create('button', {
  text: '保存',
  appearance: 'filled',
  disabled: true,
  onClick: () => save(),
});

const tag = await SF.createAsync('tag', {text: '新增'});
list.append(tag);
```

| 参数 | 行为 |
|:---|:---|
| `name` | Framework 简称（如 `button` 对应 `sf-button`），或组件包的完整标签名。如果标签已改名，传入旧名称会创建使用新名称的元素。空名称会触发错误 `SF.create(name, params): name is required`。 |
| `params` 的键 | 每个键对应一个属性。`appearanceKind` 转为 `appearance-kind`，`className` 转为 `class`。值为 `true` 时设置空属性；`false`、`null` 和 `undefined` 会省略该属性。数组元素用空格拼接，`style` 对象转为内联样式字符串。 |
| 值为函数的 `onName` 键 | 注册事件处理函数。例如 `onClick` 监听 `click`，`onSfTabsChange` 监听 `sf-tabs-change`。 |
| `attrs`, `attributes` | 通过单独的对象传入相同的属性。 |
| `dataset` | 设置 `data-*` 属性，例如 `{rowId: 7}` 会设置 `data-row-id="7"`。 |
| `children` | 要插入的节点和字符串。嵌套数组会被展开。 |
| `html`, `textContent` | 传入字符串。`html` 将其作为标记解析，`textContent` 将其作为纯文本插入。 |

`SF.create` 立即返回元素。`SF.createAsync` 返回 Promise，标签定义后以该元素兑现。两种方式都需由脚本将元素插入页面。

## 可用时机

`SF.create` 和 `SF.createAsync` 在 `sf-loader-init` 事件后可用。通过 [`await SF.ready`](/zh-hans/guide/functions/loading/ready/) 等待 Loader 就绪。

## 示例

按钮通过 `SF.createAsync` 创建数量输入框并将其加入一行。日志显示新元素的标签，以及插入时标签是否已定义。

:::example {id="guide/functions/create" label="创建元素" preview=sandbox log_console=true}
:::

## 特殊情况

- `SF.create` 创建元素时不会加载代码。新组件的标签要等到 Loader 发现它才会定义。如果创建后马上要使用，请调用 `SF.createAsync`。
- 属性值是字符串。要传入对象或数组，请在创建后将其赋给元素的属性（property）。
- `html` 会原样插入标记。外部来源的内容应先用 [`SF.sanitizeHtml`](/zh-hans/guide/functions/text/sanitize-html/) 清理。

## 另请参阅

- [等待元素定义](/zh-hans/guide/functions/loading/when-defined/)介绍如何等待标记中已有的标签。
- [按需加载](/zh-hans/guide/functions/loading/loader/)介绍如何只加载代码而不创建元素。
