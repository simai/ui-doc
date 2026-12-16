---
title: "进度条"
description: "显示操作进度，当执行比例可表示为百分比时。"
profile: reference
---

# 进度条

:badge[sf-progress-bar]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

进度指示器用于显示操作的进度，当可以将完成比例表示为 0 到 100% 时使用。对于没有已知百分比的操作，请使用 [spinner](/zh-hans/components/feedback/spinner/)，对于分阶段操作，请使用 [进度条](/zh-hans/components/feedback/progress-scale/)。

## 示例

:::example {id="components/progress-bar/basic" label="进度条从右侧显示"}
:::

## 标记结构

上方示例展示了最小的布局。各部分嵌套关系如下：`sf-progress-bar` → 路径 `sf-progress-bar-main` → 填充 `sf-progress-bar-progress`。

- 该值设置属性 `data-value`，范围为 0 到 100。组件脚本会设置填充宽度和无障碍属性；没有脚本时，条带为空。
- 块和路径占据整行的宽度；右边的数字将路径精确地压缩其自身的宽度。
- 脚本会在`sf-progress-bar-text`中自行输出百分比数值，如果指定了值的位置。无需在标记中重复书写。
- 所有车道的路径均为单一中性填充，两端在任何厚度下均呈圆角。
- `data-meter="true"` 将条带转换为数量尺（`role="meter"`）：存储空间的占用情况、已消耗的配额。在数量尺上，体积始终已知：从 `data-meter="true"` 属性 `data-indeterminate` 不再生效。
- 条带名称设置为 `data-label`；`data-value-text` 替换屏幕播报中的数字，例如「5 个文件中的第 3 个」。

## 变体

### 状态类型

状态设定填充颜色。若无属性，则使用主题的默认颜色。属性 `data-tone` 接受 `neutral`（灰色，与点和徽标相同）、`info`、`success`、`warning` 和 `error`。脚本根据属性设置类 `sf-progress-bar--<状态>` 并移除其他类，因此状态由属性设定，而非类。

:::example {id="components/progress-bar/status" label="进度状态"}
:::

### 尺寸

`sf-progress-bar--size-1/3`、`sf-progress-bar--size-1/2`、`sf-progress-bar--size-1` · [参考](#类名)

五级台阶为`sf-progress-bar--size-1/3`、`sf-progress-bar--size-1/2`、`sf-progress-bar--size-1`、`sf-progress-bar--size-2` 和 `sf-progress-bar--size-3`为会改变路径厚度和数字的倍数。在没有类的情况下，脚本会设置第 `1` 级。

:::example {id="components/progress-bar/sizes" label="进步的尺寸"}
:::

### 值的位置

属性 `data-position` 指定文本的位置：`top`为行首和行尾显示标题与数字，`inline-end`为行尾显示数字，`none`为仅显示线条。 路径内无文本。 当用户需要精确值时，才显示数字。

:::example {id="components/progress-bar/position" label="值的位置"}
:::

## 状态

### 工作大小未知

`sf-progress-bar--indeterminate` · [参考](#类名)

目前工作大小未知时，请设置 `data-indeterminate="true"`：脚本设置 `sf-progress-bar--indeterminate`，填充段沿路径移动，但数值不显示。当大小确定后，请移除该属性并设置 `data-value`——填充段将从该值开始填充。在系统设置中若启用运动减慢，则填充段将保持原位。

:::example {id="components/progress-bar/indeterminate" label="工作大小未知"}
:::

### 暂停

`sf-progress-bar--paused` · [参考](#类名)

`data-paused="true"` 显示工作已暂停：脚本设置了 `sf-progress-bar--paused`，且正在运行的带宽段陷入停滞。如果该带宽段状态较平稳（`error` 仍为错误），则以警告色绘制该带宽段；而屏幕播报器会听到「35%，暂停中」——`data-value-text` 用于此场景并不需要。旁边请用文字说明工作为何暂停，以及如何继续。

:::example {id="components/progress-bar/paused" label="暂停工作"}
:::

## 无障碍

- 脚本将下注于区块 `role="progressbar"`、`aria-valuemin="0"`、`aria-valuemax="100"` 和 `aria-valuenow`，并同时更新其值。
- 名称为你的部分：请指定 `data-label`（“报告加载”）或通过 `aria-labelledby` 将该模块与可见的标签文字关联。若无名称，屏幕阅读器将仅播报数字，且页面上两条线条将无法区分。
- 当百分比意义不大时，请设置 `data-value-text`为它将变为 `aria-valuetext`。
- 等待操作结束的区域在其结束前会收到 `aria-busy="true"`。

## JavaScript

组件脚本在页面加载时会查找 `.sf-progress-bar` 块，并根据属性绘制它们。要修改已绘制的条形，调用 `SF.ProgressBar.setState(element, state)`：字段 `value`、`status`、`textPosition`、`size`、`label`、`valueText`、`indeterminate`、`paused` 和 `meter` 会更新与属性相同的内容。`SF.ProgressBar.getState(element)` 会返回这些字段的当前值。两个函数均可接受一个块或其内部的任意元素。

:::example {id="components/progress-bar/update" label="从脚本中更改值"}
:::

```js
const bar = document.querySelector('#upload-progress');
SF.ProgressBar.setState(bar, {value: 100, status: 'success'});
```

组件注册类 `ProgressBar`，用于聚合参数条带。`SF.Loader` 在事件 `sf-loader-init` 发生时出现在 `window`；`SF.Loader.ready('ProgressBar', callback)` 在类注册时将其传递。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ProgressBar', (ProgressBar) => {
  const bar = new ProgressBar({
    param: {value: 40, size: '1', textPosition: 'inline-end', label: '报告加载中'},
  });
  document.querySelector('#report').append(bar.render());
}));
```

参数：`value`, `size` (`1/3`, `1/2`, `1`, `2`, `3`), `textPosition`, `status`, `label`, `valueText`, `indeterminate`, `paused`, `meter`。组件不会发送事件。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-progress-bar` |
| 组成部分 | `sf-progress-bar-head`, `sf-progress-bar-label`, `sf-progress-bar-main`, `sf-progress-bar-progress`, `sf-progress-bar-text` |
| 修饰类 | `sf-progress-bar--error`, `sf-progress-bar--indeterminate`, `sf-progress-bar--info`, `sf-progress-bar--inline`, `sf-progress-bar--neutral`, `sf-progress-bar--paused`, `sf-progress-bar--success`, `sf-progress-bar--warning` |
| 尺寸 | `sf-progress-bar--size-1`, `sf-progress-bar--size-1/2`, `sf-progress-bar--size-1/3`, `sf-progress-bar--size-2`, `sf-progress-bar--size-3` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-progress-bar`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-progress-bar-fill-color` | 填充部分：无状态时——使用主题的主色；有状态时——使用该状态的指定颜色，若未定义该变量则使用主题主色。 | `var(--sf-primary)`；取决于状态。 |
| `--sf-progress-bar-track-color` | 已填充部分下方的轨道。 | `var(--sf-surface-container)` |
| `--sf-progress-bar-height` | 路径厚度。 | `var(--sf-a8)`；取决于尺寸。 |
| `--sf-progress-bar-radius` | 小路的角和填充部分的角。 | `var(--sf-radius-circle)` |
| `--sf-progress-bar-color` | 可见百分比。 | `var(--sf-on-surface-variant)` |
| `--sf-progress-bar-gap` | 车道与百分比之间的距离。 | `var(--sf-space-1/3)`；取决于尺寸。 |
| `--sf-progress-bar-track-size` | 行内路径的固有宽度：64，若未指定；数字位于路径旁，而非路径上。 | `var(--sf-d6)`；取决于 inline |

