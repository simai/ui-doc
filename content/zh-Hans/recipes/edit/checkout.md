---
title: "结算"
description: "分步完成购物车核对、配送、付款和确认。每种配送方式都列出价格和时效，买家可选择送达日期并填写带国家区号的电话。手机上的主按钮同时显示订单总额。"
---

# 结算

买家先核对购物车，再选择配送方式和日期，填写电话和地址，最后选择付款方式并确认订单。页面应显示还剩几步，允许买家返回已完成的步骤并保留填写的内容。将运费和时效放在每种配送方式的同一行，方便比较。日期只能从可配送的日期中选择。订单总额始终可见：桌面端显示在右侧栏，手机端显示在主按钮上。

## 示例

点击“下一步”继续，或点击步骤栏中已完成的步骤返回。切换配送方式，观察订单总额如何变化。将示例缩至手机宽度，右侧的金额栏会隐藏，“下一步”按钮会显示总额。

:::example {id="recipes/checkout/overview" label="茶叶商店" preview=sandbox log="sf-steps-change change" log_console=true log_open=false}
:::

## 适用场景

| 场景 | 实现方式 |
|:---|:---|
| 买家在商城自行下单 | 使用本方案 |
| 有两到六种配送或付款方式，价格和时效不同 | 在同一边框内逐行列出选项，每行注明价格和时效 |
| 某些日期不能配送 | 使用限定可选范围的日历 |
| 一键重复上次订单 | 使用一个按钮，并让买家确认 |
| 管理人员在后台代为下单 | 参见[表单保存与错误处理](/zh-hans/recipes/edit/save-and-errors/) |
| 步骤表示付款后的订单进度 | 参见[订单状态](/zh-hans/recipes/progress/order-status/) |

## 购物车

每件商品左侧有一个复选框，同一生产商的商品上方有生产商复选框，列表顶部有“全选”。“移除所选商品”可一次移除所有选中项。也可以通过数量输入框移除一件商品：当数量为 1 时，减号变为删除图标。购物车属于买家，移除操作可撤销，因此无需二次确认。商品立即移除，通知中提供“撤销”按钮。

选中生产商会同时选中其全部商品。取消选择其中一件商品，生产商复选框和“全选”框都会变为半选状态。试着点击“移除所选商品”，再点击通知中的“撤销”。

:::example {id="recipes/checkout/cart" label="购物车" preview=sandbox log="change sf-input-quantity-remove" log_console=true log_open=false}
:::

## 界面状态

:::example {id="recipes/checkout/states" label="界面状态" preview=sandbox}
:::

## 手机端

步骤栏显示“第 2 步，共 4 步”。字段改为单列排列，单独的金额栏隐藏，主按钮显示“下一步 · 5,070 卢布”。全屏打开示例，并选择手机宽度查看效果。

:::example {id="recipes/checkout/phone" label="手机端" preview=sandbox}
:::

## 布局密度

商城的结算页使用标准密度。只有管理人员在后台执行同样的选择操作时，才使用紧凑密度。

:::example {id="recipes/checkout/density" label="布局密度" preview=sandbox}
:::

## 界面文案

- **购物车。** 使用“全选”和“移除所选商品”。通知说明移除了什么，例如“已从购物车移除：2 件商品”或“已从购物车移除：茶杯，80 毫升”，并提供“撤销”按钮。
- **配送方式。** 用“送货上门”“自提点取货”“俄罗斯邮政”等名称告诉买家如何收货，并配上“按您选择的时段送达”等说明。
- **时效与价格。** 时效写成“2–3天”或“明天”，价格写成“350 卢布”或“免费”。
- **错误提示。** 说明如何处理，例如“请选择付款方式”或“请输入完整的电话号码”。
- **主按钮。** 最后一步使用“提交订单”。手机端还应显示总额，例如“下一步 · 5,070 卢布”。

## 组件与配置

| 页面元素 | 组件 | 配置方式 |
|:---|:---|:---|
| 选择单件商品、同一生产商的商品或全部商品 | [复选框](/zh-hans/smart/forms/checkbox/) | 用 `checked` 表示选中，`indeterminate` 表示半选 |
| 批量移除 | [按钮](/zh-hans/smart/actions/buttons/) | “移除所选商品”使用 `appearance="ghost"`、`scheme="on-surface"` 和 `icon-start="delete"`，未选商品时设置 `disabled` |
| 修改数量或移除一件商品 | [数量输入框](/zh-hans/smart/forms/quantity/) | 设置 `min="1"`、`removable` 和 `remove-label="从购物车移除"`。页面收到 `sf-input-quantity-remove` 事件后移除该行 |
| 撤销移除操作 | [轻提示](/zh-hans/smart/feedback/toast/) | `SF.notify({action: {label: '撤销', onSelect}})` |
| 查看进度、返回已完成的步骤 | [步骤条](/zh-hans/smart/navigation/steps/) | 使用 `navigation="visited"` 和 `current`，手机端设置 `layout="count"` |
| 逐行列出配送或付款方式，行末显示价格和时效 | [卡片选择器](/zh-hans/smart/forms/input-choice/) | 使用 `layout="list"` 及 `items[].price`、`term`、`caption`、`badge` |
| 仅选择可送达的日期 | [日期选择器](/zh-hans/smart/forms/datepicker/) | `min-date`、`max-date` |
| 日历中的节假日或仓库休息日 | [日期](/zh-hans/smart/forms/datepicker/) | `holidays` 为 `{date, kind, name?}`：该日以圆点标记，其名称显示在网格下方的一行中 |
| 带国旗和国家区号的电话号码 | [电话号码输入框](/zh-hans/smart/forms/country-code/) | `iso2="ru"`、`preferred` |
| 单列字段 | 页面网格 | `max-w-g8` |
| 行首“上一步”，行尾“下一步” | [按钮](/zh-hans/smart/actions/buttons/) | “上一步”使用 `appearance="ghost"` 和 `scheme="on-surface"`，“下一步”使用主按钮 |
| 订单总额在右侧，手机端移至主按钮 | 页面卡片 | 右栏使用 `bg-surface-card`，按钮文案为“下一步 · <金额>” |
| 提交前核对订单 | [描述列表](/zh-hans/smart/content/list-description/) | `items[].label`、`value` |

