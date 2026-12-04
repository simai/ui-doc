---
title: "拖放排序"
description: "支持使用鼠标、触摸或键盘重新排列项目、在列表间移动项目，以及从素材库复制项目。"
---

# 拖放排序

:badge[sf-sortable]{variant=outline scheme=on-surface size=1/2} :badge[1.7.6]{variant=outline scheme=on-surface size=1/2}

用户可以用鼠标、触控笔、触摸或键盘对列表中的项目排序、将项目移到同组的其他列表，或从素材库复制项目。组件报告操作意图，由应用更新页面和数据。

## 示例

:::example {id="smart-components/sortable/overview" label="双栏任务列表"}
:::

## 标记

列表需要设置组名、供读屏软件播报的名称，并为各项目设置 `id`：

```html
<sf-sortable id="todo" group="tasks" label="待办">
  <div data-sf-sortable-item="brief"><span data-sf-sortable-handle aria-hidden="true">⠿</span>收集需求</div>
  <div data-sf-sortable-item="layout"><span data-sf-sortable-handle aria-hidden="true">⠿</span>绘制设计稿</div>
</sf-sortable>
```

用 `data-sf-sortable-item="<id>"` 标记作为列表项目的后代元素，事件会携带该 `id`。在项目内设置 `data-sf-sortable-handle` 后，拖动只能从手柄开始，手柄也成为触摸目标。建议用带 `drag_indicator` 图标的 `sf-button-icon` 作为手柄。按住手柄即可拖动，只点击则会打开标准菜单（`sf-menu-context`），其中有“上移、下移、移到开头、移到末尾”。选择菜单项与拖动都会触发 `sf-sortable-move` 并使用相同的播报文案。列表两端无法执行的操作会原地禁用。选择后，焦点回到已移动项目的手柄。

没有手柄时，整个项目都可拖动。鼠标可立即开始拖动，触摸时长按 0.5 秒开始拖动，正常滑动仍可滚动页面。后续添加的项目会自动支持拖动。当页面出现 `sf-sortable` 时，SIMAI Framework 加载器会按需加载组件。

## 变体

### 放置位置预览

默认情况下，用指针拖动会提起项目，在目标位置留出一个与项目等大的轮廓，相邻项目随之让开（`preview="silhouette"`）。设置 `preview="line"` 会保留原有布局，仅用细线表示插入位置。如果列表会换行形成网格（如双栏字段），轮廓占据阅读顺序中的一个单元格。键盘移动和外部放置目标始终用细线提示位置。

:::example {id="smart-components/sortable/preview" label="轮廓和指示线"}
:::

### 排列方向

`orientation="horizontal"` 表示项目横向排列，组件会按水平方向计算指针拖动时的插入位置。列表的实际布局由 CSS 类控制。

:::example {id="smart-components/sortable/orientation" label="横向标签"}
:::

## 行为

### 分组和素材库

`group` 是列表的组名，须匹配 `^[a-z][a-z0-9-]{0,31}$`。项目可在同组列表之间移动。用 `accepts` 指定列表还接受哪些组，以空格分隔。

`mode="copy"` 将列表设为素材库。拖出的项目留在原处，事件会携带 `mode: 'copy'`。素材库不接受拖入的项目。要把副本放到编辑器画布上，请为[编辑器覆盖层](/zh-hans/smart/editor/composition-overlay/)设置 `accepts`。

### `sf-sortable-move` 事件

用户放下项目时，目标列表会发送 `sf-sortable-move`，其 `event.detail` 包含以下字段：

| 字段 | 内容 |
| :--- | :--- |
| `item` | 项目在 `data-sf-sortable-item` 中指定的 `id` |
| `from` | 来源列表的 `id`，未设置时取其 `group` |
| `to` | 目标列表的 `id`，未设置时取其 `group` |
| `index` | 项目在目标列表中的最终位置 |
| `mode` | `move` 或 `copy` |

`index` 已是最终位置，应用从来源列表移除项目后无须重新计算。应用若拒绝更改，可以直接返回，组件不会自行修改 DOM。

`sf-sortable-state` 报告拖动会话的状态，数据为 `{state, item}`。拿起项目时 `state` 为 `picked`，会话结束时为 `dropped` 或 `cancelled`。

