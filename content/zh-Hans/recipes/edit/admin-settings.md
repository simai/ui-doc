---
title: "后台设置页面"
description: "使用 sf-form 构建后台网站设置页面，标明值的来源，在固定操作栏保存或取消，确认高风险更改，并处理发布和未保存离开。"
---

# 后台设置页面

在 Larena 或 Pro 后台，每个设置分区都有独立页面。“网站”菜单列出各分区，每页放一个 `sf-form`，底部固定一组“保存 / 取消”按钮。表单显示设置值的来源，在保存时将“保存”按钮置为忙碌，成功后显示“已保存于 14:35”。如果用户带着未保存的更改离开，表单会询问“不保存就离开？”。

## 示例

更改时区后，字段下方会显示“shop.example.com 的自定义值 · 所有网站：北京，UTC+8”和“恢复通用值”。语言设置已在上级锁定，原因显示在字段下方。启用维护模式并点击“保存”后，会提示此次变更的影响。顶部状态栏的“预览”显示访客将看到的内容，“发布”使更改对访客生效。

:::example {id="recipes/admin-settings/overview" label="基本设置" preview=sandbox log="saved reset-field leave published" log_open=false}
:::

## 适用场景

- 分层设置：网站默认继承“所有网站”的值，直至设置自己的值。
- 多项更改需要一起保存，且部分设置的影响需要用户确认。

表格密度、列等页面显示选项见[设置菜单](/zh-hans/smart/navigation/settings/)。用户自己的设置见[个人资料](/zh-hans/recipes/edit/profile/)。

## 设置值的来源

仅在以下两种情况下在字段下方显示提示：

- **网站自定义值**：显示“shop.example.com 的自定义值 · 所有网站：北京，UTC+8”和低强调的“恢复通用值”按钮。点击按钮恢复通用值并触发 `sf-form-reset-field`，页面可取消该事件。
- **上级已锁定**：字段只读，下面说明原因，例如“‘所有网站’层级已锁定此设置，只有系统管理员可以修改”。

继承的普通值无需逐项标记。表单上方用一行文字交代范围，例如“更改仅适用于网站 shop.example.com”。表单的 `origin` 设置提供提示文字，字段描述的 `origin` 指明来源：`{value}` 表示通用值，`{locked, reason}` 表示已锁定并给出原因。

## 保存

- 每页只提供一个“保存”按钮，放在固定于表单底部的操作栏内（`footer="sticky"`）。
- 页面在 `sf-form-submit` 上调用 `preventDefault()` 接管保存，然后设置 `busy`。“保存”显示加载状态，“取消”暂不可用，字段只读。事件中的 `value` 是当前值，`inherited` 列出继承上级值的字段键。
- 成功时调用 `saved()`，状态行显示“已保存于 14:35”，直至下次编辑。字段错误使用 `setErrors({errors})`。连接失败则设置 `busy = false`，显示带“重试”的通知，保留表单内容。
- 对于维护模式或停用登录验证码等高风险设置，保存前弹出 `sf-modal size="question"`，内含 `sf-confirm status="danger"`，说明后果并提供“保存”和“取消”。

## 发布

影响访客的更改起初仅管理员可见。发布前，在页面顶部的[状态栏](/zh-hans/smart/feedback/alert-bar/)中显示说明、“预览”和“发布”。“预览”打开[变更确认](/zh-hans/smart/actions/confirm-change/)对话框，展示“原值 → 新值”。

## 离开时保留或放弃更改

启用 `guard` 后，当用户点击菜单或面包屑链接时，表单会检查未保存的更改，并询问“不保存就离开？”。红色的“不保存”放弃更改、恢复已保存的值并离开；低强调的“继续编辑”默认获得焦点，使用户留在页面。关闭浏览器标签页时由浏览器询问。自定义路由器可以调用 `confirmLeave()`。

## 无编辑权限

状态栏显示“只读：……”以及原因。表单使用 `readonly` 和 `readonly-reason`，以文本显示各值，隐藏“编辑”和“保存”。

