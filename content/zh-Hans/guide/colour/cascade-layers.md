---
title: "层叠层"
description: "层叠层决定框架样式和项目样式相互覆盖的顺序。"
---

# 层叠层

层叠层决定框架样式和项目样式相互覆盖的顺序。当两个层的规则发生冲突时，层的优先级已预先确定，与选择器的长度无关。

## 层叠层的工作原理

框架的样式和令牌声明在**命名层叠层**（`@layer`）中。只有 `@font-face` 和尺寸刻度的基本单位位于层外（见[令牌的声明位置](/zh-hans/guide/colour/design-tokens/#令牌的声明位置)）。`core.css` 的第一条规则统一指定了各层的顺序：

```css
@layer sf.reset, sf.tokens, sf.base, sf.paint, sf.utilities, sf.components, sf.overrides, sf.states;
```

层叠层最重要的规则是：**对于普通声明，后声明的层优先于先声明的层，与选择器的优先级无关。** 只有在同一层内比较规则时，选择器优先级才会起作用。

如果没有层叠层，组件和工具类之间的冲突就取决于选择器和文件顺序。使用层叠层后，只需为整个框架明确规定一次优先级。

## 各层的内容

| 层 | 内容 |
|:---|:---|
| `sf.reset` | 为统一浏览器默认样式而保留，当前为空 |
| `sf.tokens` | 视口辅助变量 |
| `sf.base` | 基础值和角色（颜色、尺寸、不透明度、阴影）、元素基本样式（`body`、`input`、`mark`）以及图标 |
| `sf.paint` | 组件填充色、边框色和前景色 |
| `sf.utilities` | 所有工具类 |
| `sf.components` | 组件的尺寸、间距和内部布局 |
| `sf.overrides` | 组件对其内部其他组件的样式覆盖 |
| `sf.states` | 依赖状态的值，优先于组件之间的样式覆盖 |

颜色令牌声明在 `sf.base` 中，而 `sf.tokens` 存放视口变量。

`sf.base` 中的 `body` 基本样式为页面设置 `--sf-surface-page` 背景和 `--sf-on-surface` 文字颜色。页面可以直接使用这组值；只有采用另一主题的局部区域才需要单独设置背景和文字颜色（见[使用不同主题的区域](/zh-hans/guide/colour/themes/#使用不同主题的区域)）。

## 层顺序对样式的三个影响

**工具类可以覆盖组件的颜色，但通常无法覆盖其几何属性。** 组件的填充色、边框色和前景色位于 `sf.paint`，顺序在 `sf.utilities` 之前。因此，`sf-card bg-success-container` 可以改变卡片的填充色，`sf-button border-primary` 可以改变按钮的边框色。组件的几何属性位于 `sf.utilities` 之后的 `sf.components` 层，因此 `p-4` 无法改变按钮的内边距。如需统一调整组件的颜色或形状，请修改共享令牌，如颜色角色、调色板基础值和圆角（见[调整设计](/zh-hans/guide/colour/themes/#调整设计)）。

这条规则有两个例外。第一种是组件自身声明的同名修饰类。例如，按钮在 `sf.components` 层中定义了 `.sf-button.radius-square`、`.sf-button.radius-rounded` 和 `.sf-button.radius-default`，因此这些类能够生效（见[按钮](/zh-hans/components/actions/buttons/)）。组件文档列出了这类修饰类；其余工具类无法覆盖组件规则。

第二种是带有 `!important` 的声明，其层叠顺序会反转。框架中只有少量工具类使用这种声明，以便在特定状态下修改阴影的颜色。在项目自己的工具类中无需使用 `!important`。

**普通的层外 CSS 声明优先于任何层中的普通声明。** 项目在 `@layer` 外编写的规则可以覆盖整个框架，包括 `sf.states`。这很方便，但如果框架自己的规则意外落在层外，就无法通过层内的样式覆盖它。因此，契约检查会确认图标颜色声明在 `sf.base` 内。

**层的顺序只确定一次。** 此后再次编写 `@layer sf.components { … }` 只会向已有的层添加规则，不会改变其顺序。

## 如何覆盖默认值

项目应在 `core.css` 之后加载的 CSS 中声明**自己的层叠层**，并在其中设置共享令牌。该层位于所有框架层之后，无论选择器的优先级如何，都可以覆盖 `sf.base` 中的普通声明。以下示例修改所有控件和区域的圆角：

```css
@layer project {
  :root {
    --sf-radius--ui: var(--sf-radius-1\/3);
    --sf-radius--surface: var(--sf-radius-1\/2);
  }
}
```

规则：

- 覆盖共享令牌（角色、基础值或刻度等级），避免覆盖单个组件的规则和变量（见[调整设计](/zh-hans/guide/colour/themes/#调整设计)）。
- 在 `core.css` 之后加载的 CSS 中声明项目层。如果在框架加载前就首次声明项目层，它会排在框架层之前，优先级也更低。
- 项目 CSS 中的普通层外声明也能覆盖 `sf.base` 中的角色或基础值。设置项目主题时，只需声明新值，无须提高选择器优先级（见[自定义项目主题](/zh-hans/guide/colour/themes/#自定义项目主题)）。
- `sf.*` 层属于框架。请将项目规则写在自己的层中。

扩展包（例如 `pro`）不为其组件创建独立层。它们也使用框架的 `sf.components`，必要时还使用 `sf.overrides` 和 `sf.states`。因此，项目层对扩展包组件和框架组件的优先级相同，均可覆盖两者。

## 如何确定哪条规则生效

发行版 CSS 包含嵌套的 `@supports`、`@layer` 和 `:where()`，仅查看源文件难以判断某个元素最终使用的层。请在浏览器开发者工具中查看元素的计算样式。布局文档还提供了可以直接在页面上使用的检查方法（见[组件自身的布局由父容器决定](/zh-hans/guide/utilities/layout/#在标记中排列组件的各部分)）。

## 另请参阅

- [令牌的声明位置](/zh-hans/guide/colour/design-tokens/#令牌的声明位置)：各类令牌所属的层。
- [自定义项目主题](/zh-hans/guide/colour/themes/#自定义项目主题)：如何在项目 CSS 中设置角色和基础值。
- [调整设计](/zh-hans/guide/colour/themes/#调整设计)：如何改变组件外观。
- [颜色](/zh-hans/guide/utilities/values/#颜色)：颜色工具类。
- [检查](/zh-hans/guide/colour/themes/#检查)：`core-layer-order` 契约。
