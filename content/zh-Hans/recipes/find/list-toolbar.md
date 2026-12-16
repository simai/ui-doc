---
title: "列表工具栏"
description: "在长列表上方集中提供搜索、筛选、列设置、已保存视图、表格与列表切换，以及带菜单的“添加”按钮。"
---

# 列表工具栏

通过同一条工具栏，用户可以按名称搜索、设置条件、选择列、恢复已保存的视图、切换表格与列表，以及创建记录。常用的“添加商品”只需点击一次，较少使用的“添加分类”和“从文件导入”放在同一按钮的菜单中。

## 示例

试着搜索“普洱”，打开筛选或列设置，或通过“全部商品”按钮选择已保存的视图。使用示例上方的开关可查看工具栏和表格在不同状态下的表现。

:::example {id="recipes/list-toolbar/overview" label="商品" preview=sandbox log="sf-button-select sf-settings-change sf-settings-reset sf-view-table-apply" log_console=true log_open=false}
:::

表格使用 Pro 组件集的[数据视图](/zh-hans/sets/view/table/)。设置 `toolbar="false"` 关闭内置工具栏，由页面在表格上方组合所需控件。

## 适用场景

| 场景 | 方案 |
| :--- | :--- |
| 记录超过一屏，用户需要查找 | 提供搜索和筛选 |
| 用户经常返回同一组筛选结果 | 在筛选和列设置后放置已保存视图的菜单按钮 |
| 可创建两三类记录，其中一类最常用 | 提供带菜单的“添加…”按钮 |
| 不超过二十条记录 | 只需搜索，可省略筛选和列设置 |
| 搜索整个产品 | 将搜索放在页眉中 |
| 已选中列表行 | 用选择操作栏替换工具栏，参见[选择行与批量操作](/zh-hans/recipes/remove/bulk-actions/) |

## 状态

:::example {id="recipes/list-toolbar/states" label="状态" preview=sandbox}
:::

## 手机布局

手机上仅显示列表。搜索框独占一行，筛选、列设置和“添加”使用图标按钮，相应面板从底部抽屉展开。全屏打开示例并选择手机宽度即可查看。

:::example {id="recipes/list-toolbar/phone" label="手机" preview=sandbox}
:::

## 密度

后台列表使用紧凑密度。为页面根元素设置 `data-sf-density="compact"`，输入框、按钮和工具栏间距会缩小一级。

:::example {id="recipes/list-toolbar/density" label="密度" preview=sandbox}
:::

## 界面文案

- **搜索提示**说明匹配哪些字段，例如“按名称或货号搜索”。
- **主按钮**说明创建什么，例如“添加商品”。菜单内放置“添加分类”和“从文件导入”。
- **已保存视图**使用便于识别的名称，例如“我的草稿”“缺货”。
- **无搜索结果**时说明原因和下一步操作，例如“未找到结果，请移除筛选条件”。

## 组件与配置

| 部分 | 组件 | 设置 |
| :--- | :--- | :--- |
| 搜索：填充式输入框 | [文本输入框](/zh-hans/smart/forms/inputs/) | `appearance="filled"` `icon-start="search"` `input-type="search"`, `aria-label` |
| 筛选：“应用（N）”和“重置” | [设置](/zh-hans/smart/navigation/settings/) | 使用 `look="panel"` 和 `apply="button"`，由组件中的按钮打开面板 |
| 列设置：勾选、排序、固定和搜索，修改立即生效 | [设置](/zh-hans/smart/navigation/settings/) | 使用 `look="panel"`、`search` 和 `type: 'fields'` 项 |
| 已保存视图：放在筛选和列设置之后 | [按钮](/zh-hans/smart/actions/buttons/) | 设置 `menu`，用 `text` 显示当前视图名称，最后一项为“另存为视图…” |
| 表格或列表 | [分段控件](/zh-hans/smart/actions/segmented/) | 切换表格的 `layout`，将选择保存到视图 |
| 带菜单的“添加商品” | [按钮](/zh-hans/smart/actions/buttons/) | 使用 `split`，将不常用的操作放入 `menu` |
| 表格 | [数据视图](/zh-hans/sets/view/table/) | `toolbar="false"`, `quick-actions`, `row-actions-visible="hover"` |
| 间距 | 页面 | 组内按钮间距为 8（`gap-1/3`），组间距为 16（`gap-1`） |

