---
title: "字重"
description: "按 100 至 900 的等级或相对于父元素的字重设置文字粗细。"
---

# 字重

`weight-1` … `weight-9` 对应 100 至 900 的字重。`regular` 和 `bold` 分别表示常规和粗体，`lighter` 与 `bolder` 相对父元素减轻或加重一级。适用于标题、强调文字和标签。

## 示例

### 字重等级

上方标签显示每个示例所用的类。实际效果取决于字体支持的字重。

:::example {id="utilities/typography/font-weight" label="weight-1 … weight-9"}
:::

### 命名值与相对值

`bolder` 和 `lighter` 相对于父元素调整字重。

:::example {id="utilities/typography/font-weight-relative" label="regular, bold, bolder, lighter"}
:::

### 视口宽度与悬停

调整视口宽度：从 `md` 起，第一个示例变为粗体。将指针移到第二个示例上观察变化。

:::example {id="utilities/typography/font-weight-conditions" label="md: 和 hover:"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `weight-regular` | `font-weight: var(--sf-weight--regular)` | — |
| `weight-medium` | `font-weight: var(--sf-weight--medium)` | — |
| `weight-bold` | `font-weight: var(--sf-weight--bold)` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`，以及状态前缀 `hover:`。例如 `sm:weight-regular`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-weight--regular` | `400` |
| `--sf-weight--medium` | `500` |
| `--sf-weight--bold` | `700` |

## 用法

| 类 | 字重与用途 |
|:---|:---|
| `weight-3` | 300，细体，适用于大号数字和标题 |
| `weight-4`, `regular` | 400，常规正文 |
| `weight-5` | 500，中等，适用于标签和按钮 |
| `weight-6` | 600，半粗，适用于副标题 |
| `weight-7`, `bold` | 700，粗体，适用于标题和强调 |

```html
<h2 class="weight-6">副标题</h2>
<p>合计： <span class="weight-7">12 400 ₽</span></p>
```

同一文本角色在整个界面中应使用相同的字重等级。字号和字重共同形成视觉层次。

## 限制

- 浏览器只能显示字体实际提供的字重，缺少的中间等级会匹配最接近的字重。
- `hover:` 改变字重时，文字宽度也可能改变，导致相邻元素移动。

## 相关内容

- [排版](/zh-hans/guide/size-and-type/typography/)
- [字号](/zh-hans/utilities/typography/text-size/)
