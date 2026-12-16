---
title: "进度环"
description: "在控件大小的环形区域中展示完成比例，仅使用 CSS 类，无需脚本。"
profile: reference
---

# 进度环

:badge[sf-progress-ring]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

进度环以控件大小的圆环显示 0 到 100 的值，适合工具栏、列表行或头像周围。组件只提供样式，通过区块上的变量设置数值，无需脚本。若任务进行中需要更新进度，可使用[进度环](/zh-hans/smart/feedback/progress-ring/)智能组件。它会生成相同的标记，并管理数值、角色和名称。页面正文中的长时间任务适合使用[进度条](/zh-hans/components/feedback/progress-bar/)。

## 示例

:::example {id="components/progress-ring/basic" label="带百分比的进度环"}
:::

## 标记结构

```html
<div class="sf-progress-ring sf-progress-ring--size-2" style="--sf-progress-ring--value: 62">
  <span class="sf-progress-ring-indicator" role="progressbar" aria-label="文件上传"
        aria-valuemin="0" aria-valuemax="100" aria-valuenow="62"></span>
  <span class="sf-progress-ring-content" aria-hidden="true">62&nbsp;%</span>
</div>
```

- `sf-progress-ring` 是圆环的外层容器。通过变量 `--sf-progress-ring--value` 设置数值，范围是 0 至 100。
- `sf-progress-ring-indicator` 是由轨道和填充部分组成的圆环。请在此元素上设置供屏幕阅读器使用的角色、数值和名称。
- `sf-progress-ring-content` 位于圆心，可显示百分比或图片。由于圆环本身已提供数值，应对屏幕阅读器隐藏居中的百分比。在数字与百分号之间使用不换行空格，如“62 %”。
- 对“100 %”等较长的值设置 `sf-progress-ring-content--long`，使字号比原级别小一级。
- 值变化时，页面应同时更新变量和 `aria-valuenow`。

## 变体

### 尺寸

