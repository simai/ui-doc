---
title: "选项卡片"
description: "当配送、支付、套餐、模块或模板带有价格、时效或说明时，用卡片选择一个或多个选项。"
---

# 选项卡片

商城的配送和支付方式、套餐、网站模板以及安装模块都可以用卡片选择。将价格、时效放在名称旁边，整张卡片都可点击。

## 示例

下面是水泵商城的结账示例。选择配送方式，底部合计会随之更新。未选支付方式就点击“提交订单”时，支付选项组会显示错误并获得焦点。

:::example {id="recipes/choice-cards/overview" label="配送与支付" preview=sandbox log="change" log_console=true log_open=false}
:::

## 适用场景

| 场景 | 布局 |
| :--- | :--- |
| 有二到六个选项，每项带说明、价格或时效 | 使用 `layout="list"`，各行共用一个外框，行间用分隔线，单选圆点位于行首。适合配送和支付方式 |
| 比较二到四个方案 | 使用 `layout="tile"`，单选圆点位于右上角，价格放在底部分隔线下方。适合套餐和模块 |
| 根据外观选择 | 使用 `layout="picture"`，图片铺满卡片上方，名称位于图下。适合模板 |
| 允许多选 | 设置 `multiple`，卡片内显示复选框 |
| 超过六个选项 | 显示前六项，并在下方提供“显示全部 N 项” |
| 选项简短且没有说明 | 使用[单选按钮](/zh-hans/smart/forms/radio/)、[分段控件](/zh-hans/smart/actions/segmented/)或[下拉菜单](/zh-hans/smart/navigation/dropdown/) |

## 变体

### 平铺卡片和图片卡片

套餐使用平铺卡片，价格显示在底部分隔线下方。网站模板使用图片卡片，便于按外观挑选。

:::example {id="recipes/choice-cards/variants" label="套餐与模板" preview=sandbox log="change" log_console=true log_open=false}
:::

### 选项较多

Larena 安装时可选九个模块。初始显示前六项和“显示全部 9 项”。即便选中的模块原本属于折叠部分，也始终保留可见。

:::example {id="recipes/choice-cards/variants-2" label="模块" preview=sandbox log="change" log_console=true log_open=false}
:::

## 状态

:::example {id="recipes/choice-cards/states" label="选择状态" preview=sandbox}
:::

## 手机布局

以手机宽度打开示例。行式卡片保持原样，平铺卡片纵向排列，图片卡片则变成左图右文的横排布局。

## 密度

商城采用常规密度。Larena 安装程序和后台采用紧凑密度，卡片内边距和字号缩小一级。

:::example {id="recipes/choice-cards/density" label="常规与紧凑密度" preview=sandbox}
:::

## 界面文案

- 用组标签说明选择内容，例如“配送”“支付”“套餐”。
- 选项名称要简短，说明用于区分不同选项，例如“超过 2,000 个自提点，可保管 7 天”。
- 在卡片边缘分别显示价格和时效，例如“150 卢布”“1–2 天”。零费用写作“免费”。
- 不可用选项应说明原因，例如“暂不支持配送超过 20 千克的水泵”。
- 错误提示说明解决办法，例如“请选择支付方式”。
- 展开按钮要带数量，例如“显示全部 9 项”。

## 组件与配置

| 部分 | 组件 | 设置 |
| :--- | :--- | :--- |
| 选项组 | [选项卡片](/zh-hans/smart/forms/input-choice/) | 在卡片上方显示 `label`。`layout` 可取 `list`、`tile`、`picture`，用 `multiple` 启用多选 |
| 卡片 | [选项卡片](/zh-hans/smart/forms/input-choice/) | `items` 中的每条记录可设置 `value`、`label`、`caption`、`price`、`term`、`badge`、`icon`、`image`、`disabled` |
| 说明和错误 | [选项卡片](/zh-hans/smart/forms/input-choice/) | 使用 `hint`、`required`、`invalid` 和 `error-message` |
| 显示全部 | [按钮](/zh-hans/smart/actions/buttons/) | 在卡片下方设置 `appearance="ghost"` 和 `scheme="on-surface"`。页面负责显示前六项及所有已选项 |
| 没有可用选项 | [提示消息](/zh-hans/smart/feedback/alert/) | 设置 `status="warning"`，说明原因及下一步操作 |
| 加载中 | [骨架屏](/zh-hans/smart/feedback/skeleton/) | 与选项行等高 |

