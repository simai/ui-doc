---
title: "表情符号"
description: "该组件可继续使用至 2027-01-01。在正文中直接输入表情符号即可，无需添加类。"
profile: reference
---

# 表情符号

:badge[sf-emoji]{variant=outline scheme=on-surface size=1/2} :badge[1.1.1]{variant=outline scheme=on-surface size=1/2}

`sf-emoji` 将从 SIMAI Framework 中移除（C187 (8)）。在 2027-01-01 前它会保持原有显示效果，首次在页面使用时会记入 `SF.deprecations`。编写新标记时，正文中直接输入表情符号；表示状态和操作时使用[图标](/zh-hans/components/content/icons/)和文字。

以下说明供仍在使用旧版标记的页面参考。

## 示例

:::example {id="components/emoji/overview" label="正文中的表情符号"}
:::

## 标记结构

最简标记见上方示例：在 `<span class="sf-emoji">` 中放置表情符号。

- 不指定尺寸类时，表情符号与普通文字一样使用 `1` 级别。
- 对传达含义的表情符号设置 `role="img"` 和 `aria-label`，装饰性符号则设置 `aria-hidden="true"`（见“无障碍”）。

## 变体

### 尺寸

`1/3`、`1/2`、`1`、`2` 和 `3` 与文字尺寸级别对应。请选择与所在行文字相同的级别。更大的符号会撑高行距：在 1 级文字行内放置 2 级符号，行高会由 24 像素增加至 28 像素；使用 3 级符号时会增加至 36 像素。较大的符号应独立放在段落外。

:::example {id="components/emoji/sizes" label="表情符号的尺寸"}
:::

## 无障碍

- 对表达含义的符号，请设置 `role="img"` 并用 `aria-label` 说明其含义，否则屏幕阅读器可能读出系统定义的符号名称，或直接跳过它。
- 对装饰性符号使用 `aria-hidden="true"`，将其对辅助技术隐藏。
- 不要只用表情符号表示状态、错误或操作，应在旁边提供文字。

:::example {id="components/emoji/semantics" label="语义与装饰性表情符号"}
:::

## JavaScript

`sf-emoji` 标记可以独立使用，无需脚本。组件还注册 `Emoji` 类，用于按参数创建元素。`emoji` 是符号本身，`name` 是替代符号的短代码，`label` 或 `title` 提供无障碍名称，`decorative` 将符号对辅助技术隐藏，另支持 `size`。未设置 `decorative` 时，元素获得 `role="img"` 和 `aria-label`。组件不会派发事件。

`skin` 指定肤色，可使用 `1` 至 `5`，也可用 `light`、`medium-light`、`medium`、`medium-dark`、`dark`。肤色是符号的一部分。对于手势和人物等支持肤色的符号，组件将修饰符追加至原始符号，其他符号保持不变。

当 `window` 上触发 `sf-loader-init` 事件时，`SF.Loader` 已经可用。类注册后，`SF.Loader.ready('Emoji', callback)` 会向回调传入该类。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Emoji', (Emoji) => {
  const emoji = new Emoji({param: {emoji: '🎉', label: '庆祝', size: '2'}});
  const wave = new Emoji({param: {emoji: '👋', label: '你好', skin: 'medium'}});
  document.querySelector('#release-note').prepend(emoji.render(), wave.render());
}));
```

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 尺寸 | `sf-emoji--size-1`, `sf-emoji--size-1/2`, `sf-emoji--size-1/3`, `sf-emoji--size-2`, `sf-emoji--size-3` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

组件会读取由修饰类赋值的变量。下表说明外观的组成。这些变量供内部使用，名称和实现可能变化。项目应通过共用令牌调整外观；若需深度定制智能组件，请修改其模板（见[组件变量](/zh-hans/guide/components/what-is/#组件变量)）。默认值来自区块的基础规则（`.sf-emoji`）；无默认值时仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-emoji--font-family` | `"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", emoji, sans-serif` | `font-family` |
| `--sf-emoji--font-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-emoji--line-height` | `var(--sf-text-height-1)` | `height`, `block-size`, `width`, `inline-size`, `line-height` |

## 另请参阅

- [图标](/zh-hans/components/content/icons/)
