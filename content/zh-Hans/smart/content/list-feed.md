---
title: "信息流"
description: "可滚动的记录列，最新记录位于底部，适合阅读对话、评论、活动历史和日志。"
---

# 信息流

:badge[sf-list-feed]{value=1.6.0 variant=outline scheme=on-surface size=1/2}

信息流是一个可滚动的记录列，最新记录在底部，适合对话、任务评论、操作历史、日志或任务进度。组件会保持阅读位置，从上方插入历史记录不会移动正在阅读的内容。只有读者已经位于底部或新记录由读者本人创建时，才会随新记录滚动到底部。

如需打开、重命名条目或执行行操作，请使用[列表](/zh-hans/smart/content/list/)。信息流不负责加载或处理业务数据，通过事件发出请求，由宿主决定记录的含义和外观。

## 示例

:::example {id="smart-components/list-feed/overview" label="评论" preview=sandbox log="sf-list-feed-load-more sf-list-feed-completed sf-list-feed-failed sf-list-feed-cancelled" log_console=true log_open=false}
:::

## 标记

在标记中放置带有无障碍名称的元素，容器为信息流提供高度。信息流占满容器高度并在内部滚动：

```html
<div style="display: flex; flex-direction: column; block-size: 32rem">
  <sf-list-feed label="评论">
    <div slot="empty">暂无评论</div>
  </sf-list-feed>
</div>
```

```js
const feed = document.querySelector('sf-list-feed');
feed.setItems({items: await api.comments(taskId), options: {hasMore: true}});
```

每条记录都是普通数据。信息流读取 `id`（必需的稳定键）、`author`、`own`、`growing`、`revision`、`wait`（`delayed`、`stopped`、`network`、`none`）和 `error`（`{reason, message}`），默认渲染和播报还使用 `author-name` 与 `text`。其他字段供宿主的渲染函数使用。

槽位 `empty` 在无记录时显示代替列。

## 状态

### 空状态

暂无记录时，列位置显示为占位槽 `empty`。

:::example {id="smart-components/list-feed/state-empty" label="空状态"}
:::

### 正在输入

流式响应分段到达。对方仍在写入时，记录设置 `growing: true`，每次收到片段都调用 `upsert()` 传入更长的文本。增长中的记录带有 `aria-busy`，不会被播报。

:::example {id="smart-components/list-feed/state-growing" label="正在输入"}
:::

## 行为

### 来自数据源的数据

`data-sf-source` • `data-sf-fields`

