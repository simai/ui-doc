---
title: "抽屉筛选器"
description: "用抽屉组合多个筛选条件。在列表上方显示筛选按钮和可移除的条件标签，面板内显示复选框、单选项以及带匹配数量的确认按钮。"
---

# 抽屉筛选器

当用户需要组合状态、配送方式、负责人等多个条件时，把筛选控件放入侧边面板。列表在旁边保持可见。按钮提前显示匹配的记录数，应用后的条件以标签形式显示在列表上方，点击即可逐个移除。

## 示例

点击“筛选条件”，选中“已支付”和“快递”，或输入最高价。面板按钮会重新计算匹配的订单数。点击“显示”应用条件并关闭面板。点击列表上方的标签可移除对应条件。

:::example {id="recipes/filter-drawer/overview" label="订单" preview=sandbox log="sf-tag-close sf-drawer-opened sf-drawer-closed" log_console=true log_open=false}
:::

## 适用场景

- 有三个或更多可组合的筛选条件。
- 列表较长，但用户不需要频繁修改条件。

如果只有一个属性、两到五个值，请在列表上方使用[分段控件](/zh-hans/smart/actions/segmented/)，见[记录列表](/zh-hans/recipes/find/resource-list/)。如果用户需要保存条件以便重复使用，请使用[数据视图](/zh-hans/sets/view/table/)中的已保存视图。

## 状态

关闭抽屉后，“筛选条件 · 2”按钮和可移除的条件标签仍会显示。没有匹配记录时，显示空状态和“重置筛选条件”按钮。列表更新期间，确认按钮显示忙碌状态。

:::example {id="recipes/filter-drawer/states" label="状态" preview=sandbox}
:::

## 手机布局

手机上，筛选按钮简化为搜索框旁的图标，抽屉从底部展开并占满宽度，已选条件标签显示在搜索框下方。全屏打开示例并选择手机宽度即可查看。

:::example {id="recipes/filter-drawer/phone" label="手机" preview=sandbox}
:::

## 密度

后台筛选器使用紧凑密度。`data-sf-density="compact"` 会将抽屉内的复选框、单选控件和按钮缩小一级。

:::example {id="recipes/filter-drawer/density" label="密度" preview=sandbox}
:::

## 组件与配置

| 部分 | 组件 | 设置 |
| :--- | :--- | :--- |
| 搜索 | [文本输入框](/zh-hans/smart/forms/inputs/) | `input-type="search"`, `icon-start="search"`, `aria-label` |
| “筛选条件”按钮 | [按钮](/zh-hans/smart/actions/buttons/) | 设置 `appearance="outline"`、`scheme="on-surface"`、`icon-start="filter_list"`、`data-drawer="toggle"`，并通过 `aria-controls` 引用面板的 `id` |
| 面板 | [抽屉](/zh-hans/smart/overlays/drawer/) | `modal="false"`、`placement="inline-end"`、`size="1/2"`、`heading="筛选条件"` |
| 多选条件 | [复选框](/zh-hans/smart/forms/checkbox/) | 放入带 `legend` 的 `fieldset` |
| 单选条件 | [单选按钮](/zh-hans/smart/forms/radio/) | 放入 `fieldset`，第一项为“不限” |
| 价格范围 | [范围滑块](/zh-hans/smart/forms/range-slider/) | 设置 `field`、`label="价格（卢布）"`、`lower-label`、`upper-label`。放入 `measure-narrow` 后，最低价和最高价输入框会在轨道下方等宽排列，在手机全宽面板中也一样。单位放在标签中 |
| 面板操作 | [按钮](/zh-hans/smart/actions/buttons/) | “显示 N 笔订单”使用默认外观，每次选择都更新数量。“重置”使用 `appearance="ghost"` 和 `scheme="on-surface"` |
| 已选条件 | [标签](/zh-hans/smart/content/tags/) | 使用 `kind="default"` 和 `closable`，在 `close-label` 中说明条件名称。其后放置“全部重置”，设置 `appearance="ghost"`、`size="1/2"` |
| 没有符合条件的记录 | [空状态](/zh-hans/smart/feedback/empty-state/) | 放入列表的 `empty` 插槽，设置 `kind="nothing-found"`，提供“重置筛选条件” |

## 无障碍

- “筛选条件”按钮用 `aria-controls` 标识关联的抽屉，并报告已选数量，例如“筛选条件，已选 2 项”。
- 抽屉是名为“筛选条件”的对话框；按 `Escape` 关闭后，焦点返回按钮。
- 用带 `legend` 的 `fieldset` 对条件分组。
- 滑块的两个手柄和两个输入框都要有名称，分别为“最低价”和“最高价”。
- 用名为“移除筛选条件：已支付”的按钮移除标签。应用后，播报匹配的订单数。

