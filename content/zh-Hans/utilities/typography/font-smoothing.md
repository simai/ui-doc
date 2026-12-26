---
title: "字体平滑"
description: "在 macOS 上选择灰度抗锯齿或系统默认的字体平滑方式。"
---

# 字体平滑

这些类控制 macOS 浏览器中的字体平滑。深色背景上的浅色文字可使用 `antialiased`：灰度抗锯齿使笔画显得更细，避免边缘发虚。

## 示例

两个示例都在深色背景上显示同一段浅色文字。差异只在 macOS 浏览器中可见。

:::example {id="utilities/typography/font-smoothing" label="antialiased 和 smoothing"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `antialiased` | `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale` | — |
| `smoothing` | `-webkit-font-smoothing: auto; -moz-osx-font-smoothing: auto` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

`antialiased` 开启灰度抗锯齿，`smoothing` 恢复浏览器选择的平滑方式。该设置可继承，因此可以加在深色面板等容器上：

```html
<aside class="bg-surface-inverse color-on-surface-inverse antialiased">…</aside>
```

## 限制

- `-webkit-font-smoothing` 和 `-moz-osx-font-smoothing` 仅在 macOS 上生效。在 Windows、Linux、iOS 和 Android 上，这些类没有效果。
- 此系列没有视口宽度或状态前缀。

## 相关内容

- [字重](/zh-hans/utilities/typography/font-weight/)
