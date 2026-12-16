---
title: "标签"
description: "用短标签展示类别、筛选条件、选中值或状态，支持切换和移除。"
---

# 标签

:badge[sf-tag]{variant=outline scheme=on-surface size=1/2} :badge[1.13.2]{variant=outline scheme=on-surface size=1/2}

标签显示简短的类别、已选值、筛选条件或状态。它可以是静态标签，也可以点击切换状态，或提供单独的移除按钮。如果只需在对象旁显示不可交互的标记，使用[徽标](/zh-hans/smart/feedback/badges/)更简单。

纯类名版本见[标签](/zh-hans/components/content/tags/)。此元素基于该组件的类实现，这些类也可用于不使用 JavaScript 的静态标记。

## 示例

:::example {id="smart-components/tags/overview" label="筛选条件" preview=sandbox log="change sf-tag-close" log_console=true log_open=false}
:::

## 标记

为标签设置显示文字：

```html
<sf-tag text="设计"></sf-tag>
```

`text` 是可见标签。通过 `leading`、`text`、`count`、`avatar` 和 `close` 插槽可替换对应部分的标记。装饰性内容不应进入 `Tab` 顺序，`close` 插槽必须恰好包含一个带无障碍名称的原生按钮。

## 变体

### 内容

`kind`, `count`, `icon` · [参考](#属性)

`kind` 选择内容和行为：

- `default` 显示标签文字和可选的 `count` 数量。未配置的 `<sf-tag>` 是普通标签，与对应的 CSS 类组件一致；
- `checkbox` — 带复选框的切换开关；明确启用；
- `icon` — 签名前的 `icon` 徽标；
- `color` — 色彩标记；颜色设定背景工具在 `color-class`；
- `avatar` — 头像来自 `avatar-image-url` 或者初始字母来自 `avatar-text`。

:::example {id="smart-components/tags/kinds" label="kind 的五种取值"}
:::

### 状态标记

`status` · [参考](#属性)

`status` 使用统一的状态词汇表示含义：`info`、`success`、`warning`、`error`。未指定时为中性标签。

:::example {id="smart-components/tags/status" label="状态标记"}
:::

### 外观

`appearance` · 默认值：`default` · [参考](#属性)

`appearance` 指定中性标签在不确定背景上的外观。`default` 为默认样式，`surface` 使用淡底色和边框，`ghost` 仅在悬停时显示背景。状态标签通过颜色表达语义，无需另设外观。

:::example {id="smart-components/tags/appearance" label="default、surface 和 ghost 外观"}
:::

### 尺寸

`size` · 默认值：`1/2` · [参考](#属性)

`size` 的尺寸级别可为 `1/3`、`1/2`、`1`、`2` 或 `3`，默认为 `1/2`。各尺寸的移除按钮均与标签文本行对齐，不增加标签高度。点击区域保持为 24 × 24 像素，关闭图标随标签尺寸缩放。

:::example {id="smart-components/tags/sizes" label="从 1/3 到 3 的尺寸"}
:::

### 密度

`spacing` · 默认值：`normal` · [参考](#属性)

`spacing`（`compact`、`normal`、`comfortable`、`spacious`）像按钮一样调整垂直内边距。

:::example {id="smart-components/tags/spacing" label="spacing 的四种取值"}
:::

### 计数和移除

`count`, `closable`, `icon` · [参考](#属性)

`count` 是 `default` 标签文字后的数量。`closable` 添加独立的移除按钮。`icon`、`color` 和 `avatar` 默认带移除按钮，设置 `closable="false"` 可隐藏。`checkbox` 和 `default` 仅在启用 `closable` 时显示移除按钮。

:::example {id="smart-components/tags/count-close" label="计数和移除"}
:::

### 行内显示

`inline`, `line` · [参考](#属性)

`inline` 去掉上下内边距，使标签与其他控件共用一行。在表格单元格中，可将 `line` 设为 `1/2`、`1` 或 `2`，使标签缩小一级，适合相应的文本行高，避免撑高表格行。

:::example {id="smart-components/tags/inline" label="行内显示"}
:::

## 状态

### 已选中

`active`, `kind` · [参考](#属性)

`active` 设置标签的选中状态 `kind="checkbox"`。

:::example {id="smart-components/tags/state-active" label="带或不带 active 的复选标签"}
:::

### 禁用

`disabled` · [参考](#属性)

`disabled` 禁止点击、切换、删除及其事件。

:::example {id="smart-components/tags/state-disabled" label="已禁用的标签"}
:::

## 行为

### 选择

`kind="checkbox"` 标签是切换按钮。点击会切换 `active` 并发出可冒泡的 `change` 事件。`event.detail.active` 是新状态，`event.target` 为标签本身。

:::example {id="smart-components/tags/filter" label="文章筛选器" preview=sandbox log="change" log_open=false}
:::

### 移除

点击移除按钮会发出可冒泡的 `sf-tag-close` 事件。`event.detail` 为空，`event.target` 为标签本身。应用确认移除后负责删除标签。

```js
tags.addEventListener('sf-tag-close', (event) => {
  removeValue(event.target.getAttribute('text'));
  event.target.remove();
});
```

[示例](#示例)的第二行演示了这一行为：点击关闭图标移除标签后，焦点移至最近的带按钮标签。

脚本可调用 `onToggle()` 切换标签，或调用 `onClose()` 发出移除事件。

### 用标签打开内容

除 `checkbox` 外，各种标签均可使用 `interactive` 将文字变为按钮，旁边保留独立的移除按钮。例如，点击筛选标签的文字打开条件菜单，点击关闭图标移除筛选条件。标签上的 `click` 监听器接收文字按钮的点击，关闭操作则发出 `sf-tag-close`。

## 无障碍

- 静态标签是普通文本，不接收焦点。只有原生按钮进入 `Tab` 顺序，包括切换按钮、可交互标签的文字按钮和移除按钮。
- 切换按钮通过 `aria-pressed` 传递状态，以可见标签作为名称。如果标签是缩写，可用 `aria-label` 提供更明确的说明。
- 为移除按钮设置具体名称，例如“移除南京”。使用 `close-label` 传入。默认名称在俄语页面是俄语的“移除”，其他页面则为“Remove”。
- 按 `Enter` 或空格激活焦点所在的按钮。使用键盘导航时会显示焦点，且不改变标签尺寸。
- 移除标签后，将焦点移至相邻标签或用于选择选项的输入字段。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `kind` | 字符串 | `default` | `checkbox`, `icon`, `default`, `color`, `avatar` | 标签内容可以是纯文字（`default`，与 CSS 类标签相同，C280）、复选框（需明确指定的筛选开关）、图标、颜色或头像。兼容值 `quantity` 等同于 `default`。直到 2027-01-01，未设置 `kind` 但由页面当作开关的标签（监听 `change` 或置于支持选择的 sf-tag-group 内）仍可切换，并会记入 `SF.deprecations`。 |
| `status` | 字符串 | 空 | 空的，`info`，`success`，`warning`，`error` | 使用统一的状态词汇说明标签含义。可点击或可移除的标签（interactive 或 closable）与对应状态的徽标使用相同色调。对于既不可点击也不可移除的标签，组件改为显示该状态的柔和色调徽标。普通标签可留空。 |
| `appearance` | 字符串 | `default` | `default`, `outline`, `ghost`, `surface` | 在 kind 之外指定中性透明度样式：outline 使用淡底色和细边框，ghost 仅在悬停时显示背景。surface 是 outline 的旧名称，保留至 2027-01-01，外观相同。仅适用于中性标签，状态标签的颜色用来传达含义。 |
| `size` | 字符串 | `1/2` | `1/3`, `1/2`, `1`, `2`, `3` | 尺寸：它决定了文本的大小和间距。 |
| `line` | 字符串 | 空 | 空、`1/2`、`1`、`2` | 将标签高度限制为指定尺寸的文本行高，适合表格单元格，可避免撑高表格行。优先级高于 `size` 和 `inline`。 |
| `height` | 字符串 | `default` | `low`, `default`, `high`, `highest` | 标签高度与 sf-button 一致。low、default、high、highest 对应当前尺寸级别的默认高度及其相邻高度，通过 sf-tag--height-&lt;height&gt; 类应用（default 不添加类）。无效值按 default 处理。 |
| `inline` | 是/否 | 否 | — | 使标签与其他字段的文本共用一行，移除上下内边距，关闭按钮的高度与行高一致。可用 `--sf-tag--line` 指定行高。 |
| `text` | 字符串 | 空 | — | 标签的可见标签。 |
| `href` | 字符串 | 空 | — | 指定标签链接的地址。此时整个标签是一个普通链接，没有复选标记和关闭图标；悬停时文字带下划线（C145 (6)）。支持相对地址。对于带协议的地址，仅允许 `http`、`https`、`mailto` 和 `tel`。 |
| `key` | 字符串 | 空 | — | id 标签在 sf-tag-group（其 `selected` 和 `selected-ids`）；空值 — 标签文本。 |
| `count` | 字符串 | 空 | — | 签名后的计数器文本：数字或限定值，例如 99+。 |
| `icon` | 字符串 | 空 | — | 装饰性图标名称 Framework. |
| `color-class` | 字符串 | 空 | — | 标记背景色类，例如 `bg-primary`。 |
| `color` | 字符串 | 空 | — | 当 `kind` 为 `color` 时，通过名称指定静态调色板中的色调（如 `red`、`teal`、`violet`），也可提供十六进制颜色，组件会将其映射到调色板中最接近的色调。标签本身保持中性色，在文字前用相应尺寸的圆点显示该颜色（默认 `1/2` 标签的圆点为 8，C145 (7)）。 |
| `avatar-image-url` | 字符串 | 空 | — | 头像图像的 URL；仍以可见文字作为无障碍名称。 |
| `avatar-text` | 字符串 | 空 | — | 没有图像时用于头像的姓名首字母。 |
| `avatar-status` | 字符串 | 空 | — | 自定义模板使用的头像状态，内置模板不会显示它。 |
| `disabled` | 是/否 | 否 | — | 禁用交互式切换和关闭操作。 |
| `closable` | 是/否 | 否 | — | 省略时，icon、color 和 avatar 标签可移除，checkbox 和 default 不可移除。显式启用时，任意类型均可移除。 |
| `interactive` | 是/否 | 否 | — | 使文字成为移除按钮旁的独立按钮，适用于可打开内容的标签，例如筛选条件菜单。复选标签忽略此设置。未指定 `kind` 的交互式标签始终不是切换按钮，包括放在支持选择的 `sf-tag-group` 中或设置 `change` 监听器时。 |
| `close-label` | 字符串 | — | — | 移除操作的无障碍名称。默认使用 `sf-input-lookup` 标签的本地化词条和标签名，例如“Remove Moscow”，俄语页面则使用相应的俄语名称（环境词条 `remove-named`）。未提供文字和 `aria-label` 时，只读出本地化的“移除”（英文为“Remove”）。 |
| `active` | 是/否 | 否 | — | 复选标签的选中状态。组件切换该状态，并通过 `change` 事件报告。 |
| `aria-label` | 字符串 | 空 | — | 可选的无障碍名称，用于覆盖可选择标签的默认名称。 |

#### 所有组件的通用属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 模板名称。 |
| `root-class` | 字符串 | 空 | — | 用于元素的自身 CSS-类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 行为 |
| :--- | :--- | :--- |
| `onToggle()` | — | 切换已启用的复选标签，并发出新的激活状态。 |
| `onClose()` | — | 意图删除可用的可关闭标签。 |

### 事件

事件由元素自身发出并冒泡，事件名中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `change` | `{ active: boolean }` | 标签复选框的激活状态发生了变化。 |
| `sf-tag-close` | 空对象 | — |

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-tag>`，契约 `smart.tag`，版本 `1.13.2` |
| 发行版本 | Framework 版本 `ui-22467e65a6a9` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已用于产品，未来版本中可能调整。 |
| 代码加载前 | 没有占位元素。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 需要签名或 `aria-label`；通过键盘：`Tab`，`Enter`，`空格`。 |
| 源文件 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/tag` |
| 类名规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-tag` |

## 另请参阅

- [标签](/zh-hans/components/content/tags/) — 类的标签。
- [徽标](/zh-hans/smart/feedback/badges/) — 不可交互的状态或数字标记。
- 实用示例：[筛选抽屉](/zh-hans/recipes/find/filter-drawer/)
