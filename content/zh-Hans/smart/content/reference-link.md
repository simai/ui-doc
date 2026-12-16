---
title: "参考链接"
description: "链接到实际地址，并在旁边显示路径、来源或所属章节等简短说明。"
---

# 参考链接

:badge[sf-reference-link]{value=1.3.6 variant=outline scheme=on-surface size=1/2}

参考链接指向实际地址，旁边显示路径、来源或文档编号等简短信息，适用于读者需要了解链接目的地的场合。正文中的普通链接或没有地址的操作无需使用此组件。

纯类名版本见[参考链接](/zh-hans/components/content/reference-link/)。此元素基于该组件的类实现，这些类也可用于不使用 JavaScript 的静态标记。

## 示例

:::example {id="smart-components/reference-link/overview" label="卡片和无边框链接"}
:::

## 标记

链接需要文字和地址：

```html
<sf-reference-link label="使用指南" text="ui.simai.io/zh-hans/guide/" href="https://ui.simai.io/zh-hans/guide/"></sf-reference-link>
```

`label` 是链接的可见文字，应说明目的地。`text` 是旁边的简短说明，如路径、域名或章节编号。可导航的链接必须设置 `href`，否则标签显示为普通文本。可通过 `label` 和 `text` 插槽为标签和说明提供自定义标记。

`target` 设置打开链接的窗口，默认为 `_self`。对于其他窗口，组件会自行添加 `rel="noopener noreferrer"`。使用 `target="_blank"` 时，标签后会出现新标签页图标，可访问名称中会以页面语言添加“（在新标签页中打开）”。

## 变体

### 无边框

`appearance` · 默认值：`card` · [参考](#属性)

`appearance` 选择样式：

- `card` — 带背景和边距的独立框架链接，默认视图；
- `plain` 使链接宽度贴合文本，适合已有边框的容器，例如记录卡片中的字段或表格单元格。

:::example {id="smart-components/reference-link/plain" label="card 和 plain 外观"}
:::

### 图标

`icon` · 默认值：`arrow_forward` · [参考](#属性)

`icon` 指定标签前的图标，默认为 `arrow_forward` 箭头。传入空 `icon=""` 可移除图标，适用于已有独立标签的链接。

:::example {id="smart-components/reference-link/icon" label="图标"}
:::

### 尺寸

`size` · [参考](#属性)

`size` (`1/2`, `1`, `2`) 使链接成为表单元素的此尺寸——用于多个字段。

:::example {id="smart-components/reference-link/sizes" label="1/2、1 和 2 三种尺寸"}
:::

### 匹配文本行高

`line` · [参考](#属性)

`line`（`1/2`、`1`、`2`）使无边框链接适应指定尺寸的文本行，适合表格单元格，不会撑高行。

:::example {id="smart-components/reference-link/line" label="匹配文本行高"}
:::

## 状态

### 禁用

`disabled`, `href` · [参考](#属性)

`disabled` 将标签显示为普通文本，不能聚焦，也不响应点击。此时无需地址，请移除没有目的地的链接上的 `href`。

:::example {id="smart-components/reference-link/state-disabled" label="没有地址的禁用链接"}
:::

## 行为

### 点击

`onClick(handler)` 为普通的 `click` 事件注册处理函数；组件没有自己的事件。点击链接：示例中的处理函数会取消跳转，并将地址写入日志。

:::example {id="smart-components/reference-link/click" label="点击处理函数" preview=sandbox log_console=true log_open=false}
:::

## 无障碍

- 链接的无障碍名称取自 `label`。旁边的 `text` 说明不属于名称。如果必须结合说明才能理解链接，请通过 `aria-label` 提供包含两者含义的名称。
- 在新标签页中打开的链接（`target="_blank"`）会自行说明这一点：其名称中会添加“（在新标签页中打开）”。
- 装饰性徽标，对屏幕阅读器隐藏。
- 链接有一个 `Tab` 停靠点，按 `Enter` 导航。不可用的链接不进入 `Tab` 顺序，并带有 `aria-disabled="true"`。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `appearance` | 字符串 | `card` | `card`, `inline`, `plain` | `card` 将链接显示为带边框、底色和内边距的独立块，名称最多两行，悬停或获得焦点时显示下划线。`inline` 是正文内链接（C147），随句子流动和换行，继承周围文字大小，始终显示下划线。类型图标（`icon`，默认无）和记录编号（`text`）以弱化颜色随名称显示。`plain` 用一行显示链接，宽度随文本，适用于已经是块的容器，例如记录字段或表格单元格。悬停时显示下划线；启用 `line` 或 `size` 时限制为一行，超出部分以省略号表示。 |
| `copy` | 是/否 | 否 | — | 仅限卡片：末尾的“复制链接”图标按钮可复制完整地址（复制组件的 `data-sf-copy` 机制，C48）。默认关闭。 |
| `disabled` | 是/否 | 否 | — | 显示无焦点且无跳转的不可访问链接。 |
| `href` | 字符串 | 空 | — | 实际导航目标。链接可用时必须提供。 |
| `icon` | 字符串 | `arrow_forward` | — | 名称前的类型图标。未指定时，卡片、指定尺寸或行内布局显示箭头，正文链接（`inline`）不显示。传入空值可完全隐藏图标。 |
| `label` | 字符串 | 空 | — | 链接的可见标签，描述其目标位置。 |
| `line` | 字符串 | 空 | 空、`1/2`、`1`、`2` | 去除卡片外观，使链接与指定字号的文本行等高，适用于表格单元格，避免增加行高。 |
| `size` | 字符串 | 空 | 空、`1/2`、`1`、`2` | 字段旁或表格单元格中的链接尺寸，例如 `1`。留空时使用卡片内边距。 |
| `state` | 字符串 | 空 | 空，`missing`，`forbidden` | 目标已不可访问：`missing` 表示已删除，`forbidden` 表示无权访问。此时不提供链接，以弱化文本和断开链接图标显示，并在名称后按页面语言说明“已删除”或“无权访问”，不能通过 `href` 导航。留空时显示正常链接。 |
| `target` | 字符串 | `_self` | — | 浏览器导航目标。`_blank` 在文本后添加 `arrow_outward` 标记，并在无障碍名称中按页面语言注明“在新标签页中打开”。 |
| `text` | 字符串 | 空 | — | 标签旁的简短路径、来源或编号。卡片和行布局中位于末端；正文中以弱化颜色显示在名称之后（例如记录编号）。 |
| `aria-label` | 字符串 | 空 | — | 用于替换可见标签的链接无障碍名称，适合脱离上下文就需要额外说明的标签。留空时使用原标签。 |

#### 所有组件的通用属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 行为 |
| :--- | :--- | :--- |
| `onClick(handler: function, options?: object\|boolean)` | 对象 | 在 `click` 元素上订阅。 |

### 事件

没有组件专属事件。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-reference-link>`，契约 `smart.reference-link`，版本 `1.3.6` |
| 发行版本 | Framework 版本 `ui-87018fb0417e` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已编写文档并通过专门的场景检查，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 没有占位元素。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 可被屏幕阅读器读取为链接；建议带有签名或 `aria-label`；通过键盘操作：`Tab`。 |
| 源文件 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/reference-link` |
| 类名规则 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-reference-link` |

## 另请参阅

- [帮助链接](/zh-hans/components/content/reference-link/) — 与类相同的链接。
