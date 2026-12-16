---
title: "选项卡"
description: "在页面的同一位置切换一组相关内容面板。"
profile: reference
---

# 选项卡

:badge[sf-tabs]{value=1.7.3 variant=outline scheme=on-surface size=1/2}

选项卡将同一层级的多个面板放在同一位置，用户可在其间切换并逐个查看。可以用字符串、子元素标记或结构化数据定义选项卡，支持键盘和屏幕阅读器操作。

[基于 CSS 类的选项卡](/zh-hans/components/navigation/tabs/)外观与该组件相同，适用于无需 JavaScript 的静态标记。

## 示例

:::example {id="components/tabs/smart-overview" label="结果" preview=sandbox log="sf-tabs-change sf-tabs-settings-change sf-tabs-settings-reset" log_console=true log_open=false}
:::

## HTML 标记

为分组提供名称、选项和面板：

```html
<sf-tabs aria-label="项目资料" items="概览|团队">
  <p slot="panel-0">项目简介.</p>
  <p slot="panel-1">团队成员及其角色.</p>
</sf-tabs>
```

通过字符串 `items` 指定各项，以 `|` 分隔，也可调用 `setData()`。通过插槽 `panel-0`、`panel-1` 等将内容与各项关联。面板序号始终对应声明列表中的索引，重排或隐藏选项卡后仍然相同。组件自动设置 `role`、`aria-selected` 和 `aria-controls`，在 `Tab` 顺序中保留一个焦点位置，并支持方向键切换。用 `active-index` 指定初始选项卡，取声明列表中的索引。

在选项中的 `::` 后列出各字段，以逗号分隔。图标通过 `icon-start` 和 `icon-end` 指定：

```html
<sf-tabs items="概览::icon-start=home|设置::icon-start=settings"></sf-tabs>
```

