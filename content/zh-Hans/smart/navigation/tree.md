---
title: "树形导航"
description: "以树形展示文件夹或栏目的层级关系，支持展开分支、选择节点以及键盘操作。"
---

# 树形导航

:badge[sf-tree]{value=2.7.0 variant=outline scheme=on-surface size=1/2} :badge[sf-tree-item]{value=1.4.0 variant=outline scheme=on-surface size=1/2}

树形导航显示文件夹和文件、站点栏目或目录分类等嵌套列表。用户可以展开或折叠分支，并用鼠标或键盘选择项目。每一项都是一个[树节点](#树节点) `<sf-tree-item>`。短的扁平列表直接使用普通列表；显示到当前页面的路径时使用[面包屑导航](/zh-hans/smart/navigation/breadcrumbs/)。

需要无需 JavaScript 的静态标记时，可使用[基于 CSS 类的树](/zh-hans/components/navigation/tree/)，外观与普通树一致。

## 示例

:::example {id="smart-components/tree/overview" label="结果" preview=sandbox log="sf-tree-open sf-tree-select sf-tree-toggle sf-tree-move sf-tree-attach sf-tree-window" log_console=true log_open=false}
:::

## HTML 标记

为树提供名称和项目：

```html
<sf-tree aria-label="项目文件夹">
  <sf-tree-item label="文档" open>
    <sf-tree-item label="合同"></sf-tree-item>
    <sf-tree-item label="账单"></sf-tree-item>
  </sf-tree-item>
  <sf-tree-item label="归档"></sf-tree-item>
</sf-tree>
```

各项是嵌套的 `<sf-tree-item>` 子元素，层级与树的分支一致。树在连接时只读取一次，将这些元素转换成数据后移除，随后自行渲染各项。节点属性定义其标签、链接、类型和状态，见[树节点](#树节点)。

### 树节点

`<sf-tree-item>` 表示树中的一项，可以是带子项的文件夹、文件或指向分区的链接。在 `<sf-tree>` 内，树只读取节点一次，随后移除原节点并自行绘制各行。独立使用时，节点自行绘制当前行，展开时也绘制嵌套节点。

`label` 指定节点标签，省略时使用 `<sf-tree-item>` 内的文字。`value` 是树事件携带的节点标识。完整属性见[参考](#属性-1)，也可作为记录字段传给 [`items`](#通过数据提供项目)。

:::example {id="smart-components/tree-item/overview" label="指南章节" preview=sandbox log="sf-tree-open sf-tree-toggle" log_console=true log_open=false}
:::

#### 文件夹或文件

`kind` · 默认值 `folder` · [参考](#属性-1)

有子节点的文件夹带展开箭头和表示打开或关闭的文件夹图标。文件使用文档图标，不能展开。其他记录类型和根据扩展名选择图标的规则见[图标](#图标)。

:::example {id="smart-components/tree-item/kind" label="文件夹和文件"}
:::

#### 节点图标

`icon`、`open-icon`、`closed-icon` · [参考](#属性-1)

`icon="false"` 隐藏节点图标，适用于栏目树。`open-icon` 和 `closed-icon` 可替换文件夹图标；`chevron-open-icon` 和 `chevron-closed-icon` 可替换展开箭头。

:::example {id="smart-components/tree-item/icons" label="隐藏图标或自定义图标"}
:::

#### 将标签用作链接

`href`、`target`、`rel` · [参考](#属性-1)

`href` 将标签变成链接，`target` 和 `rel` 会转到链接目标。在此类节点上按 `Enter` 也会打开链接。

:::example {id="smart-components/tree-item/link" label="链接节点"}
:::

#### 节点状态

`open`、`selected`、`active`、`disabled` · [参考](#属性-1)

`open` 展开分支。如果树允许选择（`selection`），`selected` 会标记选中的节点。`active` 突出显示当前页面对应的节点，并设置 `aria-current="page"`。`disabled` 禁用节点，使其无法展开，链接和点击操作也都失效。

:::example {id="smart-components/tree-item/states" label="展开、选中、当前页和不可用状态"}
:::

#### 在代码中操作节点

节点操作返回 `{outcome: "applied"}` 或 `{outcome: "refused"}`；对文件或没有子项的节点，原因为 `leaf`，对禁用节点则为 `disabled`。

| 动作 | 作用 |
| :--- | :--- |
| `expand()` | 展开分支 |
| `collapse()` | 收起分支 |
| `toggleOpen()` | 切换分支的展开状态 |
| `activate()` | 与在叶节点上按 `Enter` 相同：打开链接或触发 `sf-tree-item-open` |
| `focusItem()` | 将焦点移到节点所在行 |

在 `<sf-tree>` 中监听树的 `sf-tree-open` 和 `sf-tree-toggle` 事件（见[事件](#事件)），本节开头的示例会将它们写入日志。独立节点会发送自己的事件：`sf-tree-item-open` `{id, value}` 和 `sf-tree-item-toggle` `{id, open, value}`。

## 变体

### 图标

`icons`、`file-types` · 默认 `all` · [参考](#属性)

树的每行都有展开箭头的位置和类型图标。优先使用记录显式指定的 `icon`；否则按 `kind` 选用以下十二种类型之一：`folder`、`file`、`page`、`document`、`image`、`code`、`data`、`table`、`archive`、`video`、`audio`、`link`。再尝试使用名称的扩展名，例如“预算.xlsx”使用电子表格图标。最后按文件夹或文件处理：分支显示打开或关闭的文件夹图标，没有子项且未指定 `kind="folder"` 的记录显示文件图标。

`icons="all"`（默认）为每行显示类型图标，`icons="branches"` 只为文件夹显示，`icons="none"` 隐藏图标、只保留展开箭头。`file-types="none"` 禁止从扩展名推断类型。

:::example {id="smart-components/tree/icons" label="按记录类型显示图标"}
:::

### 节点尺寸和层级缩进

`size` · 默认值 `1` · [参考](#属性)

`size` 支持 `1/2`、`1`（默认）和 `2`，控制行高、字号、箭头和图标的尺寸。各树采用相同的缩进规则：子项名称起点对齐父项图标。每级缩进等于箭头列宽加行内间距。叶节点也为箭头保留位置，同级名称因此保持对齐。

:::example {id="smart-components/tree/sizes" label="三种尺寸"}
:::

### 密度

`data-sf-density` · [密度](/zh-hans/guide/size-and-type/density/)

在紧凑密度下（在屏幕或面板的根元素上设置 `data-sf-density="compact"`），树的行与按钮和字段一起降低一级。没有单独的密度属性；显式的 `size` 优先于密度。在手机上两个示例相同：那里密度不生效。

:::example {id="smart-components/tree/density" label="常规与紧凑" preview=inline}
:::

### 静态树

`static` · [参考](#属性)

`static` 用嵌套列表在文档正文中展示树结构。所有层级均可见，无箭头、无 `Tab` 焦点停靠点，也无悬停效果。每项与正文一行等高，名称使用等宽字体。每级缩进为图标宽度加间距。

:::example {id="smart-components/tree/static" label="项目文件夹结构"}
:::

## 行为

### 来自数据源的数据

`data-sf-source` • `data-sf-fields`

带 `data-sf-source` 属性时，树会自行读取服务器上的数据源，并通过新的读取展开分支。第一批数据加载期间，显示一行“正在加载……”并带 `aria-busy`。读取失败时显示“无法加载树”及“重试”（事件 `sf-tree-retry`，带 `{id: null}`）、“无访问权限”或服务器返回的文字；响应中没有记录时显示空树，而不是错误。没有数据源时，可通过 `loading` 设置和 `loadFailed()` 方法实现相同效果。详见[页面数据](/zh-hans/guide/smart-components/data/#页面数据-data-sf-source)。

```html
<sf-tree aria-label="分区" data-sf-source="sections" data-sf-endpoint="/data"></sf-tree>
```

### 通过数据提供项目

`items` 属性接受记录数组。每条记录可包含 `id`、`label`、`value`、`href`、`target`、`rel`、`kind`（`folder` 或 `file`）、`open`、`selected`、`active`、`disabled`、`icon`、`open-icon`、`closed-icon`、`chevron-open-icon`、`chevron-closed-icon`、`open-label`、`close-label`、`revision`，以及子记录数组 `children`。字段也支持 camelCase（`openIcon`）；`type` 是 `kind` 的别名。记录标识依次取 `id`、`value` 或树中的位置。请在标签注册后设置 `items`。

:::example {id="smart-components/tree/files" label="结果"}
:::

### 基于 CSS 类的行与大型树

树将记录展平成一行行与[普通树](/zh-hans/components/navigation/tree/)相同的类标记（`.sf-tree-item[role=treeitem][data-value]`、`.sf-tree-item-container`、`.sf-tree-item-name`），并设置 `aria-level`、`aria-setsize` 和 `aria-posinset`。内部不包含 `<sf-tree-item>` 元素；图标使用图标字体中的字形，无需 `<sf-icon>`。

- 行通过 `id` 与记录关联。传入新的 `items` 时，如果只有一条记录改变，就只原地更新对应的一行。设置新的 `items` 后保留分支的展开状态。
- 若可见记录超过 300 条，仅渲染最近滚动容器的视口及其附近的行。`sf-tree-window {first, last}` 事件报告当前绘制的记录。因此，包含 10,000 个节点的树与包含 2,000 个节点的树渲染速度相近。实测首屏渲染在两帧内完成，展开、选择项目和按方向键移动也在两帧内完成，每次只需改写一到两行。
- 如果页面代码原本在树内查找 `sf-tree-item` 元素，请改为查找 `.sf-tree-item[data-value]` 行。

### 选择

`selection` 决定点击项目时的操作：

| 值 | 点击行为 |
| :--- | :--- |
| `none`（默认） | 打开项目：访问链接或触发 `sf-tree-open` |
| `one` | 选择一项 |
| `many` | 分别切换各项的选中状态 |

`selected` 的值是当前项目标识；在 `many` 模式下，`selected-ids` 依记录顺序列出所有选中项。可通过项目的 `selected` 属性或记录的 `selected: true` 字段设置初始选择。

:::example {id="smart-components/tree/selection" label="结果"}
:::

### 事件

| 事件 | 什么时候 | `event.detail` |
| :--- | :--- | :--- |
| `sf-tree-open` | 点击项目标签或在无链接的叶节点上按 `Enter` | `id`, `value` |
| `sf-tree-select` | 选择已更改 | `ids` 表示所有选中项，`id` 为刚点击的项目，`selected` |
| `sf-tree-toggle` | 分支已展开或收起 | `id`, `open`, `value` |
| `sf-tree-move` | 将列表中的记录拖放到项目上（`accept-records`） | `ids`, `parent`, `before`, `source` |
| `sf-tree-attach` | 将文件拖放到项目上（`accept-files`） | `files`, `parent` |
| `sf-tree-window` | 大型树的渲染范围已改变 | `first`, `last` |

事件在 `<sf-tree>` 上触发。`detail` 仅携带数据，通过标识引用记录。`onToggle(handler)` 监听 `sf-tree-toggle` 并将行元素作为第一个参数传给处理器。

```js
const tree = document.querySelector('sf-tree[selection="one"]');

tree.addEventListener('sf-tree-select', (event) => {
  saveTarget(event.detail.id);
});

tree.addEventListener('sf-tree-toggle', (event) => {
  if (event.detail.open) loadChildren(event.detail.id);
});

await customElements.whenDefined('sf-tree');
tree.items = await fetchFolders();
```

### 动作

`expand({id})` 和 `collapse({id})` 分别展开和收起分支。`focusEntry({id})` 将焦点移到指定项目，如果该项位于已渲染范围外，会先绘制它。每项操作均返回 `{outcome: "applied"}` 或 `{outcome: "refused"}`；未知标识、叶节点或禁用项会被拒绝。

### 拖放到节点

树节点可以用作拖放目标，例如文件管理器中的文件夹。树会高亮当前目标并报告拖放的数据及目标位置，由应用实际移动记录或上传文件。

- `accept-records` 允许节点接收从列表拖入的记录，例如启用 `drag-rows` 的[表格](/zh-hans/sets/view/table/)行。放下时触发 `sf-tree-move`，其中 `{ids, parent, before, source}` 包含记录 `ids`、目标节点 `parent` 和来源 `source`。此事件请求移动，由宿主执行。
- `accept-files` 允许节点接收从计算机拖入的文件，触发带 `{files, parent}` 的 `sf-tree-attach` 事件，请求将文件附加到该节点。

### 初始视图

数据到达前，树会显示根据示例快照生成的骨架屏：条形占位与实际行等高，位于标签的位置。延后到达的记录在清单中声明（`"presentation": {"skeleton": {"late": ["items"]}}`），详见[首帧与延迟加载](/zh-hans/guide/smart-components/first-paint/)。

## 无障碍

- 通过 `<sf-tree>` 上的 `aria-label` 或 `aria-labelledby` 提供树的无障碍名称。这些均为宿主属性，树的角色始终为 `tree`。
- 整棵树在 `Tab` 顺序中占一个位置。上下方向键在可见项目间移动，`Home` 和 `End` 跳至首项和末项。右键展开分支，若已展开则转到首个子项；左键收起分支或返回父项。输入若干字符可将焦点移至标签以这些字符开头的项目。
- `Enter` 展开分支，在叶节点上则打开链接或触发 `sf-tree-open`。在 `selection="one"` 或 `many` 模式下按 `Space` 可选择项目。焦点与选择独立，方向键只移动焦点。
- 节点是树项目（`treeitem`），其标签就是无障碍名称。不可用节点报告 `aria-disabled="true"`，表示当前页面的节点报告 `aria-current="page"`。
- 展开按钮使用页面语言词典中的“展开”和“收起”。可通过项目或记录上的 `open-label` 和 `close-label` 指定其他标签；本页示例均显式设置了标签。
- 允许选择时，项目报告 `aria-selected`；启用 `selection="many"` 时，树还报告 `aria-multiselectable`。

## 参考

### `<sf-tree>`

#### 属性

| 属性 | 类型 | 默认值 | 值 | 作用 |
| :--- | :--- | :--- | :--- | :--- |
| `selection` | 字符串 | `none` | `none`, `one`, `many`, `check` | 点击行为。none 打开记录或访问其链接；one 选择单条记录；many 分别切换各项的选择状态；check 为每行显示复选框，选中分支即选中其所有子项，仅选中一部分时分支显示为半选（aria-checked 支持 true、false 和 mixed）。 |
| `icons` | 字符串 | `all` | `all`, `branches`, `none` | 类型图标。all 为每行显示，branches 仅为文件夹显示，none 隐藏类型图标并保留展开箭头。 |
| `file-types` | 字符串 | `name` | `name`, `none` | name 使未指定 kind 的叶节点根据扩展名确定类型（如“预算.xlsx”是电子表格）；none 将此类叶节点统一视为普通文件。 |
| `size` | 字符串 | `1` | `1/2`, `1`, `2` | 行尺寸档位同时决定箭头列和类型图标的大小、行高与名称字号。每级缩进为箭头列宽度加行内间距。 |
| `static` | 是/否 | 否 | — | 用嵌套列表在文档正文中显示结构，不使用 role tree。所有层级可见，无箭头、Tab 停靠点和悬停效果。每行与正文等高，名称使用等宽字体，说明位于名称之后。对应的 CSS 类为 .sf-tree--static。 |
| `reorder` | 是/否 | 否 | — | 允许将记录移到树内另一位置：某行之前或之后、文件夹或页面内部。树通过 move {ids, parent, before} 事件发出请求，由应用完成移动。 |
| `loading` | 是/否 | 否 | — | 首次读取进行中：代替空树显示一行“正在加载……”（sf-empty-state processing inline，词条 `loading`）并带 `aria-busy`。`items` 和 `load-failed` 会结束该状态；sf.data 数据源（`data-sf-source`）会自行设置它。 |
| `accept-records` | 是/否 | 否 | — | 接受从列表拖入的记录（application/x-sf-records+json）。 |
| `accept-files` | 是/否 | 否 | — | 接受从计算机拖入的文件。 |
| `selected` | 字符串 | 空 | — | 当前记录的 id；在 `selection`为many 时，它是最后一次点击的记录。 |
| `aria-label` | 字符串 | 空 | — | — |
| `items` | 列表：对象 | `[]` | — | 以含有子记录的数组提供树数据。否则，树会读取一次内部的 `sf-tree-item` 子元素。记录标识依次使用 id、value 或记录位置。 |
| `selected-ids` | 列表 | `[]` | — | 当 `selection`为many 时，按记录顺序列出所选 id。 |

##### 所有组件的通用属性

| 属性 | 类型 | 默认值 | 值 | 作用 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板的名称。`default` 为内置模板。 |
| `root-class` | 字符串 | 空 | — | 为渲染后的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染后的元素设置自定义样式，例如 `max-width: 20rem`。 |

每个 HTML 属性都有对应的驼峰式元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

#### 方法

| 方法 | 返回值 | 作用 |
| :--- | :--- | :--- |
| `expand(args: object)` | 对象 | 展开分支；未知 id、叶节点和禁用记录会被拒绝。 |
| `collapse(args: object)` | 对象 | 执行 collapse 操作。 |
| `focusEntry(args: object)` | 对象 | 将焦点移到记录。如果记录不在渲染范围内，会先绘制它。 |
| `expandAll()` | 对象 | 展开所有未禁用的分支，每个新展开的分支触发一次 toggle。 |
| `collapseAll()` | 对象 | 收起所有已展开的分支。 |
| `loadFailed(args: object)` | 对象 | 首次读取失败且没有可显示的内容：代替空树显示错误，与 sf-list 相同（sf-empty-state）。`error`：数据源不可用，“重试”发送 `retry {id: null}`；`no-access`：无访问权限；`refused`：宿主的文字（`text`），没有可点击的按钮。后续的 `items` 会清除错误。sf.data 数据源（`data-sf-source`）会自行调用它。 |
| `onToggle(handler: function, options?: object\|boolean)` | 对象 | 为任意树项目的 sf-tree-toggle 事件添加处理器，调用参数为 (item, detail, event)。 |

#### 事件

事件在元素本身触发并冒泡，名称中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-tree-open` | `{ id: any, value: string }` | 点击记录名称，或在没有链接的叶节点上按 Enter。 |
| `sf-tree-select` | `{ ids: array, id: any, selected: boolean }` | 选择发生变化。ids 表示全部选中项，id 是刚点击的记录，selected 表示它现在是否被选中。 |
| `sf-tree-toggle` | `{ id: any, open: boolean, value: string }` | 分支已展开或收起。 |
| `sf-tree-retry` | `{ id: any, value: string }` | “重试”（词表 §5，`retry`）：在延迟加载分支的错误行中为 `{id, value}`，分支重新显示“正在加载……”，宿主重新加载其子项并传入新的 `items`；在整棵树的错误中（`load-failed error`）为 `{id: null, value: null}`，树显示加载行，宿主重新读取整棵树（sf.data 数据源会自行完成这两者）。取消该事件会保留错误行或错误。 |
| `sf-tree-move` | `{ ids: array, parent: any, before: any, source: string }` | 当列表记录被拖放到树中某项或树内的记录被拖到新位置时，请求将其移入 parent（null 表示顶层），放在 before 指定的记录之前（null 表示末尾）。移动由应用执行。 |
| `sf-tree-attach` | `{ files: array, parent: any }` | 有文件被拖放到记录上。此事件请求将文件附加在这里，实际上传由应用执行。 |
| `sf-tree-window` | `{ first: number, last: number }` | 可见记录超过 300 条时，报告当前已渲染的记录。 |

#### 组件信息

| | |
| :--- | :--- |
| 标签 | `<sf-tree>`，契约 `smart.tree`，版本 `2.7.0` |
| 发行版本 | Framework 发行版本 `ui-87018fb0417e` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：未来版本可能调整。已提供文档并通过专用场景测试，尚未在实际产品中验证。 |
| 脚本加载前 | 脚本加载期间显示“菜单”占位元素（服务器输出 `data-sf-skeleton="menu"`）。详见[脚本加载前的占位](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其读作树，请提供标签或 `aria-label`。支持 `Tab`、`↑`、`↓`、`←`、`→`、`Home`、`End`、`Enter`、`空格` 和按首字母查找。 |
| 源码 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/tree` |
| CSS 类规则 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-tree` |

### `<sf-tree-item>`

#### 属性

| 属性 | 类型 | 默认值 | 值 | 作用 |
| :--- | :--- | :--- | :--- | :--- |
| `label` | 字符串 | 空 | — | 节点名称，省略时使用节点本身的文本。 |
| `href` | 字符串 | 空 | — | — |
| `target` | 字符串 | 空 | — | — |
| `rel` | 字符串 | 空 | — | — |
| `kind` | 字符串 | 空 | `folder`, `file`, `page`, `document`, `image`, `code`, `data`, `table`, `archive`, `video`, `audio`, `link` | 节点类型（核心文件类型）决定图标。省略时，有子项的节点视为文件夹，无子项的节点为叶节点，通过扩展名推断文件类型。kind为folder 可显式表示空文件夹。 |
| `value` | 字符串 | 空 | — | 节点 id，用于其行上的 `data-value`，也是事件携带的标识。 |
| `disabled` | 是/否 | 否 | — | — |
| `has-children` | 是/否 | 否 | — | 子项尚未加载的分支。箭头可见且分支可展开；其 toggle 事件提示应用加载子项。 |
| `open-icon` | 字符串 | `folder_open` | — | — |
| `closed-icon` | 字符串 | `folder` | — | — |
| `icon` | 字符串 | 空 | — | 节点的图标名，false 表示隐藏。省略时根据节点类型、扩展名和树中的位置选择图标。 |
| `chevron-open-icon` | 字符串 | `keyboard_arrow_down` | — | — |
| `chevron-closed-icon` | 字符串 | `chevron_right` | — | — |
| `open-label` | 字符串 | — | — | 分支收起时的箭头图标名。 |
| `close-label` | 字符串 | — | — | 分支展开时的箭头图标名。 |
| `item-class` | 字符串 | 空 | — | 行外框的 CSS 类。 |
| `container-class` | 字符串 | 空 | — | 行内排列的 CSS 类。 |
| `name-class` | 字符串 | 空 | — | 行名称的 CSS 类。 |
| `open` | 是/否 | 否 | — | 分支已展开。 |
| `selected` | 是/否 | 否 | — | — |
| `active` | 是/否 | 否 | — | 节点表示当前页：`aria-current`。 |
| `items-data` | 列表：对象 | `[]` | — | 以数据提供子节点（`sf-tree` 记录格式）。省略时读取一次在节点内编写的子元素。 |

##### 所有组件的通用属性

| 属性 | 类型 | 默认值 | 值 | 作用 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板的名称。`default` 为内置模板。 |
| `root-class` | 字符串 | 空 | — | 为渲染后的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染后的元素设置自定义样式，例如 `max-width: 20rem`。 |

每个 HTML 属性都有对应的驼峰式元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

#### 方法

| 方法 | 返回值 | 作用 |
| :--- | :--- | :--- |
| `expand()` | 对象 | 展开分支；文件、叶节点和禁用节点会被拒绝。 |
| `collapse()` | 对象 | 收起分支。 |
| `toggleOpen()` | 对象 | 切换分支的展开状态。 |
| `activate()` | 对象 | 在叶节点上按 Enter 的效果：访问其链接或触发 open。 |
| `focusItem()` | 对象 | 将焦点移到节点所在行。 |
| `setOpen(open?: boolean)` | 对象 | 展开或收起分支并触发 `sf-tree-item-toggle`，是 `expand`、`collapse` 和 `toggle-open` 的底层操作。文件、叶节点或不可用项目会被拒绝；状态没有变化时成功返回且不触发事件。 |
| `onToggle(handler: function, options?: object\|boolean)` | 对象 | 添加 sf-tree-item-toggle 处理器，调用参数为 (open, detail, event)。若传入的值不是函数，则忽略。 |

#### 事件

事件在元素本身触发并冒泡，名称中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-tree-item-open` | `{ id: string, value: string }` | 点击名称，或在没有链接的叶节点上按 Enter：open `{id}`。 |
| `sf-tree-item-toggle` | `{ id: string, open: boolean, value: string }` | 分支已展开或收起，DOM 事件名仍为 `sf-tree-item-toggle`。 |

#### 组件信息

| | |
| :--- | :--- |
| 标签 | `<sf-tree-item>`，契约 `smart.tree-item`，版本 `1.4.0` |
| 发行版本 | Framework 发行版本 `ui-87018fb0417e` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：未来版本可能调整。已提供文档并通过专用场景测试，尚未在实际产品中验证。 |
| 脚本加载前 | 加载脚本期间，组件位置先显示行状占位元素（服务端输出 `data-sf-skeleton="line"`）。参见[脚本加载前的占位布局](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其读作树项目，请提供标签或 `aria-label`。支持 `↑`、`↓`、`←`、`→`、`Home`、`End`、`Enter`、`空格`。 |
| 源码 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/tree-item` |
| CSS 类规则 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-tree-item` |

## 另请参阅

- [基于 CSS 类的树](/zh-hans/components/navigation/tree/)以静态标记实现相同的树。
- [面包屑导航](/zh-hans/smart/navigation/breadcrumbs/)显示当前页面的路径。
