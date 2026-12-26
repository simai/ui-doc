---
title: "删除"
description: "根据删除会影响谁、数据能否恢复，选择直接删除并提供恢复按钮、在行内确认，或在对话框中要求输入名称。"
---

# 删除

设计删除流程时，先判断两件事：其他人是否也会失去这些内容，删除后能否恢复。如果只有用户本人受影响，而且可以恢复，就直接删除，并在通知中提供“恢复”按钮。如果其他成员也会失去访问权限，就在原行确认。如果操作无法撤销或影响范围很大，就打开对话框，列出后果，突出提示无法恢复，并要求输入名称。

## 示例

### 个人内容：直接删除

在“⋯”菜单中删除一个筛选条件。该条件会立即消失，页面角落会出现带有“恢复”按钮的通知。

:::example {id="recipes/delete/own" label="个人筛选条件" preview=sandbox log="sf-list-apply sf-toast-action" log_console=true log_open=false}
:::

### 共享内容：在原行确认

点击回收站图标，原行会显示确认问题。点击“取消”即可恢复原行，并将焦点移回回收站图标。

:::example {id="recipes/delete/shared" label="项目文件" preview=sandbox log="sf-confirm-answer" log_console=true log_open=false}
:::

### 无法恢复：打开对话框

点击“删除网站”，不输入名称就点击红色按钮。焦点会移到输入框，下方会提示需要输入什么。

:::example {id="recipes/delete/final" label="删除网站" preview=sandbox log="sf-modal-open sf-modal-closed" log_console=true log_open=false}
:::

## 何时使用

| 删除对象 | 确认方式 |
|:---|:---|
| 可恢复的个人内容，如个人筛选条件、草稿或表格视图 | 直接删除，在通知中提供“恢复”按钮 |
| 共享内容，如项目文件、评论或项目成员 | 在用户点击“删除”的那一行确认 |
| 无法恢复或影响多人的内容，如网站、数据库或全部数据 | 打开对话框，列出后果，提示“删除后无法恢复”，并要求输入名称 |

停止网站或重置设置等危险操作虽然不涉及删除，也可以根据这两个问题选择确认方式。

## 状态

删除可恢复的个人内容后，在弹出通知中提供“恢复”按钮。删除期间，按钮显示忙碌状态。删除失败时，通知应说明原因，并提供重试操作。删除后若列表为空，空状态应说明在哪里可以找到已删除的内容。

:::example {id="recipes/delete/states" label="删除状态" preview=sandbox}
:::

## 手机端

确认对话框在手机上占满屏幕，按钮纵向排列并占满宽度，危险操作排在最上方。全屏打开示例，选择手机宽度即可查看效果。

:::example {id="recipes/delete/phone" label="手机端" preview=sandbox}
:::

## 密度

管理后台中的确认界面使用紧凑密度。在根元素上设置 `data-sf-density="compact"`，即可将文字、输入框和按钮缩小一档。

:::example {id="recipes/delete/density" label="密度" preview=sandbox}
:::

## 构成

