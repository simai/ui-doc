---
title: "分页"
description: "在长列表中切换页码，支持箭头间的页码输入、每页条数设置及加载更多内容。"
---

# 分页

:badge[sf-pagination]{value=1.11.0 variant=outline scheme=on-surface size=1/2}

分页适用于商品目录、搜索结果和后台表格等长列表，显示当前所在页并支持跳转。应用向组件传入页码与数量，并根据事件加载相应页面的记录。

若要打开内容相邻的页面，例如下一篇文章或下一条记录，请使用[相邻页面导航](/zh-hans/smart/navigation/pager/)。基于 CSS 类的实现见[分页器](/zh-hans/components/navigation/pagination/)。

## 示例

:::example {id="smart-components/pagination/overview" label="结果" preview=sandbox log="sf-pagination-change sf-pagination-count sf-pagination-load-more" log_console=true log_open=false}
:::

## HTML 标记

为分页器提供列表数量、视图和导航地标名称：

```html
<sf-pagination appearance="numbers" aria-label="商品目录分页"
  current="1" total="240" page-size="20"></sf-pagination>
```

`total` 是记录总数，`page-size` 是每页记录数，`current` 是当前页码，从 1 开始。组件会计算页数，并确保 `current` 始终在有效范围内。

## 变体

`appearance` 决定视图。在所有视图中，到达边界时按钮会禁用并保留位置，因此翻页时整行宽度保持稳定。

### 页码输入框

