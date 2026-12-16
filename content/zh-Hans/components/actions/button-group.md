---
title: "按钮组"
description: "将相关按钮组合为具有共同外轮廓的控件。"
profile: reference
---

# 按钮组

:badge[sf-button-group]{variant=outline scheme=on-surface size=1/2} :badge[1.7.2]{variant=outline scheme=on-surface size=1/2}

按钮组将相近的操作放在同一个紧凑控件中。相邻按钮的边框合并，外侧保留圆角。适合对同一对象执行的一组相关操作。若要从多个值中选一项，请使用[分段选择器智能组件](/zh-hans/smart/actions/segmented/)，可采用按钮样式或带选中指示块的内凹轨道。

## 示例

:::example {id="components/button-group/overview" label="按钮组"}
:::

## 标记结构

上方示例展示了最简标记：容器 `<div class="sf-button-group">` 包含作为直接子元素的[按钮](/zh-hans/components/actions/buttons/) `sf-button`。

- 按钮必须是容器的直接子元素，按钮组只会连接这些元素。图标按钮 `sf-icon-button` 与文字按钮的连接方式相同。
- 必须通过 `aria-label` 或 `aria-labelledby` 为容器提供无障碍名称。若未提供角色，组件脚本会自动添加 `group`。
- 脚本按顺序为按钮添加分段类 `segment-start`、`segment-middle` 和 `segment-end`，并在添加或移除按钮时更新，无需手动设置这些类。
- 同一组按钮使用相同的尺寸和配色方案。无论外观如何，整组按钮共用一圈细灰色边框，相邻位置只有一条分隔线。按钮外观只改变填充色，因此组内透明按钮也会呈现有边框的效果。
- 带菜单的按钮请使用[分裂按钮](/zh-hans/components/actions/buttons/#带有菜单的按钮)。

## 变体

### 方向

按钮默认水平排列。在容器上设置 `data-orientation="vertical"` 可改为垂直排列：所有按钮占满组宽，整组共用一个外轮廓。垂直按钮组适合狭窄的侧栏。脚本也识别 `aria-orientation="vertical"`，并自动将其值移到 `data-orientation`。

:::example {id="components/button-group/orientation" label="方向"}
:::

### 图标按钮

按钮组也能连接图标按钮，例如组成格式工具栏。相邻按钮之间只有一条线，内侧为直角，外侧保持圆角。同一组中可以混用大小相同的图标按钮和文字按钮。

:::example {id="components/button-group/icon-buttons" label="按钮组内的图标按钮"}
:::

### 宽度不足时

当组宽超过容器时，按钮会自动改为占满宽度的垂直布局，共享外轮廓且连接处仅有一条线。空间足够时，按钮会恢复水平排列。按钮组不会横向滚动。若已显式设置 `data-orientation`，脚本会保留指定布局。

要保持单行排列，请为组设置 `overflow="more"`。放不下的按钮会收进末尾的“更多”（⋯）按钮，其外观和尺寸与整组一致。点击可打开包含图标和按钮名称的菜单，选择菜单项相当于点击原按钮。默认从末尾开始收纳，也可通过按钮的 `priority` 属性指定顺序：`priority="1"` 优先级最高，数值越大越早被收纳；未指定优先级的按钮最先收纳，`priority="pin"` 始终保留。主按钮和处于按下状态的按钮也会保留。脚本自动给收纳的按钮加上 `sf-button-group-out` 类，无需手写。

:::example {id="components/button-group/overflow" label="窄容器：垂直排列与“更多”按钮"}
:::

## 状态

### 按下的按钮

带有 `aria-pressed="true"` 或 `active` 类的按钮会高于相邻按钮，其边框绘制在共用边框上方。请仅为真正的切换按钮设置 `aria-pressed`；此类按钮可独立开关对应选项。主题选择是一种例外：在由带 `data-theme` 的 `sf-theme-button` 按钮组成的组中，Framework 自动设置 `aria-pressed`，所选模式的按钮处于按下状态（见[主题](/zh-hans/components/tools/theme/)）。

:::example {id="components/button-group/state-pressed" label="切换按钮组"}
:::

### 焦点

按 Tab 键移动焦点时，焦点环显示在当前按钮内部，覆盖共用边框，因此不会被相邻按钮裁切。鼠标点击不会显示焦点环。示例使用 `focus-visible` 类模拟焦点，CSS 对它与 `:focus-visible` 的处理方式相同。

:::example {id="components/button-group/state-focus" label="按钮组内的焦点"}
:::

## 无障碍

- 带 `group` 角色和无障碍名称的容器会向辅助技术说明这些按钮彼此相关。
- 每个按钮均可通过 Tab 键单独访问，并保留原生操作。按钮组不会拦截按键。
- 要从多个值中选择一项，请使用 Smart Button Group，它会创建 `radiogroup` 并管理单个 Tab 停靠点。仅为实现了完整方向键操作的工具栏指定 `toolbar` 角色。
- 脚本仅为支持 `aria-orientation` 的角色（`toolbar`、`radiogroup`、`tablist`、`menu`、`listbox`、`tree`）保留该属性，并从 `group` 角色上移除它。
- 对于从右向左的文字方向，分段的外侧圆角和边框会相应镜像。

## JavaScript

页面加载时，组件脚本会查找 `.sf-button-group` 组，设置角色、方向和分段类，并监听组内成员变化。对于稍后插入的标记，可以使用两个函数：

- `SF.ButtonGroup.init(target)`：初始化 `target` 内的所有按钮组（默认为 `document`）；若 `target` 本身也是按钮组，同样会初始化。
- `SF.ButtonGroup.sync(group)`：为一个组重新计算角色、方向和分段，一次调用更新一次。

组件不派发事件。Loader 发现 `.sf-button-group` 时会加载组件脚本，`SF.ButtonGroup` 随之可用。当 `window` 上触发 `sf-loader-init` 事件时，`SF.Loader` 已经可用。组件注册后，`SF.Loader.ready('ButtonGroup', callback)` 会调用回调函数：

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ButtonGroup', () => {
  SF.ButtonGroup.init(document.querySelector('#toolbar-area'));
}));
```

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-button-group` |
| 组成部分 | `sf-button-group-message`, `sf-button-group-message--size-1/2`, `sf-button-group-message--size-1/3`, `sf-button-group-message--size-2`, `sf-button-group-out` |
| 修饰类 | `sf-button-group--invalid` |

