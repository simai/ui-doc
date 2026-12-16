---
title: "空状态与首次操作"
description: "栏目暂无记录、筛选无结果或数据加载失败时，说明原因、补充解释，并给出下一步操作。"
---

# 空状态与首次操作

用户首次打开新栏目时会看到空状态。说明栏目为什么是空的，并给出一个能改变现状的操作，例如“添加商品”“创建网站”或“邀请成员”。数据准备中、筛选无匹配项、断网、加载失败和权限不足也可能导致页面为空，每种情况都应有相应的文案和操作。

## 示例

点击“添加商品”后，第一件商品出现在列表中，页头随即显示数量和“添加商品”按钮。点击“重新开始”可恢复空状态。

:::example {id="recipes/empty-state/overview" label="第一件商品" preview=sandbox log_console=true log_open=false}
:::

## 适用场景

| 原因 | `kind` | 操作 |
|:---|:---|:---|
| 暂无记录 | `no-data` | 提供一个主要操作，让用户创建第一条记录 |
| 首次打开栏目 | `first-use` | 解释用途，并提供一个操作，如“创建第一个网站” |
| 数据准备中 | `processing` | 说明正在做什么、还需等多久，无需提供操作 |
| 筛选或搜索无结果 | `nothing-found` | 提供“重置筛选条件”或“显示全部” |
| 网络未连接 | `offline` | 说明应检查什么，并提供“重试” |
| 加载失败 | `error` | 组件自动提供“重试” |
| 无访问权限 | `no-access` | 按需提供“申请访问权限”，或不显示操作 |

整栏为空时，在原本放置列表的位置加边框，尺寸选 `2`。面板和表格中选 `1/2`。下拉列表和搜索框中使用单行布局（`layout="inline"`）。

## 状态

按实际原因组织提示。首次访问时说明栏目的用途和下一步操作。准备数据时说明进度和等待时间。无匹配项时提示如何调整查询。断网时说明应检查什么。加载失败时，用带“重试”操作的提醒显示错误。

:::example {id="recipes/empty-state/states" label="状态" preview=sandbox}
:::

## 手机布局

手机上将空状态放在标题下方，操作按钮占满可用宽度。全屏打开示例，选择手机视口查看效果。

:::example {id="recipes/empty-state/phone" label="手机" preview=sandbox}
:::

## 密度

后台使用紧凑密度。设置 `data-sf-density="compact"` 后，插图、文字和按钮均缩小一级。

:::example {id="recipes/empty-state/density" label="密度" preview=sandbox}
:::

## 组成部分

| 部分 | 组件 | 设置 |
|:---|:---|:---|
| 栏目标题 | [页面标题栏](/zh-hans/smart/composite/page-header/) | 没有记录时省略 `count` 和 `actions` 中的按钮，只在空状态中提供唯一的操作 |
| 空状态 | [空状态](/zh-hans/smart/feedback/empty-state/) | `kind="no-data"`、`size="2"`、`heading-level="2"`，并指定 `heading` 和 `text` |
| 首次操作 | [按钮](/zh-hans/smart/actions/buttons/) | 在 `actions` 插槽中使用默认样式 |
| 预留区域 | 边框 | 在将来放置列表的位置使用 `radius-surface border border-outline-variant` |
| 第一条记录 | [列表](/zh-hans/smart/content/list/) | 替换空状态，同时把“添加”按钮移到标题栏 |

## 无障碍

- 通过 `heading-level` 把空状态标题设为栏目标题，方便读屏软件按标题导航。
- 装饰性插图对读屏软件隐藏，通过标题和正文传达含义。
- 按钮应说明要创建的对象，例如“添加商品”。
- 第一条记录出现后，将焦点移到该记录。

## 设计要点

:::example {id="recipes/empty-state/do-dont" label="设计要点"}
:::

- **提供一个操作。** 空状态只引导用户完成一个步骤。将导入和帮助作为正文链接，或在出现第一条记录后再显示，避免三个按钮同等突出。
- **说明真实原因。** 如果筛选条件排除了所有商品，明确说明原因，并提供重置操作。筛选时显示“暂无商品”，用户可能以为商品被删除了。
- **按钮只出现一次。** 没有记录时只在空状态中显示“添加”；出现第一条记录后再移到页头。
- **区分错误和空结果。** 加载失败时使用带“重试”的 `kind="error"`。搜索成功但无匹配项时才显示“未找到匹配项”。

## 供 AI 使用的示例代码

```html
<!-- SIMAI Framework 方案“空状态与首次操作”，版本 ui-1ed6b6c9a040。
规则：
1. 按原因选择 kind：无记录用 no-data；首次进入用 first-use，提供一个“创建…”操作；准备中用 processing，说明进度和等待时间；搜索或筛选无结果用 nothing-found；断网用 offline，提供重试并自动重试；加载失败用 error，由组件提供重试；无权限用 no-access。
2. 整栏为空时在列表位置放置带 radius-surface border border-outline-variant 边框的 sf-empty-state，设置 size="2" heading-level="2"。面板中用 size="1/2"，下拉列表中用 layout="inline"。
3. slot="actions" 只放一个操作：no-data 用默认样式的 sf-button；nothing-found 使用 appearance="outline" scheme="on-surface" 的“重置筛选条件”。
4. 暂无记录时，sf-header-page 不显示 count 或 actions 按钮。第一条记录出现后，将“添加”移到页头。组件初始化时读取插槽；如果页面不重新加载，应预先把按钮放在 <div slot="actions" hidden> 中，需要时移除 hidden。 -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="商品">
      <sf-breadcrumbs slot="path" aria-label="页面路径" items='[{"label":"商店","href":"/shop/"},{"label":"商品"}]'></sf-breadcrumbs>
    </sf-header-page>
    <div class="flex flex-col items-cross-center p-y-4 radius-surface border border-outline-variant">
      <sf-empty-state kind="no-data" size="2" heading-level="2" heading="暂无商品" text="添加第一件商品后，商店即可开始接受订单。">
        <sf-button slot="actions" icon-start="add" text="添加商品" href="/shop/products/new/"></sf-button>
      </sf-empty-state>
    </div>
  </div>
</div>
```

## 另请参阅

- [记录列表](/zh-hans/recipes/find/resource-list/)：搜索后无结果
- [抽屉中的筛选条件](/zh-hans/recipes/find/filter-drawer/)：筛选后无结果
