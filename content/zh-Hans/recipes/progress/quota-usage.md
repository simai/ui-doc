---
title: "套餐用量与剩余额度"
description: "在套餐卡片中显示存储空间、网站和用户的使用量、上限和剩余额度，在设置、用户菜单或表格中用行内进度条展示相同信息。"
---

# 套餐用量与剩余额度

套餐可能最多允许 5 个网站、10 GB 存储空间或 20 个用户。用户需要了解已用量和剩余额度，在接近上限时获得提醒，并了解接下来能做什么。额度占用不会像任务一样自行推进直至结束，因此应将进度条用作计量器（`meter`）。

## 示例

拖动“已用空间”滑块。达到 80% 时进度条和数字使用警告色，达到 95% 时使用错误色。卡片下方说明还剩多少空间。代码见 JavaScript 标签页。

:::example {id="recipes/quota-usage/overview" label="商务版套餐" preview=sandbox}
:::

## 适用场景

| 场景 | 做法 |
|:---|:---|
| 在套餐页或存储页显示额度占比 | 使用卡片：`sf-progress-bar meter text-position="top"`，在进度条下方显示带单位的用量 |
| 在设置行、用户菜单、列表行末或表格单元格中显示占比 | 行内使用 `sf-progress-bar meter inline` |
| 可按数量统计的上限，如“已使用 3/5 个网站名额” | 同样显示进度条，并在旁边写出“已使用 3/5 个” |
| 没有上限 | 只显示数字和文字，例如“12 个网站 · 不限数量” |
| 工作执行时进度会自行增加 | 参阅[长时间运行的任务](/zh-hans/recipes/progress/long-job/) |
| 等级或评分，如“5 分中得 4 分” | 使用[分段刻度](/zh-hans/components/feedback/progress-scale/)代替进度条 |

## 行内显示

在设置行、用户菜单和表格中，使用 `inline` 将占比放在行末。轨道宽 64、高 4，“72%”始终显示在轨道前面。数字不会占用轨道宽度，各行进度条可以纵向对齐。达到阈值时，轨道和数字同时变色。名称和单位放在行首；宽度不足时压缩名称，保留轨道宽度。

:::example {id="recipes/quota-usage/rows" label="设置行、用户菜单和网站表格" preview=sandbox}
:::

## 界面文案

| 位置 | 推荐文案 | 避免使用 |
|:---|:---|:---|
| 百分比 | 按中文习惯写作“72%”，数字和百分号保持在同一行 | 把数字和百分号拆到两行 |
| 单位 | 在条下或行内显示“10 GB 中已用 7.4 GB”“已用 3/5 个” | 只给出“74%” |
| 接近上限 | 说明还可用多少，如“剩余 1.4 GB” | “注意！”或“配额即将超限” |
| 达到上限 | 说明会受到什么影响，如“空间已用尽，无法保存新文件” | “配额错误” |
| 按钮 | “增加存储空间”“更换套餐” | “购买”“详情” |

## 组成部分

| 部分 | 组件 | 设置 |
|:---|:---|:---|
| 卡片中的用量占比 | [进度条](/zh-hans/smart/feedback/progress-bar/) | `meter`、`text-position="top"`、`label`，并在 `value-text` 中写出单位 |
| 行内占比 | [进度条](/zh-hans/smart/feedback/progress-bar/) | `meter`、`inline`；用 `--sf-progress-bar-track-size` 设置轨道宽度 |
| 阈值 | [进度条](/zh-hans/smart/feedback/progress-bar/) | `warning-at="80"`、`error-at="95"` |
| 菜单行 | [列表项](/zh-hans/smart/content/list-item/) | 把进度条放入 `trailing` 插槽 |
| 表格 | [表格](/zh-hans/utilities/tables/) | 使用 `table` 类 |
| 套餐按钮 | [按钮](/zh-hans/smart/actions/buttons/) | `appearance="outline"`、`scheme="on-surface"`、`size="1/2"` |

## 无障碍

- `meter` 赋予组件计量器角色，表示用量占上限的比例。
- `value-text` 例如“74%，10 GB 中已用 7.4 GB”，让读屏软件同时播报百分比和单位。`label` 是进度条名称，在表格中应包含网站和列名。
- 不要只用颜色表示阈值。始终显示数值，并在进度条下方写明“剩余 1.4 GB”或“空间已用尽”。
- 进度条不接受焦点，每次数值变化无需播报。

## 设计要点

- **百分比旁标明用量。** 只有“74%”无法告诉用户实际用了多少，还应说明“10 GB 中已用 7.4 GB”。
- **页面设置阈值，由组件选择颜色。** `warning-at` 和 `error-at` 会比较当前占比并应用状态色，页面无需自行着色。
- **无限额时省略进度条。** 无限额套餐显示 0% 会误导用户。

## 供 AI 使用的示例代码

```html
<!-- SIMAI Framework 方案“套餐用量与剩余额度”。
规则：
1. 用 sf-progress-bar meter 表示额度占用，角色为 meter，而非 progressbar。value 是百分比，label 是名称，value-text 可写作“74%，10 GB 中已用 7.4 GB”。
2. 设置阈值 warning-at="80" error-at="95"，不要自行设置颜色。
3. 卡片设置 text-position="top"，在进度条下方显示带单位的用量，例如“10 GB 中已用 7.4 GB · 剩余 2.6 GB”。
4. 设置行、用户菜单（sf-list-item slot="trailing"）和表格单元格中使用 inline。轨道为 64 × 4，数值在轨道之前，无需设置 text-position。
5. 没有上限时只用文字显示数量，不显示进度条。 -->
<sf-progress-bar meter text-position="top" value="74" warning-at="80" error-at="95" label="存储空间" value-text="74%，10 GB 中已用 7.4 GB"></sf-progress-bar>
<div class="flex items-cross-center gap-2">
  <div class="flex flex-col flex-1 min-w-0"><span>存储空间</span><span class="text-1/2 color-on-surface-variant">10 GB 中已用 7.4 GB</span></div>
  <sf-progress-bar inline meter value="74" warning-at="80" error-at="95" label="存储空间" value-text="74%，10 GB 中已用 7.4 GB"></sf-progress-bar>
</div>
```

## 另请参阅

- [进度条](/zh-hans/smart/feedback/progress-bar/)：所有显示形式
- [长时间运行的任务](/zh-hans/recipes/progress/long-job/)：任务执行过程中自动增加的进度