## 无障碍

- 商品复选框的名称为商品名，生产商复选框的名称为生产商名。屏幕阅读器将半选状态读为“部分选中”。
- 数量输入框中的删除图标是独立按钮，名称为“从购物车移除”，可用 Tab 键聚焦。在输入框中输入 0 并按 Enter 键也可移除该商品。
- 移除后，焦点返回“全选”。包含“撤销”操作的通知使用礼貌播报，等待屏幕阅读器读完当前内容。

- 每组配送或付款方式使用带标签的单选按钮组。上下方向键切换选项，Tab 键移至下一字段。
- 步骤条为有序列表。当前步骤标记为当前项，已完成的步骤为可返回的按钮。
- 可以用键盘打开日历。不可配送的日期无法选中，屏幕阅读器会提示不可用。
- 订单摘要区域的名称为“您的订单”。仅在确认时播报总额，避免每次金额变化都打断读者。在手机上，屏幕阅读器会将金额和按钮一并读出，例如“下一步，5,070 卢布”。

## 实现要点

- **将价格和时效放在选项所在行。** 买家无需展开选项即可比较。
- **保留不可用选项并解释原因。** 如果某种方式无法配送到当前地址，将其禁用并注明原因。
- **始终显示总额。** 在窄屏上，将总额放在主按钮中，避免折叠面板将其隐藏。

## 可供 AI 复用的代码

```html
<!-- SIMAI Framework 结算方案，版本 ui-1ed6b6c9a040。
1. 使用 sf-steps navigation="visited"，步骤依次为购物车、配送、付款和确认订单。窄屏使用 layout="count"。
2. 用 sf-input-choice layout="list" 显示配送和付款方式，设置 label、caption、price、term、badge。不可用的选项设置 disabled，并在 caption 中说明原因。
3. 用 sf-input-date 的 min-date 和 max-date 限定日期范围。电话号码使用 sf-input-country iso2="ru"。
4. 字段按单列排列，最大宽度为 max-w-g8。行首放置 ghost on-surface 的“上一步”，行尾放置主按钮，最后一步使用“提交订单”。
5. 右栏显示总额。宽度小于 44rem 时隐藏右栏，主按钮改为“下一步 · 5,070 卢布”。
6. 每件商品左侧放置以商品名为标签的 sf-checkbox，每组上方放置生产商复选框，顶部放置“全选”。半选状态使用 indeterminate。“移除所选商品”使用 sf-button ghost on-surface icon-start="delete"，未选中任何商品时设置 disabled。
7. 使用 sf-input-quantity min="1" removable remove-label="从购物车移除"。页面收到 sf-input-quantity-remove 后移除该行。
8. 立即移除商品，无需确认。通过 SF.notify 提供“撤销”操作，将商品恢复到原来的位置。 -->
<sf-steps count-label="第 {n} 步，共 {count} 步" aria-label="结算" navigation="visited" current="1"
  items='[{"label":"购物车"},{"label":"配送"},{"label":"付款"},{"label":"确认订单"}]'></sf-steps>
<sf-input-choice layout="list" label="配送方式" name="delivery" required items='[
  {"value":"courier","label":"送货上门","caption":"按您选择的时段送达","price":"350 卢布","term":"2–3天"},
  {"value":"pickup","label":"自提点取货","caption":"超过2,000个自提点","price":"150 卢布","term":"1–2天","badge":"实惠"}]'></sf-input-choice>
<sf-input-date locale="zh-CN" label="送达日期" min-date="2026-11-16" max-date="2026-11-30" required></sf-input-date>
<sf-input-country label="电话号码" iso2="ru" required></sf-input-country>
<sf-button id="next" text="下一步"></sf-button>
<script type="module">
  const narrow = matchMedia('(width < 44rem)');
  const next = document.querySelector('#next');
  const label = () => next.setAttribute('text', narrow.matches ? '下一步 · 5,070 卢布' : '下一步');
  narrow.addEventListener('change', label);
  label();
</script>
```

## 使用场景

适用于使用 Larena 搭建的商城以及提供购物车功能的客户网站。

## 注意事项

用 `min-date` 和 `max-date` 限定可配送的日期范围，用 `weekend` 指定周末。

## 另请参阅

- [订单或申请状态](/zh-hans/recipes/progress/order-status/)
- [卡片选择器](/zh-hans/smart/forms/input-choice/)、[日期选择器](/zh-hans/smart/forms/datepicker/)、[电话号码输入框](/zh-hans/smart/forms/country-code/)
- [步骤条](/zh-hans/smart/navigation/steps/)