```js
document.addEventListener('sf-sortable-move', (event) => {
  const {item, from, to, index, mode} = event.detail;
  // 按预期修订版本更新应用模型；如果拒绝操作，则保留原状。
});
```

### 由宿主重新渲染列表

组件报告操作意图，由宿主重新渲染列表。要保持读屏播报和焦点正常工作：

1. **为每个列表设置唯一的 `id`。** `from` 和 `to` 是列表的 `id`。没有 `id` 时只会返回组名，无法据此区分同组的列表。
2. **仅重新渲染项目。** 列表的子节点还包括一个用于播报的 `aria-live` 区域，以及项目通过 `aria-describedby` 引用的操作提示。只替换带有 `data-sf-sortable-item` 的节点。若宿主用 `replaceChildren()` 清空整个列表，组件会恢复上述两个节点，并保留提示原有的 `id`。
3. **键盘操作后会自动恢复焦点。** 用键盘放下项目后，组件等待两个动画帧。如果焦点此时在 `body` 上，则将其移到目标列表中具有相同 `id` 的项目上。如果宿主已设置焦点，组件会保留该焦点。

```js
list.addEventListener('sf-sortable-move', (event) => {
  const {item, from, to, index, mode} = event.detail;
  if (!model.apply({item, from, to, index, mode})) return; // 拒绝操作时保留原状
  for (const element of list.querySelectorAll('[data-sf-sortable-item]')) element.remove();
  list.append(...model.items(to).map(renderItem));          // 保留播报区域
});
```

### 插入点

`inserter-items`（或 `inserterItems` 属性）可启用插入点。在项目之间、首项之前或末项之后点击“+”，即可打开插入菜单，搜索列出的项目类型。菜单项格式为 `{value, label, icon, caption, keywords, disabled}`，可用 `{type: "heading", label}` 和 `{type: "separator"}` 分组。选择后，`sf-sortable-insert` 携带 `index`、`item` 和 `to`，由应用创建项目并重新渲染列表。调用 `preventDefault()` 可拒绝插入，菜单会保持打开。未设置 `inserter-items` 时没有插入点。

插入点是列表中最后一个 Tab 停靠点。用方向键切换位置，按 `Enter` 或空格打开插入菜单。项目获得焦点时按 `+`，可以在其后打开插入菜单。

### 外部目标

同一页面上的所有智能组件共享拖放会话。列表以外的放置目标可以通过 `SF.Sortable.registerSortableDropTarget({resolve, drop})` 注册。`resolve(x, y, session)` 返回指针下的位置或 `null`，`drop(session, descriptor)` 发送操作意图。注册方法返回用于注销目标的函数。编辑器覆盖层就是通过此接口接入的。

### 表格列与 `SF.Sortable.attach`

表头单元格无法包裹在 `<sf-sortable>` 中，而且移动一列时还须移动各行中对应的单元格。`SF.Sortable.attach(container, options)` 为任意容器提供指针拖动能力，并返回用于解除绑定的函数。`SF.Sortable` 随 `sf-sortable` 脚本一起加载，请先等待 `await SF.whenDefined('sf-sortable')`。

```js
await SF.whenDefined('sf-sortable');
const detach = SF.Sortable.attach(table.tHead.rows[0], {
  items: 'th[data-key]',
  extent: table,
  cellsOf: (th) => [...table.rows].map((row) => row.cells[th.cellIndex]),
  groupOf: (th) => (th.dataset.pinned ? 'pinned' : 'loose'),
  canStart: (event) => !event.target.closest('.resizer'),
  label: '表格列',
  onIntent: ({item, index, group}) => saveColumnOrder(item, index, group),
});
```

| 参数 | 说明 |
| :--- | :--- |
| `items` | 容器内可拖动项目的选择器；必填 |
| `extent` | 拖动轮廓覆盖此元素的整个高度，通常是表格；默认为容器 |
| `cellsOf` | 随整列一起变淡的单元格；默认为项目自身 |
| `groupOf` | 项目所属的组；项目只能在组内重新排序 |
| `canStart` | 是否允许从本次按下操作开始拖动 |
| `preview` | `column`（默认）显示和列等宽的轮廓，`line` 显示细线 |
| `label` | 供读屏软件播报的列表名称 |
| `onIntent` | 接收 `{item, from, index, group}`。排除被拖动的项目后，`index` 表示它在同组项目中的位置 |