:::example {id="recipes/admin-settings/read-only" label="只读" preview=sandbox}
:::

## 组成

| 部分 | 组件 | 设置 |
|:---|:---|:---|
| 后台外壳 | `sf-admin-shell`（SIMAI Admin 包） | 设置 `width="read"`；各设置分区列在 `sf-admin-menu` 的“网站”列中 |
| 标题和路径 | [页面标题栏](/zh-hans/smart/composite/page-header/) | `heading` 为分区名称，路径为网站 → “网站设置” |
| 表单 | [表单](/zh-hans/smart/forms/form/) | 设置 `labels="start"`、`footer="sticky"` 和 `guard`；通过 `origin` 提供层级文字，在字段上使用 `origin: {value}` 或 `{locked, reason}`。邮箱用 `propertyType: "email"` |
| 高风险设置 | [模态对话框](/zh-hans/smart/overlays/modal/)、[确认](/zh-hans/smart/actions/confirm/) | 使用 `size="question"` 及 `sf-confirm appearance="window" status="danger"` |
| 发布 | [状态栏](/zh-hans/smart/feedback/alert-bar/)、[变更确认](/zh-hans/smart/actions/confirm-change/) | 条目设置 `level: "info"`，`action` 为“预览”，`acknowledge` 为“发布” |
| 网络断开 | [通知](/zh-hans/smart/feedback/toast/) | 设置 `status="error"`，提供“重试”操作 |

## 无障碍

- 值来源的提示行使用 `role="status"`。编辑后出现时，屏幕阅读器会自动播报。
- 保存期间，表单设置 `aria-busy="true"`，“保存”按钮播报加载状态。
- 询问“不保存就离开？”时，默认焦点在“继续编辑”，避免误按 Enter 丢失更改。
- 对于只读表单，用文字说明原因，不要仅将字段置灰。

## 供 AI 复制的示例

```html
<!-- SIMAI Framework 方案“后台设置页面”。
使用规则：
1. 每个设置分区单独成页，使用 sf-admin-shell width="read"。分区位于 sf-admin-menu 的“网站”列。
2. 每页只有一个 sf-form，设置 labels="start" footer="sticky" guard。用 origin {own, above} 定义层级文字。
3. 继承值的字段使用 origin {value: <通用值>}，由上级锁定时使用 origin {locked: true, reason}。
4. 在 sf-form-submit 上调用 preventDefault()。遇到高风险值时先用 sf-modal size="question" 和 sf-confirm status="danger" 询问，再设置 form.busy = true。根据响应调用 form.saved()、form.setErrors({errors})，或设置 form.busy = false 并显示带“重试”的通知。
5. 未发布的更改使用 sf-alert-bar 条目：action 为“预览”（在对话框内使用 sf-confirm-change），acknowledge 为“发布”。
6. 无权修改时显示状态栏提示，表单设置 sf-form readonly readonly-reason="…"。 -->
<sf-form labels="start" footer="sticky" guard label="基本设置">
  <script type="application/json" data-sf-settings>
    {"origin": {"own": "shop.example.com 的自定义值", "above": "所有网站"},
     "fields": [
       {"key": "name", "label": "网站名称", "propertyType": "string", "required": true},
       {"key": "from", "label": "发件人地址", "propertyType": "email", "required": true},
       {"key": "tz", "label": "时区", "propertyType": "choice", "template": "dropdown",
        "options": [{"value": "beijing", "label": "北京，UTC+8"}, {"value": "tokyo", "label": "东京，UTC+9"}],
        "origin": {"value": "beijing"}},
       {"key": "lang", "label": "网站语言", "propertyType": "choice", "template": "dropdown",
        "options": [{"value": "zh-Hans", "label": "简体中文"}, {"value": "en", "label": "English"}],
        "origin": {"locked": true, "reason": "“所有网站”层级已锁定此设置。"}}],
     "value": {"name": "SIMAI", "from": "noreply@shop.example.com", "tz": "tokyo", "lang": "zh-Hans"}}
  </script>
</sf-form>
```
