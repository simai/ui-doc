---
title: "小型大写字母"
description: "将小写字母显示为与小写字母等高的大写字形。"
---

# 小型大写字母

`small-caps` 将小写字母显示为较小的大写字形，高度与小写字母相当。适用于正文中的缩写、标签和书籍风格的标题。`small-caps-none` 可恢复普通字形。

## 示例

在已设置小型大写字母的文字中，`small-caps-none` 恢复常规小写字母。

:::example {id="utilities/typography/font-variant" label="small-caps 和 small-caps-none"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `small-caps` | `font-feature-settings: "smcp"; font-variant-caps: small-caps` | — |
| `small-caps-none` | `font-feature-settings: normal; font-variant-caps: normal` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

```html
<p>本规范经 <span class="small-caps">iso</span> 和相关委员会批准。</p>
```

如果字体没有小型大写字形，浏览器会缩小普通大写字母来模拟，笔画可能显得较细。

## 限制

- `small-caps-none` 也会关闭字偶距调整（`font-feature-settings: "kern" off`），因此字母对之间不会再自动微调。
- 此系列没有视口宽度或状态前缀。

## 相关内容

- [文本格式](/zh-hans/utilities/text-formatting/text-formatting-text/)
- [数字字形](/zh-hans/utilities/typography/font-variant-numeric/)
