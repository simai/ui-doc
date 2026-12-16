---
title: "上下文菜单"
description: "以紧凑的菜单展示针对当前对象的操作，支持标准菜单键盘交互。"
---

# 上下文菜单

:badge[sf-menu-context]{value=1.29.1 variant=outline scheme=on-surface size=1/2}

上下文菜单是一块紧凑的操作面板，可针对页面、表格行、文件或个人资料显示相关操作。用户可用键盘操作各菜单项。用数据定义菜单项，调用 `openFor` 在按钮旁打开菜单，后续交互由组件处理。若是在表单中选择值，请用[下拉菜单](/zh-hans/smart/navigation/dropdown/)；需要包含多个设置项的面板时，请用[设置](/zh-hans/smart/navigation/settings/)。

无需 JavaScript 的静态页面可使用[基于 CSS 类的上下文菜单](/zh-hans/components/navigation/context-menu/)，其视觉样式与此组件一致。

## 示例

:::example {id="smart-components/context-menu/overview" label="文件操作菜单"}
:::

## HTML 标记

菜单需要无障碍名称和条目。弹出菜单在打开前隐藏，属性 `popup`：

```html
<sf-menu-context popup aria-label="页面操作"></sf-menu-context>
```

任何操作菜单的构建方式相同：菜单项通过属性 `entries` 传递数据，属性 `popup` 在打开前隐藏菜单，属性 `toggleFor({anchor: 按钮})` 在按钮上打开它或若已打开则关闭它。选择菜单项通过事件 `sf-menu-context-select` 传递。

:::example {id="smart-components/context-menu/standard" label="操作菜单"}
:::

### 通过数据提供项目

`entries`为记录数组；通过属性或属性中的 JSON 指定。如果设置了 `entries`，它将替代 `items` 及标记中的条目。缺少 `type` 的条目为菜单项：

- `id` 在选择事件中返回，`text`为标签文字；
- `icon`为图标名称 Material Symbols 在标签前，`caption`为标签下方第二行；
- 行尾有 `value`为当前值，例如所选语言，和 `shortcut`为键位组合；两者仅显示；
- `kind: 'check'` 或 `kind: 'radio'` 使该条目被标记，`checked`为标记本身：勾选框 `check` 位于左侧，图标列中，所选的 `radio` 通过行填充来标记；
- `submenu`为一个记录数组，位于选项点侧边；
- `danger` 标记危险操作，`disabled`为无障碍，`current`为人员所在位置；
- `href` 使该点变为链接，`lang`为标签文字所使用的语言；
- `avatar`为图片地址位于行首代替图标，例如网站logo或人物照片；无图片时则绘制首字母 `initials`。

其他记录由字段 `type` 定义：`{type: 'separator'}`为分隔符，`{type: 'heading', text}`为项目组标题。如果任一项目存在图标，则图标位置保留给所有项目，标签从同一行开始。

### 标记中的条目

菜单无 `entries` 显示来自 `slot="content"` 的项目：`<sf-button>`、原生 `<button>` 和 `<a href>`。通常采用视图 `ghost` 的初始视图 `<sf-button>`，带有方案 `on-surface` 和尺寸 `1/2`；同一尺寸的项目应置于同一菜单中。菜单将标签左对齐。

可以将点传递到属性 `items`：数组中的每个元素为 `{component, props}`。对于 `component: 'sf-button'` 在 `props` 中读取 `text`，`type`（按钮类型），`scheme`，`size`，`iconLeft`，`iconRight`，`ariaLabel`，`disabled` 和处理函数 `'@click'`。没有点的 `text` 在菜单中显示纯文本。

## 变体

### 条目大小

菜单有两种尺寸：`size="1/2"`（默认）和`size="1"`。菜单行的高度与字段相同；尺寸影响文本、图标、间距、搜索和页脚。子菜单采用父菜单的尺寸。

:::example {id="smart-components/context-menu/sizes" label="1/2 号和 1 号菜单"}
:::

### 密度

`data-sf-density` · [密度](/zh-hans/guide/size-and-type/density/)

在紧凑密度下（在屏幕或面板的根元素上设置 `data-sf-density="compact"`），菜单行与按钮和字段一起降低一级。没有单独的密度属性；显式的 `size` 优先于密度。在手机上两个示例相同：那里密度不生效。

