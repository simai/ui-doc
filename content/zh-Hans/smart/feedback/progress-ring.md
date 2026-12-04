---
title: "进度环"
description: "在控件大小的圆环内显示完成比例，可放在面板中、行内或头像周围。"
---

# 进度环

:badge[sf-progress-ring]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

进度环以控件大小的圆环显示 0 至 100 的数值，适合工具栏、侧栏或头像周围。页面正文中的耗时任务可使用[进度条](/zh-hans/smart/feedback/progress-bar/)；只能确定工作仍在继续时，使用[加载指示器](/zh-hans/smart/feedback/spinner/)。

此元素基于[进度环的 CSS 类](/zh-hans/components/feedback/progress-ring/)构建。无 JavaScript 的静态页面也可以直接使用这些类。

## 示例

:::example {id="smart-components/progress-ring/overview" label="正在上传文件"}
:::

## 标记

标记中只需要一个带 `label` 和 `value` 的 `<sf-progress-ring>` 元素。页面负责提供数值和无障碍名称。

```html
<sf-progress-ring label="正在上传文件" value="62"></sf-progress-ring>
```

- `value` 是 0 至 100 的百分比，越界时取最近的边界值。
- `label` 为进度环提供无障碍名称，说明正在执行什么操作。若未指定，则使用元素自身的 `aria-label`。
- `value-text` 用文字表达数值，例如“5 个文件中已完成 3 个”。屏幕阅读器会播报它，而非百分比。
- `show-text` 从尺寸 `2` 起在圆心显示百分比。尺寸 `1` 及以下不在圆心放文字；悬停时以深色提示显示“62%”等数值，屏幕阅读器仍可读取 `aria-valuenow` 和 `aria-valuetext`。对于“100%”这样的四字符标签，文字缩小一档；在宽屏紧凑区域，尺寸 `2` 也将这类标签移入提示。
- `content` 插槽可在圆心放置其他内容，替代百分比。中间区域扣除了每侧 2 px 的线宽和 2 px 的间距，图片不会碰到圆环。放入小一档的头像即可贴合：尺寸 `1` 的环放 `size="1/2"` 的头像，尺寸 `2` 的环放 `size="1"` 的头像。

## 变体

### 尺寸

