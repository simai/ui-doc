---
title: "外观"
description: "了解何时用设置、模板或新组件改变外观，页面可以使用哪些公开的 CSS 变量和类，以及各状态的变量如何跨组合组件层级传递。"
---

# 外观

组件的外观有三种调整方式，具体选择取决于要改动什么。本页介绍如何选择合适的方式、组件公开的 CSS 变量、宿主元素上的状态，以及变量如何在组合组件中传递。

## 选择设置、模板或新组件

| 要更改的内容 | 做法 |
|:---|:---|
| 颜色、尺寸、密度、圆角或图标 | 保留模板，调整**设置**。 |
| 重新排列现有部件，或改变负责渲染它们的组件，但公开接口保持一致 | 使用另一个**模板**。 |
| 公开接口或宿主端口 | 创建**新组件**，按用途命名。 |

模板按布局命名，例如 `rows`、`cards` 和 `rail`，不使用产品名称。以下 `sf-record-list` 仅用于说明，发行包中没有这个标签：

```html
<sf-record-list collection="orders" template="cards" size="1/2"></sf-record-list>
```

## 页面可以调整的内容

组件需要声明允许页面调整的外观属性：

- `css-variables` 是**必填项**，包含 5–10 个公开变量，每个变量都说明自己的类型及其控制的状态。
- `parts` 是可选项，列出页面允许使用的类名。因为组件在普通 DOM 中渲染，这里使用 CSS 类，而非 `::part`。

以下是发行包中 `sf-switch` 的声明：

```json
"css-variables": {
  "--sf-switch-color": {"type": "color", "state": "default"},
  "--sf-switch-background-color": {"type": "color", "state": "default"},
  "--sf-switch-border-color": {"type": "color", "state": "default"},
  "--sf-switch-border-width": {"type": "length", "state": "default"},
  "--sf-switch-radius": {"type": "length", "state": "default"},
  "--sf-switch-gap": {"type": "length", "state": "default"},
  "--sf-switch-checked-background-color": {"type": "color", "state": "checked"},
  "--sf-switch-checked-thumb-color": {"type": "color", "state": "checked"}
},
"host-states": {"data-inherited": "boolean"}
```

其余样式属于内部实现。页面如果依赖组件的私有类，一旦模板发生变化，相关样式就可能失效。

## 为每种状态提供变量

- 每个允许页面改变配色的可见状态都有各自的公开变量，例如 `--sf-switch-checked-background-color`。
- 状态对应的样式规则应读取公开变量，并以角色令牌作为回退值，不能直接跳过公开变量只读取令牌：

  ```css
  .sf-switch:has(input:checked):not(:has(input:disabled)) .sf-switch-toggler {
    --sf-switch-toggler--background-color: var(--sf-switch-checked-background-color, var(--sf-primary));
  }
  ```

- 决定视图如何变化的状态需要体现在宿主元素上，并声明在 `host-states` 中，详见[标记与模板](/zh-hans/guide/smart-components/markup/)。
- 代码以 `--sf-<tag>-<name>` 形式读取并设置回退值的变量，必须在 `css-variables` 中声明，否则检查不会通过。

## 变量层级

可以在四个层级设置变量，依次为主题、外层组合组件、嵌套组合组件和部件。距离目标最近的设置生效。为某个部件设置的值不会影响使用相同标签的相邻部件。

```css
/* 整个主题 */
:root { --sf-switch-checked-background-color: var(--sf-success); }
/* 单个组合组件 */
#checkout { --sf-switch-checked-background-color: var(--sf-primary); }
/* 按角色指定组合组件中的一个部件 */
#checkout [data-sf-role=gift] { --sf-switch-checked-background-color: var(--sf-warning); }
```

## 组合组件传递变量

组合组件声明将哪些部件变量向外公开。页面可以在组合组件的宿主上设置变量，也可以通过角色选择器（例如 `[data-sf-role=gift]`）为其中一个部件设置变量。通过 portal 渲染的浮层会继承宿主公开声明的变量的计算值。

## 另请参阅

- [标记与模板](/zh-hans/guide/smart-components/markup/)介绍如何在标记中体现状态。
- [名称与共享词汇](/zh-hans/guide/smart-components/names/)介绍为什么标签名不包含外观信息。
- [对话框与面板](/zh-hans/guide/smart-components/layers/)介绍如何通过 portal 渲染浮层。
