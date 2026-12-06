---
title: "列表项"
description: "用于下拉选项或通用列表行，支持标签、第二行文字、选择和重新排序。"
---

# 列表项

:badge[sf-list-item]{variant=outline scheme=on-surface size=1/2} :badge[1.7.1]{variant=outline scheme=on-surface size=1/2}

列表行定义[下拉列表](/zh-hans/smart/navigation/dropdown/)中的一个选项，包括值、标签及其外观（文本、图标、复选框、头像或颜色标记）。列表、焦点、选择和表单值均由下拉列表管理。同一组件也可在管理界面、聊天和编辑器中用作通用列表行，支持次要文本、选择、键盘操作及 `sf-sortable` 中的重新排序，参见[列表行](#列表项)。

## 示例

:::example {id="smart-components/list-item/overview" label="带图标和颜色的选项" preview=sandbox log="sf-list-item-open" log_console=true log_open=false}
:::

## 标记

将 `<sf-list-item>` 设置为 `<sf-dropdown>` 的直接子元素；点需要标签 `text`，而机器值为 `value`：

```html
<sf-dropdown name="owner" label="负责人" placeholder="请选择负责人">
  <sf-list-item value="anna" kind="avatar" text="安娜·别洛娃" avatar-image-url="/team/anna.jpg"></sf-list-item>
  <sf-list-item value="ivan" kind="avatar" text="伊万·彼得罗夫" avatar-image-url="/team/ivan.jpg"></sf-list-item>
</sf-dropdown>
```

下拉列表在首次渲染前读取各项特性并构建选项列表。`value` 是提交到表单和下拉列表 `change` 事件的机器可读值；未指定 `value` 时使用 `text`。`text` 是可见标签，也是选项的无障碍名称。`group` 将相邻的同组项目放在同一个标题下。

下拉列表之外，如果没有 `interactive` 和 `sortable-item`，条目显示为静态行，没有角色、焦点或点击响应。此时它不能充当按钮、链接或独立的复选框。

## 变体

### 行的类型

`kind`, `text`, `icon` · [参考](#属性)

行的样式定义了属性 `kind`:

- `text` — 仅标签，默认视图；
- `icon` — 签名前的 `icon` 徽标；
- `checkbox` — 一个复选框，用于重复所选状态；
- `avatar` — 来自 `avatar-image-url` 的头像附带签名来自 `avatar-title`（默认为 `text`）；
- `color` — 颜色标记；颜色设定在 `color-class` 中的背景工具，例如 `bg-error`。

行的样式定义了属性 `kind` — 在下拉列表中以及在列表外部均适用。

:::example {id="smart-components/list-item/kinds" label="五种行类型"}
:::

### 尺寸

`size` · 默认值：`1` · [参考](#属性)

`size` 可设为 `1/3`、`1/2`、`1`、`2` 或 `3`。留空时，条目继承所属下拉列表的尺寸。单行条目的高度与同尺寸控件一致。

:::example {id="smart-components/list-item/sizes" label="从 1/3 到 3 的尺寸"}
:::

### 第二行文字

`supporting`, `text`, `icon` · [参考](#属性)

`supporting` 或 `slot="supporting"` 子元素在标题下添加一行小一级的次要文本（行尺寸 1/3、1/2 对应 1/3，1 对应 1/2，2 对应 1，3 对应 2）。双行条目的高度相应增加一行。支持 `text`、`icon` 和 `checkbox` 外观。

:::example {id="smart-components/list-item/supporting" label="第二行文字"}
:::

## 状态

### 选中

`selected` · [参考](#属性)

`selected` 在加载时标记为选中项；在列表行中，选中的行将获得 `aria-current="true"`。

:::example {id="smart-components/list-item/state-selected" label="已选中的行"}
:::

### 禁用

`disabled` · [参考](#属性)

`disabled` 禁止选择选项；箭头会跳过不可访问的行。

:::example {id="smart-components/list-item/state-disabled" label="已禁用的行"}
:::

## 行为

### 列表项

在下拉列表外，`<sf-list-item>` 用于邮件、对话、编辑器区块和记录等通用列表行。`leading`、`text` 和 `trailing` 位置与下拉列表选项相同。在下拉列表内部这些功能会关闭，选项行为保持不变。

| 属性 | 作用 |
| :--- | :--- |
| `interactive` | 可交互的行支持悬停、键盘焦点和 `selected`，并显示手形指针。点击或按 `Enter` 时发出 `sf-list-item-open` 事件（`detail: {id, trigger}`，其中 `id` 即 `value`）。点击行内控件，例如 `trailing` 内的操作时，由该控件处理点击。 |
| `sortable-item="<id>"` | 行是外围 `sf-sortable` 中的一项：内容前显示拖动手柄，并在行区块上设置 `data-sf-sortable-item`。 |
| `pinned` | 不参与移动的列表行没有拖动手柄，也不会成为 `sf-sortable` 的项目。手柄位置仍会留空，使文字与其他行对齐。 |

:::example {id="smart-components/list-item/rows" label="列表行" preview=sandbox log="sf-list-item-open" log_console=true log_open=false}
:::

### 键盘操作

**每个列表只有一个 `Tab` 停靠点。** 交互行和可移动行共享所属列表的焦点停靠点。列表是最近的 `sf-sortable`、`[role="listbox"]`、`[role="list"]` 或 `[data-sf-list]`，若均不存在，则使用该行的父元素。`Tab` 将焦点移到上次获得焦点的行，其次是选中行，最后是第一行。上下方向键、`Home` 和 `End` 在行之间移动，跳过不可用行。`trailing` 中的控件有独立的 `Tab` 停靠点。若要让整个列表保留一个停靠点，请给该控件设置 `tabindex="-1"`，并提供另一种方式执行同一操作，例如行的上下文菜单。

### 调整行顺序

按空格或 `Enter` 拾起行，使用方向键移动，再按空格或 `Enter` 放下，与列表的其他可移动项目相同。因此 `Enter` 不会激活可移动行，点击才会激活。悬停或聚焦时显示手柄，触摸屏上始终显示。组件始终为手柄保留空间，避免布局移动。如果宿主根据 `sf-sortable-move` 重新渲染列表，应移动现有的 `sf-list-item` 元素。

## 无障碍

- 下拉列表中的每个选项都会获得 `role="option"`、`aria-selected` 和 `aria-disabled`。选项默认以 `text` 命名；如果标签是缩写或含义不明确，可用 `aria-label` 替换其无障碍名称。
- 下拉列表负责处理按键。方向键在选项间移动，`Home` 和 `End` 跳至首项和末项，`Enter` 和空格选择选项，`Escape` 关闭列表。
- 图标、头像、颜色标记和复选框均为装饰性内容，不单独进入 `Tab` 顺序。请勿在选项内嵌套链接、按钮或字段；列表选项只提供选择这一操作。
- 标记的颜色不应是选项之间唯一的区别：标签用文字说明选项。
- 在列表行模式下，角色由列表本身承担。选中行获得 `aria-current="true"`，不可用行获得 `aria-disabled="true"`。键盘焦点通过行内侧的边框显示。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `value` | 字符串 | 空 | — | 行的 id，既是父组件 `sf-dropdown` 读取的机器值，也是行的 open. 请求所携带的 id。 |
| `kind` | 字符串 | `text` | `text`, `icon`, `checkbox`, `avatar`, `color` | 列表项内容：纯文本、图标、复选框、头像或颜色。 |
| `size` | 字符串 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 按尺寸级别设置行的文字、图像和高度。单行布局与同尺寸控件等高，双行布局采用下一级更大控件的高度。 |
| `text` | 字符串 | 空 | — | 行标题。 |
| `icon` | 字符串 | `person` | — | 带有图标（姓名 Material Symbols）的行首徽标。 |
| `disabled` | 是/否 | 否 | — | 使该行不可用：它采用关闭状态的颜色，并不会响应点击。 |
| `color-class` | 字符串 | `bg-tertiary` | — | 背景工具用于标记彩色条纹，例如 bg-success. |
| `avatar-image-url` | 字符串 | 空 | — | 带有头像的行图片；为空时显示占位骨架。 |
| `avatar-title` | 字符串 | 空 | — | 头像行标题；空值 — 使用 text. |
| `supporting` | 字符串 | 空 | — | 标题下方的第二行。 |
| `interactive` | 是/否 | 否 | — | 可供用户操作的行，在所属列表中占一个 Tab 停靠点。点击或按 Enter. 打开。 |
| `sortable-item` | 字符串 | 空 | — | 当前行在外围 `sf-sortable` 列表中的元素 id。设置后显示拖动手柄。 |
| `pinned` | 是/否 | 否 | — | 列表中的行 `sf-sortable` 不可换行：无笔，其位置得以保留。 |
| `divided` | 是/否 | 否 | — | 在行下方添加一条从文本起点延伸至行末的分隔线，列表最后一行除外（C148 (4)）。未启用时，行与行之间没有线。 |
| `lines` | 字符串 | `1` | `1`, `2` | 指定标题显示几行后使用省略号：1 或 2，适用于名称末尾不同的记录或文档（C148 (5)）。次要文本始终占一行，标题被截断时可通过行提示查看。 |
| `checked` | 是/否 | 否 | — | 勾选当前行的复选框（带复选框的列表行或支持多选的下拉选项）。设置 selected 也会勾选。 |
| `selected` | 是/否 | 否 | — | 将行标为选中，并显示相应的外观。下拉选项使用 aria-selected，采用行间焦点导航的列表行使用 aria-current；行中的复选框也会勾选。 |
| `aria-label` | 字符串 | 空 | — | 为下拉选项或采用行间焦点导航的列表行提供无障碍名称，以替换默认文字。下拉选项还将此名称作为提示。留空时由行文本提供名称。 |

#### 所有组件的通用属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个 HTML 特性都有一个对应的 camelCase 形式的元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的属性名为 `templateName`，`value` 对应的属性名为 `itemValue`。

### 方法

没有公开方法。

### 事件

事件由元素自身发出并冒泡，事件名中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-list-item-open` | `{ id: string, trigger: "pointer" \| "keyboard" }` | 用户点击了交互式行或 Enter 在其上：open `{id}`，其中 id 是 value. |

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-list-item>`，契约 `smart.list-item`，版本 `1.7.1` |
| 发行版本 | Framework 版本 `ui-22467e65a6a9` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已用于产品，未来版本中可能调整。 |
| 代码加载前 | 代码加载期间，组件位置会显示行骨架屏（服务器输出 `data-sf-skeleton="line"`）。详情参见[代码加载前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 组件没有专用的屏幕阅读器角色，需要标签或 `aria-label`。可用按键为 `↓`、`↑`、`Home`、`End`、`→`、`←`、`Enter`、`空格`、`Esc`。 |
| 源文件 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/list-item` |
| 类名规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-list-item` |

## 另请参阅

- [下拉列表](/zh-hans/smart/navigation/dropdown/) — 包含这些列表项的下拉组件。
- [下拉列表](/zh-hans/components/navigation/dropdown/) — 列表行使用的类。
