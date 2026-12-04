---
title: "看板"
description: "view 组件集的 sf-view-board 按一个字段的值将记录分列。移动卡片可更改该字段，列标题显示记录数和金额合计。"
---

# 看板

:badge[sf-view-board]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

`<sf-view-board>` 按一个字段的值将记录分列，每张卡片代表一条记录。可以按订单状态、选项、负责人或布尔值分列。将卡片移到另一列会改变该记录的字段值，由应用保存更改。每列顶部显示列名、记录数和金额合计。界面将这种视图称为“看板”。

**这是 `view` 组件集的预览版组件。** 它包含在 [SIMAI View](/zh-hans/sets/view/)（`simai/ui-view`，npm 包 `@simai-studio/view`）中，使用 [Pro 许可证](/zh-hans/sets/licence/)。各组件的发行版本见[组件集发行信息](/zh-hans/sets/view/#组件集发行信息)。

## 示例

每张卡片代表一笔订单，每列对应一种订单状态。用鼠标或手指拖动卡片，也可以按 Enter 拿起卡片，再用方向键移动。看板会立即显示新位置，应用随后决定是否保存。本例只允许已付款的订单发货。如果尝试将未付款的订单移到“已发货”列，卡片会回到原位，示例下方会显示原因。

:::example {id="smart-components/view-board/overview" label="按状态查看订单" preview=sandbox}
:::

## 标记

通常由[数据视图](/zh-hans/sets/view/view/)通过 `layout="board"` 渲染看板。视图向应用请求各列的首批数据，将响应传给看板，并处理看板事件。

```html
<sf-view layout="board" aria-label="订单" preferences-key="shop.orders"></sf-view>
```

也可以单独使用看板，在页面代码中处理它的事件。

## 按列请求数据

与表格一样，视图使用 `query.change` 意图请求数据，并在 `window` 字段中指定分列方式，例如 `{lanes: "status", per_lane: 20, totals: ["count", {sum: "amount"}]}`。应用在同一个响应中返回各列的首批卡片、记录总数以及金额合计。

```js
{
  answer: 'applied',
  sequence: payload.sequence,
  data: {
    columns: [/* 记录字段，与表格相同 */],
    records: [],
    total: 40,
    lanes: [
      {value: 'new', total: 12, records: [/* 首批最多 20 条 */], cursor: 'new:20',
       totals: {amount: {RUB: '418000.00'}}},
      {value: 'paid', total: 3, records: [/* … */], cursor: null,
       totals: {amount: {RUB: '214500.00'}}},
    ],
    view_config: {layouts: {board: {/* 看板设置 */}}},
  },
}
```

`cursor` 指定该列下一批卡片的起点，`null` 表示已加载全部卡片。选择“显示更多”时，视图会发送相同的请求，并在 `window` 中传入 `lane` 和 `cursor`。

## 看板设置

应用在响应的 `view_config.layouts.board` 中返回以下设置。

| 键 | 用途 |
|:---|:---|
| `lane_field` | 用于分列的字段。字段选项决定列名、顺序和颜色。 |
| `lanes` | 指定列顺序，以及隐藏或折叠哪些列。 |
| `empty_lanes` | 是否显示没有卡片的列。 |
| `card_fields` | 卡片标题下方最多显示四个字段，由 SIMAI Framework 的通用字段渲染器绘制。 |
| `totals` | 在列标题中显示记录数和金额合计。 |
| `limits` | 列的建议容量。超过容量时，列标题会突出显示“5 / 4”等计数，仍允许移入卡片。 |
| `order` | `sort` 使用视图的排序。如果数据源有顺序字段且视图未指定排序，`manual` 允许手动排序。 |
| `per_lane` | 每列首批加载的卡片数。 |

## 移动卡片

`board.moves` 定义移动规则。拿起卡片时，禁止移入的列会变淡并显示原因。这些列在卡片菜单的“移动到”中也不可选。独立使用看板时，通过事件接收移动请求，调用 `settleMove()` 将应用的处理结果传回看板。

```js
board.moves = {sent: {from: ['paid'], reason: '只有已付款的订单才能移到“已发货”列'}};
board.addEventListener('sf-view-board-move', async (event) => {
  const {id, field, to, revision} = event.detail;
  const answer = await save(id, field, to, revision);
  board.settleMove(id, answer.ok ? {answer: 'applied'} : {answer: 'refused', reason: answer.reason});
});
```

如果应用拒绝移动，卡片会回到原位。看板会显示原因，并通过实时区域向屏幕阅读器播报。焦点仍留在卡片上。

## 键盘操作与小屏幕

按 Tab 可将焦点移入看板，整个看板只有一个 Tab 停靠点。左右方向键在列之间切换，上下方向键、Home 和 End 在列内导航。按空格键选择卡片，按 Enter 拿起卡片，再用方向键移动。Shift+F10 打开卡片菜单，Escape 取消选择。屏幕宽度小于 600 px 时，每次只显示一列，可通过上方标有记录数的列切换器切换。

## 另请参阅

- [数据视图](/zh-hans/sets/view/view/)：了解 `layout="board"` 和数据端口。
- [卡片](/zh-hans/sets/view/cards/)：以网格展示记录，无需按字段分列。

## API 参考

本节根据组件集 `view` 的发行版 `view-576ff3348e33` 中的组件清单生成，对应的 Framework 发行标识为 `ui-da57c86bfa12`。本节随发行版更新，如需修正说明，请修改组件清单。

每个 HTML 属性都有对应的驼峰式元素属性，例如 `search-placeholder` 对应 `searchPlaceholder`。`template` 对应的元素属性名为 `templateName`。

| 项目 | 说明 |
|:---|:---|
| 标签 | `<sf-view-board>` |
| 用途 | `view` 组件集的看板。按一个字段分列，每张卡片的摘要区最多显示四个字段。移动卡片会请求宿主应用更改分列字段的值。`<sf-view layout="board">` 根据按列返回的数据渲染看板。 |
| 契约 | `smart.view-board`，版本 `1.5.2` |
| 分发 | `view` 包（`SF_BOOT_CONFIG.packages.view`） |
| [生命周期](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 实验性，API 可能随发行版变化。 |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | `host-required` |
| 代码加载前的占位 | 服务器输出 `data-sf-skeleton="block"`。组件在加载数据时没有单独的骨架屏。参见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |

### 属性

- `template` — `string`，默认值和可选值均为 `default`，表示内置渲染模板。
- `root-class` — `string`，默认为空。为渲染出的元素添加自定义 CSS 类。
- `root-style` — `string`，默认为空。为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。
- `size` — `string`，默认 `1/2`，可选 `1/2` 或 `1`。设置列标题、卡片及其内部元素的尺寸。
- `title-field` — `string`，默认 `title`。指定卡片标题的记录字段，回退时依次使用 `title`、`name`、`id`。
- `order-field` — `string`，默认为空。数据源的手动排序字段（`describe().order_field`）。没有该字段时，列内按视图的排序显示。
- `sort-active` — `boolean`，默认 `false`。视图已启用排序时，禁止在列内手动排序。
- `selectable` — `boolean`，默认 `true`。卡片上显示选择框，按空格键可选择卡片。
- `creatable` — `boolean`，默认 `false`。点击列标题中的“+”或列菜单中的“新建记录”会触发 `create` 事件，并传入该列的值。
- `movable` — `boolean`，默认 `true`。是否允许移动卡片。设为 `false` 时，每次移动都会被拒绝，并提示“无权修改”。
- `sums-pending` — `boolean`，默认 `false`。适用于先加载卡片、后计算金额的页面。列标题的合计行保持空白，直到调用 `setLaneTotals`。`sf-view` 随卡片一同接收金额，不设置此属性。
- `aria-label` — `string`，默认为空。
- `lanes` — `array`，默认 `[]`。宿主返回的各列数据，包括每列的前 `per_lane` 条记录、筛选后的记录总数、金额合计以及“显示更多”使用的游标。
- `fields` — `array`，默认 `[]`。字段说明（`sf-view` 的列）。分列字段的选项决定各列的顺序、名称和颜色。卡片字段由 SIMAI Framework 的通用字段渲染器绘制。
- `options` — `object`，默认 `{}`。`simai.view-config/1` 的 `layouts.board` 配置包含 `lane_field`、`lanes {order, hidden, collapsed}`、`empty_lanes`（`show|hide`）、`card_fields`（最多四个）、`totals`（`count`、`{sum: key}`）、`limits {lane: n}`（建议上限）、`order`（`sort|manual`）、`per_lane`（20）和 `swimlane_field`（保留）。
- `moves` — `object`，默认 `{}`。宿主制定的移动规则，格式为 `{<目标列>: {from: [...], reason}}`。拿起卡片时，禁止移入的列会变淡并说明原因，在“移动到”菜单中也不可选。
- `actions` — `array`，默认 `[]`。宿主为选中的卡片提供的操作，列在“移动到…”之后。
- `selected` — `array`，默认 `[]`。已选记录的 `id`。

### 方法

- `settleMove(args: object)` 返回 `object`。提交宿主对移动操作的响应。`{answer: applied, record?}` 保留新位置，`refused` 或 `conflict`（`{reason, message}`）会将卡片移回原位并说明原因。
- `appendLane(args: object)` 返回 `object`。将宿主响应 `more` 事件时返回的下一批记录追加到对应列。
- `setLaneTotals(args: object)` 返回 `object`。在卡片加载后更新各列的合计值（`[{value, totals}]`，金额按币种汇总），保留现有卡片和游标。

### 事件

所有事件均由看板元素发出并冒泡。事件名称中的动词见[通用词汇表](/zh-hans/guide/smart-components/names/)，基类提供的事件见[组件模型的基础接口](/zh-hans/guide/smart-components/model/#基础接口)。

- `sf-view-board-move` — `detail`：`{ id: any, field: string, from: string, to: string, before: any, revision: string|null, how: string }`。通过拖动、键盘、卡片菜单或操作栏移动卡片时触发。卡片会立即移到新位置并变淡，直到宿主调用 `settleMove`。取消事件会立即拒绝移动。
- `sf-view-board-open` — `detail`：`{ id: any }`。点击卡片标题或选择菜单中的“打开”时触发（词汇表动词为 `open`），宿主打开记录详情（`sf-view-properties`）。
- `sf-view-board-create` — `detail`：`{ field: string, value: string }`。点击列中的“+”时触发。宿主打开新记录，并用该列的值填充分列字段。
- `sf-view-board-more` — `detail`：`{ lane: string, cursor: string|null, offset: number }`。选择“显示更多”时触发。宿主调用 `appendLane` 返回该列的下一批记录。
- `sf-view-board-select` — `detail`：`{ ids: array }`。选择的记录发生变化（词汇表动词为 `select`）。
- `sf-view-board-save` — `detail`：`{ collapsed: array, hidden: array, order: array }`。折叠、展开或隐藏列时触发，视图将看板设置保存到 `layouts.board.lanes`。
- `sf-view-board-apply` — `detail`：`{ action: any, ids: array, scope: string }`。用户在操作栏中为选中的记录执行了宿主提供的操作。

### 无障碍

- 角色：区域（`region`）。
- 无障碍名称由组件内部提供。
- 支持的按键：`Tab`、`ArrowLeft`、`ArrowRight`、`ArrowUp`、`ArrowDown`、`Home`、`End`、`Enter`、`Space`、`Escape`。
- 焦点：区域名称来自 `aria-label`，默认名称为“看板”。整块看板只有一个 Tab 停靠点。左右方向键在列间切换，上下方向键在列标题、卡片和“显示更多”之间移动。实时区域以礼貌模式播报每次移动及拒绝原因。移动获准后，焦点仍在卡片上。

### 来源

- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-board`
- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-board/rule.js#name=cl-view-board`
