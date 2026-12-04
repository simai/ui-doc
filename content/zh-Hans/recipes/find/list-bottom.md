---
title: "列表底栏"
description: "在列表底部显示总数和当前位置，选择每页条数，并通过页码、输入框、“下一页”或“加载更多”继续浏览。"
---

# 列表底栏

列表底栏显示记录总数、当前位置和翻页方式。后台适合输入页码，目录适合页码链接，信息流适合“加载更多”。

## 示例

示例展示商城后台订单。用箭头翻页或直接输入页码。“每页 20”可更改每页条数，并返回第一页。切换列表上方的类型，可比较目录和信息流的底栏。

:::example {id="recipes/list-bottom/overview" label="订单" preview=sandbox log="sf-pagination-change sf-pagination-load-more sf-button-select change" log_console=true log_open=false}
:::

## 适用场景

| 列表 | 底栏 |
| :--- | :--- |
| 已知记录总数的后台表格或列表 | 在一行中显示“41–60，共 240 条 · 每页 20 ▾ · ‹ [3] / 12 ›”，使用 `field` |
| 目录或站内搜索 | 使用 `numbers` 页码链接。服务器提供的 `?page=` 链接在禁用脚本时仍可用。最多显示七个位置，手机上为五个 |
| 总页数未知 | 显示“上一页／下一页”，使用 `arrows`、`count-known="false"` 和 `has-next` |
| 服务器按游标返回页面，没有末页 | 显示“回到开头 · 下一页”，使用 `cursor` |
| 信息流、邮件或评论 | 使用 `more` 单独显示“加载更多”，与翻页箭头分开 |
| 记录卡片或文章 | 使用[相邻文档导航](/zh-hans/smart/navigation/pager/)显示“‹ 第 3 条，共 240 条 ›”或“上一篇／下一篇” |

## 状态

:::example {id="recipes/list-bottom/states" label="底栏状态" preview=sandbox}
:::

## 手机布局

以手机宽度打开示例。后台底栏分成两行：上方显示“1–20，共 340 条”和“每页 20”，下方居中显示分页控件。目录的页码缩减至五个位置，“加载更多”居中显示。

:::example {id="recipes/list-bottom/phone" label="手机上的列表底栏" preview=sandbox}
:::

## 密度

后台使用紧凑密度，按钮和输入框使用 1/2 尺寸，并缩小按钮间距。网站则使用常规尺寸。

:::example {id="recipes/list-bottom/density" label="常规与紧凑密度" preview=sandbox}
:::

## 界面文案

- 用一行显示范围，例如“41–60，共 240 条”，无需再加“总计”。
- 用波浪号标记估算值，例如“~12,000”。通过“显示精确数量”按钮获取确切数值。
- 每页条数显示为“每页 20”，菜单中提供“每页 10、每页 20、每页 50、每页 100”。
- 加载失败时，说明缺少什么，例如“另外 20 封邮件加载失败”，并提供“重试”按钮。

## 组件与配置

| 部分 | 组件 | 设置 |
| :--- | :--- | :--- |
| 范围 | 页面文本 | 使用次要文字颜色和等宽数字显示“41–60，共 240 条” |
| 每页条数 | [按钮](/zh-hans/smart/actions/buttons/) | 使用 `appearance="ghost"`、`scheme="on-surface"` 和 `menu`。通过 `sf-button-select` 处理选择，返回第一页 |
| 翻页 | [分页](/zh-hans/smart/navigation/pagination/) | 按列表类型选择 `appearance`，设置 `total`、`page-size` 和 `current`。显式指定 `appearance` 时，分页组件只显示翻页控件，范围和每页条数由旁边的元素显示 |
| 加载更多 | [分页](/zh-hans/smart/navigation/pagination/) | 使用 `appearance="more"`，加载期间设置 `show-more-busy`，监听 `sf-pagination-load-more` |
| 空状态 | [空状态](/zh-hans/smart/feedback/empty-state/) | 使用 `kind="nothing-found"` 并隐藏底栏 |
| 手机上的排布 | 页面样式 | 将分页控件单独放在一行并居中，设置 `flex-basis: 100%` |

## 无障碍

键盘操作顺序如下。