`sf-progress-ring--size-1/4` 至 `sf-progress-ring--size-3` · [参考](#类名)

进度环采用头像的尺寸级别。每一级外框与同级头像大小相同，因而可与头像或图标按钮并排。尺寸达到 `2` 时才显示圆心的百分比；在更小的级别中，圆心留空，通过圆环名称提供数值。

:::example {id="components/progress-ring/sizes" label="六个尺寸级别"}
:::

### 状态类型

`sf-progress-ring--neutral`、`--info`、`--success`、`--warning`、`--error` · [参考](#类名)

设置状态时，填充部分使用共用状态色。省略状态时使用主题主色。进度环不会根据数值自动推断状态。如果希望在 80% 时显示警告，请在页面中设置阈值。

:::example {id="components/progress-ring/status" label="默认颜色与五种状态色"}
:::

## 状态

### 数值未知

`sf-progress-ring--indeterminate` · [参考](#类名)

完成比例未知时，弧段会沿轨道移动。此时应移除 `aria-valuenow` 和圆心的百分比。如果用户开启了系统的减少动态效果选项，弧段将保持静止，圆环显示为均匀着色的轨道。

:::example {id="components/progress-ring/indeterminate" label="正在准备报告"}
:::

## 用法

### 圆心放置头像

头像周围的环可显示已用配额或资料完善度，同时保持图片的位置。头像比进度环小一级（如在 `2` 的环中使用 `sf-avatar--size-1` 的头像），恰好填满圆心，与环线相距 2 像素。对于磁盘用量等范围已知的数值，应赋予 `meter` 角色；仅在表示任务进度时使用 `progressbar`。

:::example {id="components/progress-ring/avatar" label="头像与已用空间"}
:::

## 无障碍

- 在 `sf-progress-ring-indicator` 上设置 `progressbar`（任务进度）或 `meter`（范围已知的数值）角色，以及 `aria-valuemin="0"`、`aria-valuemax="100"` 和当前值 `aria-valuenow`。数值未知时，省略 `aria-valuenow`。
- 请通过 `aria-label`（如“文件上传”）提供名称，或通过 `aria-labelledby` 引用可见标签。用 `aria-valuetext` 提供“已上传 5 个文件中的 3 个”等文字说明。
- 将圆心的百分比对屏幕阅读器隐藏（`aria-hidden="true"`），以免重复播报。
- 完成或出错时，请通过设置了 `role="status"` 的文本单独播报，因为屏幕阅读器不会播报每次数值变化。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-progress-ring` |
| 组成部分 | `sf-progress-ring-content`, `sf-progress-ring-content--long`, `sf-progress-ring-indicator` |
| 修饰类 | `sf-progress-ring--error`, `sf-progress-ring--indeterminate`, `sf-progress-ring--info`, `sf-progress-ring--neutral`, `sf-progress-ring--success`, `sf-progress-ring--warning` |
| 尺寸 | `sf-progress-ring--size-1`, `sf-progress-ring--size-1/2`, `sf-progress-ring--size-1/3`, `sf-progress-ring--size-1/4`, `sf-progress-ring--size-2`, `sf-progress-ring--size-3` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-progress-ring`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-progress-ring-size` | 进度环外框高度。未设置变量时，与同尺寸控件等高。 | `var(--sf-ui-1--control-height)`；取决于尺寸。 |
| `--sf-progress-ring-line-width` | 线宽，也可使用无单位的 0。 | `var(--sf-a2)` |
| `--sf-progress-ring-gap` | 线条与圆心内容的间距，也可使用无单位的 0。 | `var(--sf-a2)` |
| `--sf-progress-ring-fill-color` | 填充部分的颜色。未设置时使用状态颜色。 | `var(--sf-primary)`；取决于状态。 |
| `--sf-progress-ring-track-color` | 已填充部分下方的轨道。 | `var(--sf-surface-container)` |
| `--sf-progress-ring-color` | 圆心的百分比。 | `var(--sf-on-surface)` |

```css
.sf-progress-ring {
  --sf-progress-ring-size: var(--sf-ui-1--control-height);
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-progress-ring`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-progress-ring--content-size` | 未指定，由修饰类设置，例如 `.sf-progress-ring .sf-progress-ring-content`：`calc(var(--sf-progress-ring--size) - 2 * (var(--sf-progress-ring--line-width) + var(--sf-progress-ring--gap)))` | `width`, `inline-size`, `height`, `block-size`, `font-size`, `line-height`, `max-width`, `max-inline-size` |
| `--sf-progress-ring--fill` | `var(--sf-progress-ring-fill-color, var(--sf-primary))` | `background` |
| `--sf-progress-ring--font-size` | `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-progress-ring--gap` | `var(--sf-progress-ring-gap, var(--sf-a2))` | `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--line-width` | `var(--sf-progress-ring-line-width, var(--sf-progress-ring--step-line-width))` | `mask`, `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--point-inset` | 未指定，由修饰类设置，例如 `.sf-progress-ring .sf-progress-ring-content > sf-avatar .sf-online-indicator`: `calc(
      (var(--sf-progress-ring--size) / 2 - var(--sf-progress-ring--line-width) - var(--sf-progress-ring--gap))
      - (var(--sf-progress-ring--size) / 2 - var(--sf-progress-ring--line-width) / 2) * sin(45deg)
      - var(--sf-online-indicator--width) / 2
    )` | `bottom`, `inset-block-end`, `inset-inline-end` |
| `--sf-progress-ring--size` | `var(--sf-progress-ring-size, var(--sf-progress-ring--step-size))` | `width`, `inline-size`, `height`, `block-size`, `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--step-line-width` | `var(--sf-a2)` | `--sf-progress-ring--line-width` |
| `--sf-progress-ring--step-size` | `var(--sf-ui-1--control-height)` | `--sf-progress-ring--size` |
| `--sf-progress-ring--track` | `var(--sf-progress-ring-track-color, var(--sf-surface-container))` | `background` |
| `--sf-progress-ring--value` | `var(--sf-progress-ring-value, 0)` | `background` |

## 另请参阅

- [进度环智能组件](/zh-hans/smart/feedback/progress-ring/)
- [进度条](/zh-hans/components/feedback/progress-bar/)
- [加载指示器](/zh-hans/components/feedback/spinner/)
- [头像](/zh-hans/components/content/avatars/)
