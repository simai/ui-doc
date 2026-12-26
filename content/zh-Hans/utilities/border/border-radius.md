---
title: "圆角"
description: "按半径等级或角色设置整个元素、一侧或单个角的圆角。"
---

# 圆角

`radius-*` 使用框架半径等级设置 `border-radius`。可设置所有角、一侧的两个角或单个角。适用于需要调整默认角色半径的特定元素，或需要与组件圆角一致的项目内容块。

## 示例

### 半径等级

各级从直角到圆形。示例下方标出所用的类。

:::example {id="utilities/border/border-radius" label="半径等级"}
:::

### 圆角角色

`radius-ui` 用于控件，`radius-surface` 用于内容块。嵌套在块中的控件圆角小于外部块的圆角。

:::example {id="utilities/border/border-radius-semantic" label="圆角角色与别名"}
:::

### 单边

单边类为指定一侧的两个角设置圆角，其他角保持直角。

:::example {id="utilities/border/border-radius-sides" label="一侧的圆角"}
:::

### 单角

单角类只改变一个角。水平方向使用逻辑名称，因此从右到左书写时，圆角会移至对应的另一侧。

:::example {id="utilities/border/border-radius-corners" label="单个圆角"}
:::

### 视口宽度

宽度前缀从指定视口宽度起生效。调整窗口：窄屏时为直角，从 `md` 起出现圆角，从 `xl` 起横条变为胶囊形。

