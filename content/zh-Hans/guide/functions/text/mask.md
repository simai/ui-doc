---
title: "输入掩码"
description: "使用 SF.Mask 为输入框应用电话号码、编码或数值掩码，也可在不创建输入框时格式化值。"
---

# 输入掩码

输入掩码可在键入时自动添加电话号码标点、编码分隔符或金额的数位分组符。框架输入框通过 `data-mask-pattern` 支持掩码。若要为自定义或动态创建的输入框配置掩码，或单独格式化数值，请使用 `SF.Mask`。

## 用法

```js
const phone = await SF.Mask.create(input, {mask: '+{86} 000 0000 0000', lazy: false});
phone.unmaskedValue;   // '8613800000000'
phone.destroy();

await SF.Mask.pipe('13800000000', '+{86} 000 0000 0000');       // '+86 138 0000 0000'
await SF.Mask.pipe(1234.5, {mask: Number, thousandsSeparator: ',', radix: '.', scale: 2, padFractionalZeros: true}); // '1,234.50'
```

| 成员 | 行为 |
|:---|:---|
| `create(target, options)` | 对元素或选择器指定的输入框应用掩码。以掩码实例兑现；缺少输入框或选项时，以 `null` 兑现。 |
| `pipe(value, mask)` | 无需创建输入框即返回格式化后字符串的 Promise。`mask` 可为模式字符串或选项对象。 |
| `destroy(instance)` | 移除掩码，等价于 `instance.destroy()`。 |
| `load()` | 以用于创建掩码的函数兑现。`create` 会自动调用它。 |

模式中，`0` 匹配数字，`a` 匹配字母，`*` 匹配任意字符。花括号内为会计入值的固定内容，例如 `+{86}`。反斜杠（`\`）将下一字符作为字面量。其他字面字符会显示在输入框内，但不计入去除掩码后的值。

| 选项 | 行为 |
|:---|:---|
| `mask` | 模式字符串、用于数值掩码的 `Number`、正则表达式或函数。 |
| `lazy` | 设为 `false` 会立即显示全部模式及占位符。默认随用户输入逐步显示。 |
| `placeholderChar` | 占位字符，默认为 `_`。 |
| `radix`, `thousandsSeparator`, `scale`, `padFractionalZeros`, `min`, `max`, `signed` | 这些数值选项分别设置小数分隔符（默认逗号）、分组符、小数位数（默认两位）、末尾补零、上下限，以及是否允许负号。 |

掩码实例的 `value` 是显示字符串，`unmaskedValue` 只包含输入字符和固定部分，数值掩码的 `typedValue` 是数字。三者均可写。调用 `updateValue()` 重新读取输入框，或调用 `destroy()` 移除掩码。

## 可用时机

核心脚本 `core.js` 执行后即可调用。

## 示例

脚本给两个输入框分别应用电话和金额掩码。每次输入后，日志显示去掉掩码的值。

:::example {id="guide/functions/mask" label="输入掩码" preview=sandbox log_console=true}
:::

## 特殊情况

- 当用户离开输入框时，按 `min`、`max` 和 `scale` 校验数值。键入过程中仍可显示 `12,` 或 `-` 之类尚未输完的值。
- 如果字符不符合模式的当前位置，会跳到下一个可接受它的位置。

## 另请参阅

- [文本输入框](/zh-hans/components/forms/inputs/)介绍 `data-mask-pattern` 属性。
- [日期、数字与文件大小](/zh-hans/guide/functions/text/format/)介绍如何按页面语言显示数值。