| 部分 | 组件 | 实现方式 |
|:---|:---|:---|
| 行菜单中的“删除” | [列表](/zh-hans/smart/content/list/) | 在 `actions` 中添加 `{id: 'delete', destructive: true}` |
| “恢复”操作 | [轻提示](/zh-hans/smart/feedback/toast/) | 在 `title` 中写明删除对象，设置 `action-text="恢复"`、`duration="8000"` |
| 行内回收站按钮 | [图标按钮](/zh-hans/smart/actions/icon-buttons/) | 设置 `icon="delete"`、`appearance="ghost"`、`scheme="on-surface-variant"`，并在 `aria-label` 中写明对象名称 |
| 行内确认 | [确认组件](/zh-hans/smart/actions/confirm/) | 在 `question` 中说明删除对象及受影响的人，设置 `status="danger"`、`accept-text="删除"` |
| 打开对话框的按钮 | [按钮](/zh-hans/smart/actions/buttons/) | 设置 `status="danger"`、`appearance="outline"` 和 `data-sf-modal-open` |
| 对话框 | [模态对话框](/zh-hans/smart/overlays/modal/) | 在 `heading` 的问题中包含对象名称。把表单放在 `slot="content"` 中，并设置 `show-footer="false"` |
| 后果说明 | 提示区域 | 使用 `bg-surface-container radius-surface p-1`。将“删除后无法恢复”单独成行，设置 `weight-5` |
| 名称输入框 | [文本输入框](/zh-hans/smart/forms/inputs/) | 标签写作“请输入……以确认”。用户提前提交时，在 `error-message` 中说明要输入什么 |
| 对话框操作 | [按钮](/zh-hans/smart/actions/buttons/) | 红色实心按钮设置 `status="danger"` 并排在首位。“取消”紧随其后，使用 `appearance="ghost"` 和 `scheme="on-surface"` |

## 无障碍

- 确认对话框使用 `role="alertdialog"`，标题应为明确的问题。打开时将焦点移到“取消”，以免误删。
- 按 `Escape` 关闭对话框，将焦点返回到打开它的按钮。
- 将名称输入框与输入说明关联，让用户知道应输入哪个名称。
- 通知中的“恢复”按钮应有明确的无障碍名称。焦点位于通知内时，通知应保持可见。

## 设计要点

:::example {id="recipes/delete/do-dont" label="设计要点"}
:::

- **在问题中写明对象。** “删除‘12月预算.xlsx’吗？”让用户知道自己在决定什么。只问“确定吗？”并提供“确认”按钮，容易让人不读就点击。
- **区分危险操作与错误。** 两者都可能显示为红色。危险按钮和菜单项使用 `status="danger"`，输入框、消息和通知的错误状态使用 `error`。
- **可恢复的个人内容直接删除。** 如果每次都要求确认，用户容易养成直接点击“删除”的习惯，真正需要确认时也会忽略提示。
- **对话框中的红色按钮始终采用实心样式。** 名称尚未填好时也保持可用。用户提前点击后，将焦点移到输入框并给出提示。

## 供 AI 使用的代码

```html
<!-- SIMAI Framework 删除场景，版本 ui-1ed6b6c9a040。
实现规则：
1. 根据其他人是否受影响、删除后能否恢复，选择确认方式。
2. 可恢复的个人内容直接删除。用 sf-toast 显示“已删除……”并设置 action-text="恢复"、duration="8000"。收到 sf-toast-action 后恢复记录。
3. 共享内容在原行使用 sf-confirm。question 应写明对象与受影响者，设置 status="danger" 和 accept-text="删除"。取消后恢复原行，并将焦点移回回收站按钮。
4. 无法恢复的操作使用 sf-modal。heading 是包含对象名称的确认问题，表单位于 slot="content"，设置 show-footer="false"。在 bg-surface-container radius-surface p-1 区域列出后果，用 weight-5 单独强调“删除后无法恢复”。输入框标签为“请输入<名称>以确认”。
5. 危险操作排在首位，使用红色实心 sf-button，设置 native-type="submit" 和 status="danger"。“取消”按钮设置 appearance="ghost"、scheme="on-surface"、data-sf-modal-close。提前提交时将输入框标记为 invalid 并移入焦点。
6. 对话框显示的是表单的副本，请在 document 上监听 submit 和 input 事件。
7. 危险按钮及菜单项使用 status="danger"，错误字段和消息使用 error。避免只问“确定吗？”。 -->

```

用 `width` 设置对话框宽度。说明删除后果的提示区域由页面构建。

## 另请参阅

- [记录列表](/zh-hans/recipes/find/resource-list/)
- [记录卡片](/zh-hans/recipes/edit/record-card/)中的“⋯”菜单包含“删除”操作
