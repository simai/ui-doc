---
title: "复制文本"
description: "使用 SF.copyText 写入剪贴板，并在浏览器限制 Clipboard API 时尝试备用方式。"
---

# 复制文本

使用 `SF.copyText` 将键、链接或订单号写入剪贴板。如果非安全页面、嵌入式框架或浏览器策略限制了 Clipboard API，函数会尝试备用方式。结果会指出采用的方法或失败原因。[复制按钮](/zh-hans/smart/actions/copy-button/)和[基于 CSS 类的剪贴板组件](/zh-hans/components/actions/clipboard/)都使用它。

## 用法

```js
try {
  const how = await SF.copyText('INV-2041');   // 'native' 或 'legacy'
} catch (error) {
  // 选中文本，并提示用户按 Ctrl+C
}
```

| 参数 | 作用 |
|:---|:---|
| `text` | 要写入剪贴板的文本。 |
| `{document}` | 执行复制的文档。如果元素属于另一个窗口，请传入 `element.ownerDocument`。 |

使用 Clipboard API 时，Promise 以 `'native'` 兑现；使用备用方式时，以 `'legacy'` 兑现。备用方式会创建隐藏输入框并在复制后立即移除。

## 可用时机

核心脚本 `core.js` 执行后即可调用。

## 示例

点击按钮复制发票号码。日志会显示哪种方法复制成功。将号码粘贴到下方输入框可核对结果。

:::example {id="guide/functions/copy-text" label="复制文本" preview=sandbox log_console=true}
:::

## 特殊情况

- 如果两种方式都不可用，Promise 会被拒绝，错误消息为 `copy_unsupported`。如果是浏览器阻止复制，则可能返回 `NotAllowedError` 或 `SecurityError` 等浏览器错误。复制按钮会选中文本，并提示用户按 Ctrl+C。
- 浏览器允许响应用户操作写入剪贴板。请在点击事件处理函数中调用。
- 首字母大写的 `SF.Clipboard` 是基于 CSS 类的组件脚本。

## 为自定义按钮提供反馈

使用 `SF.copyFeedback` 可让自定义控件提供与复制按钮一致的反馈。它执行复制、跟踪状态，并为控件提供要显示的消息。标准按钮可使用 `data-sf-copy` 或 `data-sf-copy-target`，详见[复制按钮](/zh-hans/smart/actions/copy-button/#任何具有属性的按钮)。

```js
const feedback = SF.copyFeedback.create({
  onPhase: (phase, message) => {
    // 状态依次为 pending、success 或 error，两秒后恢复 idle
    button.dataset.phase = phase;
    status.textContent = message;
  },
});
button.addEventListener('click', async () => {
  const result = await feedback.run({
    read: () => SF.copyFeedback.readText(document.querySelector('#key')),
    element: () => document.querySelector('#key'),
    node: button,
  });
  // {outcome: 'applied', text, method} 或 {outcome: 'refused', reason}
});
```

如果浏览器拒绝复制，`run()` 会选中源文本，并通过 `onPhase` 提示“已选中，请按 Ctrl+C”（Mac 上为 ⌘C）。复制期间再次调用 `run()` 将返回 `{outcome: 'refused', reason: 'busy'}`。

## 另请参阅

- [复制按钮](/zh-hans/smart/actions/copy-button/)提供带“已复制”提示的现成按钮。
- [复制行内代码](/zh-hans/guide/functions/actions/code-copy/)让段落中的代码支持点击复制。
