---
title: "设置表单"
description: "记录或应用的设置页：用卡片划分分区，给字段加上标签，使用复选框、一组保存操作和结果通知。"
---

# 设置表单

用户在此页面修改网站、项目或个人资料的设置。将相关设置放入有标题的卡片，在最后一个分区下方提供“保存”和“取消”。校验错误显示在字段旁，保存成功后在屏幕角落显示通知。

## 示例

清空网站名称并点击“保存”。名称字段会显示错误并获得焦点。填写名称后即可保存，屏幕角落会显示通知。“取消”会恢复初始值。

:::example {id="recipes/settings-form/overview" label="网站设置" preview=sandbox log="change" log_console=true log_open=false}
:::

## 适用场景

- 设置超过五六项，且可以按用途分组。
- 所有更改需要通过一个按钮同时应用。

一两项即时生效的设置可直接在页面上用开关展示，无需“保存”按钮。密度、列和排序等显示选项放入[设置菜单](/zh-hans/smart/navigation/settings/)，仅含两三个字段的简短表单可放入对话框。网站从“所有网站”继承设置的情况见[后台设置页面](/zh-hans/recipes/edit/admin-settings/)。

## 状态

点击“保存”后，错误显示在对应字段旁，说明如何修正。保存期间按钮忙碌，无法重复提交。成功后给出简短确认；如果失败，保留表单中的更改，并在通知中提供“重试”。

:::example {id="recipes/settings-form/states" label="状态" preview=sandbox}
:::

## 手机端

在手机端，各分区依次纵向排列，字段占满可用宽度，标签位于字段上方。“保存”和“取消”并排放在表单下方。全屏打开示例并选择手机宽度即可查看。

:::example {id="recipes/settings-form/phone" label="手机端" preview=sandbox}
:::

## 信息密度

后台设置使用紧凑密度。在页面根元素上设置 `data-sf-density="compact"`，即可将字段、复选框和按钮缩小一级。

:::example {id="recipes/settings-form/density" label="信息密度" preview=sandbox}
:::

## 组成

| 部分 | 组件 | 设置 |
|:---|:---|:---|
| 标题和路径 | [页面标题](/zh-hans/smart/composite/page-header/) | 用 `heading` 指定标题，面包屑路径包含这些设置所属的记录 |
| 分区 | [卡片](/zh-hans/components/content/card/) | 使用带有 `h2` 标题的 `section.sf-card`。卡片间距为 `gap-3`，内部使用卡片自带的内边距。表单列不超过 `max-w-h0` |
| 文本字段 | [文本输入框](/zh-hans/smart/forms/inputs/)、[多行输入框](/zh-hans/smart/forms/textarea/) | `label` 位于字段上方，`hint` 提供说明，必填字段设置 `required` 和 `error-message` |
| 单项选择 | [单选按钮](/zh-hans/smart/forms/radio/) | 放在带有 `legend` 的 `fieldset` 中，使用 `description` 说明选项 |
| 启用或停用 | [复选框](/zh-hans/smart/forms/checkbox/) | 提供 `label` 和 `description`。需要点击“保存”时使用复选框；开关用于即时生效 |
| 同一项信息的不同部分 | [文本输入框](/zh-hans/smart/forms/inputs/) | 城市和邮编放在同一行 `flex flex-wrap gap-1`。外层容器宽度按预期输入设置：邮编用 `w-e6`，城市用 `flex-auto w-f6` |
| 操作 | [按钮](/zh-hans/smart/actions/buttons/) | “保存”使用 `native-type="submit"` 和默认外观；“取消”使用 `native-type="reset"`、`appearance="ghost"`、`scheme="on-surface"` |
| 结果 | [通知](/zh-hans/smart/feedback/toast/) | 设置 `status="success"` 和 `duration="5000"`，放在屏幕角落带 `role="status"` 的容器中 |

## 无障碍

- 每个字段都有可见标签，提示和错误说明均与字段关联，屏幕阅读器可一并播报。
- 点击“保存”后如果有错误，焦点移到第一个有误的字段。
- “谁可以访问网站”单选按钮组使用带 `legend` 的 `fieldset`。
- 保存成功时播报“设置已保存”。
- 键盘顺序：按各分区的顺序经过字段，然后到“保存”和“取消”。

## 使用建议

:::example {id="recipes/settings-form/do-dont" label="使用建议"}
:::

- **弱化“取消”。** 红色表示删除或不可逆操作。“取消”不会破坏数据，使用无填充样式。
- **在字段旁显示错误。** 在错误字段下说明修正方法。仅在表单顶部显示“表单中有错误”会让用户自行查找问题。
- **把标签放在字段上方。** 保持标签始终可见，字段内部只放格式示例。在字段内充当占位符的标签会在输入时消失。
- **整个表单只设一个“保存”按钮。** 每张卡片各放一个按钮会让用户难以判断哪些更改已经保存。
- **字段保持默认描边外观。** 填充样式只用于表格上方的搜索和筛选。先放分区卡片，再放字段，避免将字段直接放在灰色区域。详见[表单的背景和分组](/zh-hans/guide/colour/forms/)。