```css
.sf-progress-bar {
  --sf-progress-bar-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-progress-bar`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-progress-bar--font-size` | 未指定，由修饰类设置，例如 `.sf-progress-bar.sf-progress-bar--size-1`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-progress-bar--gap` | 未指定，由修饰类设置，例如 `.sf-progress-bar--size-1`：`var(--sf-progress-bar-gap, var(--sf-space-1/3))` | `gap` |
| `--sf-progress-bar--line-height` | 未指定，由修饰类设置，例如 `.sf-progress-bar.sf-progress-bar--size-1`：`var(--sf-text-height-1/2)` | `line-height` |
| `--sf-progress-bar--track-size` | 未指定，由修饰类设置，例如 `.sf-progress-bar.sf-progress-bar--inline`：`var(--sf-d6)` | `width` |
| `--sf-progress-bar-main--background-color` | 未指定，由修饰类设置，例如 `.sf-progress-bar .sf-progress-bar-main`：`var(--sf-progress-bar-track-color, var(--sf-surface-container))` | `background-color` |
| `--sf-progress-bar-main--border-radius` | 未指定，由修饰类设置，例如 `.sf-progress-bar .sf-progress-bar-main`：`var(--sf-progress-bar-radius, var(--sf-radius-circle))` | `border-radius` |
| `--sf-progress-bar-main--height` | 未指定，由修饰类设置，例如 `.sf-progress-bar--size-1 .sf-progress-bar-main`：`var(--sf-a8)` | `height` |
| `--sf-progress-bar-progress--background-color` | 未指定，由修饰类设置，例如 `.sf-progress-bar .sf-progress-bar-progress`：`var(--sf-progress-bar-fill-color, var(--sf-primary))` | `background-color` |
| `--sf-progress-bar-progress--border-radius` | 未指定，由修饰类设置，例如 `.sf-progress-bar .sf-progress-bar-progress`：`var(--sf-progress-bar-radius, var(--sf-radius-circle))` | `border-radius` |

## 另请参阅

- [进度刻度](/zh-hans/components/feedback/progress-scale/)
- [加载指示器](/zh-hans/components/feedback/spinner/)
- [进度为智能组件](/zh-hans/smart/feedback/progress-bar/)
