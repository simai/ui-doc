---
title: "不透明度"
description: "设置整个元素及其内容的不透明度。"
---

# 不透明度

`opacity-*` 会同时改变背景、文本、边框和子元素的不透明度。可用于弱化显示元素，或在悬停时让元素显现。

## 示例

### 模糊等级

等级数乘以 10% 即为不透明度。`opacity-3` 表示 30%，`opacity-full` 表示 100%。

:::example {id="utilities/filters/opacity" label="不透明度等级"}
:::

### 悬停

将指针移到按钮上，按钮会变为不透明。

:::example {id="utilities/filters/opacity-hover" label="hover:opacity-full"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `opacity-1` | `opacity: var(--sf-opacity-10, 0.1)` | — |
| `opacity-2` | `opacity: var(--sf-opacity-20, 0.2)` | — |
| `opacity-3` | `opacity: var(--sf-opacity-30, 0.3)` | — |
| `opacity-4` | `opacity: var(--sf-opacity-40, 0.4)` | — |
| `opacity-5` | `opacity: var(--sf-opacity-50, 0.5)` | — |
| `opacity-6` | `opacity: var(--sf-opacity-60, 0.6)` | — |
| `opacity-7` | `opacity: var(--sf-opacity-70, 0.7)` | — |
| `opacity-8` | `opacity: var(--sf-opacity-80, 0.8)` | — |
| `opacity-9` | `opacity: var(--sf-opacity-90, 0.9)` | — |
| `opacity-full` | `opacity: 1` | — |
| `opacity-0` | `opacity: 0` | — |

[使用条件](/zh-hans/guide/utilities/conditions/)：不支持视口宽度前缀；支持 `hover:`。例如 `hover:opacity-1`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-opacity-10` | `10%` |
| `--sf-opacity-20` | `20%` |
| `--sf-opacity-30` | `30%` |
| `--sf-opacity-40` | `40%` |
| `--sf-opacity-50` | `50%` |
| `--sf-opacity-60` | `60%` |
| `--sf-opacity-70` | `70%` |
| `--sf-opacity-80` | `80%` |
| `--sf-opacity-90` | `90%` |

## 用法

### 模糊等级

| 类 | 令牌 | 不透明度 |
| :--- | :--- | ---: |
| `opacity-0` | — | 0 |
| `opacity-1` … `opacity-9` | `--sf-opacity-10` … `--sf-opacity-90` | 10% … 90% |
| `opacity-full` | — | 1 |

### 设置元素或颜色的不透明度

`opacity-*` 会影响所有内容，包括文字。若只有背景需要半透明，请使用半透明背景角色（`bg-*-state-*`、`bg-*-container`），让文字保持不透明以维持对比度。

```html
<button class="opacity-6 hover:opacity-full transition" type="button">了解详情</button>
```

## 限制

- 透明元素即使使用 `opacity-0` 也会占用空间、接收点击和焦点，屏幕阅读器也会读取它。要使元素不响应点击，添加 [`pointer-events-none`](/zh-hans/utilities/forms/pointer-events/)。要完全隐藏元素，还需将其从文档流和无障碍树中移除。
- 半透明元素上的文字对比度会下降，请分别在浅色和深色主题中检查。
- 小于 `1` 的值会创建新的层叠上下文。

## 相关内容

- [元素不透明度](/zh-hans/utilities/filters/filter-opacity/)
- [透明度](/zh-hans/guide/colour/transparency/)
- [颜色混合](/zh-hans/utilities/filters/mix-blend-mode/)