## 无障碍

键盘操作顺序如下。

1. 按 Tab 进入选项组时，焦点落在已选卡片上，尚未选择时落在第一张。方向键移动并选择卡片，跳过不可用项。
2. 在 `multiple` 模式下，每张卡片都是一个 Tab 停靠点。按空格勾选。
3. “显示全部 9 项”是普通按钮。展开后，焦点移至第一张新显示的卡片。
4. 未选支付方式就点击“提交订单”时，焦点移至选项组，读屏软件将错误提示作为组的说明播报。

| 元素 | 读屏软件播报的内容 | 来源 |
| :--- | :--- | :--- |
| 选项组 | “配送，组，配送时效从付款时起算” | `label`, `hint` |
| 卡片 | “自提点，实惠，150 卢布，1–2 天，已选中” | `label`, `badge`, `price`, `term` |
| 不可用选项 | “邮政配送，不可用，暂不支持配送……” | `disabled`, `caption` |

## 设计要点

:::example {id="recipes/choice-cards/do-dont" label="设计要点" preview=sandbox}
:::

- **整张卡片均可点击。** 用户无需将手指或鼠标精确对准圆点。
- **用边框和浅色背景突出已选卡片。** 保留选择圆点，使用户不依赖颜色也能辨认。
- **超过六项时先折叠。** 优先展示前六项，再提供“显示全部 N 项”，保持表单简洁。

## 可复制给 AI 的示例

```html
<!-- SIMAI Framework「选项卡片」配方，发行版 ui-1ed6b6c9a040。
规则：
1. 选项附有说明、价格或时效时，使用带 label 的 sf-input-choice。配送和支付使用 layout="list"；套餐和模块使用 layout="tile"；按外观挑选模板使用 layout="picture"。用 multiple 启用多选。
2. 卡片由 items 中的 value、label、caption、price、term、badge、icon、image、disabled 定义。不可用项需在 caption 中说明原因。
3. 必填组设置 required，出错时设置 invalid 和 error-message，并将焦点移至组内。
4. 超过六项时显示前六项和所有已选项。卡片下方提供 sf-button appearance="ghost" scheme="on-surface"“显示全部 N 项”。点击后聚焦第一张新显示的卡片。
5. 无可用选项时用 sf-alert status="warning" 说明原因及可行操作。加载时用 sf-skeleton 显示与选项行等高的占位。
6. 选项不带说明时使用 sf-radio、sf-segmented 或 sf-dropdown。 -->
<sf-input-choice name="delivery" label="配送" layout="list" value="pickup" hint="配送时效从付款时起算。" items='[
  {"value":"courier","label":"快递","caption":"按所选时段配送，提前一小时电话联系","price":"350 卢布","term":"2–3 天"},
  {"value":"pickup","label":"自提点","caption":"超过 2,000 个自提点，可保管 7 天","price":"150 卢布","term":"1–2 天","badge":"实惠"},
  {"value":"post","label":"邮政配送","caption":"暂不支持配送超过 20 千克的水泵","disabled":true}]'></sf-input-choice>
<sf-input-choice name="payment" label="支付" layout="list" required error-message="请选择支付方式。" items='[
  {"value":"card","label":"在线银行卡支付","caption":"银联、Visa、Mastercard","icon":"credit_card"},
  {"value":"sbp","label":"扫码支付","caption":"使用手机银行扫描二维码","icon":"qr_code_2"}]'></sf-input-choice>
```

## 应用实例

| 产品 | 使用位置 |
| :--- | :--- |
| 使用 Larena 或 Bitrix 的商城 | 结账时选择配送和支付方式 |
| Larena 安装程序 | 网站模板和模块 |
| simai.io 门户 | 套餐 |

## 注意事项

选项卡片没有内置加载骨架，页面负责绘制。同时，页面负责决定显示前六项以及何时展开全部选项。

## 另请参阅

- [选项卡片](/zh-hans/smart/forms/input-choice/)：完整设置
- [单选按钮](/zh-hans/smart/forms/radio/)：无须说明的简短选项
- [设置表单](/zh-hans/recipes/edit/settings-form/)：大型表单中的选择
