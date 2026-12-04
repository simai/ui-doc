---
title: "组件文本"
description: "使用 SF.pageLanguage 和 SF.pageText 确定节点的语言，并按该语言查找组件文本。"
---

# 组件文本

项目中的标签、消息和自定义组件应与相邻的框架组件使用相同的语言。`SF.pageLanguage(node)` 返回节点实际使用的语言。`SF.pageText` 在组件词典中查找文本，也会考虑通过 `SF.language.register` 注册的覆盖项。

## 用法

```js
const WORDS = {zh: {empty: '暂无记录'}, en: {empty: 'Nothing yet'}};

SF.pageLanguage(node);                         // 'zh'（节点位于中文区域时）
SF.pageText(WORDS, 'empty', node);             // '暂无记录'
SF.pageText(WORDS, 'empty', node, 'shop-cart'); // 读取为 shop-cart 注册的文本
```

| 函数 | 返回值 |
|:---|:---|
| `SF.pageLanguage(node)` | 节点的语言代码，不含地区，例如 `pt`。先在 `<html>` 以下寻找最近的 `[lang]`，再检查 `SF.language.use()` 选择的语言，最后读 `<html lang>`。默认为 `en`。 |
| `SF.pageText(dictionary, key, node, component)` | 返回节点语言中 `key` 的文本。先检查 `component`（默认为该节点的标签名）已注册的文本，再检查 `dictionary`。找不到时，去掉地区重试，最后尝试英语。 |

## 可用时机

核心脚本 `core.js` 执行后即可调用。

## 示例

两个 `lang` 不同的区域在同一个词典中查找同一个键。按钮通过 `SF.language.register` 覆盖其中一种语言的文本，对应区域随即显示新文本。

:::example {id="guide/functions/page-text" label="组件文本" preview=sandbox log_console=true}
:::

## 特殊情况

- 如果没有匹配的翻译，则返回键本身。
- 查找语言时会跨越 Shadow DOM 边界。Smart 元素内部的节点会继承包含该元素的区域的语言。

## 另请参阅

- [页面语言](/zh-hans/guide/functions/text/language/)介绍选择语言和注册文本的方法。
- [界面语言](/zh-hans/guide/size-and-type/language/)说明文本的查找顺序。
