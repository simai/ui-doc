---
title: "卡片"
description: "view 组件集的 sf-view-cards 以网格展示记录，每张卡片包含封面、标题和最多四个字段。点击“显示更多”可追加下一批记录。"
---

# 卡片

:badge[sf-view-cards]{variant=outline scheme=on-surface size=1/2} :badge[1.5.4]{variant=outline scheme=on-surface size=1/2}

卡片视图将记录排成网格，列数随可用宽度变化。每张卡片包含文件字段中的封面图片、标题和最多四个字段。点击“显示更多”会向应用请求下一批记录，并追加到网格末尾。适合商品、照片和带封面的文档等容易通过图片识别的记录。

**本组件属于 `view` 组件集，目前为预览版。** [SIMAI View](/zh-hans/sets/view/)（`simai/ui-view`，npm 包名为 `@simai-studio/view`）采用 [Pro 许可证](/zh-hans/sets/licence/)。组件版本见[组件集发行信息](/zh-hans/sets/view/#组件集发行信息)。

## 示例

订单网格每次加载六张卡片。点击卡片时，应用收到 `record.open`。点击“显示更多”时，网格向应用请求下一批订单并将其追加到末尾。

:::example {id="smart-components/view-cards/overview" label="以卡片展示订单" preview=sandbox}
:::

## 标记

通常由[数据视图容器](/zh-hans/sets/view/view/)通过 `layout="cards"` 显示卡片。容器向应用请求 `{page, per_page}` 指定的记录（默认每页 24 条），将响应交给卡片组件，并处理打开记录、选择记录和对所选记录执行操作的事件。点击卡片会在列表旁打开[记录详情](/zh-hans/sets/view/properties/)。

```html
<sf-view layout="cards" aria-label="商品" preferences-key="shop.products"></sf-view>
```

## 分页请求的响应

```js
{
  answer: 'applied',
  sequence: payload.sequence,
  data: {
    columns: [/* 记录字段，与表格相同 */],
    records: [/* 本页记录 */],
    total: 240,
    view_config: {layouts: {cards: {/* 卡片设置 */}}},
  },
}
```

如果应用不知道记录总数，可以用 `has_next: true` 代替 `total`。只要还有下一批记录，网格就会显示“显示更多”。

## 卡片设置

应用在响应的 `view_config.layouts.cards` 中提供以下设置。

| 键 | 作用 |
|:---|:---|
| `cover_field` | 包含图片的文件字段。设为 `null` 时不显示封面，省略时使用第一个图片字段。 |
| `cover` | `fit` 为 `cover` 时裁剪图片以填满边框，为 `contain` 时显示完整图片。`ratio` 可取 `1:1`、`4:3`、`3:4` 或 `16:9`。 |
| `title_field` | 标题字段。最多显示两行，超出部分用“…”表示。 |
| `card_fields` | 标题下方显示的字段，最多四个，由 SIMAI Framework 的通用字段渲染器显示。 |
| `card_labels` | 是否显示字段标签。标签隐藏时，屏幕阅读器仍可朗读。 |
| `size` | 卡片的最小宽度，可取 `s`、`m` 或 `l`。 |
| `density` | 可取 `default` 或 `compact`。 |
| `more` | 设为 `button` 时，在网格下方显示“显示更多”按钮。 |

卡片不支持分组。要按字段值分列展示记录，请使用[看板](/zh-hans/sets/view/board/)。

## 无障碍

方向键按网格中实际显示的行移动焦点。Enter 打开记录，空格键选中卡片，Shift+F10 打开卡片菜单，Escape 清除选择。点击“显示更多”后，焦点保留在原处。

## 另请参阅

- [数据视图容器](/zh-hans/sets/view/view/)介绍 `layout="cards"` 和数据端口。
- [看板](/zh-hans/sets/view/board/)按字段值分列展示记录。

## API 参考

本节根据组件集 `view` 的组件清单生成，对应发行版 `view-b3726e054f88` 和 Framework 发行版 `ui-22467e65a6a9`，随版本同步更新。如需修正说明，请修改清单。

每个 HTML 属性都对应元素上同名的 camelCase 属性。例如，`search-placeholder` 对应 `searchPlaceholder`。`template` 对应的属性名为 `templateName`。

| | |
|:---|:---|
| 标签 | `<sf-view-cards>` |
| 用途 | 以响应式网格展示记录。卡片布局负责绘制封面，显示标题，并在摘要区展示最多四个字段。“显示更多”会追加下一页记录。作者启用此布局后，`<sf-view layout="cards">` 即可显示卡片。 |
| 契约 | `smart.view-cards`，版本 `1.5.4` |
| 分发 | `view` 包（`SF_BOOT_CONFIG.packages.view`） |
| [生命周期](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 实验阶段，API 可能随版本更新而变化。 |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | `host-required` |
| 脚本加载前的占位 | 服务器写入 `data-sf-skeleton="block"`。等待数据时，组件显示自己的骨架屏。见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |

### 属性

- `template`（`string`）。渲染模板名。唯一可选值和默认值均为内置模板 `default`。
- `root-class`（`string`，默认为空）。为渲染出的元素添加自定义 CSS 类。
- `root-style`（`string`，默认为空）。为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。
- `size`（`string`，默认 `1/2`）。卡片文字和控件的大小档位，可取 `1/2` 或 `1`。
- `card-size`（`string`，默认为空）。覆盖 `layouts.cards` 的 `size`。在桌面端，`s`、`m`、`l` 分别对应 224、288、352 像素的最小宽度（`--sf-measure-28`、`--sf-measure-36`、`--sf-measure-44`）。列数随宽度调整。留空时使用配置值，默认是 `m`。
- `selectable`（`boolean`，默认 `true`）。在卡片上显示复选框。空格键选中当前卡片，Shift+空格键选择连续的一组卡片。
- `creatable`（`boolean`，默认 `false`）。在空列表中显示“创建”操作，触发 `create` 事件。
- `total`（`integer`，最小值为 0）。宿主提供的筛选结果总数。省略时使用已显示的记录数。
- `has-next`（`boolean`，默认 `false`）。是否还有下一页，对应响应的 `has_next`。省略时根据 `total` 是否大于已显示的记录数判断。
- `count-known`（`boolean`，默认 `true`）。如果宿主未统计总数，设为 `false`，界面只显示“已显示 N 条”，省略总数。
- `keep-selection`（`boolean`，默认 `false`）。保留当前屏幕外记录的选中状态。`sf-view` 设置此属性，使选择跨卡片分页保留。各视图布局分别维护自己的选择。`selected` 可以含有其他页面的记录，工具栏统计全部所选记录。
- `all-selected`（`boolean`，默认 `false`）。在卡片工具栏点击“选择全部 N 条”会选中符合筛选条件的所有记录。表格的“已选择全部 N 条”状态由表格单独维护。此时每张卡片均显示为选中，工具栏显示总数，操作请求使用 `scope: all`。取消选择任一卡片即退出此模式。
- `bulk-bar`（`boolean`，默认 `true`）。是否显示卡片自带的选择工具栏。`sf-view` 将其设为 `false`，统一使用列表工具栏，从表格切换到卡片时也只显示一个工具栏。
- `current`（`string`，默认为空）。当前在列表旁打开详情的记录，其对应卡片会突出显示。
- `aria-label`（`string`，默认为空）。
- `records`（`array`，默认 `[]`）。按视图顺序排列的已显示记录，包括通过 `{page, per_page}` 请求的所有页面。
- `fields`（`array`，默认 `[]`）。字段定义（`sf-view` 的列），包括封面、标题和卡片字段。卡片字段由 SIMAI Framework 的通用字段渲染器显示。
- `options`（`object`，默认 `{}`）。对应 `simai.view-config/1` 中的 `layouts.cards`。可配置 `cover_field`（文件字段或 `null`，默认第一个图片字段）、`cover {fit: cover|contain, ratio: 1:1|4:3|3:4|16:9}`、`title_field`、`card_fields`（最多四个）、`card_labels`、`size`（`s|m|l`）、`density`（`default|compact`）、`more`（`button`）和 `per_page`（默认 24）。不支持分组。
- `actions`（`array`，默认 `[]`）。宿主为所选记录提供的操作，即 `sf-view` 的批量操作。在单张卡片的菜单中，这些操作只作用于该记录。
- `selected`（`array`，默认 `[]`）。已选记录的 `id`。
- `empty-context`（`object`，默认 `{}`）。由 `sf-view` 确定的空列表原因：`{kind: no-data|nothing-found|no-access|error, message?}`。由 `sf-empty-state` 显示。

### 方法

- `appendRecords(args: object)` 返回 `object`。未使用 `sf-view` 的宿主用此方法响应 `more`，将下一页记录追加到末尾，自动跳过已显示的记录。

### 事件

所有事件均由元素发出并冒泡。事件名称中的动词遵循[通用词汇表](/zh-hans/guide/smart-components/names/)。基类提供的事件见[组件模型中的基础接口](/zh-hans/guide/smart-components/model/#基础接口)。

- `sf-view-cards-open` 的 `detail` 为 `{ id: any, trigger: string }`。点击卡片、按 Enter 或在菜单中选择“打开”时触发（动词为 `open`，`trigger` 为 `pointer|keyboard|menu|api`）。宿主在列表旁打开记录详情（`sf-view-properties`）。
- `sf-view-cards-select` 的 `detail` 为 `{ ids: array, all: boolean }`。选择发生变化时触发（动词为 `select`）。当“已选择全部 N 条”涵盖整个筛选结果时，`all` 为 `true`，退出全选后为 `false`。
- `sf-view-cards-more` 的 `detail` 为 `{ page: number, offset: number, per_page: number }`。点击“显示更多”会向宿主请求下一页。`sf-view` 将返回的 `records` 追加到末尾；未使用数据视图容器的宿主调用 `appendRecords`。
- `sf-view-cards-menu` 的 `detail` 为 `{ id: any }`。右键点击、按 Shift+F10 或点击“⋯”即将打开卡片菜单时触发。宿主可以取消该事件以显示自定义菜单。
- `sf-view-cards-apply` 的 `detail` 为 `{ action: any, ids: array, scope: string }`。在选择工具栏（`scope: selection`）或卡片菜单（`scope: record`）中选择宿主操作时触发。当所有筛选结果均被选中时使用 `scope: all`。
- `sf-view-cards-create` 不传递数据。在空列表中选择“创建”时触发。
- `sf-view-cards-reset` 不传递数据。当筛选无匹配结果时，点击“重置筛选条件”即可触发，宿主随后清除搜索和筛选条件。
- `sf-view-cards-refresh` 不传递数据。加载失败后点击“重试”时触发。

### 无障碍

- 角色为列表。
- 无障碍名称由组件内部提供。
- 支持的按键有 `Tab`、`ArrowLeft`、`ArrowRight`、`ArrowUp`、`ArrowDown`、`Home`、`End`、`PageUp`、`PageDown`、`Enter`、`Space`、`Escape`。
- 列表使用 `aria-label` 指定的名称并附上记录数，缺省名称为“卡片，N 张”。整个网格只有一个 Tab 停靠点。方向键沿实际显示的行移动，Enter 打开卡片，空格键选中卡片。屏幕阅读器会在适当时机播报位置以及选中和取消选中的状态。关闭记录详情后，焦点返回对应的网格卡片。

### 来源

- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-cards`
- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-cards/rule.js#name=cl-view-cards`