同一份样式表还包含[分段选择器](/zh-hans/smart/actions/segmented/#为开发者)的轨道类，由 `sf-segmented` 设置，不属于按钮组的配置项：`sf-button-group--backdrop-color`、`sf-button-group--backdrop-media`、`sf-button-group--folded`、`sf-button-group--full-width`、`sf-button-group--on-surface`、`sf-button-group--plate-raised`、`sf-button-group--primary`、`sf-button-group--radius-default`、`sf-button-group--radius-rounded`、`sf-button-group--radius-square`、`sf-button-group--secondary`、`sf-button-group--segmented`、`sf-button-group--size-1/2`、`sf-button-group--size-1/3`、`sf-button-group--size-2`、`sf-button-group--size-3`、`sf-button-group-count`、`sf-button-group-icon-only`、`sf-button-group-label--hidden`、`sf-button-group-narrow`、`sf-button-group-plate`、`sf-button-group-segment`。按钮组无需使用这些类。

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-button-group`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-button-group-background-color` | 默认状态下分段轨道的填充色。 | `var(--sf-surface-container)`；取决于外观。 |
| `--sf-button-group-padding` | 分段轨道四周的内边距，同时决定分段间距，使选中指示块的圆角与轨道保持同心。 | `var(--sf-a4)`；取决于外观和尺寸。 |
| `--sf-button-group-radius` | 轨道的圆角半径。默认使用与相邻按钮相同的系统圆角。分段和选中指示块的圆角半径等于轨道的圆角半径减去内边距，最小为 `a2`，这样可以保持各层圆角同心。显式设置的 `radius` 属性优先。 | `var(--sf-button-radius, var(--sf-radius--ui))`；取决于外观和尺寸。 |
| `--sf-button-group-color` | 未选分段在默认状态下的文字和图标颜色；悬停、按下和禁用状态仍使用各自的颜色。 | `var(--sf-on-surface-container-variant)`；取决于外观。 |
| `--sf-button-group-plate-background-color` | 选中分段下方指示块的填充色；禁用状态保留自己的填充色。 | `var(--sf-place--plate, light-dark(var(--sf-surface-raised), var(--sf-surface-container-active)))`；取决于外观和配色方案。 |
| `--sf-button-group-plate-color` | 选中分段指示块上文字、图标和数字的颜色。 | `var(--sf-place--on-plate, var(--sf-on-surface))`；取决于外观和配色方案。 |
| `--sf-button-group-count-color` | 未选分段上数字的颜色；选中时使用指示块上内容的颜色。 | `currentColor`；取决于外观。 |

```css
.sf-button-group {
  --sf-button-group-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-button-group`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-button-group--count-gap` | 未指定，由修饰类设置，例如 `.sf-button-group.sf-button-group--segmented`：`var(--sf-ui-1--text-space-x)` | `margin-inline-start` |
| `--sf-button-group--padding` | 未指定，由修饰类设置，例如 `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group-padding, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-ui-1--space-y-tightness-low)))` | `--sf-button-group--plate-inner-radius`, `gap`, `padding`, `--sf-button-group--segment-padding-block`, `--sf-button-group--segment-padding-inline-start`, `--sf-button-group--segment-padding-inline-end` |
| `--sf-button-group--plate-fill` | 未指定，由修饰类设置，例如 `.sf-button-group--segmented.sf-button-group--primary`：`var(--sf-button-group-plate-background-color, var(--sf-primary))` | `--sf-button--background-color`, `background-color` |
| `--sf-button-group--plate-inner-radius` | 未指定，由修饰类设置，例如 `.sf-button-group.sf-button-group--segmented`: `max(var(--sf-a2), calc(var(--sf-button-group--plate-radius) - var(--sf-button-group--padding)))` | `border-radius` |
| `--sf-button-group--plate-radius` | 未指定，由修饰类设置，例如 `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group-radius, var(--sf-button-radius, var(--sf-radius--ui)))` | `--sf-button-group--radius`, `--sf-button-group--plate-inner-radius` |
| `--sf-button-group--plate-shadow` | 未指定，由修饰类设置，例如 `.sf-button-group--segmented.sf-button-group--primary`：`none` | `--sf-button--box-shadow`, `box-shadow` |
| `--sf-button-group--plate-variant` | 未指定，由修饰类设置，例如 `.sf-button-group--segmented.sf-button-group--plate-raised`：`var(--sf-on-surface-raised-variant)` | `--sf-on-surface-variant` |
| `--sf-button-group--radius` | 未指定，由修饰类设置，例如 `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group--plate-radius)` | `border-radius` |
| `--sf-button-group--segment-padding-block` | 未指定，由修饰类设置，例如 `.sf-button-group--segmented > .sf-button-group-segment`：`max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-top) - var(--sf-button-group--padding)))` | `padding-top`, `padding-bottom`, `padding-block`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-button-group--segment-padding-inline-end` | 未指定，由修饰类设置，例如 `.sf-button-group--segmented > .sf-button-group-segment`：`max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-inline-end) - var(--sf-button-group--padding)))` | `padding-inline-end` |
| `--sf-button-group--segment-padding-inline-start` | 未指定，由修饰类设置，例如 `.sf-button-group--segmented > .sf-button-group-segment`：`max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-inline-start) - var(--sf-button-group--padding)))` | `padding-inline-start` |
| `--sf-button-group--text-height` | 未指定，由修饰类设置，例如 `.sf-button-group.sf-button-group--segmented`：`var(--sf-text-height-1)` | `line-height` |
| `--sf-button-group--text-size` | 未指定，由修饰类设置，例如 `.sf-button-group.sf-button-group--segmented`：`var(--sf-text-size-1)` | `font-size` |

## 另请参阅

- [按钮](/zh-hans/components/actions/buttons/)
- [分段选择器智能组件](/zh-hans/smart/actions/segmented/)
