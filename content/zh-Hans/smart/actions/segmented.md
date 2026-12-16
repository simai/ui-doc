---
title: "分段选择器"
description: "通过一组按钮或轨道上的分段选择一个值，例如时间范围、列表视图、筛选项或主题。"
---

# 分段选择器

:badge[sf-segmented]{variant=outline scheme=on-surface size=1/2} :badge[1.8.6]{variant=outline scheme=on-surface size=1/2}

分段选择器让用户从多个选项中选择一项并立即生效，适用于报表周期、列表视图、筛选条件或主题。默认样式为轨道，选中项下方有一块背景；另一种样式为紧密排列的按钮，选中按钮使用实心填充。两种外观的选择方式、键盘操作、事件和表单行为相同。

如果每个按钮都执行独立操作，且可以按任意组合触发，请使用[紧密排列的按钮](/zh-hans/smart/actions/buttons/#按钮组)。不需要选中状态时，也可以使用基于 CSS 类的[按钮组](/zh-hans/components/actions/button-group/)。

## 示例

:::example {id="smart-components/button-group/overview" label="任务列表视图" preview=sandbox log_console=true log_open=false}
:::

:::example {id="smart-components/segmented/overview" label="报表周期"}
:::

选择器需要名称、可选项和当前选中值。省略 `appearance` 时显示为轨道，指定 `appearance="buttons"` 则显示为紧密排列的按钮：

```html
<sf-segmented aria-label="报表周期" value="week"
  items="day::日|week::周|month::月"></sf-segmented>

<sf-segmented appearance="buttons" aria-label="报表周期" value="week"
  items="day::日|week::周|month::月"></sf-segmented>
```

无 `value` 的分段选择器不会有任何高亮。

## 适用场景

- **两个到五个选项中的一个值。** 报告周期、列表类型、模式、过滤器：选择会立即切换页面。
- **选择按钮或轨道样式。** 按钮更醒目，适合页面的主要选择。轨道较低调，适合放在主操作旁边，用于次要选择。
- **保持标签简短。** 标签较长或选项很多时，使用[下拉列表](/zh-hans/smart/navigation/dropdown/)或[单选按钮](/zh-hans/smart/forms/radio/)。
- **切换内容面板**时，使用自带对应面板的[标签页](/zh-hans/smart/navigation/tabs/)。
- **独立操作** — 不是分段选择器，而是[按钮](/zh-hans/smart/actions/buttons/#按钮组)。
- **空间只够一个按钮**且各值按固定顺序循环时（如速度、排序方式或主题），可以使用[循环切换按钮](/zh-hans/smart/actions/buttons/#循环切换多个值)。每次点击进入下一个值。

## 常见用法

### 主题切换器

`theme-switch` · [属性参考](#属性)

主题切换控件：三个选项仅含图标——与系统一致，包含浅色和深色模式。

:::example {id="smart-components/segmented/theme-switch" label="开关" preview=sandbox log_console=true log_open=false}
:::

示例主题由文档网站控制，此处选择不会改变，也不会触发 `change`。在你自己的页面中，选择器会立即切换主题。

无需设置 `items`。选项标签和组名“主题”使用页面语言。选择会立即切换并保存页面主题，主题更新后才发送 `change`。选中项始终表示用户的选择；例如系统使用深色主题时，“跟随系统”仍保持选中，不会自动切换为“深色”。选择器也会与页面上其他位置的主题更改同步。

如果只够放一个主题按钮，可使用[按钮](/zh-hans/smart/actions/buttons/#循环切换多个值)或[图标按钮](/zh-hans/smart/actions/icon-buttons/#循环切换多个值)的 `theme-cycle`。每次点击将切换到下一个主题。

### 页眉中的双语切换

只有两种语言时，无需额外菜单：同时展示两个选项，一次点击即可切换。本例会更改页眉菜单的语言。

:::example {id="smart-components/segmented/language" label="页眉中的中文和英语选项" preview=sandbox log_console=true log_open=false}
:::

示例使用简短、容易辨认的语言标签（`中文`、`EN`）。收到 `change` 时，页面调用 `SF.language.use(value)`，并更新文档的 `lang`。

### 带计数的选项

`items` · 字段 `count` · [属性参考](#属性)

标签后的数字表示每个过滤选项中的记录数。

:::example {id="smart-components/segmented/counts" label="带计数的筛选项" preview=sandbox log_console=true log_open=false}
:::

数字包含在选项名称中，并出现在 `event.detail.item`。仅在 `items` 的 JSON 数组记录中指定。

## 外观设置

外观、颜色、尺寸和形状分别由独立属性设置，与[按钮](/zh-hans/smart/actions/buttons/#外观设置)一致。

### 外观

`appearance` · 默认值 `track` · [属性参考](#属性)

视图决定切换器的外观；选择和键盘操作相同。

:::example {id="smart-components/button-group/appearance" label="外观样式" preview=inline}
:::

| 值 | 适用场景 |
|:---|:---|
| `track` | 轨道上的色块标记选中项；适合低调的选择控件，是默认样式 |
| `buttons` | 按钮紧贴边框，被选中的按钮填充背景色：选择项与其它按钮并列显示在视图中 |

### 颜色

`scheme` · 默认值 `primary` · [属性参考](#属性)

选中按钮的填充色，以及轨道上选中背景的颜色。

:::example {id="smart-components/button-group/scheme" label="颜色" preview=inline}
:::

| 值 | 适用场景 |
|:---|:---|
| `primary` | 突出显示选项，适合旁边没有主操作按钮时使用 |
| `secondary` | 安静的选择位于主要操作旁边；仅适用于路径 (`appearance="track"`) |
| `on-surface` | 无色项目中性选择 |

### 色块

`plate` · 默认值 `raised` · 仅适用于轨道样式 · [属性参考](#属性)

色块用于标记所选分段：通过颜色或凸起表面实现。

:::example {id="smart-components/segmented/plate" label="选中背景与配色" preview=inline}
:::

| 值 | 适用场景 |
|:---|:---|
| `raised` | 带有阴影的中性色块，默认情况下：颜色保持为主操作色 |
| `scheme` | 色块颜色 `scheme`：单个分段选择器在屏幕上的强调色 |

### 尺寸

`size` · 默认值 `1` · [属性参考](#属性)

尺寸会将切换器调整为与相邻的字段和按钮保持一致：刻度与按钮相同。

:::example {id="smart-components/button-group/sizes" label="尺寸" preview=inline}
:::

轨道与同尺寸按钮等高，可以直接并排对齐。轨道内的分段比按钮小一档，两者的差值用于轨道内边距。

:::example {id="smart-components/segmented/sizes" label="与按钮并排的轨道" preview=inline}
:::

### 高度

`height` · 默认值 `default` · [属性参考](#属性)

与[按钮](/zh-hans/smart/actions/buttons/)一样，`height` 从当前尺寸可用的 `low`、`default`、`high`、`highest` 档位选择高度。文字和图标大小不变，只改变高度和左右内边距。尺寸和高度相同时，轨道与按钮等高，并排时自然对齐。

:::example {id="smart-components/segmented/height" label="四档高度" preview=inline}
:::

### 密度

`data-sf-density` · [界面密度](/zh-hans/guide/size-and-type/density/)

在屏幕或面板的根元素上设置 `data-sf-density="compact"`，选择器、按钮和字段会一起缩小一档。选择器没有单独的密度属性。

:::example {id="smart-components/segmented/density" label="标准密度与紧凑密度" preview=inline}
:::

### 圆角

`radius` · [属性参考](#属性)

圆角应用于选择器最外侧的角。默认与其他控件保持一致；`square` 使用直角，`rounded` 使两端完全圆润。

:::example {id="smart-components/button-group/radius" label="按钮圆角" preview=inline}
:::

轨道和选中背景的圆角同心。`square` 将选中背景显示为矩形，`rounded` 则让两者都呈胶囊形。

:::example {id="smart-components/segmented/radius" label="轨道圆角"}
:::

### 排列方向

`orientation` · 默认值 `horizontal` · [属性参考](#属性)

选项按行或列排列。两条轴方向的箭头在任何方向上均可使用。

:::example {id="smart-components/button-group/options" label="排列方向" preview=inline}
:::

:::example {id="smart-components/segmented/vertical" label="纵向轨道" preview=inline}
:::

### 图标

`items` · 字段 `icon`, `icon-only` · [属性参考](#属性)

图标按钮位于标签前或替代标签。

:::example {id="smart-components/segmented/icons" label="图标" preview=inline}
:::

使用 `icon-only` 时，可见标签会隐藏。请同时为选项提供 `aria-label` 作为读屏名称。只在图标含义普遍明确时使用纯图标选项，例如列表、网格或主题。

### 占满宽度

`full-width` · 仅适用于轨道样式 · [属性参考](#属性)

轨道可占满容器宽度，各个分段平均分配空间，适合放在卡片标题下方。

:::example {id="smart-components/segmented/full-width" label="卡片全宽显示" preview=inline}
:::

### 窄容器

轨道不会换行或撑宽页面。放不下全部选项时，可以在轨道内部滚动。

:::example {id="smart-components/segmented/narrow" label="窄列中五个选项的分段选择器" preview=inline}
:::

滚动仅用于空间临时不足的情况。若经常放不下，应缩短标签、改用图标或使用下拉列表。

### 自定义颜色

路径、分段和色块的颜色设置公共变量在 `<sf-segmented>` 或其任一父级上。

:::example {id="smart-components/segmented/variables" label="自定义变量"}
:::

| 变量 | 含义 |
|:---|:---|
| `--sf-button-group-background-color` | 路缘填充 |
| `--sf-button-group-padding` | 路缘间距，即分段之间的间隔 |
| `--sf-button-group-radius` | 分段选择器和色块的圆角；路径 — 加边距 |
| `--sf-button-group-color` | 标签和未选中分段的图标按钮 |
| `--sf-button-group-plate-background-color` | 色块填充 |
| `--sf-button-group-plate-color` | 标签、图标和色块上的数字 |
| `--sf-button-group-count-color` | 未选中分段的数目 |

使用主题颜色角色（如 `--sf-secondary-container`、`--sf-on-secondary`），使两种主题下的文字都清晰可读。未选标签文字与轨道背景之间的对比度应至少为 4.5:1。`radius` 属性优先于 `--sf-button-group-radius` 变量。

## 状态

悬停、点击和分段选择器的聚焦状态由系统自动展示。其他状态通过属性和选项字段设置。

### 禁用

`disabled` · [属性参考](#属性)

在选择器上设置 `disabled` 会禁用整个控件；在单个选项上设置 `disabled` 只禁用该选项。

:::example {id="smart-components/button-group/state-disabled" label="禁用状态" preview=inline}
:::

禁用选项不会被选中，箭头会跳过它。

### 单个选项的加载状态

`items` · 字段 `loading` · [属性参考](#属性)

在准备选择选项期间，选项显示为加载指示器且不可点击。

:::example {id="smart-components/button-group/loading" label="加载选项" preview=inline}
:::

:::example {id="smart-components/segmented/disabled" label="单个选项的加载状态" preview=inline}
:::

加载指示器取代选项图标。如果没有图标，则叠放在标签上，选项宽度保持不变。要清除加载状态，重新传入不带 `loading` 字段的 `items`。

## 在代码中操作

分段选择器通过 JavaScript 创建、监听和修改，如同普通元素一样。

### 选项

`items` · [属性参考](#属性)

通过 `items` 传入选项，可使用简写格式或 JSON 数组。

:::example {id="smart-components/button-group/items" label="选项数据" preview=inline}
:::

简写格式使用 `|` 分隔选项，使用 `::` 分隔值、标签和以逗号分隔的标志，例如 `day::日|year::年::disabled`。用 `icon=名称` 添加图标。

| JSON 中的字段 | 作用 |
|:---|:---|
| `value`, `label` | 值和标签 |
| `icon`, `icon-only` | 图标按钮位于标签前或替代标签 |
| `count` | 标签后的数字 |
| `aria-label` | 仅含图标的名字 |
| `disabled`, `loading` | 禁用选项和加载中的选项 |
| `lang` | 标签语言，如果与页面语言不同：“Deutsch” 将以德语语音朗读 |

值不会重复：已占用值的选项将被跳过。

### 选择

`value` · [事件参考](#事件)

点击或使用方向键选择选项时，会发送可冒泡的 `change` 事件。通过 `select({value})` 和 `clear()` 更改选择也会发送相同的事件。

:::example {id="smart-components/button-group/events" label="通过代码选择" preview=sandbox log_console=true log_open=false}
:::

| 字段 `detail` | 内容 |
|:---|:---|
| `previous` | 变更前的值；若无选择则为空字符串 |
| `value` | 新值；在 `clear()` 之后 — 空字符串 |
| `item` | 所选选项的值；点击后 `clear()` — `null` |

重新选择当前选项或尝试选择已禁用的选项不会引起变化。页面负责保存选择并应用相应的视图。

```js
const group = await SF.createAsync('button-group', {
  ariaLabel: '报表周期',
  appearance: 'segmented',
  items: 'day::日|week::周|month::月',
  value: 'week',
});
document.querySelector('#report-toolbar').append(group);

group.addEventListener('change', (event) => {
  loadReport({period: event.detail.value});
});
```

### 在表单中

`name` · [属性参考](#属性)

具有 `name` 属性的分段选择器会将所选值一并发送至表单。

:::example {id="smart-components/button-group/form" label="表单" preview=sandbox log_console=true log_open=false}
:::

表单会提交选中项的 `name=value`。重置表单会恢复标记中的初始值，禁用的选择器不会参与提交。

## 无障碍

应使用 `aria-label` 为整个选择器命名，选项标签不能替代组名。主题选择器默认以“主题”命名。纯图标选项的名称来自其标签或 `aria-label` 字段。不可见的标签仍会由读屏软件朗读。

选择器是一个单选组（`radiogroup`），Tab 顺序中只有当前选项一个停靠点。方向键可在可用选项间循环移动并立即选中；Home 和 End 分别移到第一个和最后一个可用选项。

选中状态也会通过 `aria-checked="true"` 告知读屏软件。轨道的焦点环绘制在当前分段内部，不遮挡相邻项。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `name` | 字符串 | 空 | — | 表单字段名称。提交时发送选中值，重置时恢复初始值，禁用的组不参与提交。 |
| `theme-switch` | 是/否 | 否 | — | 内置的主题选择器，提供跟随系统、浅色和深色三个图标按钮，标签使用页面语言。组件显示当前主题，也可切换主题；无需设置 `items`。 |
| `size` | 字符串 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 组内所有按钮的尺寸：`1/3` — 最小，`3` — 最大。 |
| `height` | 字符串 | `default` | `low`, `default`, `high`, `highest` | 控件高度与 `sf-button` 一致：`size` 控制文字、图标和内部比例，`height` 从该尺寸的 `low`、`default`、`high`、`highest` 档位选择高度。轨道与尺寸和高度均相同的 `sf-button` 等高。按钮外观会按指定高度渲染 `sf-button`。不支持的值按 `default` 处理，并在控制台警告一次。 |
| `scheme` | 字符串 | `primary` | `primary`, `secondary`, `on-surface` | `buttons` 外观中选中按钮的配色，也是轨道的选中背景设为 `scheme` 时使用的配色。在 `buttons` 外观中，`secondary` 会按 sf-button 的配色名 `on-surface` 渲染（C116）。 |
| `appearance` | 字符串 | `track` | `track`, `buttons` | 选择器外观（D11c）。默认 `track` 使用半透明轨道，在选中项下方显示背景色块。`buttons` 使用紧密排列的带边框按钮，选中项为实心，适合在常规背景的表单或面板中与其他按钮并排。两种样式的选择、键盘和事件行为相同。`segmented` 和 `default` 分别是 `track` 和 `buttons` 的旧名称。 |
| `plate` | 字符串 | `raised` | `raised`, `scheme` | 轨道上选中项的背景。`raised`（默认）是带阴影的中性凸起表面：浅色主题下为白色，深色主题下使用按下状态的填充色阶，在各种背景上均比轨道亮。`scheme` 使用配色方案的填充色，适合强调屏幕上唯一的此类选择器。 |
| `backdrop` | 字符串 | `surface` | `surface`, `color`, `media` | 轨道所在的背景。`surface`（默认）用于页面、卡片或面板，轨道使用容器填充色。`color` 用于品牌页眉和彩色横幅等处，轨道和标签继承所在区域的文字颜色。`media` 用于照片或视频，轨道为带模糊效果的 48% 不透明黑色背景，文字和选中背景为白色，两种主题下保持一致。 |
| `full-width` | 是/否 | 否 | — | 在路径上，切换器占据容器的全部宽度，选项均分其宽度。 |
| `radius` | 字符串 | 空 | 空，`default`，`square`，`rounded` | 圆角与 `sf-button` 一致。省略时沿用控件圆角。选中背景与使用相同圆角值的按钮一致，轨道外侧圆角额外包含内边距。`rounded` 使两者均呈胶囊形。 |
| `orientation` | 字符串 | `horizontal` | `horizontal`, `vertical` | 布局方向：`horizontal` — 横向排列，`vertical` — 垂直排列；键盘上的箭头方向也相应一致。 |
| `disabled` | 是/否 | 否 | — | 整个组不可用。 |
| `invalid` | 是/否 | 否 | — | 表示错误状态：组的边缘使用错误色（轨道的轮廓或按钮的边框），并为单选组设置 `aria-invalid`。 |
| `error-message` | 字符串 | 空 | — | 字段处于错误状态时，在下方用错误颜色显示原因，与同系列字段（`sf-input`、`sf-input-choice`）保持一致。这段文字是原生控件的无障碍描述。未设置 `invalid` 时不显示。 |
| `value` | 字符串 | 空 | — | 所选按钮的值。 |
| `aria-label` | 字符串 | 空 | — | 用于读屏软件的组名。 |
| `items` | 列表：对象 | `[]` | 例如 `[{"value":"list","label":"列表","icon":"list"},{"value":"grid","label":"网格","icon":"grid_view"}]`、`[{"value":"all","label":"全部","count":24},{"value":"light","label":"浅色","count":17},{"value":"dark","label":"深色","count":7}]` | 组内选项列表。每项包含 `value` 和 `label`，可选字段为 `lang`、`icon`、`count`、`icon-only`、`disabled` 和 `loading`。 |

#### 所有组件共用的属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 用于分组的CSS类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 说明 |
|:---|:---|:---|
| `select(args: object)` | 对象 | 根据值选择按钮，如果按钮可用。 |
| `clear()` | 对象 | 取消选择。 |
| `focus()` | 对象或空值 | 将焦点转移到选定的按钮，若无选择则转移到第一个可用的按钮。 |

### 事件

事件在元素自身触发并冒泡。事件名中的动词遵循[公共词汇表](/zh-hans/guide/smart-components/names/)。基础元素的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `change` | `{ previous: string, value: string, item: object\|null }` | 选择已发生变化，包括通过 `select()` 或 `clear()`。需监听此事件。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-segmented>`，契约 `smart.segmented`，版本 `1.8.6` |
| 发行版本 | Framework 发行版 `ui-22467e65a6a9` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：后续版本可能变更。已在 Studio 中运行，尚未经产品验证。 |
| 代码加载前 | 没有占位元素。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 读屏软件将其识别为单选组。需要标签或 `aria-label`。支持 `Tab`、`←`、`→`、`↑`、`↓`、`Home` 和 `End`。 |
| 源文件 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/segmented` |
| 类名规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-segmented` |

### 为开发者

**在代码中提供选项。** 将 `items` 设置为简写字符串，或在 HTML 属性中传入 JSON 数组。直接向 `SF.create` 传入数组会被转换为空格分隔的值。

**主题。** 主题选择器通过 Framework 加载器（`SF.Loader.setTheme`）更改主题。如果未加载该加载器，选择不会改变。

**轨道的 CSS 类。** 选择器基于[按钮组](/zh-hans/components/actions/button-group/)的 `sf-button-group` 渲染轨道，自动应用分段样式 `sf-button-group--segmented`、选项类 `sf-button-group-segment`、选中背景类 `sf-button-group-plate` 和计数类 `sf-button-group-count`，以及轨道的配色、圆角、尺寸和状态类（`--primary`、`--secondary`、`--on-surface`、`--backdrop-color`、`--backdrop-media`、`--plate-raised`、`--radius-*`、`--size-*`、`--full-width`、`--folded`、`sf-button-group-narrow`）。请通过 `<sf-segmented>` 的属性配置，无须手写这些类。

**旧名称。** 旧标签 `sf-button-group` 在 2027-01-01 之前仍受支持，`appearance` 也仍接受旧值 `segmented` 和 `default`。新的标记请使用 `sf-segmented`、`track` 和 `buttons`。

## 另请参阅

- [按钮](/zh-hans/smart/actions/buttons/)：组成选择器的按钮，以及执行独立操作的紧密按钮组。
- [循环切换按钮](/zh-hans/smart/actions/buttons/#循环切换多个值)：每次点击切换到下一个值。
- [标签页](/zh-hans/smart/navigation/tabs/)：使用选项切换内容面板。
- [基于 CSS 类的按钮组](/zh-hans/components/actions/button-group/)：在同一轮廓中放置执行独立操作的按钮。
- [主题](/zh-hans/components/tools/theme/) — 主题类和按钮 `sf-theme-button`。
- 界面配方：[品牌颜色与主题](/zh-hans/recipes/edit/brand-theme/)、[列表工具栏](/zh-hans/recipes/find/list-toolbar/)、[报表日期范围](/zh-hans/recipes/find/report-period/)、[系统状态栏](/zh-hans/recipes/notify/system-bar/)、[记录列表](/zh-hans/recipes/find/resource-list/)、[通知列表](/zh-hans/recipes/notify/notifications/)。
