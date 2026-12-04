---
title: "下拉菜单"
description: "允许从隐藏的选项列表中选择一个或多个值。"
profile: reference
---

# 下拉菜单

:badge[sf-dropdown]{variant=outline scheme=on-surface size=1/2} :badge[1.18.4]{variant=outline scheme=on-surface size=1/2}

下拉列表节省空间，并可从一组选项中选择一个或多个值；选项的可见标签与其实际值相互分离。对于能完整显示在屏幕上的小规模选项集，使用[单选按钮](/zh-hans/components/forms/radio/)或[复选框](/zh-hans/components/forms/checkbox/)更为合适。

## 示例

:::example {id="components/dropdown/overview" label="选择城市"}
:::

## 标记结构

上方示例展示了最简标记。各部分嵌套关系如下：`sf-dropdown` → 标签文字 `sf-dropdown-label`，字段 `sf-dropdown-field` 和列表 `sf-list`。

- 根部 `sf-dropdown`，大小为 `sf-dropdown--size-{尺寸}`，字段类型（`sf-dropdown--outlined` 或 `sf-dropdown--filled`），选择显示（`sf-dropdown--text` 或 `sf-dropdown--tag`）以及工具集 `flex flex-col`。属性 `value` 定义初始选择——通过逗号分隔的机器值。
- 字段的标签文字为`sf-dropdown-label` 附带文本 `sf-dropdown-text`。
- 字段 `sf-dropdown-field` 包含工具 `cursor-pointer items-cross-center transition flex relative`，其中包含一个隐藏的 `input` 类型 `hidden`，其类为 `sf-dropdown-hidden-input`，属性为 `name`——它会将选择值从表单中发送出去，文本为 `input`，带有 `placeholder`，并配有展开按钮 `sf-icon-button … absolute`，按钮上带有箭头 `keyboard_arrow_down`。
- 条目列表 `sf-list` → `sf-list-container-wrap` → `sf-list-container` → `sf-list-item`。该条目的机器值在 `data-value`，标签文字在 `sf-list-item-container`。
- 脚本将按钮与列表关联，设置角色和状态，将所选内容显示在字段中，并发送事件；无需调用任何操作。

## 变体

### 字段类型