带 `data-sf-source` 属性时，信息流会自行读取服务器上的数据源。第一页加载期间，代替空状态显示带加载指示器的一行“正在加载记录”。读取失败时显示“无法加载记录”及“重试”（事件 `sf-list-feed-retry`）、“无访问权限”或服务器返回的文字；响应中没有记录时显示普通的空状态。没有数据源时，可通过 `loading` 设置和 `loadFailed()` 方法实现相同效果。详见[页面数据](/zh-hans/guide/smart-components/data/#页面数据-data-sf-source)。

```html
<sf-list-feed label="订单历史" data-sf-source="order-events" data-sf-endpoint="/data"></sf-list-feed>
```

### 更早的记录

设置 `has-more` 时，顶部显示“显示之前的记录”按钮。滚动至顶部会请求一次历史记录，发出 `sf-list-feed-load-more`，详情为 `{direction: 'before', before}`，其中 `before` 是当前首条记录的 `id`。通过 `prependItems({items, options: {hasMore}})` 传入响应，记录从顶部添加，阅读位置保持不变。加载失败时调用 `earlierFailed()`，恢复按钮可用状态。

```js
feed.addEventListener('sf-list-feed-load-more', async (event) => {
  const page = await api.comments(taskId, {before: event.detail.before});
  feed.prependItems({items: page.items, options: {hasMore: page.hasMore}});
});
```

### 新增与更新的记录

`upsert({item})` 将记录追加到末尾，或在原处更新已有记录。更新时保留原记录元素，因此记录变长不会使其中的按钮失去焦点。`upsert({item: saved, options: {replaces: localKey}})` 用服务器的响应替换带本地键的记录，并保留其位置。`changes` 决定如何比较具有相同 `id` 的两条记录：使用 `content`（默认比较字段和 `view`），或使用 `revision`（宿主每次修改时递增版本）。

“跳至最新记录”按钮将视图和焦点移回底部，等效于 `scrollToLatest({options: {instant, focus}})`。`isAtLatest()` 返回信息流末尾当前是否可见。

### 自定义记录渲染

`renderItem(entry, context)` 属性返回节点、字符串（显示为文本）或 `null`。`context` 包括 `view`、`previous`、`next`、`first` 和 `last`（同一作者连续记录的起止）、`own`、`growing`、`index`、`document` 及 `feed`。未提供函数时，信息流在一组记录的第一项前显示作者名，并以纯文本显示内容。若有 HTML，宿主须自行清理和渲染。

:::example {id="smart-components/list-feed/custom-render" label="记录"}
:::

自定义渲染器可使用 `.sf-list-feed__item` 类以及 `--own`、`--first`、`--last`（连续记录）和 `--end`（最后一条记录）修饰符。

### 信息流事件

持续更新的记录会发出以下事件：`sf-list-feed-begun` 表示记录已到达，`sf-list-feed-chunk` 表示记录已更新并重新渲染，最后只发出 `sf-list-feed-completed`、`sf-list-feed-failed`（`{id, reason, message}`）和 `sf-list-feed-cancelled` 中的一种。`cancel(id)` 会立即停止显示增长状态，通知对方停止发送则由宿主负责。

### 方法

每个方法（除 `isAtLatest()` 外）都返回结果：`{outcome: 'applied'}` 或 `{outcome: 'refused', reason}`。

| 方法 | 行为 |
| :--- | :--- |
| `setItems({items, options: {hasMore}})` | 替换流并显示其末尾；对其内容不作任何说明。 |
| `prependItems({items, options: {hasMore}})` | 顶部展示早期内容，不移动可读部分；结束请求。 |
| `upsert({item, view?, options: {replaces?}})` | 在末尾添加或原地重绘。 |
| `setView({id, view})` | 在 `view` 所示的记录中补充内容。 |
| `detach(id)` | 删除一条记录；其信息流结束 `cancelled`. |
| `cancel(id)` | 停止绘制增长的条目。 |
| `redraw(id?)` | 重新绘制一条记录或所有记录。 |
| `requestEarlier()` | 请求早期记录，作为按钮。拒绝 `loading`, `no-more`, `prevented`。 |
| `earlierFailed()` | 主机无法加载：按钮再次被点击。 |
| `scrollToLatest({options: {instant, focus}})` | 跳转至最后一条记录；指定 `focus` 时同时将焦点移到该记录。 |
| `announce(text)` | 通过礼貌播报的动态区域读出一次，最多 240 个字符。 |

## 无障碍

- 可滚动区域占用一个 `Tab` 停靠点，名称来自 `label`（俄语页面默认使用俄语的“信息流”，其他页面使用“Feed”）。
- 内部日志（`role="log"`）关闭了 `aria-live`，更新统一通过一个礼貌播报的动态区域宣布。使用 `live="polite"`（默认）时，他人已完成的记录仅播报一次。`live="off"` 将播报交给宿主，可调用 `announce()`。属性 `announceItem(entry, context)` 指定记录的播报内容。
- 记录获得焦点时，`↑` 和 `↓` 移至相邻记录，`Home` 和 `End` 移至已加载记录的首项和末项。在首项上按 `↑` 可请求更早的记录。记录内部按钮仍自行处理按键。
- 平滑滚动应 `prefers-reduced-motion`。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `changes` | 字符串 | `content` | `content`, `revision` | 如何比较具有相同 `id` 的两条记录。 |
| `has-more` | 是/否 | 否 | — | 有一个早期故事：可以看到“更早”按钮，而达到其顶端则需要请求。 |
| `loading` | 是/否 | 否 | — | 第一页加载中：代替空状态显示 sf-empty-state processing inline、加载指示器和“正在加载记录”（`loading-text`），绝不会显示“暂无记录”。`set-items` 和 `load-failed` 会结束该状态。 |
| `label` | 字符串 | — | — | 可用区域名称；为空时为页面语言的“信息流”。 |
| `live` | 字符串 | `polite` | `polite`, `off` | polite：他人已完成的记录播报一次。off：由应用通过 `announce()` 播报，也可以不播报。 |
| `items` | 对象数组 | `[]` | — | 按显示顺序排列，先显示较早的记录；每条记录都有普通数据，包含 `id`。 |

#### 所有组件的通用属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | `default` | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 行为 |
| :--- | :--- | :--- |
| `setItems(args: object)` | 对象 | 替代整个信息流并显示其末尾。其内容不被宣告。 |
| `prependItems(args: object)` | 对象 | 顶部展示早期历史，无需内容偏移；结束早期历史请求。 |
| `upsert(args: object)` | 对象 | 将记录追加至末尾或在原位置更新。只有实际显示的内容变化时才重新渲染。 |
| `setView(args: object)` | 对象 | 在 `view` 已显示的记录中继续添加。 |
| `detach(args: object\|string)` | 对象 | 移除一条记录；其信息流被标记为已取消。`remove()` 保持为浏览器状态。 |
| `cancel(args: object\|string)` | 对象 | 立即停止绘制增长的记录；信息流以已取消的方式结束。 |
| `redraw(args?: object\|string)` | 对象 | 重新绘制一条记录或所有记录，当渲染函数的自身数据发生更改时。 |
| `requestEarlier()` | 对象 | 请求早期历史，如同按钮与巅峰成就；在请求未完成前——无任何内容。 |
| `earlierFailed()` | 对象 | 应用无法加载早期历史：可以再次点击按钮。 |
| `loadFailed(args: object)` | 对象 | 首次读取失败且没有可显示的内容：代替空状态显示错误，与 sf-search 相同（sf-empty-state）。`error`：数据源不可用，“重试”发送 `retry`；`no-access`：无访问权限；`refused`：宿主的文字（`text`），没有可点击的按钮。下一次 `set-items` 会清除错误。sf.data 数据源（`data-sf-source`）会自行调用它。 |
| `scrollToLatest(args?: object)` | 对象 | 滚动到最新记录；当 `focus` 获得焦点时，焦点转移到它上面。 |
| `announce(args: object\|string)` | 对象 | 一次通过信息流的礼貌性区域（截断至240个字符）。 |
| `isAtLatest()` | 是/否 | 信息流的末尾是否可见。 |

### 事件

事件由元素自身发出并冒泡，事件名中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-list-feed-load-more` | `{ direction?: any, before: any }` | 请求了更早的历史：`{direction: before, before}`。 取消事件——即同 `earlierFailed()`。 |
| `sf-list-feed-retry` | 空对象 | 错误中的“重试”（`load-failed error`；词表 §5，`retry`）：组件显示加载标志，宿主重复同一请求（sf.data 数据源会自行完成）。取消该事件会保留错误。 |
| `sf-list-feed-begun` | `{ id: any }` | 出现了增长的记录。 |
| `sf-list-feed-chunk` | `{ id: any, revision?: string }` | 增长记录已更新并重新渲染。 |
| `sf-list-feed-completed` | `{ id: any }` | 消息已停止完整增长。 |
| `sf-list-feed-failed` | `{ id: any, reason: string, message: string }` | 消息停止增长并出现错误：`{id, reason, message}`. |
| `sf-list-feed-cancelled` | `{ id: any }` | 信息流已暂停：`cancel`，已取消的等待，或已删除的记录或带子替换。 |

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-list-feed>`，契约 `smart.list-feed`，版本 `1.6.0` |
| 发行版本 | Framework 版本 `ui-87018fb0417e` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 实验性。需要通过端口连接宿主应用，后续发行版可能会发生变化。 |
| 代码加载前 | 没有占位元素。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其识别为页面区域。名称由组件设置。可用按键为 `Tab`、`Enter`、`空格`、`↑`、`↓`、`Home`、`End`。 |
| 源文件 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/list-feed` |
| 类名规则 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-list-feed` |

## 另请参阅

- [列表](/zh-hans/smart/content/list/) — 支持对条目执行操作的列表。
- [阅读位置](/zh-hans/guide/functions/screen/reading-position/) — 信息流使用的 `SF.readingPosition` 规则。
- 相关方案：[邮件和会话列表](/zh-hans/recipes/find/mail-chat-list/)