:::example {id="smart-components/context-menu/density" label="常规与紧凑" preview=inline}
:::

## 状态

### 禁用

为记录设置 `disabled` 会使该项不可用：方向键会跳过它，用户也无法选择它。`danger` 标记危险操作，`current` 标记当前位置。

:::example {id="smart-components/context-menu/state-disabled" label="禁用"}
:::

### 已标记

`kind: 'check'` 使该条目变为复选框：可多选，`checked`为单选。复选框位于左侧，与图标列同宽；若任一行可被标记，则该列保持所有层级行的统一宽度，因此标签对齐于同一行。未被标记的行在此处显示其图标（若有）。标记状态由应用保存为参见 [选择条目](#选择项目)。

:::example {id="smart-components/context-menu/state-checked" label="已标记"}
:::

### 所选行

在单选列表（`kind: 'radio'` 或分层面板中的选项）中，采用柔和的底色标记所选行。行尾不为勾号预留位置，因此整行可用，`value` 的值可一直显示到面板右内边距。其他行悬停时使用中性色背景，键盘焦点使用外框，便于区分。所选项的填充由 `.sf-context-menu-item--chosen` 类提供。

:::example {id="smart-components/context-menu/state-chosen" label="所选行"}
:::

## 行为

### 点击按钮打开

`openFor({anchor: 按钮, options})` 在页面顶层打开菜单，避免被滚动容器裁切或被表格遮挡。菜单默认位于按钮下方，与按钮的起始边缘对齐；靠近视口边缘时会向上翻转或平移。如果视口高度不足，菜单项可滚动。子菜单在侧面展开，首项与触发项齐平。宽度依据最长项，在最小值 `--sf-e8` 和最大值 `--sf-g2` 之间调整。需要更宽的菜单时可设置变量 `--sf-context-menu--min-inline-size`。

`options` 明确了打开行为：`side`为按钮的边（`block-end` 默认，`block-start`，`inline-start`，`inline-end`），`align`为对齐其方向（`start` 默认，`center`，`end`），`focus`为焦点定位位置：首个项（`first`，默认），末项（`last`）或无（`none`）。`toggleFor({anchor: 按钮, options})` 关闭该按钮打开的菜单，否则打开菜单；`close()` 与子菜单一同关闭菜单。

通过 `openFor` 打开的菜单自行管理状态。`Escape` 关闭当前层级；`Tab`、点击菜单外部或选择菜单项会关闭整个菜单，并将焦点恢复到打开前的位置。如果原来没有元素获得焦点，则返回触发按钮。打开和关闭时分别触发 `sf-menu-context-open` 和 `sf-menu-context-close`。`openFor` 和 `toggleFor` 返回 Promise，结果为 `{outcome: 'applied', value}`（`value` 表示调用后菜单是否打开）、`refused`（原因 `prevented` 表示事件处理器阻止打开，`invalid` 表示传入的参数并非元素），或 `unavailable`（没有可供打开菜单的位置）。若后续操作依赖菜单是否成功打开，请等待结果。

每个示例按钮侧边打开相同的菜单；日志记录打开和关闭操作。

:::example {id="smart-components/context-menu/open-side" label="按钮四周的菜单" preview=sandbox log="sf-menu-context-open sf-menu-context-close" log_console=true log_open=false}
:::

### 选择项目

任意层级的选择，包括子菜单，均通过一个事件 `sf-menu-context-select` 传递至主菜单。在 `event.detail`为`id` 和记录 `entry`；对于被标记的项目 `checked`，执行该项目要求的标记，对于普通项目则为 `null`。选择菜单后将关闭。若需保持菜单打开状态，例如在包含多个标记的列表中，可通过 `preventDefault()` 取消事件或为项目 `keepOpen: true` 设置。

标记 `check` 和 `radio` 由应用保存：接收到事件后，它会将新的 `checked` 和值 `value` 写入 `entries`，如上例所示。

在示例中，列标记未关闭菜单：对于`keepOpen: true`项，可一次启用多个列。

:::example {id="smart-components/context-menu/select" label="表格列的标记" preview=sandbox log="sf-menu-context-select" log_console=true log_open=false}
:::

### 宽度和底板

宽度由属性 `width` 或参数 `openFor({anchor: 按钮, options: {width}})` 设置：

- `content`（默认）— 按最长行，范围在 `--sf-context-menu--min-inline-size` 和 `--sf-context-menu--max-inline-size` 内；
- `trigger`为精确地根据打开菜单的按钮，如同选择网站或个人资料菜单；长字符串以省略号截断；
- CSS 长度，例如 `16rem`。

带有自定义内容的窗口（`slot="content"`）由相同部件构成：`.sf-context-menu-top` 用于搜索或标题，`.sf-context-menu-body` 用于可滚动列表，以及位于`slot="footer"`底部的底栏，包含“重置”和“应用”等按钮。底栏位于行元素之下，且在列表滚动时保持原位；其按钮均等分配宽度。

```html
<sf-menu-context popup size="1/2" aria-label="设置">
  <div slot="content" class="sf-context-menu-body">…</div>
  <sf-button slot="footer" size="1/2" appearance="outline" scheme="on-surface" text="重置"></sf-button>
  <sf-button slot="footer" size="1/2" text="应用"></sf-button>
</sf-menu-context>
```

网站菜单宽度恰好等于按钮宽度，长行文本被截断；过滤器——带有底部边框的窗口，其按钮均分宽度。

:::example {id="smart-components/context-menu/width-footer" label="按钮处宽度及带按钮的底部区域"}
:::

### 由页面控制的菜单

未设置 `popup` 时，菜单显示在标记所在的位置，打开和关闭均由页面控制。页面可在点击按钮或右击时显示菜单，等渲染完成后调用 `focus()` 将焦点移入菜单。按 `Escape` 或选择项目后，页面应隐藏菜单并将焦点移回触发按钮。菜单项的操作是按钮上的普通 `click`。请隐藏菜单的外层容器，因为 `<sf-menu-context>` 本身不占布局空间，在它上面设置 `hidden` 不起作用。

```js
const layer = document.querySelector('#file-menu-layer');
const menu = layer.querySelector('sf-menu-context');
const opener = document.querySelector('#file-menu-button');

opener.addEventListener('click', async () => {
  layer.hidden = false;
  opener.setAttribute('aria-expanded', 'true');
  await menu.whenRendered();
  menu.focus();
});

layer.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  layer.hidden = true;
  opener.setAttribute('aria-expanded', 'false');
  opener.focus();
});
```

“文件”按钮可自行显示和隐藏菜单；`Escape` 以及选择菜单项会隐藏它并将焦点返回到按钮上。

:::example {id="smart-components/context-menu/page-owned" label="由页面控制显示的菜单"}
:::

### 一页的单个菜单

`SF.menu.open()` 在按钮或窗口点的角落打开标准页面操作菜单，不带自身标记。页面上的菜单仅一个：首次调用时 Loader 加载 `<sf-menu-context>`，而打开的模态菜单则在其中显示。调用返回包含所选行的承诺 `{id, entry}` 或 `null`，若菜单关闭时未作选择；不会以错误终止。

```js
const choice = await SF.menu.open({
  anchor: button,                       // 或 x 和 y — 窗口内的点
  label: '文件操作',            // 屏幕朗读菜单的名称
  entries: [{id: 'rename', text: '重命名'}, {id: 'delete', text: '删除', danger: true}],
  returnTo: row,                        // 将焦点返回到何处
});
if (choice?.id === 'delete') remove(row);
```

再次点击同一按钮会关闭菜单。打开另一菜单会先关闭原菜单，原调用返回 `null`。`entries` 接受与 `<sf-menu-context>` 相同的记录；`size` 指定尺寸档位，省略则取触发元素的档位。焦点返回 `returnTo`，若无则回到原位置。行上的“⋯”、工具栏的“更多”、右键和菜单键都可打开这份菜单并访问相同的项目。

:::example {id="smart-components/context-menu/page-menu" label="行操作菜单" preview=sandbox log_console=true log_open=false}
:::

### 同一面板内的子菜单

默认子菜单从侧面打开为`submenu="flyout"`。属性 `submenu="drill"` 保留一个面板：它用子菜单替代原有行，面板标题处显示“返回”箭头和进入该选项的菜单项名称。面板宽度不随层级深度增加而扩大为这正是解决每个层级都膨胀的面板问题。

```html
<sf-menu-context id="menu" popup submenu="drill" width="280px" aria-label="外观"></sf-menu-context>
```

在该子菜单项 `value` 的值处，其名称为：长名称被省略号截断（完整内容出现在提示中），且不会移动箭头。长名称换行至第二行，因为面板宽度已设定。

`Escape` 和 `←` 首先返回上一层——焦点定位到进入时所在的行——并仅在顶层关闭菜单。`→` 和 `Enter` 下移一层。焦点转移到新层级，点击鼠标时仅无边框，因此按键操作持续有效。下次关闭菜单时，将从顶层重新打开。方法相同：`drillInto(路径)`、`drillBack()`。

面板（无 `popup`）显示的页面同样沿 `Escape` 和 `←` 向上返回上级。在嵌套层级 `Escape` 无法传递至页面：页面仅在顶层隐藏菜单。

打开「排序」：子菜单出现在同一面板，长值被截断以适应名称，标题栏中的箭头指向后退。

:::example {id="smart-components/context-menu/drill" label="同一面板中的子菜单" preview=sandbox log="sf-menu-context-select" log_console=true log_open=false}
:::

### 个人资料菜单

个人菜单除通用记录外还支持三种行。`{type: 'header'}` 显示用户资料：`text` 是姓名，`caption` 是姓名下方的一行或多行文字（字符串或字符串数组），`avatar` 是照片。省略照片时，使用姓名的首字母或 `initials`。`{type: 'choice'}` 将多个 `options` 选项并排显示，例如用于选择主题。选择后立即标记该项，菜单保持打开，事件携带所选项的 `id` 和该行的 `id`（以 `group` 传递）。为选择行指定 `keepOpen: false` 可在选择后关闭菜单。`{type: 'note'}` 用小号文字显示说明。

`search: {placeholder, empty}` 部分打开下拉菜单，包含搜索字段：它根据标签、第二行内容和关键词 `keywords` 进行筛选，当未找到匹配项时显示文本 `empty`。该下拉菜单可通过鼠标或键盘立即打开。

:::example {id="smart-components/context-menu/profile" label="个人资料菜单"}
:::

### 包含值的行

带 `type` 字段的记录（`switch`、`choice`、`range`）显示为可查看和修改值的设置行，例如上方个人菜单里的主题选择。它适合在操作旁边放置一两项设置的混合菜单。修改值时先触发可取消的 `sf-menu-context-change`，写入后触发 `sf-menu-context-changed`；相关方法有 `setValue`、`setAll`、`show` 和 `reset`，详见下方参考。仅包含设置的面板请使用独立的[设置组件](/zh-hans/smart/navigation/settings/)（`<sf-settings>`）。它提供三种布局，可由按钮打开或直接放入文档流，还可记住选择。

示例包含两个命令和两个设置：开关和缩放滑块。日志显示 `sf-menu-context-changed` 包含新值和旧值。

:::example {id="smart-components/context-menu/value-rows" label="命令与设置于一体菜单" preview=sandbox log="sf-menu-context-changed" log_console=true log_open=false}
:::

### 搜索

属性 `search: {placeholder, empty}` 在行内设置搜索字段；在条目中，它同样打开包含搜索的下拉菜单。搜索字段根据标签、第二行及词语 `keywords` 缩减行，而 `empty` 显示为未找到时的文本。搜索菜单直接在字段上打开，`↓` 将焦点转至行。

字段位置不变：仅滚动字段所在区域内的行，滚动条从其下方开始出现。字段四周留有 8 px 边距，与面板边距一致，两个菜单尺寸的边距相同；行位置与无搜索时一致。任何带搜索的菜单均如此设计：顶层菜单、子菜单及带进入的面板层级。

:::example {id="smart-components/context-menu/search" label="搜索" preview=sandbox log_console=true log_open=false}
:::

### 主机侧搜索

如果条目过多，无法全部列出，搜索由主机负责。菜单本身的属性 `search` 在菜单项上方显示字段，而 `search: {remote: true}` 关闭对条目的搜索：每次菜单请求都会触发事件 `sf-menu-context-search` 带有 `detail.query`，主机将找到的条目记录到 `entries`。对于子菜单，同样在条目记录中设置 `search: {remote: true}`。关闭菜单请求不会触发该事件。

```js
menu.search = {placeholder: '查找网站', empty: '未找到结果', remote: true};
menu.addEventListener('sf-menu-context-search', async (event) => {
  menu.entries = await findSites(event.detail.query);
});
```

主机自行决定返回多少行数据，并处理在服务器响应期间已过时的请求。在示例中，服务器有延迟并返回前六个站点，而后续到达的旧请求则被丢弃。

:::example {id="smart-components/context-menu/host-search" label="网站搜索" preview=sandbox log_console=true log_open=false}
:::

### 列表设置面板

标签页面板——列表、列、过滤器的视图设置，从 `look="panel"` 收集 [设置](/zh-hans/smart/navigation/settings/)。

## 用法

### 页面顶部选择语言

`translate` 图标按钮打开语言菜单。每一项以该语言自身的名称显示，并带有 `lang`。当前项通过 `radio` 标记且有背景填充。页面调用 `SF.language.use(code)` 并在文档上设置 `lang` 和 `dir`，因此示例中的阿拉伯语从右向左显示。按钮图标固定，无障碍名称则包含当前语言，例如“语言：简体中文”。组件文字的详细说明见[界面语言](/zh-hans/guide/size-and-type/language/)。

:::example {id="smart-components/context-menu/language" label="语言菜单"}
:::

## 无障碍

- 在触控屏幕上，每行菜单项——操作、复选框、选择项——高度不低于44 px，以确保手指可触达；使用鼠标时，行高保持在尺寸阶梯上。
- 菜单需要无障碍名称：`aria-label` 在 `<sf-menu-context>`。子菜单根据打开它的菜单项的标签获取名称。
- `entries` 中的项目使用 `menuitem`、`menuitemcheckbox` 或带 `aria-checked` 的 `menuitemradio` 角色；带子菜单的项目具有 `aria-haspopup` 和 `aria-expanded`。个人资料标题和说明是普通文本，选择行中的各选项则是组内的 `menuitemradio`。
- 按 `Tab` 仅保留一个条目。上下箭头按循环顺序切换条目，`Home` 和 `End` 跳转至第一个和最后一个，`Enter` 和 `Space` 选择条目。不可访问和隐藏的条目将被跳过。
- 在通过 `openFor` 打开的菜单中，`→` 展开子菜单，`←` 和 `Escape` 关闭当前层级，`Tab` 关闭全部菜单。字母将焦点移至其开头字符匹配的选项项。选择行的选项通过左右箭头进行遍历。
- 在菜单和子菜单的搜索栏中，焦点位于输入框：字母和左右箭头键保持有效，`↓` 跳转至选项。
- 选定的行 `radio` 通过 `aria-checked="true"` 通知选择，而不仅仅是填充。
- 按钮打开菜单时获得 `aria-haspopup="menu"` 和 `aria-expanded`。页面控制的菜单通过 `aria-expanded` 通知按钮状态，由页面主动触发。
- 属性 `role` 的值不同于 `menu` 时，将禁用菜单的键盘模型：仅在项目不是命令时设置该属性。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 作用 |
| :--- | :--- | :--- | :--- | :--- |
| `text` | 字符串 | 空 | — | — |
| `content-class` | 字符串 | 空 | — | — |
| `popup` | 是/否 | 否 | — | 未打开前不绘制，通过 `openFor()` 打开后才绘制；在没有它的菜单会绘制在原地，并在 `openFor()` 关闭后仍保持绘制状态；此类调用 `openFor()` 仅在控制台中提示一次。 |
| `submenu` | 字符串 | `flyout` | `flyout`, `drill` | 如何展开行的子菜单：`flyout`（位于行旁的第二面板，默认情况）或 `drill`（同一面板显示子菜单而非行，返回时在标题栏显示父级标识）。带有跳转的面板宽度不会随深度增加而扩展。 |
| `size` | 字符串 | `1/2` | `1/2`, `1` | 菜单尺寸取自所在区域的尺寸档位，同时决定行高、字号、内边距、搜索栏和页脚。默认 1/2 在普通页面使用 32 px 行高和 14 px 字号，在紧凑区域使用 28 和 12；手机上触控行高至少为 44。1 比它大一档，行高/字号为 40/16，紧凑时为 32/14。密度取自打开菜单的元素，或菜单打开位置上的元素。子菜单继承上级菜单的尺寸。 |
| `width` | 字符串 | `content` | — | `openFor()` 根据内容决定菜单宽度。各档使用核心变量 `--sf-popup-*-width`，紧凑密度下随字号一起缩小。`content` 用于菜单，按最长一行确定宽度，限制在 `--sf-popup-menu-min-width` 至 `--sf-popup-menu-max-width` 之间（10–18rem，紧凑模式为 9–16rem）。`list` 用于字段选项，至少与触发按钮等宽，最大宽度取 `--sf-popup-list-max-width` 和按钮宽度中的较大值。`panel` 用于搜索和操作面板，宽度固定为 `--sf-popup-panel-width` 和按钮宽度中的较大值。`form` 和 `form-wide` 用于表单，宽度分别为 `--sf-popup-form-width` 和 `--sf-popup-form-wide-width`；手机上（小于 44rem）显示为带遮罩的全宽底部面板，焦点落在首个字段，Escape 关闭。`trigger` 与触发元素等宽，过长文字以省略号截断。也可直接指定 CSS 长度。所有模式都限制在屏幕内。菜单打开时通过 `--sf-context-menu-trigger-inline-size` 提供触发元素的宽度，可用 `openFor(anchor, {width})` 覆盖。 |
| `active-tab` | 字符串 | 空 | — | id 或选定选项卡的编号；应用将该选项卡的行输出至 content 槽。 |
| `closable` | 是/否 | 否 | — | 面板顶部末尾的关闭按钮。 |
| `for` | 字符串或列表 | 空 | — | 页面中一个或多个区域的 id，用空格分隔。列表、表格或树形区域中的对象可用右键、菜单键（Shift+F10）或触屏长按打开此菜单。目标取事件所在行（表格正文行、角色为 `row`、`option`、`treeitem`、`listitem` 的元素或列表项），找不到行时取区域本身。通过 `openFor()` 打开的“⋯”按钮指向相同对象，因此同一 `open` 处理函数可为所有打开方式生成相同菜单。若目标行已选中（`aria-selected="true"`），操作作用于区域内所有选中行，并提示“已选择 N 项”。可以选择但尚未选中的行会先被单独选中。链接、文本输入控件（文本类型的 `input`、`textarea`、可编辑文本、接受文本输入的 `textbox`、`searchbox` 或 `combobox`）、选中的文本以及 Shift+右键保留浏览器菜单。复选框、开关、单选按钮、`select` 和按钮则使用对象菜单，因此在行选择复选框上按菜单键会打开该行的菜单。手机上使用底部抽屉。区域可以位于影子根内，例如列表自己的表格。组件依次在菜单的根、触发元素的根和文档中查找 id。若 id 无法访问目标，可用属性直接传入区域列表（`menu.for = [table, ...]`，也可包含 id）；此列表一直有效，直到再次设置字符串。影子根内的区域事件按组合路径中的首个原始元素解析，而非文档所见的宿主元素。 |
| `aria-label` | 字符串 | 空 | — | — |
| `role` | 字符串 | `menu` | — | — |
| `items` | 列表：对象 | `[]` | — | — |
| `entries` | 列表：对象 | `[]` | — | 菜单数据（属性或JSON在属性中）。参见 item_contract。如果指定，则替代 items 和内容插槽。 |
| `search` | 对象 | — | — | `{placeholder, empty, remote}`: 搜索框位于行上方（由属性设定）。默认为本地搜索；通过 `remote: true` 菜单发送 `sf-menu-context-search` `{query}` 并显示主机设定的条目。子菜单条目通过 `search` 传递。 |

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
| `openFor(args: object)` | `Promise<object>` | 在元素旁边打开菜单，位于页面上方；若无法容纳，则菜单翻转或偏移。焦点定位到第一个项目（或 `'last'`，或 `'none'`）。按 Escape、Tab、点击外部或选择项目项将关闭菜单并返回之前焦点位置。 |
| `toggleFor(args: object)` | `Promise<object>` | 若菜单已对本元素打开，则关闭之；否则调用 openFor()。 |
| `openAt(args: object)` | `Promise<object>` | 在指针所在屏幕位置精确打开菜单，无间隙，带有翻转和边缘偏移（C164）。之后菜单的管理方式同 `openFor()`；焦点返回到传入的目标或原位置。 |
| `close(args: object)` | 是/否 | 关闭此菜单及其所有子菜单。 |
| `chooseTab(args: object)` | 对象 | 根据编号选择选项卡并发送 `sf-menu-context-tab`。 |
| `requestClose()` | 是/否 | 关闭自身菜单；对于主机设置的菜单，发送 `sf-menu-context-close` 以要求主机关闭它。 |
| `setValue(args: object)` | 对象 | 将设置值写入其条目：应用的响应（`change`）或加载时恢复的值。该值仅存在于条目中，其他位置均无，因此不会出现另一张卡片与其分离的情况；菜单不会被触发。若任何条目均无此类 `id`，则返回错误。 |
| `setAll(args: object)` | 对象 | 一次性将整张设置地图——`{id: value}`——写入这些`id`：从存储中恢复的面板，每行仅需一次调用，而非`set-value`。菜单不会被触发。若任一`id`从地图中缺失，则拒绝。 |
| `show(args: object\|string)` | 对象 | 立即进入一项设置：在菜单跳转中，面板展开其所在层级（若有自身子菜单，则展开该子菜单，否则展开其所在行层级），并聚焦到该行。若任一项目均无 `id`；在弹出菜单中不可用：其中不存在可跳转的层级。 |
| `reset()` | 对象 | 返回已声明的值——即应用程序设置时的值——并调用 `reset`。已取消 `reset` 的监听器会保存当前值。 |
| `focus(options?: object)` | 空 | 将焦点转移到当前可访问的项目上。自动绘制菜单的应用程序等待绘制完成，并自行负责打开和关闭。 |

### 事件

事件在元素本身触发并冒泡，名称中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-menu-context-select` | `{ id: string\|null, entry: object, checked: boolean\|null, group: string\|null }` | 在任意层级选中了项目。取消事件以保持菜单打开。 |
| `sf-menu-context-change` | `{ id: string\|null, value: any, previous: any, entry: object }` | 用户请求修改行值中的设置：这是请求，它在值记录前到达。在 `select` 之后出现，且仅当 `select` 未被取消时；命令行仅调用 `select`。若取消操作，则无更改，行保持原值——视图从不显示应用未接受的值。 |
| `sf-menu-context-changed` | `{ id: string\|null, value: any, previous: any, entry: object }` | 事实变更：值已记录到条目中，并在行中显示。仅保存人工操作的应用程序监听此事件并停止操作。`reset` 每当行发生移动时调用一次；`set-value` 和 `set-all` 不会调用：从外部设置的值不会回传。 |
| `sf-menu-context-reset` | 空对象 | 用户请求恢复声明值：这是请求。若取消，当前值保持不变；否则菜单显示声明值，每行偏移一次显示 `changed`，并等待应用程序保存这些值，如同 `sf-tabs-settings-reset`。 |
| `sf-menu-context-open` | `{ target: object\|null, targets: array }` | 通过 `openFor()` 或 `openAt()` 或名为 `for` 的区域对象：一个可取消的请求。会弹出并穿过隐藏边界；携带对象及其上作用菜单的对象，以便主机在其处理器中为它们设置菜单项。 |
| `sf-menu-context-opened` | 空对象 | — |
| `sf-menu-context-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | 通过 openFor() 打开的菜单已关闭。弹出并带有 composed: true；detail 未传递。 |
| `sf-menu-context-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | — |
| `sf-menu-context-search` | `{ query: string }` | 搜索请求，由应用（search.remote）响应。 |
| `sf-menu-context-tab` | `{ id: string, index: number }` | 选中面板选项卡；应用显示其行。 |

### 组件信息

| | |
| :--- | :--- |
| 标签 | `<sf-menu-context>`，契约 `smart.menu-context`，版本 `1.29.1` |
| 发行版本 | Framework 发行版本 `ui-87018fb0417e` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：未来版本可能调整。已提供文档并通过专用场景测试，尚未在实际产品中验证。 |
| 脚本加载前 | 没有坯件。详情为[到代码的盒装](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间) |
| 无障碍 | 显示为菜单；需要标签或 `aria-label`；通过键盘：`↓`, `↑`, `Home`, `End`, `→`, `←`, `Enter`, `空格`, `Esc`, `Tab`；按首字母搜索。 |
| 源码 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/menu-context` |
| CSS 类规则 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-menu-context` |

## 另请参阅

- [弹出面板](/zh-hans/smart/overlays/popover/)为按钮上的表面，支持打开、关闭和焦点返回。
- [下拉列表](/zh-hans/smart/navigation/dropdown/)为从列表中选择值。
- [类上的上下文菜单](/zh-hans/components/navigation/context-menu/)为同样在静态标记中。
- 配方：[“记录卡片”](/zh-hans/recipes/edit/record-card/)