:::example {id="utilities/border/border-radius-responsive" label="按视口宽度切换半径"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `radius-{value}` | `border-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-ui` | `border-radius: var(--sf-radius--ui)` | — |
| `radius-surface` | `border-radius: var(--sf-radius--surface)` | — |
| `radius-top-{value}` | `border-start-start-radius: var(--sf-radius-{value}); border-start-end-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-{value}` | `border-end-start-radius: var(--sf-radius-{value}); border-end-end-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-inline-start-{value}` | `border-start-start-radius: var(--sf-radius-{value}); border-end-start-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-inline-end-{value}` | `border-start-end-radius: var(--sf-radius-{value}); border-end-end-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-inline-start-{value}` | `border-start-start-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-inline-end-{value}` | `border-start-end-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-inline-start-{value}` | `border-end-start-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-inline-end-{value}` | `border-end-end-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-ui` | `border-start-start-radius: var(--sf-radius--ui); border-start-end-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-ui` | `border-end-start-radius: var(--sf-radius--ui); border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-inline-start-ui` | `border-start-start-radius: var(--sf-radius--ui); border-end-start-radius: var(--sf-radius--ui)` | — |
| `radius-inline-end-ui` | `border-start-end-radius: var(--sf-radius--ui); border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-top-inline-start-ui` | `border-start-start-radius: var(--sf-radius--ui)` | — |
| `radius-top-inline-end-ui` | `border-start-end-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-inline-start-ui` | `border-end-start-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-inline-end-ui` | `border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-top-surface` | `border-start-start-radius: var(--sf-radius--surface); border-start-end-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-surface` | `border-end-start-radius: var(--sf-radius--surface); border-end-end-radius: var(--sf-radius--surface)` | — |
| `radius-inline-start-surface` | `border-start-start-radius: var(--sf-radius--surface); border-end-start-radius: var(--sf-radius--surface)` | — |
| `radius-inline-end-surface` | `border-start-end-radius: var(--sf-radius--surface); border-end-end-radius: var(--sf-radius--surface)` | — |
| `radius-top-inline-start-surface` | `border-start-start-radius: var(--sf-radius--surface)` | — |
| `radius-top-inline-end-surface` | `border-start-end-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-inline-start-surface` | `border-end-start-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-inline-end-surface` | `border-end-end-radius: var(--sf-radius--surface)` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:radius-0`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-radius-0` | `var(--sf-a0)` |
| `--sf-radius-1/3` | `0.125rem; 从视口宽度 lg: var(--sf-a2)` |
| `--sf-radius-1/2` | `0.25rem; 从视口宽度 lg: var(--sf-a4)` |
| `--sf-radius-1` | `var(--sf-a8)` |
| `--sf-radius-2` | `var(--sf-b2); 从视口宽度 lg: var(--sf-b6)` |
| `--sf-radius-3` | `var(--sf-b6); 从视口宽度 lg: var(--sf-c2)` |
| `--sf-radius-4` | `var(--sf-c2); 从视口宽度 lg: var(--sf-c6)` |
| `--sf-radius--ui` | `var(--sf-radius-1\/2)` |
| `--sf-radius--surface` | `var(--sf-radius-1)` |
| `--sf-radius-square` | `0` |
| `--sf-radius-rounded` | `1000px` |

CSS 变量名中的斜杠需转义，如 `var(--sf-radius-1\/3)`。

## 用法

### 半径等级

最小的四级在所有视口宽度下相同。从 `radius-2` 开始，各级半径在 `lg` 及更宽的视口上增大。

| 类 | 令牌 | 小于 `lg` | 从 `lg` 起 |
| :--- | :--- | ---: | ---: |
| `radius-0` | `--sf-radius-0` | 0 | 0 |
| `radius-1/3` | `--sf-radius-1\/3` | 2px | 2px |
| `radius-1/2` | `--sf-radius-1\/2` | 4px | 4px |
| `radius-1` | `--sf-radius-1` | 8px | 8px |
| `radius-2` | `--sf-radius-2` | 12px | 16px |
| `radius-3` | `--sf-radius-3` | 16px | 24px |
| `radius-4` | `--sf-radius-4` | 24px | 32px |
| `radius-rounded` | `--sf-radius-rounded` | 1000px | 1000px |

数值按 `1rem = 16px` 计算。等级以 `rem` 表示，因此圆角会随根字号增大。

### 圆角角色

按用途选择角色，角色从尺寸等级中取值。

| 类 | 令牌 | 值 | 场景 |
| :--- | :--- | :--- | :--- |
| `radius-ui` | `--sf-radius--ui` | `radius-1/2`，4 px | 输入框、按钮、复选框等小控件 |
| `radius-surface` | `--sf-radius--surface` | `radius-1`，8 px | 卡片、面板、模态框等大块区域 |

普通组件已使用自身角色对应的圆角。仅当具体元素需要不同的半径时才需额外添加圆角类。

```html
<section class="bg-surface-container p-3 radius-surface">
  <div class="bg-surface p-2 radius-ui">嵌套区块</div>
</section>
```

### 单边与单角

每个等级和角色都有单边和单角变体。水平边采用 `inline-start` 和 `inline-end`，会随书写方向改变。

| 模式 | 设置的角 |
| :--- | :--- |
| `radius-top-{value}` | 上方两角 |
| `radius-bottom-{value}` | 下方两角 |
| `radius-inline-start-{value}` | 行首一侧的两角 |
| `radius-inline-end-{value}` | 行尾一侧的两角 |
| `radius-top-inline-start-{value}` | 上方行首角 |
| `radius-top-inline-end-{value}` | 上方行尾角 |
| `radius-bottom-inline-start-{value}` | 下方行首角 |
| `radius-bottom-inline-end-{value}` | 下方行尾角 |

可为卡片页头和页脚分别设置上侧和下侧圆角，使其与卡片外形贴合：

```html
<div class="radius-top-surface">卡片头部</div>
<div class="radius-bottom-surface">卡片底部</div>
```

### 别名

- `radius-square` 等同于 `radius-0`。

`radius-round` 和 `radius-default` 已移除。用 `radius-rounded` 替换 `radius-round`。对于 `radius-default`，内容块改用 `radius-surface`，控件改用 `radius-ui`。

## 限制

- 单边和单角类使用逻辑属性（如 `border-start-start-radius`）。对于不支持它们的浏览器，发行版会根据祖先的 `dir="rtl"` 设置物理角。
- 圆角本身不会裁切内容。若后代的图片或背景超出圆角，请在同一元素上添加 `overflow-hidden`。
- 此系列没有状态前缀。

## 相关内容

- [边框宽度](/zh-hans/utilities/border/border-width/)
- [边框颜色](/zh-hans/utilities/border/border-color/)
- [边框、圆角与层级](/zh-hans/guide/size-and-type/borders-and-radii/#边框)