`items` 字符串只传入图标和 `disabled`。通过 `setItems()` 设置 `key`、`count`、`href` 和 `pinned`（见[图标、计数和链接](#图标-计数和链接)）。

选项卡行由组件脚本绘制。在脚本到达之前，不会显示这一行，每个面板都是普通页面元素。首次加载时，加载器的启动画面覆盖页面（见[脚本加载前的占位](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)）。对于之后才插入的选项卡，请在项目 CSS 的 `@layer project` 层使用 `sf-tabs:not(:defined) > [slot] { display: none; }` 规则，以免所有面板同时出现。选项卡在清单中声明了 `block` 形状的占位元素；在服务端标记中为 `<sf-tabs>` 设置 `data-sf-skeleton="block"` 即可预留一行。高度由 `--sf-skeleton-block-size` 决定，默认为 1 号控件的高度。

## 变体

### 外观

`type` · 默认使用下划线 · [参考](#属性)

选项卡有两种基本外观。

- **下划线**为默认外观，无需设置 `type`。标签使用正文颜色，选中项的文字正下方显示 2 像素的主色线条。选中标签使用半粗体；布局已预留相应宽度，相邻选项不会移动。各选项卡首尾相接，整行均可点击。
- **色块**（`type="pills"`）使用主题的浅色背景标记已选项，其余选项仅显示文字，无背景或边框。

:::example {id="components/tabs/smart-appearance" label="线条和标签"}
:::

### 尺寸

`size`、`type` · [参考](#属性)

`size` 可取 `1/2`、`1`（默认）或 `2`。在 `type="underline"` 模式下，标签下方带线，两侧无内边距。相邻项间距随尺寸变化：`size="1/2"`为20 px，`size="1"`为24 px，`size="2"`为32 px。各项可点击的高度等于对应控件高度，依次为 32、40、48 px；指示线分别为 2、2、3 px。

:::example {id="smart-components/tabs/sizes" label="尺寸"}
:::

### 密度

`data-sf-density` · [密度](/zh-hans/guide/size-and-type/density/)

在紧凑密度下（在屏幕或面板的根元素上设置 `data-sf-density="compact"`），标签页与按钮和字段一起降低一级。没有单独的密度属性；显式的 `size` 优先于密度。在手机上两个示例相同：那里密度不生效。

:::example {id="smart-components/tabs/density" label="常规与紧凑" preview=inline}
:::

### 布局

`type` · [参考](#属性)

`type="vertical"` 将选项卡排成纵向菜单，标签从行首对齐，当前项使用与菜单当前项相同的背景。使用上下方向键切换。在手机上，纵向布局会改为带“更多”的横排。

:::example {id="smart-components/tabs/vertical" label="纵向选项卡"}
:::

### 只有图标

`variant`、`items` · [参考](#属性)

`variant="icons"` 以紧凑图标显示各项，`items` 中的标签仍用作其无障碍名称。

:::example {id="smart-components/tabs/icons" label="仅含图标的选项"}
:::

## 状态

### 已选

`active-index` · 默认值 `0` · [参考](#属性)

`active-index` 使用声明列表中从 0 开始的索引指定初始选项卡。

:::example {id="smart-components/tabs/active" label="第二选项卡已打开"}
:::

### 禁用

在选项字符串中加入 `disabled` 可将该项排除在导航之外。

:::example {id="smart-components/tabs/disabled" label="不可用的选项卡"}
:::

## 行为

### 键盘操作

沿分组方向按方向键可切换选项卡并跳过不可用项；纵向分组使用上下键。完整键盘操作见“无障碍”一节。

:::example {id="components/tabs/smart-keyboard" label="结果"}
:::

### 双选项切换

每个选项卡都关联一个面板。只需在两三个值之间切换且不使用面板时，可采用按钮组 `<sf-segmented appearance="track">`：

```html
<sf-segmented appearance="track" aria-label="外观" value="edit"
  items='[{"value":"edit","label":"编辑器"},{"value":"code","label":"代码"}]'></sf-segmented>
```

这是 `radiogroup`，在 `Tab` 顺序中只占一处，支持方向键、`Home` 和 `End`。轨道与具有相同 `size` 的 `sf-button` 等高，因而可与按钮并排对齐。胶囊样式不采用按钮的高度档位，与按钮并排时可能高度不一。详见[分段控件](/zh-hans/smart/actions/segmented/)。

### 处理放不下的选项卡

`overflow="more"`（默认）将放不下的选项卡收入行末的“更多 (n)”按钮；`overflow="scroll"` 允许整行滚动，`overflow="wrap"` 允许换行。“更多”打开标准菜单，选择其中一项即可激活该选项卡。活动项始终留在行内，固定项在窄屏上也与活动项并列显示，其余项优先收入菜单。用方向键浏览行内各项；从最后一项向前移动可到达“更多”，从“更多”向后返回末项，向前回到首项。

### 图标、计数和链接

通过 `setItems` 提供的选项卡可包含 `icon`、`count`（标签后的小计数）和 `href`。图标名见[图标列表](/zh-hans/components/content/icons/)。

当每项都有 `href` 时，整行成为链接栏：`<nav>` 包含外观相同的普通链接，无面板，适用于记录卡片中各有独立地址的栏目。当前链接带有 `aria-current="page"`。按住 `Cmd` 或 `Ctrl` 点击会在新浏览器标签页中打开。`key` 是保存设置时使用的稳定标识，省略时使用序号。

```js
tabs.setItems([
  {key: 'all', label: '全部', count: 128},
  {key: 'mine', label: '我的', count: 7, icon: 'person'},
  {key: 'archive', label: '归档'},
]);
```

:::example {id="smart-components/tabs/links" label="链接栏"}
:::

### 在地址中记录选项卡

`hash` · [参考](#属性)

`hash` 将所选项以 `#<key>` 写入页面地址，新增一条历史记录。后退可返回上一项，带 `#<key>` 的链接可直接打开目标项，刷新后选择也会保留。指向面板内元素的链接会打开所属选项卡。

### 固定标签栏与按需渲染面板

`sticky`、`lazy` · [参考](#属性)

`sticky` 使标签栏在滚动面板内容时保持可见，适用于较长的记录卡片或设置面板。`--sf-tabs-sticky-top` 指定顶部偏移。`lazy` 仅在首次打开选项卡时绘制面板，随后保留，以避免提前加载尚未使用的复杂面板。

:::example {id="smart-components/tabs/sticky" label="在地址中记录选项卡并保持标签栏可见" preview=sandbox}
:::

### 自定义选项卡

使用 `configurable` 后，选项卡行末会出现“配置选项卡”齿轮按钮。点击后可在菜单中使用鼠标、触屏或键盘排序，通过复选框显示或隐藏选项卡。固定选项卡（`pinned: true`）显示图钉而非复选框，不能隐藏。固定项始终按声明顺序排在最前面，在设置列表中没有拖动手柄；其他项不能移到它们前面，`sf-tabs-settings-change` 中的 `order` 也以这些项的键开头。即使保存的顺序没有将固定项置于最前，`setSettings()` 渲染时仍先显示固定项。固定项绝不会收入“更多”菜单。更改即时生效，菜单底部仅提供“重置”。

:::example {id="smart-components/tabs/configurable" label="更多"}
:::

组件通过 `sf-tabs-settings-change` 报告 `{order, hidden}` 和 `sf-tabs-settings-reset`。应用保存用户选择并通过 `setSettings({order, hidden})` 恢复：

- 已不存在的选项卡键会被忽略；
- 未列入保存顺序的选项卡在其声明位置显示；
- 隐藏项不会列入“更多”，可在设置中恢复。若通过链接或代码激活了隐藏项，则在它处于活动状态期间显示在其原位；
- 重置后组件显示声明顺序，直到应用通过 `setSettings` 响应。应用可返回 `setSettings({order: [], hidden: []})`，也可不响应；
- `sf-tabs-settings-change` 中的 `reason` 表示操作种类：重排为 `order`，显示或隐藏为 `visibility`；
- 收到 `sf-tabs-settings-change` 时界面已应用更改，应用只需保存值，无需再调用 `setSettings()`。

要让首次渲染就采用保存的顺序，在 `customElements.whenDefined('sf-tabs')` 后的同一任务中，紧接 `setItems()` 调用 `setSettings()`。也可将选择保存为[个人视图](/zh-hans/guide/smart-components/view-preferences/)：应用通过 `SF.Preferences.write('sf-tabs/<键>', …)` 写入 `{v: 1, order, hidden}`，通过 `SF.Preferences.read()` 读取。

### 嵌套选项卡

每个 `<sf-tabs>` 只管理自己的直接子项，因此嵌套分组有独立的选择、焦点和面板。

:::example {id="components/tabs/smart-nested" label="结果"}
:::

### 数据和自定义选项视图

`setData({data})` 通过 `data` 接收 `tabs` 和 `panels` 数组。可使用智能组件描述符自定义选项内容。外层选项卡继续管理无障碍名称和焦点，内部视图仅作为装饰性内容。

:::example {id="components/tabs/smart-data" label="结果"}
:::

### 在代码中切换

`goTo(index)` 使用声明顺序中从零开始的索引打开选项卡，即使用户重新排序也使用原索引。它会跳过不可用的选项卡，返回 `{outcome: 'applied'}` 或 `{outcome: 'refused', reason}`，且不会触发事件，因为 `sf-tabs-change` 只报告用户操作。用户切换时，元素触发冒泡事件 `sf-tabs-change`，携带 `detail.previous`、`detail.current`、`detail.item` 和 `detail.items`。`previous` 与 `current` 是声明列表中的索引；`item` 是完整的项目对象，包含 `key`、`label` 和 `count`。`onTabChange(handler)` 订阅该事件，并将新选项卡的索引作为第一个参数传给处理器。

本例的按钮调用 `goTo(2)` 并显示其返回结果；点击选项卡时，`onTabChange` 会收到事件。

:::example {id="components/tabs/smart-go-to" label="代码标签" preview=sandbox log="sf-tabs-change" log_open=true}
:::

若需将选项保存在地址参数中，可监听 `key` 写入地址，读取时再恢复，无需使用 `#`。方向键每按一次都将切换选项，适合使用 `replaceState`；鼠标点击时可用 `pushState`：

```js
const keys = tabs.getData().tabs.map((item) => item.key);
const fromAddress = () => Math.max(0, keys.indexOf(new URL(location.href).searchParams.get('tab')));
tabs.goTo(fromAddress());
let byKeyboard = false;
tabs.addEventListener('keydown', () => { byKeyboard = true; });
tabs.addEventListener('pointerdown', () => { byKeyboard = false; });
tabs.addEventListener('sf-tabs-change', ({detail}) => {
  const url = new URL(location.href);
  if (url.searchParams.get('tab') === detail.item.key) return;
  url.searchParams.set('tab', detail.item.key);
  history[byKeyboard ? 'replaceState' : 'pushState'](null, '', url);
});
window.addEventListener('popstate', () => tabs.goTo(fromAddress()));
```

服务器若已知页面地址，可直接设置 `active-index`，使首次渲染就显示目标选项卡。

## 无障碍

- 在 `<sf-tabs>` 上使用 `aria-label` 或 `aria-labelledby`，为每组提供无障碍名称。
- 整组选项卡在 `Tab` 顺序中占一个位置。沿分组轴按方向键可循环切换行内选项卡，同时移动焦点并打开对应面板，跳过不可用项和“更多”菜单内的项。若有“更多”按钮，从行末向前会进入该按钮。“更多”和齿轮按钮各自在 `Tab` 顺序中占一个位置。横向分组在从右向左书写时会反转方向键的行为。`Home` 和 `End` 分别移到首个和末个可用选项卡。
- 在 `variant="icons"` 中，图标项仍以 `items` 中的标签作为无障碍名称。因此即使界面中隐藏了标签文字，也须提供标签。
- 计数（`count`）属于选项卡无障碍名称的一部分。例如“磁盘”的计数为 3 时，名称为“磁盘 3”。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 作用 |
| :--- | :--- | :--- | :--- | :--- |
| `type` | 字符串 | 空 | `underline`, `pills`, `full`, `vertical` | 外观：省略 type 或使用 underline 时为默认下划线，标签用 on-surface，选中项文字下方有 2 px 的 primary 线。pills 为色块，选中项使用 primary-container。vertical 为纵向菜单，标签靠行首，当前项采用菜单当前项的底色，手机上改为带“更多”的下划线标签栏。full 已停用，始终按下划线加 fit 绘制，使用情况记录在 SF.deprecations 中，直到 2027-01-01。 |
| `size` | 字符串 | `1` | `1/2`, `1`, `2` | — |
| `variant` | 字符串 | `buttons` | — | — |
| `top-position` | 字符串 | `start` | — | — |
| `active-index` | 整数 | `0` | 从 0 | — |
| `top-class` | 字符串 | 空 | — | — |
| `panel-class` | 字符串 | 空 | — | — |
| `overflow` | 字符串 | `more` | `scroll`, `wrap`, `more` | 放不下选项卡时的行为：more（默认）将溢出的项整体移入末尾的“更多 (n)”菜单，活动项始终留在行内；scroll 允许横向滚动；wrap 允许换行。 |
| `fit` | 字符串 | `auto` | `auto`, `always`, `never` | 当所有项都能放下时，决定是否均分行宽，各项至少保留其自身宽度（C96）。`auto` 在行宽小于 44rem（容器断点 h1）且有二至四项时均分；也可选 `always` 或 `never`。放不下的项目仍收入“更多 (n)”。不适用于纵向选项卡。 |
| `fold` | 字符串 | `auto` | `auto`, `never` | 是否在空间较窄时将纵向选项卡转为带“更多”的横排。`auto`（默认）在自身可用宽度小于 44rem 时转换；`never` 始终保持纵向，适用于由宿主控制列宽的界面。仅适用于 `type="vertical"`。 |
| `configurable` | 是/否 | 否 | — | 标签栏末尾的“自定义选项卡”齿轮按钮打开标准菜单，可拖动排序、通过复选框控制可见性，并在底部重置。固定项不能移动。应用负责保存选择：sf-tabs-settings-change {order, hidden}、sf-tabs-settings-reset、setSettings({order, hidden})。 |
| `lazy` | 是/否 | 否 | — | 首次打开选项卡时渲染面板，之后保留，以便切换后恢复原状态。在此之前，面板留空并隐藏，供该项的 aria-controls 指向。首次打开时，sf-tabs-change 在面板绘制后触发。页面自带的 `<div role="tabpanel">` 面板已在页面内，不受此设置影响。 |
| `hash` | 是/否 | 否 | — | 选择选项卡时保留路径和查询参数，在地址中写入 #&lt;id&gt; 并新增历史记录。后退可恢复前一项。首次加载、前进、后退或打开指向选项或面板内元素的 #&lt;id&gt; 链接时，均会打开对应的选项卡。请为每项提供 id。默认关闭；每页仅一个 sf-tabs 可启用，不适用于链接栏。 |
| `sticky` | 是/否 | 否 | — | 滚动各面板时，标签栏以页面背景保持可见（position: sticky，按 --sf-tabs-sticky-top 偏移，默认为 0）。适用于较长的记录卡片或设置页。 |
| `selected` | 字符串 | 空 | — | 选中项的记录 id，优先使用键，省略时使用其位置。 |
| `aria-label` | 字符串 | 空 | — | — |
| `items` | 列表 | `[]` | — | 通过 setItems 设置的选项可以包含 key（用于持久设置的稳定 id，默认为索引）、icon、count（标签后的计数）、href、pinned、disabled、hint 和 errors。如果每一项都有 href，整行会变成保持相同外观的链接导航：&lt;nav&gt; 包含 &lt;a&gt;，当前页设为 aria-current="page"，不使用 tablist 或方向键，用 Tab 和 Enter 操作。如果只有个别选项有 href，它仍然是选项卡，但会跳到相应地址。pinned 会在设置中固定该项，使其不能隐藏。disabled 项可获得焦点并播报 aria-disabled，但无法选择。hint 是 Framework 工具提示中的简短说明，作为选项卡描述播报；禁用时可用它说明原因。errors 是面板内的错误数，显示在标签后，连同名称一起播报，如“访问权限，两个错误”。setErrors({id: n}) 可按 id 设置错误数。HTML 属性接受简写 "label::flags\|label" 或同样结构的 JSON 数组；标签含 \| 或 :: 时请使用 JSON。 |
| `settings` | 对象 | — | — | — |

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
| `setData(args: object)` | 对象 | 将 data 与当前数据合并并重新绘制。若传入函数，函数接收当前数据并返回新数据。tabs 或 items 提供选项，panels 或 content 提供面板。非对象输入会被忽略。 |
| `setPanels(args: object)` | 对象 | 替换数据中的面板并重新绘制。若传入函数，函数接收当前面板。 |
| `goTo(args: object\|number)` | 对象 | 激活 index 指定的选项卡，越界时取 0。若目标已激活或已禁用则无操作。设置 active-index 并触发 sf-tabs-change。 |
| `goToError()` | 对象 | 按顺序打开第一个包含错误的选项卡，并将焦点移到面板中首个无效字段（[aria-invalid=true]、[invalid] 或 :invalid），例如保存表单但验证失败时。若没有错误，返回 no-errors。不会报告变更事件。 |
| `getData()` | 对象 | 返回通过 setData 指定的数据，形式为 {tabs, panels, ...}；若尚未提供则返回 {tabs: [], panels: []}。 |
| `setItems(items: array\|function, reason?: string)` | 对象 | 替换数据中的选项卡并重新绘制。若传入函数，函数接收当前选项卡。 |
| `setState(nextState: object)` | 对象 | 将每个键写为 kebab-case 属性。items 数组序列化为以 \| 分隔的 label:flags 记录。false、null、undefined 或空值移除属性，true 设置空属性。 |
| `onTabChange(handler: function, options?: object\|boolean)` | 对象 | 注册 sf-tabs-change 处理器，以 (current, detail, event) 调用。传入值不是函数时将被忽略。 |
| `setSettings(settings: object)` | 对象 | 应用用户保存的布局 {order: [keys], hidden: [keys]}。忽略不存在的键。未列入顺序的项目在其声明位置显示。固定项无法隐藏；隐藏项在激活期间也会显示在原位。 |
| `setErrors(errors: object)` | 对象 | 通过记录 id 指定各面板的错误数（如 {profile: 0, access: 2}），以计数显示并随选项卡的名称朗读。未列出的 id 保留该项自身的错误数。 |

### 事件

事件在元素本身触发并冒泡，名称中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-tabs-change` | `{ selected: any, previous: number, current: number, item: object, items: array }` | — |
| `sf-tabs-settings-change` | `{ order: array, hidden: array, reason?: "order" \| "visibility" }` | 用户在设置中移动、显示或隐藏了某个选项卡，更改已立即生效。应用保存该选择并通过 setSettings 恢复。 |
| `sf-tabs-settings-reset` | 空对象 | 用户请求恢复声明顺序；组件立即显示该顺序，直到应用通过 setSettings 响应。 |

### 组件信息

| | |
| :--- | :--- |
| 标签 | `<sf-tabs>`，契约 `smart.tabs`，版本 `1.7.3` |
| 发行版本 | Framework 发行版本 `ui-87018fb0417e` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：未来版本可能调整。已提供文档并通过专用场景测试，尚未在实际产品中验证。 |
| 脚本加载前 | 在加载代码时，智能组件位置显示为“块”模板（服务器输出 `data-sf-skeleton="block"`）。详情请参见 [代码加载前的盒装结构](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其读作选项卡，请提供标签或 `aria-label`。支持 `Tab`、`←`、`→`、`↑`、`↓`、`Home`、`End`、`Enter`、`空格`。 |
| 源码 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/tabs` |
| CSS 类规则 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-tabs` |

## 另请参阅

- [基于 CSS 类的选项卡](/zh-hans/components/navigation/tabs/)提供无需智能元素的实现。
- [分段控件](/zh-hans/smart/actions/segmented/)适用于二至三个选项间的切换，无需关联面板。
- [下拉列表](/zh-hans/smart/navigation/dropdown/)适用于从多个折叠选项中选择。
- 相关做法：[保存表单与处理错误](/zh-hans/recipes/edit/save-and-errors/)
