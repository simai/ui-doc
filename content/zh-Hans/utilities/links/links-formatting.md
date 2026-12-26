---
title: "链接"
description: "了解核心如何为正文链接着色，以及如何继承周围文字颜色和设置下划线。"
---

# 链接

核心通过链接颜色角色设置正文链接的颜色，并在悬停、按下和访问后改变颜色。可使用 `link-*` 类继承周围文字的颜色或指定下划线样式。

## 示例

### 默认颜色

没有类的链接和带 `link-…` 类的链接都会采用链接颜色角色。悬停并按下链接即可查看不同状态。

:::example {id="utilities/links/links-formatting" label="无类链接与带 link-… 类的链接"}
:::

### 周围文字的颜色

各示例下方标有所用的类。试着悬停：`link-inherit` 仅在默认状态下继承文字颜色，`link-inherit-link` 在悬停时也会继承。

:::example {id="utilities/links/links-inherit" label="link-inherit 和 link-inherit-link"}
:::

### 下划线样式

使用 `underline` 或 `hover:underline` 显示下划线，使用 `link-dotted` 或 `link-dashed` 设置线型。

:::example {id="utilities/links/links-underline" label="link-dotted 和 link-dashed"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `link-inherit` | `color: var(--sf-current); text-decoration-color: currentColor` | — |
| `link-inherit-link` | 默认和悬停时均继承文字颜色 | — |
| `link-dotted` | `text-decoration-style: dotted` | — |
| `link-dashed` | `text-decoration-style: dashed` | — |
| `link-underline-none` | 默认和悬停时均使用 `text-decoration-line: none` | — |

每个类都可以直接应用于链接，也可以应用于包含链接的元素。

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

## 用法

### 默认颜色

核心为以下三种链接设置链接角色颜色：

- 没有 `class` 属性的链接；
- 类名含 `link-` 的链接，例如 `link-dotted`；
- 同级前方有一个带上述类的元素的链接。

| 状态 | 文字和下划线颜色 |
| :--- | :--- |
| 默认 | `--sf-link` |
| 悬停 | `--sf-link-hover` |
| 按下 | `--sf-link-active` |
| 已访问 | `--sf-link-visited` |

浅色和深色主题下的角色值见[链接颜色角色](/zh-hans/guide/colour/colour-roles/#辅助角色)。这些链接的下划线与文字相距 `--sf-a3`。

核心会为 `sf-button` 按钮以外的所有链接设置悬停、按下和已访问颜色。带其他类的链接在默认状态下使用组件设置的颜色。

直接对链接使用文字颜色类（`color-on-surface` 等 `color-*`）还会覆盖上述交互状态，因为工具类层排在核心基础层之后（见[层叠层](/zh-hans/guide/colour/cascade-layers/)）。此时悬停不会改变颜色，请添加下划线等其他悬停提示。

第三条规则使并排的链接保持一致的颜色。例如在 `<a class="link-dotted" href="/a">第一个</a> · <a class="font-bold" href="/b">第二个</a>` 中，第二个链接的类本身不设置颜色，但由于前一个链接带有 `link-` 类，它也会使用链接颜色。

位于 `disabled` 元素内的链接会继承周围的文字颜色，并显示普通指针。

### 周围文字的颜色

彩色区块内的链接（例如提醒框、彩色衬底上的说明）应与周围的文字颜色一致。

- `link-inherit` 在默认状态下继承文字颜色。悬停和按下时，链接分别采用 `--sf-link-hover` 和 `--sf-link-active`，以提示其可交互。
- `link-inherit-link` 在默认、悬停和按下状态下均继承文字颜色。请保留下划线等其他链接提示。

```html
<p class="color-error">保存失败。 <a href="/help" class="link-inherit">了解详情</a></p>
<div class="color-on-surface-variant link-inherit-link">
  <a href="/terms" class="underline link-dotted">条款</a>
</div>
```

### 下划线

链接默认没有下划线。使用[文字装饰线](/zh-hans/utilities/text-formatting/text-decoration/)类可开启下划线：`underline` 始终显示，`hover:underline` 仅在悬停时显示。下划线采用链接颜色，随状态变化。

`link-dotted` 和 `link-dashed` 只更改线型，需同时使用 `underline` 或 `hover:underline` 才能看到效果。

```html
<a href="/docs" class="underline link-dotted">文档</a>
<a href="/faq" class="hover:underline link-dashed">常见问题</a>
```

`link-underline-none` 会移除链接自身或区块内链接在默认和悬停状态下的下划线。

## 限制

- 添加 `underline` 或 `hover:underline` 后，链接就具有类名。还需添加 `link-dotted` 等 `link-…` 类才能保留默认链接颜色。`link-*` 没有专门设置实线下划线的类；若要为文章内无类名的链接添加实线下划线，请在项目 CSS 中设置。
- 使用 `link-inherit` 或 `link-inherit-link` 的已访问链接在默认状态下采用 `--sf-link-visited`。
- `link-*` 类位于核心基础层，无法覆盖工具类、组件或项目 CSS 设置的下划线。对同一链接同时使用 `link-underline-none` 和 `underline` 时，下划线仍会显示。
- 这组类不支持视口宽度或状态前缀。
- 下划线是正文链接的常见提示。省略下划线时，请通过颜色将链接与周围文字区分开来。

## 相关内容

- [文字装饰线](/zh-hans/utilities/text-formatting/text-decoration/)
- [装饰线样式](/zh-hans/utilities/text-formatting/text-decoration-style/)
- [链接颜色角色](/zh-hans/guide/colour/colour-roles/#辅助角色)
- [链接组件](/zh-hans/components/navigation/link/)