在抽屉中展示同样的设置时，不再嵌套卡片，用标题和分隔线分组，见[抽屉中的筛选条件](/zh-hans/recipes/find/filter-drawer/)。手机端使用一列，城市和邮编上下排列，操作按钮位于表单末尾。

## 供 AI 复制的示例

```html
<!-- SIMAI Framework 方案“设置表单”，版本 ui-1ed6b6c9a040。
使用规则：
1. 后台页面根元素使用 data-sf-density="compact"。标题使用 sf-header-page，面包屑包含所属记录。
2. 表单使用 max-w-h0 单列布局。每个分区放在 section.sf-card 中，标题使用 h2 class="m-0 text-1 weight-medium"。
3. 每个字段上方都放 label，placeholder 仅作格式示例，hint 用作说明。使用默认描边外观，不用 appearance="filled"。城市和邮编属于同一项信息，放在 flex flex-wrap gap-1 行中。让外层容器控制宽度：邮编用 div class="w-e6"，城市用 div class="flex-auto w-f6"。
4. 必填字段设置 required 和 error-message。出错时页面设置 invalid 并聚焦字段。无需在表单顶部放通用错误条。
5. 对于单项选择，将 sf-radio 放入带 legend 的 fieldset。启用或停用选项使用带 label 和 description 的 sf-checkbox（需要保存时不用即时生效的 sf-switch）。
6. 在最后一个分区下方放一组操作：sf-button native-type="submit" text="保存"（默认外观）和 sf-button native-type="reset" appearance="ghost" scheme="on-surface" text="取消"。“取消”不使用 status="danger"。
7. 保存成功时，在屏幕角落的 role="status" 容器中显示 sf-toast status="success" icon="check_circle" duration="5000"。 -->
<div data-sf-density="compact">
  <sf-header-page heading="网站设置">
    <sf-breadcrumbs slot="path" aria-label="当前页面路径" items='[{"label":"网站","href":"/sites/"},{"label":"北风商店","href":"/sites/s1/"},{"label":"设置"}]'></sf-breadcrumbs>
  </sf-header-page>
  <form id="settings-form" class="flex flex-col gap-3 max-w-h0" novalidate>
    <section class="sf-card" aria-labelledby="settings-main">
      <h2 id="settings-main" class="m-0 text-1 weight-medium">基本设置</h2>
      <sf-input id="settings-name" name="name" label="网站名称" required error-message="请输入网站名称"></sf-input>
      <sf-input name="domain" label="地址" input-type="url" placeholder="https://example.com" hint="访客通过此地址访问网站"></sf-input>
    </section>
    <section class="sf-card" aria-labelledby="settings-access">
      <h2 id="settings-access" class="m-0 text-1 weight-medium">访问权限</h2>
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-2">
        <legend class="p-0 m-bottom-1 text-1/2 color-on-surface-variant">谁可以访问网站</legend>
        <sf-radio name="access" value="all" label="所有访客" checked></sf-radio>
        <sf-radio name="access" value="link" label="仅通过链接访问" description="网站不会出现在搜索结果中"></sf-radio>
      </fieldset>
      <sf-checkbox name="index" label="允许搜索引擎收录" checked></sf-checkbox>
    </section>
    <section class="sf-card" aria-labelledby="settings-address">
      <h2 id="settings-address" class="m-0 text-1 weight-medium">邮寄地址</h2>
      <sf-input name="street" label="街道、门牌号"></sf-input>
      <div class="flex flex-wrap gap-1">
        <div class="flex-auto w-f6"><sf-input name="city" label="城市"></sf-input></div>
        <div class="w-e6"><sf-input name="postcode" label="邮政编码" inputmode="numeric"></sf-input></div>
      </div>
    </section>
    <div class="flex flex-wrap gap-2">
      <sf-button native-type="submit" text="保存"></sf-button>
      <sf-button native-type="reset" appearance="ghost" scheme="on-surface" text="取消"></sf-button>
    </div>
  </form>
  <div id="settings-toasts" class="fixed block-end-b6 inline-end-b6 z-9 flex flex-col gap-2" role="status"></div>
</div>
<script type="module">
  const form = document.querySelector('#settings-form');
  const name = document.querySelector('#settings-name');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!String(name.value ?? '').trim()) { name.setAttribute('invalid', ''); name.focus(); return; }
    await fetch(form.action || location.href, {method: 'POST', body: new FormData(form)});
    const toast = document.createElement('sf-toast');
    toast.setAttribute('status', 'success');
    toast.setAttribute('icon', 'check_circle');
    toast.setAttribute('title', '设置已保存');
    toast.setAttribute('duration', '5000');
    document.querySelector('#settings-toasts').append(toast);
  });
</script>
```

## 另请参阅

- [记录详情](/zh-hans/recipes/edit/record-card/)：设置的入口
- [删除](/zh-hans/recipes/remove/delete/)：删除网站、重置数据等高风险设置