`sf-dropdown--outlined`、`sf-dropdown--filled` · [参考](#类名)

`sf-dropdown--outlined`为带边框的区域，`sf-dropdown--filled`为带色调填充的区域。区域采用控件元素的半径（`--sf-radius--ui`），列表面板采用大表面的半径（`--sf-radius--surface`）。当列表带填充且打开，或有焦点时，该区域显示为带边框的区域。其他表单字段区域的样式应作为参考。

:::example {id="components/dropdown/variants" label="带边框和填充的字段"}
:::

### 选择的显示

`sf-dropdown--text`、`sf-dropdown--tag` · [参考](#类名)

`sf-dropdown--text` 显示选中的标签为一行，`sf-dropdown--tag` 则以单独标签形式显示。多选包含属性 `multiple`（在 `sf-dropdown--tag` 中默认启用）；此时隐藏字段会通过逗号分隔的字符串形式发送值。

标签通过在标签上点击叉号或再次从列表中选择该标签项来移除。标签的长说明以省略号截断，标签换行显示且不会覆盖展开按钮。

:::example {id="components/dropdown/tags" label="行内文本和标签"}
:::

### 尺寸

`sf-dropdown--size-1/2`、`sf-dropdown--size-1`、`sf-dropdown--size-2` · [参考](#类名)

三个层级，类似于表单字段：`sf-dropdown--size-1/2`、`sf-dropdown--size-1` 和 `sf-dropdown--size-2`。尺寸会同时调整高度、缩进、文本、列表项以及展开按钮；为列表项设置相同层级的列表尺寸 `sf-list-item--size-…`。值 `1/3` 和 `3` 的展开行为与 `1/2` 和 `2` 一致，并在控制台中输出警告。

:::example {id="components/dropdown/sizes" label="尺寸 1/2、1 和 2"}
:::

### 宽度

`sf-field--width-short`、`sf-field--width-medium`、`sf-field--width-long` · [参考](#类名)

字段的宽度由其对应的内容决定：`short`为20 个字符（日期、数字、代码），`medium`为28 个字符（姓名、电话），`long`为44 个字符（路径、邮箱、地址）。字段的类设置在字段根节点上（`.sf-dropdown`）：字段宽度不超过该级台阶的宽度，也不超过其容器的宽度。字符数量根据文本大小、密度和手机设备进行调整：文本为 16、140、196 和 308 px 时，分别对应 160、224 和 352 px 的宽度，在紧凑密度和手机设备上。没有类时，字段将占据容器的全部宽度。智能组件 `sf-dropdown` 通过设置 `width="short | medium | long"` 写入相同的类，因此宽度与第一帧保持一致。

:::example {id="components/dropdown/width" label="下拉列表的宽度"}
:::

### 密度

在紧凑密度（`data-sf-density="compact"` 在区域或在 `<html>`）下，字段和列表行会与文本一同降低一级：一级字段高度为 32 px 而非 40。

:::example {id="components/dropdown/density" label="普通和紧凑的密度"}
:::

### 列表项

该条目包含文本（`sf-list-item--text`），图标（`sf-list-item--icon`），复选框（`sf-list-item--checkbox`），头像（`sf-list-item--avatar`）或颜色标签（`sf-list-item--color`）。嵌套的图形为装饰性：焦点和选择归属于整个条目。该条目并非独立的按钮或复选框：其角色、键盘操作和 `aria-selected` 由下拉列表定义。

:::example {id="components/dropdown/options" label="点位类型"}
:::

### 点位的标志

[旗帜](/zh-hans/components/content/flag/) 在 `sf-list-item--icon` 处显示，替代图标位置：元素 `sf-flag sf-flag--rect`，包含国家代码 `data-country` 和 `aria-hidden="true"`。语言名称请以该语言书写，并通过属性标记 `lang` 标记该点。旗帜表示国家，而非语言：若存在同一种语言的多个国家，请在注释中明确说明，例如「English (UK)」。

:::example {id="components/dropdown/language" label="选择语言"}
:::

网站语言切换按钮——智能组件 [选择语言](/zh-hans/smart/navigation/language/) (`sf-language`)：它以语言本身标示语言，指向每个语言的地址，并自动更改页面语言。其中没有旗帜。

### 查找

搜索框位于列表的 `sf-list-search` 头部，无外边框。图标和搜索文字与列表项中的图标和文字对齐，头部下方的分隔线占满宽度。滚动时头部固定，只有条目移动。搜索按可见文字筛选选项，不会修改实际数据值。列表达到十项时适合添加搜索；只有几项的短列表无需搜索。`<sf-dropdown>` 智能组件也遵循同样的规则。

```html
<div class="sf-list sf-list--size-1 flex flex-col">
  <label class="sf-list-search">
    <i class="sf-icon sf-list-search-icon" aria-hidden="true">search</i>
    <input class="sf-list-search-input" type="text" aria-label="列表中搜索" placeholder="查找">
  </label>
  <div class="sf-list-container-wrap">…</div>
</div>
```

:::example {id="components/dropdown/search" label="带搜索功能的列表"}
:::

### 组

文本 `sf-list-heading` 中包含 `sf-list-heading-container` 的行开始定义一组内容：该组内各条目共同阅读，组名不会在每个条目中重复出现。标题不会被选中，也不会获得焦点。

:::example {id="components/dropdown/groups" label="按组分点"}
:::

### 自己的触发器

相反，列表项可以打开另一个元素——组标题栏中的图标按钮，或面板上的「+」按钮。将它置于 `sf-dropdown-trigger` 位置，替换 `sf-dropdown-field`：组件仅继承其点击事件，外观仍由您控制。`sf-list--free-width` 会为列表提供自身的宽度，而非触发器的宽度。

在示例中，列表还以网格形式展开：`sf-list-container--grid` 每行显示六个项目（数量由 `--sf-list-container--columns` 指定），而可滚动网格的高度由 `--sf-dropdown--grid-height` 决定。网格中每个项目显示一张图片，而标签则保留其名称用于搜索和提示 `title`。

:::example {id="components/dropdown/trigger" label="自己的触发器"}
:::

### 列表的放置

开放列表会浮现在页面的上层（原生 Popover），因此裁剪容器和模态框不会对其造成干扰。它会出现在字段下方，若在底部无法容纳则向上翻转，若靠近边缘则向屏幕内侧偏移，并以可见区域的高度为上限。属性 `portal="false"` 会将列表保留在页面流中。

:::example {id="components/dropdown/portal" label="列表的放置"}
:::

## 状态

### 已选择，不可用，必填

所选项目获得 `selected` 和 `aria-selected="true"` 类；脚本会通过属性 `value` 或按选择方式设置它们。根节点（或类 `disabled`）上的属性 `disabled` 会禁用整个列表，而项目上的类 `disabled` 仅影响单个项目。属性 `required` 标记必填字段；标签文字中的星号由 `sf-dropdown-required` 格式化。表单重置将恢复连接时设定的选择。

:::example {id="components/dropdown/states" label="必填"}
:::

### 错误

类 `error` 在根节点绘制错误时，与 [输入框](/zh-hans/components/forms/inputs/) 一样：错误颜色的边框和标签，字段下方显示消息 `sf-dropdown-message`，字体比字段文本更小，无图标。通过 `aria-describedby` 将消息与字段关联，并为字段设置 `aria-invalid="true"`。错误状态在悬停、聚焦或下拉列表打开时均保持。

:::example {id="components/dropdown/error" label="选择错误"}
:::

## 无障碍

- 可见的标签文字 `sf-dropdown-label`为字段名称；脚本将其与按钮和下拉列表关联。 `placeholder`为仅用于选择提示，非标签文字。
- 展开按钮获取 `aria-haspopup="listbox"`、`aria-expanded` 和 `aria-controls`；列表获取 `role="listbox"` 和 `aria-multiselectable`，条目获取 `role="option"`、`aria-selected` 和 `aria-disabled`。
- 展开按钮：Tab 的焦点点。向下和向上箭头、Enter 和空格键在此按钮上会展开列表；在列表中，箭头键用于切换选项，Home 和 End 分别跳转到第一个和最后一个选项，Enter 和空格键用于选择选项，Escape 用于关闭列表，Tab 用于关闭列表并继续页面遍历。
- 菜单项内的图标、旗帜和标签通过 `aria-hidden="true"` 隐藏。

## JavaScript

脚本会自动连接并处理每个 `.sf-dropdown`，包括之后添加的项。对于由智能组件 `<sf-dropdown>` 绘制的根节点，它将直接跳过。

选择时，根节点发送冒泡事件 `change`。在 `detail` 中：`value` 和 `label` 为所选项内容，`values` 为所有已选值，`item`、`root` 和 `multiple`。取消标签（叉号）时发送相同事件，但 `value`、`label` 和 `item: null` 为空。

:::example {id="components/dropdown/change" label="城市和交付期限" preview=sandbox log="change" log_open=true}
:::

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-dropdown` |
| 组成部分 | `sf-dropdown-field`, `sf-dropdown-field-visual`, `sf-dropdown-label`, `sf-dropdown-message`, `sf-dropdown-option-dot`, `sf-dropdown-option-ink--error`, `sf-dropdown-placeholder`, `sf-dropdown-required`, `sf-dropdown-tag-container`, `sf-dropdown-text`, `sf-dropdown-trigger`, `sf-dropdown-value` |
| 修饰类 | `sf-dropdown--band`, `sf-dropdown--filled`, `sf-dropdown--outlined`, `sf-dropdown--tag`, `sf-dropdown--text` |
| 尺寸 | `sf-dropdown--size-1`, `sf-dropdown--size-1/2`, `sf-dropdown--size-1/3`, `sf-dropdown--size-2`, `sf-dropdown--size-3` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

组件会读取由修饰类赋值的变量。下表说明外观的组成。这些变量供内部使用，名称和实现可能变化。项目应通过共用令牌调整外观；若需深度定制智能组件，请修改其模板（见[组件变量](/zh-hans/guide/components/what-is/#组件变量)）。默认值来自区块的基础规则（`.sf-dropdown`）；无默认值时仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-dropdown--band-edge` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--band`：`var(--sf-dropdown-band-edge, calc(var(--sf-px) * 0))` | `--sf-dropdown--band-inset`, `margin-left`, `margin-right`, `margin-inline` |
| `--sf-dropdown--band-end` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--band`：`var(--sf-dropdown-band-end, calc(var(--sf-px) * 0))` | `--sf-dropdown-field--padding-inline-end` |
| `--sf-dropdown--band-inset` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--band`：`calc(var(--sf-space-1/4) + var(--sf-space-1/2) + var(--sf-dropdown--band-edge))` | `--sf-dropdown-field--padding-inline-start`, `--sf-dropdown-field--padding-inline-end` |
| `--sf-dropdown--band-radius` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--band`：`var(--sf-dropdown-band-radius, calc(var(--sf-px) * 0))` | `--sf-dropdown-field--border-start-start-radius`, `--sf-dropdown-field--border-start-end-radius` |
| `--sf-dropdown--band-row` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--band`：`var(--sf-ui-1--control-height)` | `min-height`, `min-block-size` |
| `--sf-dropdown--inset` | `var(--sf-space-1)` | `--sf-field-action--inset`, `--sf-dropdown--value-inset`, `--sf-dropdown-field--padding-inline-end`, `--sf-dropdown-field--padding-inline-start`, `--sf-list-item--padding-inline-start`, `--sf-dropdown--search-padding` |
| `--sf-dropdown--line-radius` | `min(var(--sf-dropdown-radius, var(--sf-dropdown--radius, var(--sf-radius--ui))), var(--sf-ui-1--control-height) / 2)` | `--sf-dropdown--value-inset`, `--sf-dropdown--tag-radius`, `--sf-list-item--padding-inline-start`, `--sf-dropdown--search-padding` |
| `--sf-dropdown--search-padding` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown .sf-list > .sf-list-search`：`calc(var(--sf-dropdown--inset, var(--sf-space-1)) - var(--sf-space-1/4) + max(calc(var(--sf-px) * 0), var(--sf-dropdown--line-radius, var(--sf-radius-1/2)) - var(--sf-radius-1/2)) / 2)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-dropdown--tag-picture` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--tag .sf-dropdown-tag-container .sf-tag.sf-tag--inline.sf-tag--inline > .sf-avatar`：`max(var(--sf-b6), calc(var(--sf-dropdown-tag-line--box) - 2 * var(--sf-space-1/4)))` | `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--line-height` |
| `--sf-dropdown--tag-radius` | 未指定，由修饰类设置，例如 `.sf-dropdown .sf-dropdown-tag-container`：`var(--sf-tag-radius, max(var(--sf-radius-1/2), var(--sf-dropdown--line-radius) - var(--sf-space-1/4)))` | `--sf-tag--border-top-left-radius`, `--sf-tag--border-top-right-radius`, `--sf-tag--border-bottom-left-radius`, `--sf-tag--border-bottom-right-radius` |
| `--sf-dropdown--value-inset` | `calc(var(--sf-dropdown--inset) + max(calc(var(--sf-px) * 0), var(--sf-dropdown--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-dropdown-field--padding-inline-start` |
| `--sf-dropdown-field--background-color` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field`：`var(--sf-dropdown-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-dropdown-field--border` | 未指定，由修饰类设置，例如 `.sf-dropdown .sf-dropdown-field`：`var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--border-color` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field`：`var(--sf-dropdown-border-color, var(--sf-outline))` | `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--border-end-end-radius` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`：`0` | `border-end-end-radius` |
| `--sf-dropdown-field--border-end-start-radius` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`：`0` | `border-end-start-radius` |
| `--sf-dropdown-field--border-start-end-radius` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`：`var(--sf-dropdown--band-radius)` | `border-start-end-radius` |
| `--sf-dropdown-field--border-start-start-radius` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`：`var(--sf-dropdown--band-radius)` | `border-start-start-radius` |
| `--sf-dropdown-field--gap` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`：`var(--sf-space-1/4)` | `gap` |
| `--sf-dropdown-field--line-color` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--filled.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field`：`var(--sf-dropdown-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--padding-bottom` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`：`calc(var(--sf-ui-1/2--space-y-tightness-default) - var(--sf-px))` | `padding-bottom` |
| `--sf-dropdown-field--padding-inline-end` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`：`var(--sf-ui-1/2--space-x)` | `padding-inline-end`, `inset-inline-end` |
| `--sf-dropdown-field--padding-inline-start` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`：`var(--sf-ui-1/2--space-x)` | `padding-inline-start` |
| `--sf-dropdown-field--padding-top` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`：`calc(var(--sf-ui-1/2--space-y-tightness-default) - var(--sf-px))` | `padding-top` |
| `--sf-dropdown-input--color` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text input`：`var(--sf-on-surface)` | `color` |
| `--sf-dropdown-input--font-family` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`：`var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-input--font-size` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`：`var(--sf-text-size-1)` | `font-size`, `--sf-dropdown-placeholder--font-size` |
| `--sf-dropdown-input--font-weight` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-dropdown-input--line-height` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`：`var(--sf-text-height-1)` | `line-height`, `--sf-dropdown-placeholder--line-height` |
| `--sf-dropdown-input--padding-inline-end` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input`：`var(--sf-text-size-4)` | `padding-inline-end` |
| `--sf-dropdown-input--padding-inline-start` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input`：`var(--sf-ui-1--text-space-x)` | `padding-inline-start` |
| `--sf-dropdown-label--background-color` | 未指定，由修饰类设置，例如 `.sf-dropdown .sf-dropdown-label`：`transparent` | `background-color` |
| `--sf-dropdown-label--gap` | 未指定，由修饰类设置，例如 `.sf-dropdown .sf-dropdown-label`：`var(--sf-space-1/4)` | `gap` |
| `--sf-dropdown-message--color` | 未指定，由修饰类设置，例如 `.sf-dropdown.error .sf-dropdown-message`：`var(--sf-error)` | `color` |
| `--sf-dropdown-message--font-size` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-message`：`var(--sf-text-size-1/3)` | `font-size` |
| `--sf-dropdown-message--line-height` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-message`：`var(--sf-text-height-1/3)` | `line-height` |
| `--sf-dropdown-placeholder--color` | 未指定，由修饰类设置，例如 `.sf-dropdown .sf-dropdown-field input::-webkit-input-placeholder`：`var(--sf-on-surface-variant)` | `color` |
| `--sf-dropdown-placeholder--font-family` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder`：`var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-placeholder--font-size` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder`：`var(--sf-text-size-1)` | `font-size` |
| `--sf-dropdown-placeholder--line-height` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder`：`var(--sf-text-height-1)` | `line-height` |
| `--sf-dropdown-required--color` | 未指定，由修饰类设置，例如 `.sf-dropdown .sf-dropdown-required`：`var(--sf-on-surface)` | `color` |
| `--sf-dropdown-required--font-family` | 未指定，由修饰类设置，例如 `.sf-dropdown .sf-dropdown-required`：`var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-required--font-size` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-required`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-dropdown-required--font-weight` | 未指定，由修饰类设置，例如 `.sf-dropdown .sf-dropdown-required`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-dropdown-required--line-height` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-required`：`var(--sf-text-height-1/2)` | `line-height` |
| `--sf-dropdown-tag-container--gap` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--tag .sf-dropdown-tag-container`：`var(--sf-gap--tags)` | `gap` |
| `--sf-dropdown-tag-line--box` | `var(--sf-dropdown-tag-line--height)` | `--sf-tag--line`, `--sf-dropdown--tag-picture`, `height`, `block-size`, `width`, `inline-size`, `margin-top`, `margin-bottom`, `margin-block`, `max-height`, `max-block-size`, `--sf-flag--size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height`, `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width` |
| `--sf-dropdown-tag-line--height` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--size-1/2`：`var(--sf-text-height-1/2)` | `--sf-dropdown-tag-line--box` |
| `--sf-dropdown-text--color` | 未指定，由修饰类设置，例如 `.sf-dropdown .sf-dropdown-text`：`var(--sf-on-surface)` | `color` |
| `--sf-dropdown-text--font-family` | 未指定，由修饰类设置，例如 `.sf-dropdown .sf-dropdown-text`：`var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-text--font-size` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-text`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-dropdown-text--font-weight` | 未指定，由修饰类设置，例如 `.sf-dropdown .sf-dropdown-text`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-dropdown-text--line-height` | 未指定，由修饰类设置，例如 `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-text`：`var(--sf-text-height-1/2)` | `line-height` |

## 另请参阅

- [上下文菜单](/zh-hans/components/navigation/context-menu/)
- [下拉菜单智能组件](/zh-hans/smart/navigation/dropdown/)
- [选择语言为智能组件](/zh-hans/smart/navigation/language/)