## 无障碍

- 搜索框的无障碍名称为“搜索商品”。播报搜索结果，例如“找到 12 件商品”。
- 带菜单的“添加商品”按钮有两个 Tab 停靠点，分别对应主操作和菜单箭头。箭头应表明它用于打开菜单。
- 视图切换器是一组互斥选项，可用左右方向键切换。
- 用按钮打开面板，按 Esc 关闭并将焦点移回按钮。
- 键盘顺序为搜索 → 筛选 → 列设置 → 已保存视图 → 列表视图 →“添加”→ 菜单箭头 → 表格。

## 设计要点

- **工具栏只保留一个主按钮。** 其他按钮使用描边样式，较少使用的创建操作放入主按钮菜单。
- **显示视图名称。** 按钮显示当前视图的具体名称，而非笼统的“视图”。
- **组内间距为 8，组间距为 16。** 搜索、列表设置和创建操作分别组成三组。

## 可复制给 AI 的示例

```html
<!-- SIMAI Framework「列表工具栏」配方，发行版 ui-1ed6b6c9a040。
规则：
1. 顺序：搜索（sf-input appearance="filled" icon-start="search"）→ 筛选（sf-settings look="panel" apply="button"）→ 列设置（sf-settings look="panel" search，类型 fields）→ 已保存视图（sf-button 加 menu，文字为当前视图名称）→ 列表视图（sf-segmented）→ “添加…”（sf-button split 加 menu）。
2. 组内间距使用 gap-1/3（8），组间距使用 gap-1（16），创建按钮靠末端对齐。
3. 筛选生效时显示“筛选 · N”和“重置”。
4. Pro 表格使用 sf-view-table toolbar="false" 关闭内置工具栏，由页面组装工具栏。
5. 手机上只显示列表；筛选、列设置和“添加”使用图标按钮，相关面板从底部展开。 -->
<div class="flex flex-wrap items-cross-center gap-1">
  <div class="grow min-w-0 max-w-g6"><sf-input appearance="filled" icon-start="search" input-type="search" placeholder="按名称或货号搜索" aria-label="搜索商品"></sf-input></div>
  <div class="flex flex-wrap gap-1/3">
    <sf-settings look="panel" apply="button" label="筛选"><sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" text="筛选"></sf-button></sf-settings>
    <sf-settings look="panel" search label="列与列表视图"><sf-button-icon icon="view_column" appearance="outline" scheme="on-surface" aria-label="列与列表视图"></sf-button-icon></sf-settings>
    <sf-button appearance="outline" scheme="on-surface" icon-end="arrow_drop_down" text="全部商品"
      menu='[{"id":"all","text":"全部商品"},{"id":"drafts","text":"我的草稿"},{"kind":"separator"},{"id":"save","text":"另存为视图…"}]'></sf-button>
  </div>
  <div class="flex flex-wrap gap-1/3 m-inline-start-auto">
    <sf-segmented aria-label="列表视图" value="table" items='[{"value":"table","label":"表格"},{"value":"list","label":"列表"}]'></sf-segmented>
    <sf-button text="添加商品" icon-start="add" split
      menu='[{"id":"section","text":"添加分类"},{"id":"import","text":"从文件导入"}]'></sf-button>
  </div>
</div>
<sf-view-table toolbar="false" layout="table" quick-actions="edit,view,delete"></sf-view-table>
```

## 应用实例

- Larena 后台的商品、新闻和页面列表。
- SIMAI Pro 表格。

## 注意事项

即使表格使用常规密度，行操作菜单仍使用紧凑密度。数据视图的内置工具栏自带搜索和设置，本配方将其关闭，以便由页面决定工具栏的外观和顺序。

## 另请参阅

- [选择行与批量操作](/zh-hans/recipes/remove/bulk-actions/)
- [记录列表](/zh-hans/recipes/find/resource-list/)、[抽屉筛选器](/zh-hans/recipes/find/filter-drawer/)
- [设置](/zh-hans/smart/navigation/settings/)、[数据视图](/zh-hans/sets/view/table/)
