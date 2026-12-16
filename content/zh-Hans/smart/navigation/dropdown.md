---
title: "下拉菜单"
description: "从带搜索功能的下拉菜单中选择一个或多个值，支持分组和网格排列。"
---

# 下拉菜单

:badge[sf-dropdown]{value=1.25.3 variant=outline scheme=on-surface size=1/2}

下拉菜单可以搜索选项并选择一个或多个值。当选项过多，不便全部显示为[单选按钮](/zh-hans/smart/forms/radio/)或[复选框](/zh-hans/smart/forms/checkbox/)，或希望以标签展示已选值时，可使用此组件。

无需 JavaScript 的静态标记见[基于 CSS 类的下拉菜单](/zh-hans/components/navigation/dropdown/)。

## 示例

:::example {id="smart-components/dropdown/overview" label="选择" preview=sandbox log="change sf-field-reset" log_console=true log_open=false}
:::

## HTML 标记

端口需要名称、标签和条目——子级 [列表行](/zh-hans/smart/content/list-item/)

```html
<sf-dropdown name="status" label="状态类型" placeholder="选择状态">
  <sf-list-item value="open" text="已打开"></sf-list-item>
  <sf-list-item value="done" text="已就绪"></sf-list-item>
</sf-dropdown>
```

`name`为发送值的机器名称，`label`为字段的可见标签；二者不重复。`placeholder` 用于提示选择，但不替代标签。`search-placeholder` 仅适用于展开列表内的搜索字段；若无该属性，则页面语言中显示为“搜索”，英文为“Search”。

在 `<sf-dropdown>` 上设置 `aria-label` 会覆盖可见标签所提供的无障碍名称。仅在适配器需要单独名称时使用，并保持其本地化含义与 `label` 相同。紧凑工具栏可通过面板布局仅在视觉上隐藏标签，仍使用相同的 Dropdown 调用方式。

可以将点传递为数据——数组 `options` 传递到属性中，而不是子项 `sf-list-item`。

`help` 在文本后附带注释符号「?」并附带说明；该注释不会使文本变高，该符号称为：「详情：配送区域」。`hint`为字段旁边的提示行。

## 变体

### 字段类型

