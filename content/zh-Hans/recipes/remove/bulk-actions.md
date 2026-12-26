---
title: "选择行与批量操作"
description: "选中多行后，用显示“已选择 N 项”的操作栏替换工具栏。每行最多显示三个常用操作图标，执行难以撤销的操作前应先确认。"
---

# 选择行与批量操作

用户可以在记录列表、表格或邮件列表中选中多行，然后统一发布、取消发布或删除。选中第一行时，列表上方的工具栏被选择操作栏替换，显示“已选择 N 项”和可用操作。每行最多显示三个常用操作图标，其余操作放入“⋯”菜单。对于难以立即撤销的操作，先用红色实心按钮请求确认，再用通知显示结果，例如“已删除 3 条新闻”，并提供“撤销”。

## 示例

选中两三条新闻，表格上方即显示已选择的数量。“取消发布”可以撤销，无需确认。“删除”会先询问，完成后提供“撤销”按钮。

:::example {id="recipes/bulk-actions/overview" label="新闻" preview=sandbox log="sf-view-table-select sf-confirm-answer sf-modal-closed" log_console=true log_open=false}
:::

此表格使用 Pro 组件集的[数据视图](/zh-hans/sets/view/table/)。页面监听选择事件，构建“已选择 N 项”操作栏。

## 何时使用

| 场景 | 处理方式 |
|:---|:---|
| 对多条记录执行相同的操作，如发布、移动或删除 | 每行使用复选框，选择栏显示“已选择 N 项” |
| 记录较多，用户通过搜索或筛选来定位记录 | 使用相同的选择方式，并在表头提供“全选” |
| 每行有一至三个常用操作 | 在行内显示图标，其余操作放在“⋯”菜单中 |
| 始终对所有记录执行同一操作，如“清空回收站” | 在列表上方放置一个按钮，无需选择行 |
| 选择结果是表单值，如选择收件人 | 使用选择字段 |
| 个人操作可撤销，如删除自己的视图或筛选条件 | 直接执行并提供“恢复”。参见[删除](/zh-hans/recipes/remove/delete/) |

## 状态

:::example {id="recipes/bulk-actions/states" label="批量操作状态" preview=sandbox}
:::

## 手机端

手机上只显示列表。用户可通过复选框或长按选择记录。选择数量显示在列表上方，操作按钮排列在其下方，需要确认时打开对话框。全屏打开示例并选择手机宽度，即可查看布局。

:::example {id="recipes/bulk-actions/phone" label="手机端" preview=sandbox}
:::

## 密度

管理后台的表格使用紧凑密度。在页面根元素设置 `data-sf-density="compact"`，即可将复选框、图标和选择栏缩小一档。

:::example {id="recipes/bulk-actions/density" label="密度" preview=sandbox}
:::

## 界面文案

| 位置 | 推荐写法 | 避免使用 |
|:---|:---|:---|
| 选择栏 | “已选择 3 项” · “清除选择” | “3 个元素已被勾选” |
| 确认问题 | “删除 3 条新闻吗？” | “确定吗？” |
| 后果 | “这些新闻将从网站和搜索结果中移除。你可以在 30 天内从回收站恢复。” | “此操作不可逆！” |
| 按钮 | “删除 3 条新闻” / “取消” | “是” / “否” |
| 操作完成后 | “已删除 3 条新闻” · “撤销” | “操作成功完成” |

## 构成

| 部分 | 组件 | 实现方式 |
|:---|:---|:---|
| 行复选框和表头的“全选” | [数据视图](/zh-hans/sets/view/table/) | 使用内置选择功能。`sf-view-table-select` 事件提供 `ids` |
| 替换工具栏的“已选择 N 项”操作栏 | 页面 | 根据 `sf-view-table-select` 更新数量，显示“清除选择”和批量操作，按钮间距为 8 px |
| 批量操作描边按钮，危险操作排在最后 | [按钮](/zh-hans/smart/actions/buttons/) | 设置 `appearance="outline"` 和 `scheme="on-surface"`，“删除”另设 `status="danger"` |
| 每行最多三个图标，其余放在“⋯”中 | [数据视图](/zh-hans/sets/view/table/) | 使用 `quick-actions` 和 `row-actions-visible="always"` |
| 确认时使用实心“删除”按钮和低强调度的“取消”按钮，默认聚焦“取消” | [模态对话框](/zh-hans/smart/overlays/modal/)和[确认组件](/zh-hans/smart/actions/confirm/) | 在 `sf-modal size="question" initial-focus="safe"` 中放置 `sf-confirm status="danger" destructive appearance="window"` |
| 完成后显示“已删除 N 项”并提供“撤销” | [`SF.notify`](/zh-hans/guide/functions/actions/notify/) | `action: {label: '撤销'}` |

