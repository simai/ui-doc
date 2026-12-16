---
title: "外部 HTML"
description: "用 SF.sanitizeHtml 和 SF.safeHref 插入外部 HTML，并清除脚本、事件处理属性和不安全的链接。"
---

# 外部 HTML

把服务器响应、用户消息或 AI 助手等外部来源的 HTML 插入页面之前，先交给 `SF.sanitizeHtml`。它会保留段落、列表、强调、代码、表格和安全链接，移除脚本、事件处理属性、样式及其他可能加载或执行外部代码的内容。可用 `SF.safeHref` 检查链接目标。

## 用法

```js
element.replaceChildren(SF.sanitizeHtml(html));                // DocumentFragment
SF.sanitizeHtml(html, {elements: ['p', 'br', 'a']});            // 进一步缩小允许列表
SF.sanitizeHtml(html, {codeLanguage: true});                    // 保留 <code> 上的 language-* 类
SF.safeHref('https://example.com/a');                           // URL 或 null
```

| 参数 | 作用 |
|:---|:---|
| `html` | HTML 字符串。空字符串或非字符串值会生成空片段。 |
| `elements` | 进一步缩小允许使用的元素范围，不能启用清理器原本禁止的元素。 |
| `codeLanguage` | 设为 `true` 时会在 `<code>` 上保留一个 `language-*` 类以支持语法高亮。默认关闭。 |
| `document` | 用于创建片段的文档。默认为当前页面文档。 |

`SF.sanitizeHtml` 返回 `DocumentFragment`，可通过 `append` 或 `replaceChildren` 插入。对于 `http:`、`https:`、`mailto:` 或 `/docs/a` 之类相对于站点根目录的路径，`SF.safeHref(url)` 返回原 URL；其他情况返回 `null`。

## 清理后保留的内容

- **允许的元素：**`p br strong em code pre ul ol li blockquote a table thead tbody tr th td h2 h3 h4 del`。
- **连同内容一起删除：**`script`、`style`、`iframe`、`svg`、`img`、`video`、`form`、`input`、`button`，以及其他不以可读文本为内容的元素。
- **移除外层标签：**其他元素，包括 `div`、`span`、`h1` 和 `b`，会被其文本和子元素取代。
- **属性：**链接保留通过检查的 `href`，表格单元格保留 `colspan`、`rowspan` 和 `scope`。除上述可选代码语言类外，其他输入属性都会删除。保留的链接会在新标签页打开，并带有 `rel="noopener noreferrer nofollow"`。

## 可用时机

核心脚本 `core.js` 执行后即可调用。

## 示例

输入的 HTML 含有脚本、事件处理属性、图片以及 `javascript:` 链接。点击按钮即可清理标记并将结果插入下方。日志显示输出。

:::example {id="guide/functions/sanitize-html" label="清理外部 HTML" preview=sandbox log_console=true}
:::

## 特殊情况

- 解析在 `<template>` 内进行。清理期间脚本和事件处理函数不会执行，资源也不会加载。
- `SF.safeHref` 拒绝的链接会变为普通文本。`//host` 和 `/\host` 等路径可能指向站外，也会被拒绝。
- 外部提供的内容需要先清理。网站自身可信的标记可以直接插入。

## 另请参阅

- [嵌入页面片段](/zh-hans/smart/content/include/)按 URL 加载网站自己的标记。
- [创建元素](/zh-hans/guide/functions/loading/create/)介绍如何从脚本设置元素的内容。
