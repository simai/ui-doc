---
title: "标签组"
description: "一组标签共用一个 Tab 焦点，支持方向键和 Delete，可单行显示“+N”，可选择一个或多个筛选条件。"
---

# 标签组

:badge[sf-tag-group]{variant=outline scheme=on-surface size=1/2} :badge[1.2.1]{variant=outline scheme=on-surface size=1/2}

标签组将一组[标签](/zh-hans/smart/content/tags/)组织在一起，例如可移除的选中值、列表筛选条件、表格或卡片内的标签以及文章标签。标签组负责间距、以“+N”折叠的单行布局、键盘操作和屏幕阅读器识别的列表语义。页面只需提供标签。在两到五个选项中切换时，使用[分段控件](/zh-hans/smart/actions/segmented/)。

## 示例

点击关闭图标或按 `Delete` 移除城市：标签组发出通知，页面删除标签。代码见 JavaScript 选项卡。

:::example {id="smart-components/tag-group/overview" label="已选城市" log="sf-tag-close" log_console=true log_open=false}
:::

## 标记

组内使用页面提供的普通 `<sf-tag>` 元素。组负责为整行命名和布局，保留各元素的位置和渲染内容。

```html
<sf-tag-group aria-label="城市">
  <sf-tag kind="default" closable text="莫斯科" close-label="移除莫斯科"></sf-tag>
  <sf-tag kind="default" closable text="喀山" close-label="移除喀山"></sf-tag>
</sf-tag-group>
```

- `aria-label` — 用于屏幕阅读器的系列名称：这些是哪些标签。
- 由页面负责移除标签。点击关闭图标或按 `Delete` 时，标签发出 `sf-tag-close`，随后页面移除对应元素：

```js
group.addEventListener('sf-tag-close', (event) => event.target.remove());
```

## 变体

### 布局

`layout` · 默认值：`row` · [参考](#属性)

| 值 | 使用场景 |
| :--- | :--- |
| `row` | 对于筛选条件、表格单元格或卡片，可排成单行。标签保持原宽，容纳不下的从行内隐藏，最后显示“+N”。首个标签始终可见。 |
| `wrap` | 表单：所有标签可见，行自动换至下一行。 |

标签的水平和垂直间距均为 4 px。“+N”打开含有隐藏标签的面板，其中的关闭按钮和复选框与行内行为一致。

:::example {id="smart-components/tag-group/layout" label="单行与换行"}
:::

### 选择筛选条件

`selection` · 默认值：`none` · [参考](#属性)

用于过滤标签的(`kind="checkbox"`) 组保持选择状态：

| 值 | 使用场景 |
| :--- | :--- |
| `none` | 每个标签独立存在；选择组不保留。 |
| `one` | 一次只选一个筛选条件。选中一个标签会取消其他标签的选择，再次点击可取消当前选择。 |
| `many` | 过滤器可在任意集合中选择。 |

以 `key` 标识标签，未指定时使用文本。`selected` 属性是选中标签的键（`many` 模式下取首个），`selectedIds` 按顺序返回所有选中标签的键。用户操作会触发 `sf-tag-group-select` 事件，其 `detail` 为 `{ids, id, selected}`，分别表示完整选择、被点击的标签，以及它目前是否选中。

:::example {id="smart-components/tag-group/selection" label="单选与多选" log="sf-tag-group-select" log_console=true log_open=false}
:::

## 行为

### 键盘操作

整行只有一个 `Tab` 停靠点。上次获得焦点的标签会进入焦点顺序。

| 按键 | 行为 |
| :--- | :--- |
| `←`, `→` | 移至上一个或下一个标签及“+N”。从右到左的页面中方向相反 |
| `Home`, `End` | 第一个和最后一个标签 |
| `Delete`, `Backspace` | 移除当前焦点所在的可移除标签，并将焦点移至相邻项 |
| `Enter`, `Space` | 点击标签：选择过滤器，打开「+N」 |
| `Escape` | 关闭「+N」折叠面板并将焦点返回至「+N」 |

## 无障碍

- 组是列表（`role="list"`），每个标签都是列表项。使用 `aria-label` 命名列表，例如“所选城市”或“订单筛选条件”。
- 关闭按钮的默认名称为“删除”，不含标签名。请为每个标签设置包含名称的 `close-label`（例如“删除北京”），以便屏幕阅读器区分各按钮。
- `Delete` 和 `Backspace` 移除标签并将其焦点转移到相邻标签。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `layout` | 字符串 | `row` | `row`, `wrap` | `row` 将筛选条件、表格单元格或卡片中的标签排成一行。容纳不下的标签从行内隐藏，点击“+N”在弹出面板中查看。`wrap` 允许换行，所有标签均可见，适合表单。 |
| `selection` | 字符串 | `none` | `none`, `one`, `many` | 用于筛选标签（`kind="checkbox"`）。`none` 使各标签独立；`one` 只允许选中一个标签，选中其他标签会取消原选择，也可取消当前标签的选择；`many` 可任意组合。在 `one` 和 `many` 模式下，组通过 `sf-tag-group-select` 事件报告选择。 |
| `selected` | 字符串 | 空 | — | 选中标签的键（`key`，未指定时为文本）。在 `selection="many"` 时表示第一个选中项。写入时选中对应标签并取消其他选择。 |
| `aria-label` | 字符串 | 空 | — | 行的无障碍名称，与列表一起读出，用于说明标签的用途，例如“城市”或“筛选条件”。建议提供，也可以使用 `aria-labelledby` 引用标题。 |
| `selected-ids` | 列表 | `[]` | — | 按行内顺序排列的选中标签键。写入时选中指定标签并取消其他选择，`selection="one"` 时只选中第一项。 |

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

事件由元素自身发出并冒泡，事件名中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-tag-group-select` | `{ ids: array, id: any, selected: boolean }` | 用户选中或取消选中行内的筛选标签（`selection` 为 `one` 或 `many`）。`ids` 表示全部选中项，`id` 表示被点击的标签，`selected` 表示其当前是否选中。 |

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-tag-group>`，契约 `smart.tag-group`，版本 `1.2.1` |
| 发行版本 | Framework 版本 `ui-da57c86bfa12` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已编写文档并通过专门的场景检查，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 没有占位元素。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其识别为列表。建议使用标签或 `aria-label`。按 Tab 只进入标签行一次；左右方向键在标签与“+N”之间移动，Home 和 End 跳至行首和行尾。Delete 或 Backspace 移除当前聚焦的可移除标签，然后将焦点移至相邻项。在“+N”上按 Enter 或空格打开隐藏标签，按 Escape 关闭。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/tag-group` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-tag-group` |

## 另请参阅

- [标签](/zh-hans/smart/content/tags/) — 单个标签的类型、尺寸、复选和移除功能。
- [分段选择器](/zh-hans/smart/actions/segmented/) — 用按钮从两至五个选项中选择一项。
- [弹出面板](/zh-hans/smart/overlays/popover/) — “+N”显示隐藏标签时使用的面板。