`appearance` · 默认值 `field` · [参考](#属性)

`appearance="field"` 显示“|‹ ‹ [3] / 12 › ›|”，适用于后台的紧凑表格。在框中输入页码后按 `Enter` 跳转。超出范围的值会调整到首页或末页。输入框预留最长页码的宽度，翻页时不会变化。

:::example {id="smart-components/pagination/field" label="页码输入框"}
:::

### 页码列表

`appearance` · 默认值 `field` · [参考](#属性)

`appearance="numbers"` 显示“‹ 1 … 4 [5] 6 … 12 ›”，适用于网站、商品目录和搜索结果。最多显示七个位置，手机上为五个。首页和末页始终可见，跳过的页码以省略号表示。

:::example {id="smart-components/pagination/numbers" label="页码列表"}
:::

### 上一页和下一页

`appearance` · 默认值 `field` · [参考](#属性)

`appearance="arrows"` 显示“‹ 上一页 · 第 3 页 · 下一页 ›”，适用于总页数未知或只有估算值的列表。它没有末页按钮和页码输入框。只要 `has-next` 表示还有下一页，“下一页”就可用。

:::example {id="smart-components/pagination/arrows" label="上一页和下一页"}
:::

### 回到开头并继续浏览

`appearance` · 默认值 `field` · [参考](#属性)

`appearance="cursor"` 显示“回到开头 · 继续 ›”，用于分批提供记录、仅能确定是否还有下一批（`has-next`）的列表。该视图不显示页码或末页。

:::example {id="smart-components/pagination/cursor" label="回到开头并继续浏览"}
:::

### 显示更多

`appearance` · 默认值 `field` · [参考](#属性)

`appearance="more"` 显示“再显示 20 条”按钮，下方是“已显示 40 条，共 240 条”和一条细进度条。点击后将下一批记录追加到列表末尾（`sf-pagination-load-more`），`current` 表示已显示的批次数量。显示所有记录后，按钮消失，状态行保留。此视图始终单独占行。

:::example {id="smart-components/pagination/more" label="显示更多" log="sf-pagination-load-more" log_open=false}
:::

### 尺寸

`size` · 默认值 `1` · [参考](#属性)

`size` 是输入框、按钮和页码的尺寸档位：`1`（默认）或 `1/2`。后台的密度由区域设置，而不是由 `size` 设置（见下文“密度”）。

:::example {id="smart-components/pagination/sizes" label="两个尺寸等级"}
:::

### 密度

`data-sf-density` · [密度](/zh-hans/guide/size-and-type/density/)

在紧凑密度下（在屏幕或面板的根元素上设置 `data-sf-density="compact"`），输入框、按钮和页码与按钮和字段一起降低一级。没有单独的密度属性；显式的 `size` 优先于密度。在手机上两个示例相同：那里密度不生效。

:::example {id="smart-components/pagination/density" label="常规与紧凑" preview=inline}
:::

## 状态

### 列表边界

首页的“回到开头”和“上一页”禁用，末页的“下一页”和“末页”禁用。按钮保留原位。

:::example {id="smart-components/pagination/ends" label="首页和末页"}
:::

### 追加加载

`show-more-busy` · [参考](#属性)

应用加载后续记录时，`show-more-busy` 将“显示更多”按钮设为忙碌状态。

:::example {id="smart-components/pagination/show-more-busy" label="“显示更多”按钮的忙碌状态"}
:::

### 总数未知

`count-known`、`has-next`、`can-count` · [参考](#属性)

如果列表不会为每次请求计算总数，请设置 `count-known="false"`，并通过 `has-next` 指示是否还有下一页。此时页码字段旁不显示“共 12 页”。如果设置了 `can-count`，点击“末页”会先请求统计：触发 `sf-pagination-count`，原因由 `detail.reason` 给出。统计过程中显示简短的等待提示。应用通过设置 `total`、`count-known` 并移除 `counting` 返回结果。

:::example {id="smart-components/pagination/unknown-count" label="总数未知"}
:::

## 行为

### 来自数据源的数据

`data-sf-source` • `data-sf-for`

分页会自行读取数据源（`data-sf-source`），或跟随旁边的列表：`data-sf-for="<id>"` 取具有该 id 的元素的数据源，显示其页面，翻页、“显示更多”和更改每页条数都读取同一数据源。它的 `page-size` 和当前页决定列表的首次读取，新的查询会让它回到第一页。没有页面数据时，分页不渲染页码并设置 `aria-busy`；错误和“重试”由它所跟随的列表显示。详见[页面数据](/zh-hans/guide/smart-components/data/#页面数据-data-sf-source)。

```html
<sf-list id="orders" label="订单" data-sf-source="orders"></sf-list>
<sf-pagination data-sf-for="orders" page-size="20"></sf-pagination>
```

### 跳转和事件

组件会更新 `current` 并触发冒泡事件，应用据此加载记录。`event.detail` 仅包含数据。

| 事件 | 什么时候 | `event.detail` 字段 |
| :--- | :--- | :--- |
| `sf-pagination-change` | 已切换页面 | `previous`, `current`, `total`, `pageCount`, `pageSize` |
| `sf-pagination-load-more` | 已点击“显示更多” | `direction`（始终为 `after`）、`current`、`total`、`pageSize`、`pageCount`、`hasNext` |
| `sf-pagination-count` | 已请求统计总数 | `reason`, `current`, `pageSize` |

在代码中使用 `goToPage(n)` 和 `showMore()` 可执行相同操作。`onPageChange(handler)` 将新页码作为第一个参数传给处理器。

```js
const pagination = document.querySelector('sf-pagination');

pagination.addEventListener('sf-pagination-change', async (event) => {
  const {current, pageSize} = event.detail;
  renderRows(await loadOrders({page: current, size: pageSize}));
});
```

### 链接和页面地址

`href`、`page-param`、`page-in-title` · [参考](#属性)

`href` 提供页面地址模板：`{page}` 表示页码，`{page-size}` 表示每页数量（`?page={page}`）。页码和箭头将渲染为带 `rel="prev"` 和 `rel="next"` 的链接，服务端输出的列表无需脚本也能翻页。处理器若取消 `sf-pagination-change`，即可原地加载并阻止浏览器打开链接。`page-param` 将页码保存在地址中，浏览器的后退和前进可恢复页码。`page-in-title` 会将页码加入文档标题，如“新闻为第 3 页”。

```html
<sf-pagination appearance="numbers" aria-label="新闻分页"
  current="3" total="240" page-size="20"
  href="/news/?page={page}" page-param="page" page-in-title></sf-pagination>
```

### 后台列表页脚

“第 41–60 条，共 240 条”和“每页 20 条 ▾”由[数据视图](/zh-hans/sets/view/table/)的列表页脚绘制，与 `field` 分页视图并排。对选中行的批量操作也放在这个页脚中。

### 标签

“上一页”、“下一页”、“回到开头”、“继续”、“显示更多”、“页码”等标签和无障碍名称取自页面语言。要替换个别文字，可使用 `previous-label`、`next-label`、`first-label`、`last-label`、`page-field-label` 等属性，详见参考。

## 无障碍

- 根元素是 `nav` 地标，默认名称为“结果分页”。如果页面有多个列表，请通过 `aria-label` 为每个列表提供不同的名称。
- 方向箭头是带无障碍名称和工具提示的图标按钮或链接。`numbers` 视图中的当前页通过 `aria-current="page"` 标记。
- 页码输入框标为“页码”，按 `Enter` 跳转。方向按钮和输入框均可通过 `Tab` 顺序访问。
- 到达列表边界时，按钮保留原位并报告禁用状态。若为链接，则移除目标地址并添加 `aria-disabled`。
- `arrows` 视图的位置说明是实时区域，屏幕阅读器会播报新页码。如果新增记录显示在分页器以外的位置，请通过带 `role="status"` 的区域播报加载结果。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 作用 |
| :--- | :--- | :--- | :--- | :--- |
| `appearance` | 字符串 | `field` | `field`, `numbers`, `arrows`, `cursor`, `more` | 导航样式。field 用于紧凑表格，显示 \|‹ ‹ [3] / 12 › ›\|。numbers 用于站点、目录和搜索结果，显示带 href 的页码链接，如 ‹ 1 … 4 [5] 6 … 12 ›，最多七个位置，窄于 sm 时最多五个。arrows 用于总页数未知时，显示“‹ 上一页 · 第 3 页 · 下一页 ›”。cursor 用于游标列表，显示“回到开头 · 继续 ›”，没有末页。more 显示“再显示 20 条”、“已显示 40 条，共 240 条”和细进度条。到达边界时按钮禁用并保留位置，使整行宽度稳定。省略此项时，截至 2027-01-01 仍可使用旧版页脚：范围“第 41–60 条，共 240 条”、“每页 20 条 ▾”、页码字段、单独一行的“显示更多”和进度条。列表会自行组合这些元素。 |
| `middle` | 是/否 | 是 | — | 显示分页导航和记录集合摘要。 |
| `main-class` | 字符串 | 空 | — | 导航区域的自定义 CSS 类。 |
| `page-label` | 字符串 | — | — | 页码无障碍名称的前缀。省略时采用页面语言，英文为“Page”。 |
| `previous-label` | 字符串 | — | — | “上一页”操作的无障碍名称。省略时采用页面语言，英文为“Previous page”。 |
| `next-label` | 字符串 | — | — | “下一页”操作的无障碍名称。省略时采用页面语言，英文为“Next page”。 |
| `last-label` | 字符串 | — | — | “末页”操作的标签。省略时采用页面语言，英文为“Last”。 |
| `show-more-text` | 字符串 | — | — | “显示更多”操作的标签。省略时采用页面语言，英文为“Show more”。 |
| `total` | 整数 | `10` | 从 0 | 记录总数，必须为非负数。 |
| `page-size` | 整数 | `10` | 从 1 起 | 每页的记录数，必须为正数。 |
| `page-size-label` | 字符串 | — | — | 每页数量选择器的可见标签和无障碍名称。省略时采用页面语言，英文为“Per page:”。 |
| `count-known` | 是/否 | 是 | — | 指示记录总数是否已知。若应用不会在每次响应中统计总数，可设为 false，此时视图可提供按需统计操作。 |
| `total-exact` | 是/否 | 是 | — | 当 total 为估算值时设为 false。此时以“~N”显示数量，不将末页和总页数作为精确值提供。点击计数链接会请求准确数量（检查 29）。 |
| `can-count` | 是/否 | 否 | — | 指示应用能否按需统计记录。未启用时，视图不会显示统计操作或发送统计请求。 |
| `counting` | 是/否 | 否 | — | 表示正在统计记录，以简短的等待提示代替数量。 |
| `has-next` | 是/否 | 否 | — | 指示是否还有下一页。未提供总数时，用它决定是否允许前进或显示更多记录。 |
| `loading` | 是/否 | 否 | — | 第一页加载中：分页不渲染页码——它不知道页数，猜测（根据默认总数显示“1 2”）会显示并不存在的页面——并设置 `aria-busy`。有自己的数据源时显示加载标志；跟随其他元素时由该元素显示。任何值都会清除错误（`load-failed`）；sf.data 数据源（`data-sf-source` 或 `data-sf-for`）会自行设置它，并在第一页到达时清除。 |
| `show-count-label` | 字符串 | — | — | 请求应用统计记录数量的控件文字。省略时采用页面语言，英文为“Show the number”。 |
| `counting-label` | 字符串 | — | — | 统计记录时等待提示的无障碍名称。省略时采用页面语言，英文为“Counting”。 |
| `first-label` | 字符串 | — | — | 跳至首页的控件所用的无障碍名称和工具提示。省略时采用页面语言，英文为“First”。 |
| `page-field-label` | 字符串 | — | — | 页码输入框的标签。省略时采用页面语言，英文为“Page:”。 |
| `show-more-busy` | 是/否 | 否 | — | 应用加载下一批记录时，将“显示更多”按钮标记为忙碌；按钮禁用并显示加载指示器。 |
| `shown-label` | 字符串 | — | — | “显示更多”按钮下方的状态行（C167 (1)）。`{shown}` 是已显示的记录数，`{total}` 是总数。省略时采用页面语言，如“已显示 {shown} 条，共 {total} 条”，英文为“Showing {shown} of {total}”。该行使用礼貌型实时状态，在一批记录加载后由屏幕阅读器读出。 |
| `load` | 字符串 | `button` | `button`, `auto` | `more` 视图请求下一批记录的方式（C167 (1)）。`button` 要求用户点击“再显示 20 条”。`auto` 还允许在用户滚动到按钮时发出请求，首次加载页面时不会自动请求，适用于侧栏和选择界面。两种模式均保留按钮，以便使用键盘或未提供 `IntersectionObserver` 的浏览器操作。请求事件始终为 `sf-pagination-load-more`。 |
| `size` | 字符串 | `1` | `1/2`, `1` | 字段、按钮、标签和页码的尺寸：`1` 或适用于后台的紧凑档 `1/2`。 |
| `href` | 字符串 | 空 | — | 页面地址模板；{page} 为页码，{page-size} 为每页数量，例如“?page={page}”。设置后箭头变为带 rel prev/next 的链接，输入页码会打开对应地址。处理器可取消 sf-pagination-change 并在原处加载页面。省略时箭头使用按钮。 |
| `page-param` | 字符串 | 空 | — | 用于保存页码的地址参数名（如“page”）。设置后，元素插入、浏览器后退和前进时都会读取地址中的页码（通过 sf-pagination-change 报告）；翻页会添加浏览历史。第 1 页的地址省略此参数。未设置时保留原地址。 |
| `page-in-title` | 是/否 | 否 | — | 将页码加入文档标题，如“新闻：第 3 页”。位于第 1 页或移除元素后使用原标题。每个文档应由一个分页器更新标题。 |
| `current` | 整数 | `1` | 从 1 起 | 当前页码，从 1 开始。 |
| `aria-label` | 字符串 | 空 | — | 导航区域的无障碍名称。省略时采用页面语言，英文为“Result pages”。 |

#### 所有组件的通用属性

| 属性 | 类型 | 默认值 | 值 | 作用 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 模板名称。 |
| `root-class` | 字符串 | 空 | — | 为渲染后的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染后的元素设置自定义样式，例如 `max-width: 20rem`。 |

每个 HTML 属性都有对应的驼峰式元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 作用 |
| :--- | :--- | :--- |
| `goToPage(args: object\|number)` | 对象 | 跳转到指定页。将页码解析为整数，已知总页数时限制在 1..pageCount，否则只限制下限为 1。页码实际改变时触发 sf-pagination-change。若已知总页数为零，则没有操作。 |
| `showMore()` | 对象 | 触发 sf-pagination-load-more，携带当前分页参数和传入项，不会发送网络请求或改变状态。 |
| `loadFailed(args: object)` | 对象 | 首次读取失败且没有可显示的内容：分页不渲染页码并清除加载状态。有自己的数据源时显示错误，数据源不可用时显示“重试”。它所跟随的元素显示自己的错误和“重试”。宿主写入的页面数据（`total`、`has-next`、`count-known`、`current` 或 `page-size` 变化）或 `loading` 设置会清除错误。sf.data 数据源（`data-sf-source` 或 `data-sf-for`）会自行调用它。 |
| `getTopSection()` | 对象或空值 | 返回顶部区域的元素（.sf-pagination-top），若未渲染则返回 null。 |
| `getMainSection()` | 对象或空值 | 返回主区域的元素（.sf-pagination-main），若未渲染则返回 null。 |
| `getBottomSection()` | 对象或空值 | 返回底部区域的元素（.sf-pagination-bottom），若未渲染则返回 null。 |
| `setPageSize(size: number\|string)` | 对象 | 设置大于零的每页数量，将当前页保持在新的页数范围内，并触发 sf-pagination-size-change。非正数、非数值或与当前值相同的输入将被忽略。 |
| `setAction(action: string)` | 对象 | 按值选择批量操作（空值清除选择）。与当前值不同时触发 sf-pagination-action-change。 |
| `setActionForAll(value: boolean)` | 对象 | 决定是否将批量操作应用于符合筛选条件的所有记录，并触发 sf-pagination-action-for-all-change。启用时若总数未知，还会请求统计（sf-pagination-count，reason为action-for-all）。 |
| `setState(nextState: object)` | 对象 | 将各键转换为 kebab-case 后写为属性。false、null、undefined 或空字符串移除属性，true 设置空属性，其他值转换为字符串。 |
| `onPageChange(handler: function, options?: object\|boolean)` | 对象 | 注册 sf-pagination-change 处理器，以 (current, detail, event) 调用。传入值不是函数时将被忽略。 |
| `onShowMore(handler: function, options?: object\|boolean)` | 对象 | 注册 sf-pagination-load-more 处理器，以 (detail, event) 调用。传入值不是函数时将被忽略。 |

### 事件

事件在元素本身触发并冒泡，名称中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-pagination-retry` | 空对象 | 分页自身数据源错误中的“重试”（`load-failed error`；词表 §5，`retry`）：分页显示加载标志，宿主重复同一请求（sf.data 数据源会自行完成）。取消该事件会保留错误。跟随其他元素（`data-sf-for`）的分页将错误及其“重试”交给该元素，不发送任何内容。 |
| `sf-pagination-change` | `{ previous: number, current: number, total: number, pageCount: number\|null, pageSize: number }` | — |
| `sf-pagination-count` | `{ reason: "total" \| "last-page" \| "action-for-all", current: number, pageSize: number }` | — |
| `sf-pagination-load-more` | `{ direction: any, current: number, total: number, pageSize: number, pageCount: number\|null, hasNext: boolean }` | — |

### 组件信息

| | |
| :--- | :--- |
| 标签 | `<sf-pagination>`，契约 `smart.pagination`，版本 `1.11.0` |
| 发行版本 | Framework 发行版本 `ui-87018fb0417e` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：后续版本可能调整，目前已在产品中使用。 |
| 脚本加载前 | 在加载代码时，智能组件位置显示为“块”模板（服务器输出 `data-sf-skeleton="block"`）。详情请参见 [代码加载前的盒装结构](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其读作导航，请提供标签或 `aria-label`。支持的键盘操作：`Tab`。 |
| 源码 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/pagination` |
| CSS 类规则 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-pagination` |

## 另请参阅

- [基于 CSS 类的分页器](/zh-hans/components/navigation/pagination/)提供相同布局的静态标记。
- [下拉列表](/zh-hans/smart/navigation/dropdown/)说明了每页数量选择器所用的交互方式。
- 相关做法：[列表底部](/zh-hans/recipes/find/list-bottom/)