拖动列时，各行对应的单元格都会变淡，目标位置显示虚线轮廓。结束拖动的点击不会传给表头，因此松开时不会触发点击排序。应用在 `onIntent` 中更新顺序。键盘排序可使用常规的 `<sf-sortable>`，例如在表格设置中展示可排序的列清单。

## 无障碍

- 用 `label` 指定供读屏软件播报的列表名称，如“待办”。省略时使用 `aria-label` 或组名。
- 项目可以获得焦点，并带有操作说明。项目名称取自 `aria-label` 或可见文本，忽略带有 `aria-hidden="true"` 的内容，因此应给手柄图标设置 `aria-hidden`。
- 组件会为没有角色的项目赋予角色：通常是按钮，内部含有手柄或其他控件时为组。角色描述使用页面语言表示“可移动”。手柄带有 `aria-haspopup="menu"`，点击会打开移动菜单。
- 按空格或 `Enter` 拿起项目，上下方向键调整位置，左右方向键切换到相邻列表或外部目标。再按空格或 `Enter` 放下，按 `Escape` 或 `Tab` 取消。
- 每一步都会通过实时区域以页面语言播报。
- 拖动到可滚动区域边缘时会自动滚动。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `group` | 字符串 | 空 | 格式为 `^[a-z][a-z0-9-]{0,31}$` | 列表所属的组。项目可在同组列表间移动，含有可移动项目的列表须设置此项。 |
| `accepts` | 字符串 | 空 | — | 此列表接受的其他组名，以空格分隔。 |
| `mode` | 字符串 | `move` | `move`, `copy` | copy 表示素材库列表，向外拖动会复制项目，原项目保留在原处。 |
| `orientation` | 字符串 | `vertical` | `vertical`, `horizontal` | — |
| `label` | 字符串 | 空 | — | 读屏软件播报的列表名称。 |
| `preview` | 字符串 | `silhouette` | `silhouette`, `line` | silhouette 留出与项目等大的空隙，line 显示一条指示线。 |
| `inserter-items` | 字符串 | 空 | — | 设置插入点提供的项目，可传入 JSON 或设置 `inserterItems` 属性：`[{value, label?, icon?, caption?, keywords?, disabled?}]`，支持 `{type: "heading", label}` 和 `{type: "separator"}`。`sf-sortable-insert` 的 `detail.item` 是所选值。为空时没有插入点。 |
| `aria-label` | 字符串 | 空 | — | — |

#### 通用属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

没有公开方法。

### 事件

事件在元素自身触发并冒泡。事件名中的动词遵循[公共词汇表](/zh-hans/guide/smart-components/names/)。基础元素的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-sortable-move` | `{ item: string, from: string, to: string, index: number, mode: "move" \| "copy" }` | 请求将项目移动或复制到指定位置。每次手动移动对应一次事件，`{id, parent, position}` 分别以 item、to 和 index 传递，由应用执行更改。 |
| `sf-sortable-state` | `{ state: "picked" \| "dropped" \| "cancelled", item: string }` | 拖动步骤：拿起、放下或取消。 |
| `sf-sortable-insert` | `{ index: integer, item: string, to: string }` | 插入菜单请求在目标位置添加一个新项目；可取消。 |
| `sf-sortable-check` | `{ item: string, from: string, to: string, reason: string }` | 项目通过手柄的“移至”菜单、拖动或键盘操作移入目标列表前，应用有机会判断是否允许。调用 `preventDefault()` 可拒绝移动，`detail.reason` 提供禁用菜单项上显示的原因。 |

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-sortable>`，契约 `smart.sortable`，版本 `1.7.6` |
| 发行版本 | Framework 发行版 `ui-da57c86bfa12` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：后续版本可能变更。已在 Studio 中运行，尚未经产品验证。 |
| 代码加载前 | 没有占位元素。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 没有专用读屏角色。建议提供标签或 `aria-label`。支持的按键有空格、`Enter`、`↑`、`↓`、`←`、`→`、`Esc`、`Tab`、`+`、`Home` 和 `End`。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/sortable` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-sortable` |

## 另请参阅

- [编辑器覆盖层](/zh-hans/smart/editor/composition-overlay/)：接收素材库项目的画布。
- [移动区块和分区](/zh-hans/guide/layouts/editor/moving-blocks/)：页面编辑器如何执行移动操作。