## 无障碍

- 整个表格在 Tab 顺序中只占一个位置。用上下方向键在行间移动，空格键选择当前行，Shift+F10 或菜单键打开行菜单。
- 复选框的无障碍名称应包含行名称，例如“选择‘秋季促销’”。
- 向屏幕阅读器播报所选数量，例如“已选择 3 项”。
- 在确认对话框中，焦点初始位于“取消”，此时按 Enter 或空格不会删除内容。Esc 取消操作，关闭后焦点返回到原操作按钮。

## 设计要点

- **批量操作使用描边按钮。** 界面上只保留一个实心主按钮。“删除”使用危险色描边并排在最后。
- **在确认问题中写明删除对象。** 询问“删除 3 条新闻吗？”，并在按钮上写“删除 3 条新闻”，避免用“确定吗？”和“是”。
- **操作完成后清除选择。** 隐藏“已选择 N 项”操作栏，恢复原工具栏。

## 供 AI 使用的代码

```html
<!-- SIMAI Framework 选择行与批量操作场景，版本 ui-1ed6b6c9a040。
实现规则：
1. Pro 表格 sf-view-table 设置 toolbar="false"、quick-actions="edit,view"、row-actions-visible="always"。选择操作栏由页面构建，无需设置 bulkActions。
2. 监听 sf-view-table-select 的 detail.ids。当 ids.length > 0 时，隐藏列表工具栏，显示“已选择 N 项”、使用 ghost on-surface 的“清除选择”按钮和间隔 8 px 的操作按钮。普通操作使用 outline on-surface，最后的“删除”按钮使用 outline 和 status="danger"。
3. 可撤销的操作（如取消发布）直接执行，然后通过 SF.notify 提供“恢复”按钮。
4. 删除需要确认。使用 sf-modal size="question" initial-focus="safe" 包含 sf-confirm status="danger" destructive appearance="window"。question 写“删除 N 条新闻吗？”，consequence 说明删除范围和恢复条件，accept-text 写“删除 N 条新闻”。
5. 完成后调用 SF.notify({status: 'neutral', icon: 'delete', title: '已删除 N 条新闻', action: {label: '撤销'}})，然后用 clearSelection 清除选择。 -->
<div id="selection-bar" class="flex flex-wrap items-cross-center gap-1" hidden>
  <div class="flex items-cross-center gap-1/3"><span id="selected-count" class="weight-medium" aria-live="polite"></span><sf-button appearance="ghost" scheme="on-surface" text="清除选择"></sf-button></div>
  <div class="flex flex-wrap gap-1/3">
    <sf-button appearance="outline" scheme="on-surface" text="发布"></sf-button>
    <sf-button appearance="outline" scheme="on-surface" status="danger" icon-start="delete" text="删除"></sf-button>
  </div>
</div>
<sf-view-table id="news" toolbar="false" quick-actions="edit,view" row-actions-visible="always"></sf-view-table>
<script type="module">
  const table = document.querySelector('#news');
  table.addEventListener('sf-view-table-select', (event) => {
    const ids = event.detail?.ids ?? [];
    document.querySelector('#selection-bar').hidden = !ids.length;
    document.querySelector('#selected-count').textContent = `已选择 ${ids.length} 项`;
  });
</script>
```

## 应用场景

- Larena 管理后台中的新闻、商品和页面列表。
- SIMAI Pro 表格。
- 邮件列表中的归档、标为已读和删除操作。

## 注意事项

参照示例，由页面构建“已选择 N 项”操作栏。如果直接在表格上配置批量操作，表格会渲染三个实心按钮。

## 另请参阅

- [列表工具栏](/zh-hans/recipes/find/list-toolbar/)
- [删除](/zh-hans/recipes/remove/delete/)
- [如何选择消息类型](/zh-hans/recipes/notify/which-message/)
- [数据视图](/zh-hans/sets/view/table/)、[确认组件](/zh-hans/smart/actions/confirm/)
