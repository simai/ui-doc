---
title: "字体族"
description: "在无衬线、衬线和等宽字体栈之间切换。"
---

# 字体族

`sans`、`serif` 和 `mono` 通过主题令牌设置字体族。代码、标识符和需要逐位比较的数字可使用 `mono`；需要书籍排印风格的文本可使用 `serif`。

## 示例

每个示例上方标出所用的类。

:::example {id="utilities/typography/font-family" label="sans, serif, mono"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `sans` | `font-family: var(--sf-sans)` | — |
| `serif` | `font-family: var(--sf-serif)` | — |
| `mono` | `font-family: var(--sf-mono)` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-sans` | `ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif, BlinkMacSystemFont, "Segoe UI",
    Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif,
    "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"` |
| `--sf-serif` | `ui-serif, Georgia, Cambria, "Times New Roman", Times, serif` |
| `--sf-mono` | `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono",
    "Courier New", monospace` |

## 用法

三个类分别读取 `--sf-sans`、`--sf-serif`、`--sf-mono`。每个令牌提供一个字体列表，浏览器使用列表中第一个可用字体。

```html
<p>构建命令： <code class="mono">npm run build</code></p>
<blockquote class="serif italic">采用书籍字体的引文。</blockquote>
```

如需统一替换为品牌字体，可在项目主题中覆盖相应令牌：

```css
:root {
  --sf-serif: "PT Serif", ui-serif, Georgia, serif;
}
```

## 限制

- 页面的主字体由主题变量 `--sf-text--family` 指定。`sans` 使用系统字体栈，可能与其余正文的字体不同。
- 此系列没有视口宽度或状态前缀。

## 相关内容

- [排版](/zh-hans/guide/size-and-type/typography/)
- [所有令牌](/zh-hans/guide/colour/all-tokens/)
