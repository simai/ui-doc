---
title: "复制行内代码"
description: "使用 SF.codeCopy 让读者通过点击或按键复制行内代码，并在代码旁短暂显示确认消息。"
---

# 复制行内代码

读者经常需要复制段落中的事件名、命令或网址。给容器添加 `data-sf-code-copy` 属性，容器内的行内 `<code>` 元素就会变成复制按钮。点击元素或按 Enter 即可复制文本，旁边会短暂显示“已复制”。本文档也使用这一机制。脚本可通过 `SF.codeCopy` 复制代码或检查元素是否支持复制。

## 用法

```html
<article data-sf-code-copy>
  <p>点击后会触发 <code>sf-button-press</code> 事件。</p>
</article>
```

```js
await SF.codeCopy.copy(code);     // 复制成功时为 true
SF.codeCopy.isCopyable(code);      // 点击此 <code> 元素能否复制其内容
SF.codeCopy.refresh(root);         // 重新标记 root 内的代码
```

| 成员 | 行为 |
|:---|:---|
| `copy(code)` | 复制 `<code>` 元素的内容，并在旁边显示操作反馈。复制成功时 Promise 以 `true` 兑现。如果浏览器拒绝复制，则选中文本、显示快捷键，并以 `false` 兑现。 |
| `isCopyable(code)` | 返回用户能否通过点击这个 `<code>` 元素复制内容。 |
| `refresh(root)` | 标记 `root` 内符合条件的元素，并移除不再符合条件的标记。系统也会自动检测新增或变更的容器。 |

## 可用时机

核心脚本 `core.js` 执行后即可调用。文档解析完成后，行内代码才会加上标记。

## 示例

点击段落中的代码即可复制，也可以按 Tab 将焦点移到代码上，再按 Enter。按钮会添加一个新段落，其中的代码同样可复制。日志显示 `isCopyable` 的结果。

:::example {id="guide/functions/code-copy" label="复制行内代码" preview=sandbox log_console=true}
:::

## 特殊情况

- 仅行内代码支持这一功能。`<pre>`、`kbd`、`samp` 或按钮中的代码保持原样，自身带有 `sf-` 前缀类名的 `<code>` 元素也不会被处理。
- 在后代元素上设置 `data-sf-code-copy="false"` 可停用该区域的复制功能。
- 在代码内选中文本后松开指针，会保留选区，不会触发复制。
- “已复制”消息来自 `sf-button-copy`。通过 `SF.language.register` 为该组件注册的文本也适用于此处。

## 另请参阅

- [复制文本](/zh-hans/guide/functions/actions/copy-text/)介绍底层的剪贴板函数。
- [排版](/zh-hans/guide/size-and-type/typography/)介绍行内代码的样式。
