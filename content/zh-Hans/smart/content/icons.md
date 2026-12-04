---
title: "图标"
description: "显示 Material Symbols 图标，框架加载器只加载所需的字形。"
---

# 图标

:badge[sf-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.4.5]{variant=outline scheme=on-surface size=1/2}

图标按名称显示单个 Material Symbols 符号，并仅加载所需的字体子集。尺寸、字族、填充和粗细通过特性设置，使用 SIMAI Framework 的统一尺寸体系。需要可点击的图标时，请使用[图标按钮](/zh-hans/smart/actions/icon-buttons/)。

纯类名版本见[图标](/zh-hans/components/content/icons/)。此元素基于该组件的类实现，这些类也适用于不使用 JavaScript 的静态标记。

## 示例

:::example {id="smart-components/icons/overview" label="不同外观的图标"}
:::

## 标记

图标只需指定符号名称：

```html
<sf-icon icon="home"></sf-icon>
```

`icon` 是 Material Symbols 的符号名，例如 `home` 或 `settings`。若独立图标本身传达含义，请设置 `label`（参见[无障碍](#无障碍)）。

## 变体

### 笔画粗细

`weight` · 默认值：`400` · [参考](#属性)

`weight` 指定线条粗细，范围为 `100` 至 `700`，步长为 100，默认为 `400`。

:::example {id="smart-components/icons/weights" label="从 100 到 700 的笔画粗细"}
:::

### 填充

`filled` · [参考](#属性)

`filled` 启用填充图标，例如用于表示选中状态。

```html
<sf-icon icon="star" filled weight="600" size="2"></sf-icon>
```

:::example {id="smart-components/icons/fill" label="轮廓图标与填充图标"}
:::

### 颜色

`class="color-*"` · [图标颜色的三种角色](/zh-hans/guide/colour/colour-roles/#图标颜色的三种角色)

图标继承周围文字的颜色。在图标本身或祖先元素上应用 `color-*` 工具类可指定颜色。根据相邻文本的视觉重要性，可使用三种图标颜色角色：

- `color-on-surface` 表示与文本同等重要的图标，如标题或菜单项中的图标；
- `color-on-surface-variant` 适用于辅助图标，如拖动手柄、关闭按钮或提示；
- `color-on-surface-disabled` — 元素不可用。

在带颜色的按钮或字段内，图标继承其文字颜色。

:::example {id="smart-components/icons/colour" label="图标颜色的三种用途"}
:::

### 尺寸

`size` · [参考](#属性)

`size` 可选择以下图标尺寸级别：`1/4`、`1/3`、`1/2`、`1` 至 `7`。未设置 `size` 时使用级别 `3`。图标与标签并排时，请选择与文字行高匹配的级别。

:::example {id="smart-components/icons/sizes" label="从 1/4 到 7 的尺寸"}
:::

### 字体轴

`grade`, `optical-size` · [参考](#属性)

`grade`（`-50` 至 `200`）和 `optical-size`（`20` 至 `48`）用于微调字体轴。超出范围的值会限制到相应边界。

:::example {id="smart-components/icons/axes" label="字体轴"}
:::

### 数字徽标和圆点

`badge-count`, `badge-dot`, `badge-cap` · [参考](#属性)

- `badge-count` 设置图标上的计数。提供大于 `0` 的整数，设为 `0` 或留空可隐藏徽标。
- `badge-dot` 用无数字的圆点提示有新内容。
- `badge-cap` 指定显示上限，默认为 `99`。超过上限时显示为 `99+`。
- `badge-label` 可替换“未读”和“有新内容”等文案。用 `|` 分隔复数形式，用 `{count}` 表示数量。

带徽标的图标由相同尺寸的 `sf-badge-anchor` 包裹。徽标随 `size` 调整：`1/4` 到 `2` 显示圆点，`3` 或省略 `size` 显示小计数器，`4`、`5` 为中号，`6`、`7` 为大号。有 `label` 时，外层具有图片角色，名称如“邮件，3 条未读消息”；无 `label` 时，隐藏文字传达同样的信息。参见[锚定徽标](/zh-hans/components/feedback/badges/#锚状徽标)。

:::example {id="smart-components/icons/badge" label="数字徽标和圆点"}
:::

## 行为

### 加载字形

Framework 加载器跟踪每个 `<sf-icon>`，按需加载页面使用的字体符号，并响应 `icon` 的变化。符号加载完成前，图标收缩为零，避免符号名以文字闪现。符号就绪后组件自行设置 `loaded`，无需在标记中指定。

## 无障碍

- 未设置 `label` 时，图标为装饰元素，对屏幕阅读器隐藏（`aria-hidden="true"`）。如果相邻文本或所在按钮的名称已经传达了含义，请保留此行为。已命名的按钮内无需再次为图标设置 `label`。
- 如果独立图标本身传达含义，请设置 `label`。该元素将获得 `role="img"`，并以该标签作为无障碍名称。
- 图标不接收焦点，也不响应键盘操作。需要执行操作时请使用按钮。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `icon` | 字符串 | 空 | — | Material Symbols 图标名，如 home、mail、star。仅请求图标字体中对应的符号。 |
| `filled` | 是/否 | 否 | — | 显示图标的填充形态（字体轴 FILL 设为 1）。关闭时显示轮廓。 |
| `weight` | 整数 | `400` | 从 100；到 700 | 字体 wght 轴上的线条粗细，范围 100 至 700，步长 100。未设置时继承周围文字的字重，例如正文旁使用常规字重，按钮或标签页的中等字重标签旁使用中等字重。常规与中等字重通过同一次请求加载，其他值均以 400 显示。 |
| `size` | 字符串 | 空 | 空、`1/4`、`1/3`、`1/2`、`1`、`2`、`3`、`4`、`5`、`6`、`7` | 图标尺寸级别。在使用 `data-sf-icon-scale="ladder"` 的区域或图标上，尺寸跟随宿主的界面尺寸级别：`1/3`、`1/2`、`1`、`2`、`3` 在桌面上分别为 16、20、24、28、36，在手机和紧凑区域下降一级，与同尺寸的按钮、字段或列表行一致。`4` 至 `7` 用于空状态的大图标（28、32、36、40，手机上下降一级）。其他位置在 2027-01-01 之前沿用旧图标尺寸：`1/4`、`1/3`、`1/2`、`1`、`2`、`3` 分别为 12、12、14、16、20、24（`SF.deprecations` 中标注对应的新尺寸名，日志条目为 `value-icon-size-ladder`）。留空时使用外围组件提供的尺寸（`--sf-icon--font-size`），否则为 24（手机上为 20），对应 `1`。 |
| `mirror` | 字符串 | `auto` | `auto`, `on`, `off` | 在从右到左的区域（`dir="rtl"`）内镜像图标。`auto` 镜像表示行方向的图标（箭头、尖括号、发送、回复、撤销、重做、列表、缩进、在新标签页打开、登入和登出）。`on` 镜像所有图标，`off` 均不镜像。`auto` 下时钟、对勾、媒体图标和标识保持原状。 |
| `type` | 字符串 | 空 | 空，`outlined` | 图标字体样式。Framework 仅提供 outlined 字族。旧值 rounded 和 sharp 保留至 2027-01-01，均以 outlined 显示。 |
| `grade` | 整数 | `0` | 从 -50；到 200 | 字体 GRAD 轴，范围 -50 至 200，用于在不改变图标宽度的情况下微调字重。未设置时，浅色主题使用 0，深色主题使用 -25，因为深色背景上的浅色线条看起来较粗。 |
| `optical-size` | 数值 | `24` | 从 20；到 48 | 字体 opsz 轴，范围 20 至 48，按指定像素大小优化图形。未设置时跟随图标尺寸：不超过 20 px 时取 20，超过时取实际尺寸，上限 48。 |
| `label` | 字符串 | 空 | — | 无障碍名称。设置后，图标成为带有该名称的图像（role 为 img）。留空时视为装饰性图标，对辅助技术隐藏。 |
| `badge-count` | 字符串 | 空 | — | 图标上的计数。大于 0 的整数会显示，0 或空值隐藏徽标。超过 badge-cap 时显示上限加加号，例如“99+”。图标的无障碍名称（如“邮件，3 封未读”）和徽标的提示都包含准确数量。锚点尺寸为 1/3 或 1/2 时，计数以圆点显示。 |
| `badge-dot` | 是/否 | 否 | — | 无数字的圆点，表示有新内容。未指定 badge-count 时显示；已指定时则将计数显示为圆点。无障碍名称会包含圆点的文字说明（默认表示“有新内容”，英文为“new”，可用 badge-label 自定义）。 |
| `badge-cap` | 整数 | `99` | 不小于 1 | 徽标上显示的最大数字。超过时添加加号，例如“99+”。 |
| `badge-label` | 字符串 | 空 | — | 屏幕阅读器和悬停提示使用的徽标文案。圆点使用完整短语，如“有新内容”。计数使用以“\|”分隔的复数形式和 `{count}` 占位符，例如 `{count} 条新消息\|{count} 条新消息\|{count} 条新消息`。 |
| `loaded` | 是/否 | 否 | — | 表示包含此符号的字体子集已就绪。此状态由加载器同步，无需由作者切换。 |

#### 所有组件的通用属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

没有公开方法。

### 事件

没有组件专属事件。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-icon>`，契约 `smart.icon`，版本 `1.4.5` |
| 发行版本 | Framework 版本 `ui-da57c86bfa12` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已编写文档并通过专门的场景检查，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 没有占位元素。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其识别为图像。建议提供标签或 `aria-label`。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/icon` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-icon` |

## 另请参阅

- [图标](/zh-hans/components/content/icons/) — 图标类。
- [图标按钮](/zh-hans/smart/actions/icon-buttons/) — 仅含一个图标的按钮。
