---
title: "日期、数字与文件大小"
description: "使用 SF.format 和 Intl 按页面语言显示日期、相对时间、数字、金额和文件大小。"
---

# 日期、数字与文件大小

`SF.format` 按当前区域的语言习惯显示数值。例如中文可以显示“2026年11月3日”“5分钟前”或“1,234.50”。传入数值所在的节点，便能在单独指定语言的区域中使用正确的格式。框架组件也遵循同一规则，使页面中的显示保持一致。

## 用法

```js
const {format} = window.SF;
format.date(at, {node});                         // 2026年11月3日
format.date(at, {node, date: 'long', time: 'short'}); // 2026年11月3日 14:05
format.relativeDay(at, {node});                  // 今天、昨天、星期五、10月27日
format.relativeTime(at, {node});                 // 5分钟前
format.number(1234.5, 'currency-RUB', {node});   // RUB 1,234.50
format.fileSize(1468006, {node});                // 1.4 MB
```

每个函数都接受 `{locale, node}`。显式指定的 `locale` 优先；否则，按 `node` 向上查找最近的 `[lang]`，取该节点实际使用的语言。

| 成员 | 行为 |
|:---|:---|
| `date(value, {date, time, intl})` | 格式化日期和时间。`date` 与 `time` 可设为 `'short'`、`'medium'`（日期默认值）或 `'long'`；将某项设为 `null` 即可省略。通过 `intl` 可直接传入 Intl 选项。 |
| `relativeDay(value, {now, today, yesterday, tomorrow, weekday, capital})` | 返回“今天”“昨天”“明天”、一周以内的星期，或具体日期，按读者所在时区的日历日计算。设置 `weekday: false` 可跳过星期名称，`capital: true` 可将标签首字母大写。用 `today`、`yesterday`、`tomorrow` 可替换对应文字。 |
| `msUntilNextDay(now)` | 返回距离读者所在时区下一个午夜的毫秒数，届时“今天”将变为“昨天”。 |
| `relativeTime(value, {now})` | 返回相对时间，例如“5分钟前”或“2小时后”。 |
| `dayOffset(value, {now})` | 返回相差的日历天数，例如今天为 `0`，昨天为 `-1`。 |
| `number(value, format, {step, grouping, gap})` | 按 `number`、`integer`、`decimal-<n>`、`percent`、`compact`、`currency-<CODE>` 或 `unit-<unit>` 格式化数字。设置 `grouping: false` 可取消数位分组符。 |
| `numberOptions(format, step)` | 返回指定格式名称对应的 Intl 选项。 |
| `fileSize(size, {units})` | 以字节、KB、MB 或 GB 格式化文件大小。可在 `units` 数组中自定义单位名称。 |
| `locale({locale, node})` | 返回实际用于格式化的语言区域标记，包含地区。 |

## 可用时机

核心脚本 `core.js` 执行后即可调用。

## 示例

脚本在标记为不同语言的两个区域中显示相同的值。标有 `lang="en"` 的区域采用英语格式。

:::example {id="guide/functions/format" label="日期、数字与文件大小" preview=sandbox log_console=true}
:::

## 特殊情况

- 日期缺失或值为 `NaN`、`null` 时返回空字符串。可用 `gap` 提供占位符，例如 `format.number(NaN, 'number', {gap: '—'})`。
- 未知格式回退为 `number`。未知货币或计量单位按普通数字显示。
- 相对日期在午夜发生变化。组件可以用 `msUntilNextDay()` 加上一秒的余量设置定时器，届时重新渲染标签。
- 基于 SIMAI Framework 开发的组件可按需从 `core/js/format-number.js`、`core/js/format-date.js`、`core/js/format-relative.js` 和 `core/js/format-file-size.js` 导入函数。导入这些模块不会改变页面。

## 另请参阅

- [界面语言](/zh-hans/guide/size-and-type/language/)说明页面区域如何确定语言。
- [组件文本](/zh-hans/guide/functions/text/page-text/)介绍如何按节点的语言查找文本。