`size` • 默认值 `1` • [参考](#属性)

`size` 遵循统一标尺，可取 `1/2`、`1`（默认）和 `2`。每个档位都与同尺寸图标按钮或头像的外部尺寸一致，可在一行中对齐。

:::example {id="smart-components/progress-ring/sizes" label="三个尺寸档位"}
:::

### 状态

`status` • 默认值 `neutral` • [参考](#属性)

`status` 使用通用状态值：`neutral`（默认）、`info`、`success`、`warning`、`error`。进度环不会自行推断状态。如果“从 80% 起显示警告”是页面规则，应由页面据此设置 `status`。

:::example {id="smart-components/progress-ring/statuses" label="五种状态"}
:::

### 进度与计量

`meter` • [参考](#属性)

`meter` 表示已知范围内的量值（例如已用配额），而非任务进度。此时角色从 `progressbar` 改为 `meter`。

:::example {id="smart-components/progress-ring/meter" label="配额进度环与居中头像"}
:::

## 状态

### 进度未知

`indeterminate` • [参考](#属性)

`indeterminate` 表示正在工作但完成比例未知。圆弧沿环运动，不播报具体数值。

:::example {id="smart-components/progress-ring/indeterminate" label="准备阶段的进度未知"}
:::

## 行为

### 从脚本更新数值

随任务进展更新 `value`，进度环会重绘填充并更新 `aria-valuenow`。使用 `chunk({done, total})` 时，`value` 设为 `done` 占 `total` 的百分比 (默认的 `total` 为
100) 。操作返回 `applied` 或 `refused`。

```js
const ring = document.querySelector('sf-progress-ring');
for (const [index, file] of files.entries()) {
  await upload(file);
  ring.chunk({done: index + 1, total: files.length});
}
ring.setAttribute('status', 'success');
ring.setAttribute('value-text', '文件已上传');
```

:::example {id="smart-components/progress-ring/upload" label="按文件更新进度" preview=sandbox}
:::

### 环绕图片的进度环

在头像周围放置进度环，既能显示比例又能保留图片。进度环承载角色与数值，插槽内容在语义结构中与它并列，因此图片保留自己的无障碍名称。进度环位于按钮内时，请为按钮设置包含当前数值的名称。

```html
<button type="button" class="account" aria-label="金安娜，已使用 62% 的配额">
  <sf-progress-ring value="62" meter label="已使用">
    <sf-avatar slot="content" size="1/2" text="金"></sf-avatar>
  </sf-progress-ring>
</button>
```

### 无脚本用法

页面加载后数值不再变化时，可以只用 CSS 类编写进度环；组件在脚本启动前也按这种方式绘制。为 `sf-progress-ring` 添加尺寸类 `sf-progress-ring--size-*` 和状态类 `sf-progress-ring--success`、`--warning`、`--error` 或 `--info`，并用 `--sf-progress-ring--value` 设置 0 至 100 的值。内部的 `sf-progress-ring-indicator` 带 `progressbar` 角色及无障碍数值；可选文字 `sf-progress-ring-content` 对屏幕阅读器隐藏。`sf-progress-ring--indeterminate` 绘制不显示数值的等待状态。

```html
<div class="sf-progress-ring sf-progress-ring--size-1" style="--sf-progress-ring--value: 62">
  <span class="sf-progress-ring-indicator" role="progressbar" aria-valuemin="0"
        aria-valuemax="100" aria-valuenow="62" aria-label="正在上传文件"></span>
  <span class="sf-progress-ring-content" aria-hidden="true">62%</span>
</div>
```

用 CSS 类实现时，需手动同步更新变量和 `aria-valuenow`。若完成比例会变化，建议使用 `<sf-progress-ring>`。

:::example {id="smart-components/progress-ring/static" label="使用 CSS 类绘制的进度环"}
:::

### 外观

可设置 `--sf-progress-ring-size`、`--sf-progress-ring-line-width`（2 px）、`--sf-progress-ring-gap`（2 px）、`--sf-progress-ring-fill-color`、`--sf-progress-ring-track-color` 以及控制百分比文字颜色的 `--sf-progress-ring-color`。线宽与间距均可设为零。默认平滑过渡；系统要求减少动态效果时，填充和不定进度圆弧均保持静止。

## 无障碍

- 进度环默认带 `progressbar` 角色；设置 `meter` 时改为 `meter`。其数值属性为 `aria-valuemin="0"`、`aria-valuemax="100"` 和当前的 `aria-valuenow`。在 `indeterminate` 模式下没有当前值。
- `label` 是说明正在执行什么操作的无障碍名称。`value-text` 代替百分比进行播报。
- 进度环本身不获取焦点，也不处理键盘输入。放在按钮中时，名称由按钮提供。
- 屏幕阅读器不会逐次播报数值变化。完成或失败时，请另用带 `role="status"` 的文字或[提示框](/zh-hans/smart/feedback/alert/)通知用户。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `size` | 字符串 | `1` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3` | 尺寸沿用头像标尺：宽屏上 1/4 至 3 对应 16、24、32、40、48、56 px；手机上为 16、20、28、36、44、52 px；紧凑区域为 16、20、24、32、40、48 px。1/4 始终为 16 px。圆环与同档位 sf-avatar 的外框等大，可以代替它，也可环绕小一档的头像。宽屏从 1/3 起可套头像，手机和紧凑区域则从 1/2 起（其中 1/3 仅宽 20 px，中心可用 12 px）。1/4 已是最小档，没有更小的头像。3 档也用于整页空状态的圆形图案。百分比从 1 档起可显示。 |
| `value` | 数值 | `0` | 0 至 100；匹配模式为 `^(?:100\|[1-9]?[0-9])(?:\.[0-9]+)?$` | 百分比，范围为 0 到 100；超出范围的值将被调整至边界。 |
| `status` | 字符串 | 空 | 空、`neutral`、`info`、`success`、`warning`、`error` | 使用通用语义状态表达数值含义。空值（默认）使用主题 primary 色，neutral 与 sf-dot、sf-badge 一样为灰色；info、success、warning、error 各用对应的颜色角色。旧值 primary 仍被接受，效果与默认值相同。指定 warning-at 或 error-at 时，进度环取显式状态和已达到阈值的状态中较严重者。 |
| `warning-at` | 数值 | — | 0 至 100 | 达到此百分比后，组件自动显示警告。例如磁盘占用 83%，warning-at 为 80 时显示警告。页面设置阈值，组件只负责比较；省略表示不设置阈值。 |
| `error-at` | 数值 | — | 0 至 100 | 达到此百分比后，组件自动显示错误。例如磁盘占用 83%，error-at 为 80 时显示错误。页面设置阈值，组件只负责比较；省略表示不设置阈值。若两个阈值均存在，此值须高于 warning-at。 |
| `indeterminate` | 布尔值 | 否 | — | 进度未知时，圆弧沿环运动，不显示数值。 |
| `meter` | 布尔值 | 否 | — | 用于已知范围内的量值（如已用配额），采用 `meter` 角色而非任务进度的 `progressbar` 角色。 |
| `show-text` | 布尔值 | 否 | — | 从尺寸 `2` 起可在圆心显示百分比。尺寸 `1` 及以下通过悬停提示显示。对于“100%”这类四字符标签，尺寸 `2` 和 `3` 的文字缩小一档；宽屏紧凑区域内，尺寸 `2` 改用悬停提示。设置了插槽内容时，它会占用圆心位置。 |
| `label` | 字符串 | 空 | — | 进度环的无障碍名称。省略时，读取元素上的 `aria-label`。 |
| `value-text` | 字符串 | 空 | — | 以文字表达数值，例如“5 个文件中已完成 3 个”；屏幕阅读器会用这段文字代替百分比。 |
| `aria-label` | 字符串 | 空 | — | — |

#### 通用属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板的名称，`default` 为内置模板。 |
| `root-class` | 字符串 | 空 | — | 为渲染的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个 HTML 属性都有对应的驼峰式元素属性，例如 `icon-start` 对应 `iconStart`。例外是 `template`，其元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 说明 |
| :--- | :--- | :--- |
| `chunk(args: object)` | 对象 | 显示已完成的部分（`chunk {done, total}`），将 `value` 设为 `done` 占 `total` 的百分比。`total` 默认为 100。接受 `chunk({done, total})` 和 `chunk(done, total)` 两种形式。 |

### 事件

没有专属事件。基础元素的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-progress-ring>`，契约 `smart.progress-ring`，版本 `1.8.0` |
| 发行版本 | Framework 版本 `ui-da57c86bfa12` |
| [可用程度](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段，后续版本可能调整。已按组件自身的使用场景编写文档并完成测试，尚未在产品中验证。 |
| 代码加载前 | 没有占位视图。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其识别为量表。请提供标签或 `aria-label`。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/progress-ring` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-progress-ring` |

## 另请参阅

- [进度条](/zh-hans/smart/feedback/progress-bar/)：在页面正文中以横条显示耗时任务的进度。
- [刻度进度条](/zh-hans/smart/feedback/progress-scale/)：用较大的刻度表示进展。
- [加载指示器](/zh-hans/smart/feedback/spinner/)：用于进度未知且不适合放置进度环的情况。
- 界面配方：[带进度显示的文件上传](/zh-hans/recipes/progress/file-upload-progress/)。