`appearance` · 默认值 `bordered` · [参考](#属性)

`appearance` 选择字段的视图：`bordered`（默认，与其他字段相同）——带边框，`filled`——带填充，`band`——全区域灰色条带无边框。

:::example {id="smart-components/dropdown/appearance" label="带边框和填充的字段"}
:::

### 选择的显示

`multiple`、`mode` · [参考](#属性)

`multiple` 允许多个值；`mode="tag"` 显示标签选择的值，`select`（默认）—— 以行内标签形式显示。

在 `multiple` 中，列表中的每个项目都有一个复选框：可通过复选框判断是否选中，而不仅依赖行的颜色。带有图标、颜色或头像的项目，其图标会直接显示在复选框位置。

:::example {id="smart-components/dropdown/mode" label="选择的显示"}
:::

### 尺寸

`size` · 默认值 `1` · [参考](#属性)

`size`为阶段 `1/2`，`1`（默认）或 `2`，如同表单字段。

:::example {id="smart-components/dropdown/sizes" label="尺寸 1/2、1 和 2"}
:::

### 密度

`data-sf-density` · [密度](/zh-hans/guide/size-and-type/density/)

在紧凑密度下（在屏幕或面板的根元素上设置 `data-sf-density="compact"`），字段和列表选项与按钮和字段一起降低一级。没有单独的密度属性；显式的 `size` 优先于密度。在手机上两个示例相同：那里密度不生效。

:::example {id="smart-components/dropdown/density" label="常规与紧凑" preview=inline}
:::

### 网格点集

`layout`、`columns` · [参考](#属性)

`layout="grid"` 将多个项目排成一行，`columns` 指定每行的数量。超过若干行时网格可滚动，高度由令牌 `--sf-dropdown--grid-height` 控制。单元格与同尺寸列表的字段等高。网格带独立触发器时，其宽度恰好容纳全部列。每个选项显示图片，标签供搜索匹配并在悬停时作为工具提示。这样的布局适合从上百个图标中挑选，便于快速浏览。

:::example {id="smart-components/dropdown/grid" label="网格点集"}
:::

### 分组

`options` · [参考](#属性)

条目可说明其来源：数据 `options` 中的字段 `group` 或 `sf-list-item` 的属性 `group`。连续具有相同 `group` 的条目将绘制于同一标题下，因此长列表分段阅读，且位置名称不会在每行重复出现。

:::example {id="components/dropdown/groups" label="按组分点"}
:::

### 自己的触发器

智能组件触发器——字段：框架、选中文本、箭头。当列表需置于其他控件之后时，例如在分组标题的“+”位置，或带图标按钮后——将其传递至 `slot="trigger"`。该组件仅向此触发器传递打开列表的点击事件；触发器的具体形态由传递方决定。此时列表继承自身宽度，而非按钮宽度。

:::example {id="components/dropdown/trigger" label="按钮旁的图标列表"}
:::

## 状态

### 选中

`value` · [参考](#属性)

`value` 设置选定的机器值；该字段显示所选项的标签。

:::example {id="smart-components/dropdown/state-selected" label="值已选择的字段"}
:::

### 禁用

`disabled` · [参考](#属性)

`disabled` 关闭字段：列表不展开。

:::example {id="smart-components/dropdown/state-disabled" label="不可用字段"}
:::

### 必填

`required` · [参考](#属性)

`required` 使表单的选择成为必填项。

:::example {id="smart-components/dropdown/state-required" label="表单中的必填字段"}
:::

### 标签文字说明

`help` · [参考](#属性)

需要的说明并非对所有用户都可见，隐藏在标签文字后的「?」符号后，点击即可打开。

:::example {id="smart-components/dropdown/help" label="标签旁的问号"}
:::

### 错误

`invalid`、`error-message` · [参考](#属性)

错误显示方式与[输入字段](/zh-hans/smart/forms/inputs/#错误)相同：带有错误色边框（对于带填充的字段，为底衬），字段下方的消息样式与字段消息一致。无错误标志。页面通过属性 `invalid` 和 `error-message` 或方法 `setError({message})` 设置和移除错误，空消息会移除错误。点击“保存”且无状态后，再选择状态——错误将消失。

:::example {id="smart-components/dropdown/state-error" label="带错误的状态" preview=sandbox log_console=true log_open=false}
:::

## 行为

### 值与事件

`value` 属性以字符串返回选中项的机器值。使用 `multiple` 时，多个值以逗号分隔，没有选项时返回空字符串。向 `value` 写入字符串或字符串数组即可选择具有相应值的项目。控件没有清除按钮；从代码清除时请赋值 `value = ''`，此操作不会触发 `change`。给 `options` 赋新数组会重绘列表；如果新列表包含原选中值，则保留选择。

选择项并删除标签会触发冒泡事件 `change`。其 `event.detail`：

| 字段 | 内容 |
| :--- | :--- |
| `value` | 所选项的值；删除标签时——空字符串 |
| `label` | 点击项的标签；删除标签时——空字符串 |
| `values` | 所有选定值的数组（在更改后） |
| `item` | 所点选项的数据；删除标签时为`null` |
| `root` | 元素 `<sf-dropdown>` |
| `multiple` | `true`，如果允许选择多个值 |

`root`为生命体，而非数据，因此 `detail` 不是 JSON：`JSON.stringify(event.detail)` 在循环结构上崩溃。请提取所需字段为`value`、`label` 和 `values`为并进行记录或发送：

```js
field.addEventListener('change', (event) => {
  const {value, label, values, multiple} = event.detail;
  save(multiple ? values : value);
});
```

更改后的完整含义由 `event.detail.values` 和 `event.target.value` 给出。重复选择已选中的项 `change` 不会发送，而在 `multiple` 时将取消该选项并发送 `change`。

事件 `change` 在元素上仅由智能组件发送：其搜索字段的原生 `change` 会停止传播。父级监听器（例如在窗体上）会监听到其他字段的 `change`，因此会检查 `event.target`。

属性 `selectedOptions` 返回所选项的数据——与 `event.detail.item` 中返回的内容相同。属性 `triggerText` 通过逗号分隔返回所选项的标签文字，与字段显示一致；在 `mode="tag"` 时为空，因为显示的是标签。

```js
const view = document.querySelector('sf-dropdown[name="view"]');
view.addEventListener('change', (event) => {
  applyView(event.detail.values);
});
view.value = 'archived';
```

### 面板或窗口内的列表

展开的列表会自行处理 `Escape`。列表打开时，页面根元素带有共享标记 `data-sf-popover-open`，侧栏、模态框或记录面板都会跳过此次 `Escape`。第一次按键仅关闭列表，再按一次才关闭底层面板或窗口。

## 用法

### 语言在配置文件设置中

当语言作为设置项时，可使用表单字段。可搜索列表支持任意数量的语言，各项使用该语言自己的名称，例如“English”，方便不懂当前界面语言的用户找到所需选项。发生 `change` 时，页面调用 `SF.language.use(value)` 并保存选择。语言偏好由页面负责持久化。

同一字段无自身代码提供 [选择语言](/zh-hans/smart/navigation/language/) 附带 `mode="field"`：它自身调用 `SF.language.use()` 并以 `remember="site"` 记录选择。

:::example {id="smart-components/dropdown/language" label="语言"}
:::

## 无障碍

- 每个 Dropdown 都需要一个无障碍名称：可见的 `label` 或 `aria-label`。单个 `placeholder` 名称无法满足。
- 触发器为一个停止 `Tab`。箭头打开列表并遍历条目，`Home` 和 `End` 分别指向第一个和最后一个，`Enter` 和 `Space` 用于选择，`Escape` 关闭列表并将焦点返回给触发器。在侧边面板或模态窗口中，此点击仅关闭列表。
- 列表中的搜索字段在编辑文本时保持普通行为 `Home` 和 `End`。
- `slot="trigger"`中的触发器应为带有无障碍名称的按钮：带有图标按钮的名称为`aria-label`。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 作用 |
| :--- | :--- | :--- | :--- | :--- |
| `appearance` | 字符串 | `bordered` | `filled`, `bordered`, `band` | 字段外观可选 `bordered`（默认，沿用统一的字段外观）或 `filled`。`band` 是铺满可用空间的灰色横条，无边框和圆角，底部有细线；高度与下拉面板的搜索栏相同，通常为 48，手机上为 44。文字和箭头与列表项对齐。悬停、列表展开或已有选项时，背景为较深的灰色。`--sf-dropdown-background-color` 可为横条着色，`--sf-dropdown-band-edge` 将它延伸到面板内边距区域。`outlined` 是 `bordered` 的旧名称，截至 2027-01-01 保持相同外观；使用时会记录到 `SF.deprecations`，并在每页的控制台中提示一次。 |
| `columns` | 数字 | `6` | — | 每行在网格布局中可容纳的选项数量。在列表中忽略。 |
| `disabled` | 是/否 | 否 | — | — |
| `error-message` | 字符串 | 空 | — | 字段下方文本，在字段处于错误状态时，以错误颜色显示，风格与字段消息一致；对于辅助技术，此为触发按钮的错误消息（aria-describedby, aria-errormessage）。 |
| `invalid` | 是/否 | 否 | — | 标记选择为错误：错误颜色边框（在已填充视图中为错误填充），按钮触发器上的 aria-invalid 和字段下方的 error-message。错误图标不绘制。 |
| `label` | 字符串 | 空 | — | — |
| `hint` | 字符串 | 空 | — | 字段提示行，如 `hint` 下的 sf-input：提示文字颜色为值的下一级，以及打开元素的描述（`aria-describedby`）；出错时由错误信息占据该位置。 |
| `help` | 字符串 | 空 | — | “?”说明（sf-help-mark，视图C133）出现在标签文字文本后（C153 (8)）：值低于标签文字；标签文字行保持高度。该符号按主题命名（“详情：<标签文字>”）。为空表示无符号。 |
| `layout` | 字符串 | `list` | `list`, `grid` | 布局选项。列表中每行一个选项；网格中每行多个选项，仅此方式可查看一百个字符：其列不会被滚动至末尾。网格中选项显示图像，文本保留为名称，用于搜索及悬停提示。 |
| `list-width` | 字符串 | `field` | `field`, `list`, `trigger` | 下拉列表的宽度。`field` 至少与字段等宽，并按最长选项确定宽度，上限为列表宽度档位。`list` 无论字段多宽都使用列表档位（`--sf-popup-list-max-width`），适用于筛选按钮等窄触发器；仍不窄于字段，也不超出屏幕。`trigger` 与触发器左右边缘齐平（可为字段或外部触发器），适用于占满容器的触发器，例如筛选面板中的条件行。 |
| `mode` | 字符串 | `select` | `tag`, `select` | — |
| `multiple` | 是/否 | 否 | — | 允许多个值并保留选择顺序在序列化时。在标签模式下，多选默认启用。 |
| `name` | 字符串 | 空 | — | 表单中字段的名称；该名称携带所选值。 |
| `placeholder` | 字符串 | — | — | 该字段在未选择任何内容时显示。为空——显示页面语言文本（俄语为“未选择”，英语为“Not selected”）。不会为用户自动赋值：直到用户自行选择，值才不会为空。 |
| `portal` | 是/否 | 是 | — | 下拉列表悬浮在页面上，空间不足时调整展开方向，保持在视口范围内。使用 `portal="false"` 将列表留在页面文档流中。 |
| `required` | 是/否 | 否 | — | — |
| `search` | 是/否 | 是 | — | — |
| `search-placeholder` | 字符串 | — | — | 省略时采用页面语言，英文为“Search”。 |
| `size` | 字符串 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 字段采用与 sf-input 相同的尺寸档位（`1/3`、`1/2`、`1`、`2`、`3`）。字段与同档的 sf-input、sf-button、sf-button-icon 等高，桌面上依次为 28、32、40、48 和 56。值使用该档字号，标签、帮助和消息小一档；选项行的高度与该档控件相同。 |
| `width` | 字符串 | 空 | 空、`short`、`medium`、`long` | 按预期值选择字段宽度。`short` 对应宽度档位中的 20 个字符（`--sf-field--width-short`，适用于日期、数字或代码），`medium`为28 个字符（姓名或电话），`long`为44 个字符（路径、电子邮件或地址）。字段宽度既不超过此值，也不超出容器。字符宽度随字号、密度和设备而调整：字号为 16 时分别为 160、224、352 px；紧凑模式和手机上为 140、196、308 px。默认留空，占满容器。 |
| `value` | 字符串 | 空 | — | 所选项目的机器值；多选时使用逗号分隔的值列表。 |
| `aria-label` | 字符串 | 空 | — | — |
| `options` | 列表 | `[]` | — | 用数据代替子 `sf-list-item` 定义选项，格式为 `[{value, label, type?, size?, icon?, selected?, disabled?, colorClass?, avatarImageUrl?, avatarTitle?, ariaLabel?, group?, color?, dot?, ink?}]`。`dot` 指定状态色（`primary`、`tertiary`、`info`、`success`、`warning`、`error` 或 `neutral`），在名称前显示一个 8 px 的 `sf-dot` 圆点。`ink` 指定名称颜色，可用 `error` 标出筛选对话框中的排除条件。字符串或数字同时用作标签和值。`label` 是选项名称，与 `sf-input-choice` 和 `sf-input-lookup` 相同；旧拼写 `text` 支持到 2027-01-01，并记录在 `SF.deprecations` 中。父组件通过模板渲染下拉菜单时应使用数据传递选项，因为组件会取走子元素，后续父组件就无法还原变更后的选项列表。连续、具有相同 `group` 的选项统一放在一个标题下，既标明来源，也避免逐行重复。 |
| `inherited-value` | 字符串 | 空 | — | 字段无选择时继承的选项值，多选时用逗号分隔。其标签以提示文本颜色显示并标注“继承”，表单值保持为空。用户选择以后，点击重置按钮可返回继承值。仅适用于选择模式，标签模式不会显示继承值。 |
| `inherited-text` | 字符串 | 空 | — | 显示继承值时的标记文字。省略时采用页面语言，如“继承”，英文为“inherited”。 |
| `reset-label` | 字符串 | 空 | — | 将字段恢复到继承值的按钮的无障碍名称。省略时采用页面语言，如“恢复继承值”，英文为“Reset to inherited”。 |

#### 所有组件的通用属性

| 属性 | 类型 | 默认值 | 值 | 作用 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板的名称。`default` 为内置模板。 |
| `root-class` | 字符串 | 空 | — | 为渲染后的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染后的元素设置自定义样式，例如 `max-width: 20rem`。 |

每个 HTML 属性都有对应的驼峰式元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 作用 |
| :--- | :--- | :--- |
| `openDropdown()` | 对象 | 字段可用且列表关闭时打开选项列表。返回该元素。 |
| `closeDropdown()` | 对象 | 关闭选项列表并清空搜索文字。返回该元素。 |
| `toggleDropdown()` | 对象 | 切换选项列表的展开状态。返回该元素。 |
| `setError(args: object)` | 对象 | 显示错误消息并进入错误状态，传入空消息可同时清除两者。写入 error-message 和 invalid 并设置自定义验证错误，阻止表单提交。返回该元素。 |
| `resetToInherited()` | 是/否 | 与重置按钮一样，将字段恢复为继承值：先触发可取消的 `sf-field-reset`，再清除本字段的值并将焦点移回字段。若没有可重置的值、字段禁用或只读、事件被取消，则返回 `false`。 |

### 事件

事件在元素本身触发并冒泡，名称中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `change` | `{ value: string, label: string, values: array, item: object, multiple: boolean }` | 选择已更改，事件从元素上发出。此名称可用于绑定。 |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | 用户点击“恢复继承值”时触发。此事件适用于所有这类字段，表单可以统一监听并通过 `detail.tag` 区分。事件在清除前发出，调用 `preventDefault()` 可保留原值。否则字段会清空，发送普通的 `change` 事件，再次显示继承值并获得焦点。 |

### 组件信息

| | |
| :--- | :--- |
| 标签 | `<sf-dropdown>`，契约 `smart.dropdown`，版本 `1.25.3` |
| 发行版本 | Framework 发行版本 `ui-87018fb0417e` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：未来版本可能调整。已提供文档并通过专用场景测试，尚未在实际产品中验证。 |
| 脚本加载前 | 没有坯件。详情为[到代码的盒装](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间) |
| 无障碍 | 屏幕阅读器将其读作组合框，请提供标签或 `aria-label`。支持 `Tab`、`↓`、`↑`、`Home`、`End`、`PageDown`、`PageUp`、`Enter`、`空格`、`Esc`。 |
| 源码 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/dropdown` |
| CSS 类规则 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-dropdown` |

## 另请参阅

- [上下文菜单](/zh-hans/smart/navigation/context-menu/)在元素旁显示可用操作。
- [列表行](/zh-hans/smart/content/list-item/)是选项列表中的一项。
- [基于 CSS 类的下拉列表](/zh-hans/components/navigation/dropdown/)用静态标记实现相同字段。
- 相关做法：[带表单的对话框](/zh-hans/recipes/edit/dialog-form/)
