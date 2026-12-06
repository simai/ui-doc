---
title: "视图偏好"
description: "了解组件如何在浏览器和服务器端的用户账户中保存列顺序、列宽、排序和每页记录数等外观偏好。"
---

# 视图偏好

用户对元素**外观**的调整都使用相同的机制保存，包括列顺序、列宽、列的可见性与固定状态、排序、每页记录数以及面板宽度。SIMAI Framework 使用统一存储 `SF.Preferences` 管理这些偏好。没有服务器时，偏好保存在浏览器中。在 Larena 等支持个人设置的站点，偏好还保存在服务器端对应用户的账户中，并在首次渲染前生效，使用户从第一帧就能看到自己设定的列布局。

## 视图偏好的范围

- **视图偏好**包括布局、顺序、尺寸、可见性、排序、密度及折叠状态，由 `SF.Preferences` 保存。
- **数据和带值的筛选条件不属于视图偏好。** 保存的筛选条件集合是可共享的命名视图，另行存储。

## 键和值

视图偏好以 `<组件>/<复印件>` 为键保存，例如 `sf-table/cms.solutions`、`sf-resizer/menu`。实例名是所显示内容的稳定名称，如集合或菜单名，由属性传给组件，例如表格的 `preferences-key` 或[调整宽度](/zh-hans/smart/overlays/resizer/)控件的 `storage-key`。如果没有键，就不保存偏好，因此文档中的示例表格始终使用初始布局。

