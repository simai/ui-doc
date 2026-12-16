---
title: "进度刻度"
description: "以十个部分显示操作进度，每十个百分比一个部分。"
profile: reference
---

# 进度刻度

:badge[sf-progress-scale]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

刻度将操作过程划分为十个区间，每个区间代表百分之十。当普通条形进度显示过于抽象时，例如在轮廓填充、设置步骤中，刻度能更直观地表达进度：如果值变化平滑，可使用[进度指示器](/zh-hans/components/feedback/progress-bar/)。搭配属性 `data-steps` 后，刻度变为 2–10 区间的等级，例如“4 out of 5”。

## 示例

:::example {id="components/progress-scale/basic" label="进度值为 60% 的刻度"}
:::

## 标记结构

最简标记是带属性的空区块 `sf-progress-scale`。脚本会自动生成内部结构：`sf-progress-scale-container` 容器内含十个 `sf-progress-scale-block` 区段，`sf-progress-scale-text` 标签显示百分比。

- 值设定为 `data-value`，范围从 0 到 100。区域按向下取整到十的规则填充：31% 填充三个区域，第四个区域仅从 40% 开始。
- `data-meter="true"` 使该标尺成为数量标尺（`role="meter"`），而非操作步骤的标尺。
- 尺寸设置为 `data-size`，状态为 `data-tone`。脚本为其添加了类 `sf-progress-scale--size-*`、`sf-progress-scale--<状态>` 和 `sf-progress-scale--<十>`，并移除了其他类，因此无需手动编写这些类。
- `data-steps` 从 2 到 10 表示由若干段组成的等级刻度为参见 [等级](#级别)。
- `data-warning-at` 和 `data-error-at`为百分比阈值：第一个阈值以警告色绘制，第二个阈值以错误色绘制，若 `data-tone` 未设定更严重的状态则适用。
- `data-show-text="false"` 隐藏带有数字的标签文字。
- 量表名称由 `data-label` 定义，屏幕读数语音替代数字部分为 `data-value-text`。

## 变体

### 状态类型

状态设定填充区域的颜色。在没有属性时，区域采用主题的默认颜色。`data-tone` 采用 `neutral`（灰色），`info`，`success`，`warning` 和 `error`。

:::example {id="components/progress-scale/status" label="刻度状态"}
:::

### 级别

`sf-progress-scale--level` · [参考](#类名)

使用 `data-steps` 指定 2 至 10 个区段，使刻度按等级而非百分比显示。设置 `data-steps="5"` 和 `data-value="80"` 时，四个区段点亮，行末显示“4 / 5”，屏幕阅读器播报“5 级中的第 4 级”。与百分比一样，区段数向下取整。`data-value-text` 用自定义文字取代数值，例如密码强度“良好”。脚本会自动添加 `sf-progress-scale--level` 类。

:::example {id="components/progress-scale/level" label="五个区域的等级"}
:::

### 尺寸

五级台阶 `data-size`为`1/3`, `1/2`, `1`, `2` 和 `3`为改变区域高度和标签文字的缩放比例，但不改变区域数量。默认值为 `1`。

:::example {id="components/progress-scale/sizes" label="量表尺寸"}
:::

### 行内

`sf-progress-scale--line-1/2`、`sf-progress-scale--line-1`、`sf-progress-scale--line-2` · [参考](#类名)

类 `sf-progress-scale--line-1/2`、`sf-progress-scale--line-1` 和 `sf-progress-scale--line-2` 将刻度置于同一层级的文本行内：块获取行高，而标签则出现在各部分的右侧。这样刻度便能置于表格或列表的一行内，且不改变其行高。

:::example {id="components/progress-scale/line" label="文本行中的刻度条"}
:::

## 无障碍

- 脚本对区块 `role="progressbar"`、`aria-valuemin="0"`、`aria-valuemax="100"` 和 `aria-valuenow` 下注，容器通过 `aria-hidden="true"` 隐藏区域。
- 请通过 `data-label` 或 `aria-labelledby` 指定名称，或在可见的标签文字上标注：否则，屏幕阅读器仅会播报数字。
- 当百分比意义不大时（“10步中的3步”），请设置 `data-value-text`为它将变为 `aria-valuetext`。

## JavaScript

组件脚本在页面加载及后续添加的标记中查找 `.sf-progress-scale`。要修改已绘制的刻度，请调用 `SF.ProgressScale.setState(element, state)`：字段 `value`、`size`、`status`、`showText`、`label`、`valueText`、`meter`、`steps`、`warningAt` 和 `errorAt` 会更新与属性相同的内容。`SF.ProgressScale.getState(element)` 返回当前值。

:::example {id="components/progress-scale/update" label="从脚本中更改值"}
:::

```js
const scale = document.querySelector('#profile-progress');
SF.ProgressScale.setState(scale, {value: 80});
```

组件注册类 `ProgressScale`。当 `window` 上触发 `sf-loader-init` 事件时，`SF.Loader` 已经可用。注册完成后，`SF.Loader.ready('ProgressScale', callback)` 会传入该类。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ProgressScale', (ProgressScale) => {
  const scale = new ProgressScale({param: {value: 30, size: '1', label: '填写个人资料'}});
  document.querySelector('#profile').append(scale.render());
}));
```

参数：`value`, `size`, `status`, `showText`, `label`, `valueText`, `meter`, `steps`, `warningAt`, `errorAt`。组件不会发送事件。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-progress-scale` |
| 组成部分 | `sf-progress-scale-block`, `sf-progress-scale-container`, `sf-progress-scale-text` |
| 修饰类 | `sf-progress-scale--10`, `sf-progress-scale--100`, `sf-progress-scale--20`, `sf-progress-scale--30`, `sf-progress-scale--40`, `sf-progress-scale--50`, `sf-progress-scale--60`, `sf-progress-scale--70`, `sf-progress-scale--80`, `sf-progress-scale--90`, `sf-progress-scale--error`, `sf-progress-scale--info`, `sf-progress-scale--level`, `sf-progress-scale--line-1`, `sf-progress-scale--line-1/2`, `sf-progress-scale--line-2`, `sf-progress-scale--neutral`, `sf-progress-scale--success`, `sf-progress-scale--warning` |
| 尺寸 | `sf-progress-scale--size-1`, `sf-progress-scale--size-1/2`, `sf-progress-scale--size-1/3`, `sf-progress-scale--size-2`, `sf-progress-scale--size-3` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-progress-scale`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-progress-scale-fill-color` | 已填充的段落：无状态——使用主题的主色调，有状态——使用该状态的对应颜色，若该变量未定义。 | `var(--sf-primary)`；取决于状态。 |
| `--sf-progress-scale-track-color` | 尚未填写的段落。 | `var(--sf-surface-container)` |
| `--sf-progress-scale-segment-gap` | 十个段落之间的距离。 | `var(--sf-a2)` |
| `--sf-progress-scale-radius` | 每个段落的角度。 | `var(--sf-radius-1/3)` |
| `--sf-progress-scale-color` | 可见百分比。 | `var(--sf-on-surface-variant)` |
| `--sf-progress-scale-gap` | 段落之间的间距和百分比。 | `var(--sf-space-1/4)`；取决于尺寸。 |

```css
.sf-progress-scale {
  --sf-progress-scale-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-progress-scale`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-progress-scale--fill-color` | `var(--sf-progress-scale-fill-color, var(--sf-primary))` | `background-color` |
| `--sf-progress-scale--font-size` | 未指定，由修饰类设置，例如 `.sf-progress-scale--size-1/3`：`var(--sf-text-size-1/4)` | `font-size` |
| `--sf-progress-scale--gap` | 未指定，由修饰类设置，例如 `.sf-progress-scale--size-1/3`：`var(--sf-progress-scale-gap, var(--sf-space-1/4))` | `gap` |
| `--sf-progress-scale--line-height` | 未指定，由修饰类设置，例如 `.sf-progress-scale--size-1/3`：`var(--sf-text-height-1/4)` | `line-height` |
| `--sf-progress-scale-container--height` | 未指定，由修饰类设置，例如 `.sf-progress-scale--size-1/3 .sf-progress-scale-container`：`var(--sf-a4)` | `height` |

## 另请参阅

- [进度条](/zh-hans/components/feedback/progress-bar/)
- [进度条为智能组件](/zh-hans/smart/feedback/progress-scale/)