## 设计要点

:::example {id="recipes/filter-drawer/do-dont" label="设计要点"}
:::

- **让已选条件始终可见。** 将生效的条件显示为列表上方的标签，让用户了解为何结果较少。
- **在按钮上提前显示数量。** “显示 3 笔订单”让用户知道点击后会看到什么；“暂无订单”说明当前组合没有结果。笼统的“应用”可能让人意外地打开空列表。
- **区分主次操作。** 将“显示”设为主按钮，弱化“重置”。
- **保留列表的可见性。** 使用非模态抽屉（`modal="false"`），让列表保持在面板旁边，不受遮罩遮挡。

## 可复制给 AI 的示例

```html
<!-- SIMAI Framework「抽屉筛选器」配方，发行版 ui-1ed6b6c9a040。
规则：
1. 面板使用 sf-drawer modal="false" placement="inline-end" size="1/2" heading="筛选条件"；触发按钮使用 sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" data-drawer="toggle" aria-controls="<面板 ID>"。
2. 多选条件使用带 legend 的 fieldset 和 sf-checkbox；单选条件用 fieldset 和 sf-radio，第一项为“不限”。
3. 面板底部的主按钮显示“显示 N 条记录”，每次选择都重新计算 N；为零时显示“暂无记录”。“重置”使用 appearance="ghost" scheme="on-surface"。避免笼统的“应用”。
4. 在列表上方显示已应用的条件。使用带 close-label 的 sf-tag kind="default" closable，后接 sf-button appearance="ghost" scheme="on-surface" size="1/2"“全部重置”。无条件时隐藏此行。
5. 没有匹配项时，使用 sf-empty-state slot="empty" kind="nothing-found"，提供“重置筛选条件”操作。
6. 面板可能移动其内容。请在事件发生时查询字段，并将监听器绑定到 document。
7. 价格使用 sf-slider-range field label="价格（卢布）" lower-label="最低价" upper-label="最高价"。用 class="measure-narrow" 让两个输入框在不同宽度下都位于轨道下方，手机全屏时也一样。将单位放在标签中，省略 suffix。若价格与默认范围不同，显示“最高 5,000 卢布”等标签。 -->
<div data-sf-overlay-container data-sf-density="compact">
  <div class="flex flex-wrap gap-2 items-cross-center">
    <sf-input root-class="flex-1 min-w-0" input-type="search" icon-start="search" placeholder="订单号或买家" aria-label="搜索订单"></sf-input>
    <sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" text="筛选条件" data-drawer="toggle" aria-controls="orders-filters"></sf-button>
  </div>
  <div class="flex flex-wrap gap-1 items-cross-center" role="group" aria-label="已选条件">
    <sf-tag kind="default" closable text="已支付" close-label="移除筛选条件：已支付"></sf-tag>
    <sf-button appearance="ghost" scheme="on-surface" size="1/2" text="全部重置"></sf-button>
  </div>
  <sf-list id="orders" label="订单">
    <sf-empty-state slot="empty" kind="nothing-found" size="1/2" text="没有符合这些筛选条件的订单。"></sf-empty-state>
  </sf-list>
  <sf-drawer id="orders-filters" modal="false" placement="inline-end" size="1/2" heading="筛选条件">
    <form id="filters-form" class="flex flex-col gap-3">
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-1">
        <legend class="p-0 m-bottom-1 weight-medium">状态</legend>
        <sf-checkbox name="status" value="new" label="新订单"></sf-checkbox>
        <sf-checkbox name="status" value="paid" label="已支付" checked></sf-checkbox>
      </fieldset>
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-1">
        <legend class="p-0 m-bottom-1 weight-medium">配送</legend>
        <sf-radio name="delivery" value="any" label="不限" checked></sf-radio>
        <sf-radio name="delivery" value="courier" label="快递"></sf-radio>
      </fieldset>
      <div class="measure-narrow"><sf-slider-range label="价格（卢布）" min="0" max="20000" step="500" value="0,20000" field lower-label="最低价" upper-label="最高价" name="price"></sf-slider-range></div>
      <div class="flex flex-wrap gap-2">
        <sf-button id="filters-apply" text="显示 3 笔订单"></sf-button>
        <sf-button id="filters-clear" appearance="ghost" scheme="on-surface" text="重置"></sf-button>
      </div>
    </form>
  </sf-drawer>
</div>
```

## 另请参阅

- [记录列表](/zh-hans/recipes/find/resource-list/)：按单一属性筛选
- [空状态与首次操作](/zh-hans/recipes/progress/empty-state/)
