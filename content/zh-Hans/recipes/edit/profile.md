---
title: "个人资料"
description: "后台个人设置：通过按钮保存个人信息，立即应用外观设置，单独处理密码和会话。"
---

# 个人资料

用户在个人资料页编辑自己的信息和后台外观。页面分为三个区域，每个区域都有明确的操作方式：个人信息需要点击“保存”，外观更改立即生效，登录和会话则各有独立的操作按钮。

## 示例

更改邮箱并点击“保存”。按钮先进入忙碌状态，保存成功后下方显示“已保存于 14:35”。切换主题无需点击按钮。选择“退出其他设备”时，确认提示出现在同一行。

:::example {id="recipes/profile/overview" label="个人资料" preview=sandbox log="saved look password sign-out" log_open=false}
:::

## 适用场景

- 管理姓名、登录邮箱和电话号码等个人信息。
- 调整用户自己的外观偏好，例如主题和表格密度。

用户菜单（菜单栏底部的头像）也提供主题、语言和字号设置，并会立即应用更改。个人资料页提供完整设置，用户菜单提供快捷入口。

## 三个区域

- **个人信息**使用带有 `guard` 的 `sf-form`。点击“保存”提交更改，保存期间设置 `busy`，收到成功响应后调用 `saved()`。邮箱使用 `propertyType: "email"`，提供地址校验、适合输入邮箱的键盘以及浏览器自动填充 `autocomplete="email"`。
- **外观**使用 `sf-form apply="instant"`。每项更改立即生效，无需按钮。表单下方显示“已应用”。
- **登录与安全**在每行末尾提供操作按钮。“修改密码”打开独立流程，“退出其他设备”在当前行内要求确认（`sf-confirm appearance="inline" status="danger"`）。

## 组成

| 部分 | 组件 | 设置 |
|:---|:---|:---|
| 个人信息 | [表单](/zh-hans/smart/forms/form/) | 设置 `labels="start"` 和 `guard`，字段类型为 `string`、`email`、`phone` |
| 外观 | [表单](/zh-hans/smart/forms/form/) | 设置 `apply="instant"`。主题使用 `choice` 和 `template: "buttons"`，表格密度使用 `boolean` |
| 登录与会话 | [按钮](/zh-hans/smart/actions/buttons/)、[确认](/zh-hans/smart/actions/confirm/) | 使用 `appearance="outline"`；退出会话采用 `status="danger"` 并在行内确认 |

## 使用建议

- **单个表单只用一种保存方式。** 混合即时生效和手动保存会让用户无法判断哪些更改尚未生效。
- **单独处理密码。** 修改密码需要验证旧密码。如果把密码放进个人信息表单，用户修改姓名时可能误将密码一同保存。
- **邮箱使用 email 类型。** 这一类型自带校验、键盘适配和自动填充，无需在页面中为普通文本框另写校验。

## 供 AI 复制的示例

```html
<!-- SIMAI Framework 方案“个人资料”。
使用规则：
1. 个人信息使用 sf-form labels="start" guard。在 sf-form-submit 中调用 preventDefault()，设置 form.busy = true，收到成功响应后调用 form.saved()。
2. 邮箱使用 propertyType "email"，电话使用 "phone"。
3. 外观使用独立的 sf-form apply="instant"，更改立即生效，无需按钮。
4. 密码和会话各占一行并配有按钮。退出其他设备时使用 sf-confirm appearance="inline" status="danger"。 -->
<sf-form labels="start" guard label="个人信息">
  <script type="application/json" data-sf-settings>
    {"fields": [
       {"key": "name", "label": "姓名", "propertyType": "string", "required": true},
       {"key": "mail", "label": "邮箱", "propertyType": "email", "required": true}],
     "value": {"name": "林悦", "mail": "lin@example.com"}}
  </script>
</sf-form>
```