1. 浏览完最后一行后，焦点移至“每页 20”。按 Enter 打开菜单，用方向键和 Enter 选择，然后依次访问“首页”“上一页”、页码框、“下一页”和“末页”。
2. 在页码框输入数字并按 Enter。若页码无效，输入框恢复为当前页码。
3. 翻页后，焦点停在原按钮上。点击“加载更多”后，焦点移至第一条新记录。

| 元素 | 读屏软件播报的内容 | 来源 |
| :--- | :--- | :--- |
| 翻页 | 名为“订单分页”的导航区域 | `aria-label` |
| 页码 | “第 5 页，当前页” | 分页组件 |
| 禁用的“上一页” | “上一页，不可用” | 分页组件 |
| 每页条数 | “每页 20，菜单” | 带 `menu` 的按钮 |

## 设计要点

:::example {id="recipes/list-bottom/do-dont" label="设计要点" preview=sandbox}
:::

- **禁用边界按钮并保留其位置。** 分页栏的宽度保持不变，手指不会误触旁边的按钮。
- **空列表不显示底栏。** 用空状态提示说明下一步操作，避免显示“0 / 0”和禁用的箭头。
- **目录页码应使用链接。** 搜索引擎和禁用脚本的用户都可以通过 `?page=` 翻页。

## 可复制给 AI 的示例

```html
<!-- SIMAI Framework「列表底栏」配方，发行版 ui-1ed6b6c9a040。
规则：
1. 根据列表选择翻页方式：后台用 sf-pagination appearance="field"；目录用 "numbers" 和服务器提供的 ?page= 链接；页数未知用 "arrows"（count-known="false"、has-next）；游标用 "cursor"；信息流单独居中显示 "more"。
2. 后台在一行显示次要色的“41–60，共 240 条”、带 menu 的 sf-button“每页 20”（appearance="ghost" scheme="on-surface"）和靠右的 sf-pagination。指定 appearance 后，分页组件只负责翻页。间距为 gap-1/3。
3. 手机上使用两行，上方显示范围和每页条数，下方居中显示分页（flex-basis: 100%）。
4. 更改每页条数后返回第一页。在首页或末页禁用对应箭头，并保留按钮。
5. 空列表显示 sf-empty-state，隐藏底栏。追加加载时设置 show-more-busy；失败时说明原因并提供“重试”。
6. 后台使用紧凑密度 data-sf-density="compact"，控件设置 size="1/2"。 -->
<div class="list-foot" data-sf-density="compact">
  <span class="list-range">41–60，共 240 条</span>
  <sf-button class="list-size" size="1/2" appearance="ghost" scheme="on-surface" text="每页 20" icon-end="expand_more" menu='[{"id":"20","text":"每页 20"},{"id":"50","text":"每页 50"},{"id":"100","text":"每页 100"}]'></sf-button>
  <div class="list-nav"><sf-pagination appearance="field" size="1/2" total="240" page-size="20" current="3" aria-label="订单分页"></sf-pagination></div>
</div>
<style>
.list-foot { display: flex; flex-wrap: wrap; align-items: center; gap: var(--sf-space-1\/3); }
.list-range { color: var(--sf-on-surface-variant); font-variant-numeric: tabular-nums; white-space: nowrap; }
.list-nav { margin-inline-start: auto; }
@media (max-width: 37.5rem) {
  .list-foot .list-size > button { margin-inline-start: auto; }
  .list-foot .list-nav { flex-basis: 100%; display: flex; justify-content: center; margin-inline-start: 0; }
}
</style>
```

## 应用实例

| 产品 | 使用位置 |
| :--- | :--- |
| Larena 后台 | 订单、页面和用户：页码输入或游标 |
| 使用 Larena 或 Bitrix 的网站和商城 | 目录和搜索：页码链接 |
| SIMAI Pro 邮件和聊天 | 邮件列表：“加载更多” |

## 注意事项

[数据视图表格](/zh-hans/sets/view/table/)会在一行中自行显示范围、每页条数和翻页控件。普通列表按此配方组合底栏，由分页组件负责翻页。

## 另请参阅

- [分页](/zh-hans/smart/navigation/pagination/)：外观和设置
- [相邻文档导航](/zh-hans/smart/navigation/pager/)：在记录或文章之间切换
- [记录列表](/zh-hans/recipes/find/resource-list/)：完整的列表页面
