---
title: "数据视图容器"
description: "view 组件集中的 sf-view 通过数据端口连接应用，支持搜索、筛选、排序和分页，可用表格、看板、卡片或日历展示记录。"
---

# 数据视图容器

`<sf-view>` 将列表与应用连接起来。用户搜索、筛选、排序、翻页或执行操作时，组件向应用发送相应的意图，例如 `query.change`。网络请求与记录存储均由应用负责。组件将返回的数据交给表格、看板、卡片或日历，并更新分页控件。

**所属组件集：`view`。** 该组件随 [SIMAI View](/zh-hans/sets/view/) 单独发行，源代码位于 `simai/ui-view`，npm 包名为 `@simai-studio/view`，采用 [Pro 许可证](/zh-hans/sets/licence/)。本页以表格为例。其他展示方式分别见[看板](/zh-hans/sets/view/board/)、[卡片](/zh-hans/sets/view/cards/)和[日历](/zh-hans/sets/view/calendar/)。本次发行包含的组件版本见[组件集发行信息](/zh-hans/sets/view/#组件集发行信息)。

## 示例

示例用几行 JavaScript 和一个项目数组模拟应用。点击表格上方的按钮，可以查看应用返回数据、拒绝访问或遇到服务器错误时的界面。

:::example {id="smart-components/table/application" label="将数据视图连接到应用"}
:::

## 标记

```html
<sf-view aria-label="订单" preferences-key="shop.orders">
  <sf-view-table slot="content" aria-label="订单" layout="auto"></sf-view-table>
  <sf-pagination slot="pagination" page-sizes="10,20,50,100"></sf-pagination>
</sf-view>
```

`toolbar`、`content` 和 `pagination` 插槽均为可选项，每个插槽都有内置的默认内容。

## 展示方式

用 `layout` 属性选择记录的展示方式：

| `layout` | 展示方式 | 文档 |
|:---|:---|:---|
| `auto`、`table`、`list` | 使用 `<sf-view-table>`。`auto` 在空间充足时显示表格，在窄屏上显示列表 | [表格](/zh-hans/sets/view/table/) |
| `board` | 使用看板 `<sf-view-board>`，按一个字段的值将记录分列 | [看板](/zh-hans/sets/view/board/) |
| `cards` | 使用卡片网格 `<sf-view-cards>` | [卡片](/zh-hans/sets/view/cards/) |
| `calendar` | 使用日历 `<sf-view-calendar>` | [日历](/zh-hans/sets/view/calendar/) |

默认值为 `layout="auto"`。遇到未知值时，组件在控制台警告一次，然后显示表格。调用 `switchLayout(kind)` 可以在不重新加载页面的情况下切换展示方式。已勾选的记录和旁边打开的记录详情都会保留。

每种视图都通过 `query.change` 向应用请求所需范围的记录：表格请求一页，看板请求各列，卡片视图请求一批记录，日历请求可见日期范围内的记录。应用在响应的 `view_config.layouts.<展示方式>` 中返回对应配置。

## 数据端口

自定义元素完成定义后，应用可以连接适配器：

```js
const view = document.querySelector('sf-view');
await customElements.whenDefined('sf-view');
view.setHostPort({
  version: '1.1.0',
  capabilities: ['saved-views', 'row-actions'],
  raise(intent, payload, {signal}) {
    return appDataViewPort.raise(intent, payload, {signal});
  },
});
```

`raise` 可以直接返回结果，也可以返回 Promise。结果为 `applied`、`conflict`、`refused` 或 `unavailable`。写入之前，应用应验证权限、允许的字段和操作，以及记录的修订版本。仅凭按钮可见或浏览器传回的记录数无法完成这些验证。

对于 `query.change`，组件发送 `sequence` 和当前查询。`applied` 响应包含 `records`、`columns`、`total` 和 `echo`，每条记录包含 `id`、`revision` 和 `actions`。只有与最新 `sequence` 对应的响应才会更新界面。如果记录总数为估算值，应用还应返回 `total_exact: false`。此时视图显示“~N”，在对筛选结果执行操作前通过 `query.count` 请求准确数量。

可以通过 `data-state` 属性读取 `loading`、`populated`、`empty` 和 `error` 状态，也可以监听 `sf-view-state` 事件。发生错误时，视图保留已有行，`sf-view-answer` 会说明拒绝或冲突的原因。关于意图、响应、视图和个人设置，详见[表格的宿主端口](/zh-hans/sets/view/table/#宿主端口)。

## 无障碍

`aria-label` 为视图区域命名，默认名称为“数据视图”。表格网格通过 `aria-rowcount` 提供记录总数。从第二页起，行上的 `aria-rowindex` 表示该记录在整个列表中的位置。关闭旁侧的记录详情后，焦点会返回相应行。看板、卡片和日历各自的页面介绍了对应的键盘操作。

## 相关页面

- [表格](/zh-hans/sets/view/table/)介绍列、行、操作，以及 `<sf-view>` 和 `<sf-view-table>` 的 API。
- [记录详情](/zh-hans/sets/view/properties/)介绍如何查看和编辑单条记录。
- [加载组件集](/zh-hans/sets/connect/)介绍 `data-sf-sets="view"` 的用法。
