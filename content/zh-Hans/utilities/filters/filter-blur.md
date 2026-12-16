---
title: "元素模糊"
description: "以低、中或高强度模糊整个元素及其内容。"
---

# 元素模糊

`blur-*` 会模糊整个元素，包括图片、文字和背景。可用于正在加载的图片占位、对话框下方的背景或悬停效果。

## 示例

### 模糊等级

共有三个模糊等级，另有零值。`blur` 与 `blur-medium` 效果相同。

:::example {id="utilities/filters/filter-blur" label="模糊等级"}
:::

### 悬停

将指针移到图片上，图片会变得清晰。

:::example {id="utilities/filters/filter-blur-hover" label="hover:blur-none"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `blur-small` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-small))` | — |
| `blur-medium` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-medium))` | — |
| `blur-large` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-large))` | — |
| `blur-none` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-none))` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

[使用条件](/zh-hans/guide/utilities/conditions/)：不支持视口宽度前缀；支持 `hover:`。例如 `hover:blur-small`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-blur-small` | `var(--sf-a2); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-medium` | `var(--sf-a4); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-large` | `var(--sf-a8); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-none` | `var(--sf-a0)` |

## 用法

### 选择等级

| 类 | 令牌 | 半径 |
| :--- | :--- | ---: |
| `blur-none` | `--sf-blur-none` | 0 |
| `blur-small` | `--sf-blur-small` | 2px |
| `blur`, `blur-medium` | `--sf-blur-medium` | 4px |
| `blur-large` | `--sf-blur-large` | 8px |

以下数值以 `1rem = 16px` 为准。[背景模糊](/zh-hans/utilities/backdrop-filter/backdrop-blur/)类也使用这些令牌，修改令牌会同时影响两组类。

### 悬停效果

使用 `transition` 可以让滤镜平滑过渡：

```html
<img class="blur-large hover:blur-none transition" src="photo.jpg" alt="照片">
```

使用 `blur-none` 可以移除由状态前缀或视口宽度前缀类设置的模糊效果。

## 限制

- 一个元素一次只应用一个滤镜类。每个滤镜类（`blur-*`、`brightness-*`、`contrast-*`、`grayscale`、`hue-rotate-*`、`invert`、`saturate-*`、`sepia`）都会设置完整的 `filter` 属性并重置其他滤镜函数。因此，组合 `blur-small grayscale` 时，只有 CSS 中靠后的规则生效。要叠加两个滤镜，可将第二个类应用于包裹元素。
- 带 `hover:` 前缀的类也会设置完整的滤镜，在悬停时替换元素原有的滤镜。
- 任何取值（包括 `blur-none`）都会创建新的层叠上下文，并作为 `position: fixed` 后代元素的包含块。

## 相关内容

- [背景模糊](/zh-hans/utilities/backdrop-filter/backdrop-blur/)
- [不透明度](/zh-hans/utilities/filters/opacity/)
- [颜色混合](/zh-hans/utilities/filters/mix-blend-mode/)