值是由组件管理的普通 JSON 对象。组件只读取已知字段，遇到不支持的较新格式时不会覆盖。键、格式版本和值的字段在清单的 `persistence.view_preference` 中声明，详见[组件目录与清单](/zh-hans/guide/smart-components/folder/)和[值的字段](#值的字段)。`sf-table/<复印件>` 存储的表格值由表格和数据视图分别写入的字段组成。在组合组件中，带有 `"persist": "local"` 标志的键保存用户偏好，详见[历史记录与保存](/zh-hans/guide/smart-components/assemblies/#历史记录与保存)。

## 值的字段

本节根据 `ui-22467e65a6a9` 和各软件包发行版的清单生成，随发行版同步更新。字段由 `persistence.view_preference` 声明。

### `<sf-resizer>`

键为 `sf-resizer/<storage-key>`，格式版本为 `v: 1`。“用于首次渲染”列中的“是”表示服务器可以将该字段写入页面的 `data-sf-preferences` 数据块。

| 字段 | 类型 | 写着 | 为了第一次 — | 那是什么？ |
|:---|:---|:---|:---|:---|
| `width` | `integer` | `sf-resizer` | 是 | 用户拖动后面板的宽度，以 CSS 像素为单位。应用时由 `min` 和 `max` 限定范围。 |
| `folded` | `boolean` | `sf-resizer` | 无 | 面板翻了 (`collapsible` ); `width` ：的宽度，它将回归. |

### `<sf-view-table>`

键为 `sf-table/<preferences-key>`；该视图各元素共享的键为 `sf-table/*`；格式版本为 `v: 1`。“用于首次渲染”列中的“是”表示服务器可以将该字段写入页面的 `data-sf-preferences` 数据块。

| 字段 | 类型 | 写着 | 为了第一次 — | 那是什么？ |
|:---|:---|:---|:---|:---|
| `columnSettings` | `object` | `sf-view-table` | 是 | 按列键保存用户的列布局：`visible`（布尔值）、`width`（CSS 长度）、`order`（数值）和 `pinned`（`start` 或 `end`）。用户布局叠加在应用的列设置之上，未包含在偏好中的列仍使用应用设置。 |
| `widths` | `object` | `sf-view-table` | 是 | 按列键保存用户拖动设置的列宽，格式为 `"<N>px"`。如果表格有 `remember-widths`，即使没有 `preferences-key` 也会保存，此时使用表格自己的键。 |
| `view` | `object` | `sf-view-table` | 是 | 表格外观包括密度（`normal` 或 `compact`，作用于整个列表；1.30.0 之前保存的 `spacious` 按 `normal` 读取）、条纹、分隔线、`singleLine` 和 `stickyHead`。在 `sf-table/*` 下保存的是用户对所有表格的通用偏好，具体表格自身的键可以覆盖它。 |
| `sort` | `array` | `sf-view` | 是 | 用户选择的排序：`[{key, direction}]`。包含该表格的数据视图负责读写，因此首次请求就按用户的顺序获取数据。 |
| `pageSize` | `integer` | `sf-view` | 是 | 用户选择的每页记录数。数据视图负责读写，因此首次请求就使用这个数量。 |

## 存储位置

| 哪里 | 什么时候 | 方式 |
|:---|:---|:---|
| 浏览器 | 始终 | `localStorage` ,键`sf-pref:<键>`;这也是第一次：换的缓存 |
| 服务器，用户 | 当页面连接到宿主存储器时 | `SF.Preferences.useHost(adapter)`; 托管值比浏览器值更重要 |

浏览器内的副本属于浏览器，同一浏览器中登录站点的其他用户也可能读到。因此，在支持个人设置的站点上，服务器应将页面读取的所有键嵌入页面；对于当前用户未设置的键，显式提供 `null`，详见[连接宿主存储](#连接宿主存储)。否则用户可能看到前一位用户的视图，也可能在其他设备上重置后仍看到浏览器中的旧布局。

浏览器副本立即写入，服务器写入按键延迟 400 毫秒；离开页面时会立即发送全部待写入的更改。如果用户在另一个选项卡中调整视图，组件也会收到新值。

组件不会直接访问 `localStorage`，SIMAI Framework 的契约检查会验证这一点。

## 连接宿主存储

`core.js` 执行完毕后即可使用 `SF.Preferences`。应紧接着用内联脚本连接宿主存储，使其早于加载器加载智能元素：

```js
SF.Preferences.useHost({
  save: (key, value) => fetch(`/admin/preferences/${encodeURIComponent(key)}`, {
    method: 'PUT', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(value), keepalive: true,
  }),
  remove: (key) => fetch(`/admin/preferences/${encodeURIComponent(key)}`, {method: 'DELETE', keepalive: true}),
  load: (keys) => fetch(`/admin/preferences?keys=${keys.map(encodeURIComponent).join(',')}`).then((r) => r.json()),
});
```

`save` 必填，`remove` 和 `load` 可选。`load(keys)` 接收键数组，返回一个兑现为 `{键: 值}` 对象的 Promise。示例中将键逐个通过 `encodeURIComponent` 编码，再用逗号连接并放入地址。宿主应对用户未设置的键返回 `null`；响应中完全省略的键会继续使用浏览器副本。离开页面时，延迟写入由 `pagehide` 处理器发出，因此需要 `keepalive: true`，防止浏览器中止请求。

`save` 只接收键和值，不包含修订号，因此最后一次写入生效。如果 `save` 或 `remove` 返回的 Promise 被拒绝，`SF.Preferences` 会在控制台发出警告，但不会重试。若多设备写入不能容忍变更丢失，适配器需要自行处理冲突：保存服务器随值返回的修订号，写入时一并发送（如放在 `If-Match` 请求头中）；若服务器拒绝，读取最新值、合并更改后重新写入。

为了让用户在新设备上第一次打开页面时就看到自己的布局，服务器应直接将用户的值嵌入页面，以便在首次渲染前读取：

```html
<script type="application/json" data-sf-preferences>
  {"sf-table/cms.solutions": {"v": 1, "sort": [{"key": "updated", "direction": "desc"}], "pageSize": 50,
   "columnSettings": {"code": {"order": 10, "visible": true, "pinned": false, "width": "120px"}}},
   "sf-tabs/vm-record": null}
</script>
```

服务器应在数据块中包含页面读取的每个键。即便用户没有该值，也要像上面的 `sf-tabs/vm-record` 一样明确提供 `null`：`null` 会清除浏览器副本。否则可能会显示此前在同一浏览器登录的其他用户的视图，或者显示已在另一设备重置的旧布局。

数据块可以位于页面上组件加载前的任何位置。初次读取视图偏好时会解析一次。

页面代码可以通过 `SF.Preferences.preload(values)` 达到同样的效果。与浏览器副本不同的值会替换副本，相关组件会收到新值。表格将新布局叠加到宿主提供的列上；未出现在新布局中的列恢复使用宿主设置。

## 读取与写入

| 函数 | 作用 |
|:---|:---|
| `read(key)` | 立即读取指定键的值，无需等待。如果宿主提供了值则使用宿主值，否则读取浏览器副本。 |
| `readMerged(...keys)` | 将多个键从通用到具体按字段合并：`sf-table/*`（用户对所有表格的通用偏好）作为 `sf-table/<复印件>` 的基础。 |
| `write(key, value)` | 写入视图。如果新值与现有值相同，不写入，也不发送给宿主。 |
| `remove(key)` | — 删除：从浏览器和服务器中删除 |
| `subscribe(key, fn)` | 订阅值的变化，包括其他选项卡、宿主提供的新值，以及本页执行 `remove(key)` 后的通知（值为 `null`）。返回用于取消订阅的函数。 |
| `load(keys)` | 向宿主请求尚未提供的键，适用于稍后才出现在页面上的组件。 |
| `flush()` | 立即发送延迟写入。同步触发，无返回值。 |

## 表格布局：用户偏好与端口层

`<sf-view>` 的列布局保存在两个位置，职责不同：

- **视图偏好** `sf-table/<preferences-key>` 是上表所述的值。首次请求之前就会读取，因此请求中包含用户的排序和每页记录数，首帧中的数据列也使用用户布局。排序和每页记录数只存储在此处。
- **端口的个人层**是应用响应中的 `data.column_settings.layers.personal`。用户调整列时，数据视图向应用发送 `settings.save_personal` 意图，并附带该层的修订号；应用在验证修订号后保存布局。

调整列时会同时写入两个位置。界面以应用返回的列（`data.columns`，包含顺序、宽度和可见性）为基础，再叠加视图偏好。数据视图不会自行将端口层应用于表格，只使用其修订号进行写入。

应用若要让不同设备上的用户看到相同布局，可选择以下一种做法：接入宿主存储并在 `data-sf-preferences` 数据块中提供值，或生成 `data.columns` 时考虑个人层。查询响应须返回带修订号的个人层，或至少返回包含修订号的 `target`。没有修订号就不会发送列布局的写入请求，详见[数据视图中的列模板与设置](/zh-hans/sets/view/table/#预设和列设置)。

## 作用层级

视图按以下层级合成；逐字段比较时，后一个层级优先：

1. 组件默认值；
2. 宿主在数据中为实例提供的默认值。对数据视图而言，这包括 `data.columns` 中声明的列顺序、宽度和可见性；
3. 用户针对所有表格的通用偏好，包括密度、条纹和文本换行（`sf-table/*`）；
4. 这种标本的人类 (`sf-table/<复印件>` ).

## 重置

保存视图的组件在设置区域提供“重置视图”。在表格设置中点击“重置”只移除列布局（`columnSettings` 和 `widths`），保留排序、每页记录数和 `view`。在 `<sf-view>` 中，还会使用个人端口层的修订号写入空布局 `{}`。双击拖动手柄可重置面板宽度。

页面代码调用 `SF.Preferences.remove(key)` 会从浏览器和宿主中删除整个值，已打开的表格立即恢复应用提供的列。`remove()` 不改变当前数据视图的排序和每页记录数，它们在重新加载后才恢复默认值。因此，页面上的“重置表格视图”按钮应执行三个步骤：

```js
SF.Preferences.remove('sf-table/cms.solutions');
view.resetColumnSettings();
view.changeQuery({sort: [], per_page: 25, page: 1});
```

## 已支持保存视图的组件

- [调整宽度](/zh-hans/smart/overlays/resizer/)在 `sf-resizer/<storage-key>` 下保存面板宽度。
- [数据视图](/zh-hans/sets/view/table/)在 `sf-table/<preferences-key>` 下保存表格布局、排序和每页记录数。
- Larena 的[管理菜单](/zh-hans/sets/admin/admin-menu/)在 `sf-admin-menu/main` 下保存折叠状态和已打开分区；端口导航列的宽度由对应手柄分别保存在 `sf-resizer/admin-nav-first` 和 `sf-resizer/admin-nav-second`。

带有 `configurable` 的[选项卡](/zh-hans/smart/navigation/tabs/)不自行保存视图。组件通过 `sf-tabs-settings-change` 事件报告顺序和隐藏的选项卡，应用自行保存（可使用 `SF.Preferences.write('sf-tabs/<键>', {v: 1, order, hidden})`），并通过 `setSettings()` 恢复。`v` 是值的格式版本，作用与表格和面板中的版本相同。

## 另请参阅

- [组合组件](/zh-hans/guide/smart-components/assemblies/#历史记录与保存)介绍组合组件数据键上的 `persist` 标志。
- [服务器数据](/zh-hans/guide/smart-components/data/)区分来自应用的数据和来自视图偏好的数据。
- [组件交互规则](/zh-hans/guide/standards/interaction-rules/)说明用户的共享状态只能通过 `SF.Preferences` 访问。
