---
title: "表单保存与错误处理"
description: "响应“保存”操作：提交时将按钮置为忙碌，成功后简短确认，出错时提供摘要、首个错误的跳转链接和选项卡错误计数，并处理编辑冲突。"
---

# 表单保存与错误处理

编辑一条记录可能要花较长时间，还要切换多个选项卡。点击“保存”后，用户需要知道是否已保存、第一处错误在哪里，以及是否有人同时修改了记录。保存期间按钮忙碌；成功后在角落简短提示“已保存”。出错时，在表单上方汇总错误，在字段旁说明原因，并在选项卡上标出数量。发生编辑冲突时，在通知中提供两种处理方式。

## 示例

选择模拟服务器响应后点击“保存”。如果选择三个错误，焦点会移到错误摘要。点击“前往第一处错误”，即可打开相应的选项卡并聚焦字段。

:::example {id="recipes/save-and-errors/overview" label="新闻" preview=sandbox log="sf-alert-action sf-tabs-change sf-notification" log_console=true log_open=false}
:::

## 适用场景

| 场景 | 做法 |
|:---|:---|
| 记录需要手动点击“保存”才会提交 | 使用本方案 |
| 字段很多，分布在多个选项卡上 | 使用本方案，并在选项卡上显示错误数量 |
| 两个人可能同时编辑同一条记录 | 使用本方案中的编辑冲突提示 |

以下场景可采用更简单的方式：

- 设置即时生效（例如开关或表格外观）时，无需显示“已保存”。
- 只有一个字段（例如搜索或订阅）时，在字段旁显示错误，无需摘要。
- 流程较长且顺序重要时，使用分步向导（见[步骤条](/zh-hans/smart/navigation/steps/)）。

## 组成

| 部分 | 组件 | 设置 |
|:---|:---|:---|
| 两处及以上错误时，在表单上方显示“未保存：有 N 个错误”，提供首个错误的跳转链接 | [提示消息](/zh-hans/smart/feedback/alert/) | 设置 `status="error"` 和 `action-text="前往第一处错误"`，将焦点移到摘要 |
| 选项卡的错误数 | [选项卡](/zh-hans/smart/navigation/tabs/) | 使用 `items[].errors` 计数，通过 `goToError()` 跳转 |
| 错误字段有红色边框和下方说明 | [文本输入框](/zh-hans/smart/forms/inputs/) | 设置 `invalid`、`error-message` |
| “保存”平时可点击，提交期间进入忙碌状态 | [按钮](/zh-hans/smart/actions/buttons/) | 设置 `loading` |
| “取消”低强调显示，与“保存”间隔 8 | [按钮](/zh-hans/smart/actions/buttons/) | 使用 `appearance="ghost"` 和 `scheme="on-surface"` |
| 在按钮下方提示“有未保存的更改” | 页面状态行 | 使用 `text-1/2 color-on-surface-variant` |
| 服务器响应：成功通知自动消失，“未保存”提示保留到手动关闭 | [`SF.notify`](/zh-hans/guide/functions/actions/notify/) | 使用 `status`、`title`、`action`，错误通知设为 `duration: 0` |
| 编辑冲突时在表单上方显示带两个操作的通知 | [提示消息](/zh-hans/smart/feedback/alert/) | 设置 `status="warning"`，`action-text` 为“查看对方的版本”，`secondary-action-text` 为“保存我的版本” |

## 状态

:::example {id="recipes/save-and-errors/states" label="状态" preview=sandbox}
:::

新记录打开时各字段为空。用户首次点击“保存”后才显示错误，避免在初次输入时打断操作。

## 手机端

页面采用单列布局，各选项卡均分一行，表单下方的按钮并排显示。将示例全屏打开并选择手机宽度即可查看。

:::example {id="recipes/save-and-errors/phone" label="手机端" preview=sandbox}
:::

## 信息密度

后台记录表单使用紧凑密度。在页面根元素上设置 `data-sf-density="compact"`，可让字段、选项卡和按钮一起缩小一级。

:::example {id="recipes/save-and-errors/density" label="信息密度" preview=sandbox}
:::

## 文案

| 场景 | 推荐 | 不推荐 |
|:---|:---|:---|
| 保存成功 | “已保存” | “数据已成功保存！” |
| 摘要 | “未保存：有 3 个错误” · “前往第一处错误” | “表单填写不正确” |
| 字段 | “仅可使用拉丁字母、数字和连字符。” | “格式不正确” |
| 编辑冲突 | “林悦于 14:32 修改了此记录” · “查看对方的版本” · “保存我的版本” | “版本冲突 (409)” |
| 网络断开 | “未保存：网络断开。更改仍保留在表单中。” · “重试” | “Network error” |

## 无障碍

- 点击“保存”后如果校验失败，焦点移到错误摘要（两处及以上），或直接移到唯一有误的字段。
- 错误字段标记为无效，错误说明与字段关联，以便屏幕阅读器一并播报。
- 选项卡连同数量一起播报，例如“搜索，两个错误”。
- 按钮忙碌时会播报正在处理，重复点击不会再次提交。
- 键盘顺序：当前选项卡中的字段 → “保存” → “取消”。用左右方向键切换选项卡。

## 使用建议

- **让“保存”保持可点击。** 禁用按钮无法告诉用户哪里有问题。允许点击，才能显示错误摘要并定位到第一处错误。
- **在字段旁显示错误。** 只有请求未能到达服务器时，才用浮动通知提示保存失败。
- **不要直接覆盖他人的修改。** 提供“查看对方的版本”和“保存我的版本”两个选项。

## 供 AI 复制的示例

```html
<!-- SIMAI Framework 方案“表单保存与错误处理”，版本 ui-1ed6b6c9a040。
使用规则：
1. “保存”使用 sf-button，保持可点击，不设 disabled。请求期间使用 loading。
2. 成功时调用 SF.notify({status: 'success', title: '已保存'})，通知自动消失。
3. 服务器返回字段错误时，字段使用 invalid 和 error-message，选项卡使用 tabs.items[].errors。至少两处错误时，在表单上方显示 sf-alert status="error" 和“未保存：有 N 个错误”，通过 action-text="前往第一处错误" 调用 tabs.goToError()，并聚焦摘要。一处错误时直接聚焦字段。
4. 网络断开或权限不足时调用 SF.notify({status: 'error', duration: 0, action: {label: '重试'}})，保留表单中的更改，并在按钮下方提示“有未保存的更改”。
5. 编辑冲突时在表单上方显示 sf-alert status="warning"，说明“<谁>于<时间>修改了此记录”，设置 action-text="查看对方的版本" 和 secondary-action-text="保存我的版本"。
6. “取消”使用 appearance="ghost" scheme="on-surface"，与“保存”间距为 8。 -->
<div id="summary"></div>
<sf-tabs id="tabs" aria-label="记录分区" items='[{"id":"main","label":"基本设置"},{"id":"seo","label":"搜索"}]'>
  <div slot="panel-0"><sf-input id="slug" name="slug" label="页面地址" required></sf-input></div>
  <div slot="panel-1"><sf-input id="seo-desc" name="seo-desc" label="搜索描述" required></sf-input></div>
</sf-tabs>
<div class="flex flex-wrap gap-1/3 m-top-2">
  <sf-button id="save" text="保存"></sf-button>
  <sf-button appearance="ghost" scheme="on-surface" text="取消"></sf-button>
</div>
<script type="module">
  const save = document.querySelector('#save');
  const tabs = document.querySelector('#tabs');
  save.addEventListener('click', async () => {
    save.setAttribute('loading', '');
    try {
      const answer = await fetch('/api/news/1', {method: 'PUT', body: new FormData()});
      if (answer.ok) return SF.notify({status: 'success', title: '已保存'});
      const {errors} = await answer.json(); // [{field, tab, message}]
      errors.forEach(({field, message}) => {
        const input = document.querySelector('#' + field);
        input.setAttribute('invalid', '');
        input.setAttribute('error-message', message);
      });
      tabs.items = tabs.items.map((tab) => ({...tab, errors: errors.filter((e) => e.tab === tab.id).length || undefined}));
      if (errors.length > 1) {
        const alert = document.createElement('sf-alert');
        alert.setAttribute('status', 'error');
        alert.setAttribute('heading', `未保存：有 ${errors.length} 个错误`);
        alert.setAttribute('action-text', '前往第一处错误');
        alert.addEventListener('sf-alert-action', () => tabs.goToError());
        document.querySelector('#summary').replaceChildren(alert);
        const focusBox = () => {
          const box = alert.querySelector('.sf-alert'); // 组件稍后才生成带边框的内部元素
          if (!box) return requestAnimationFrame(focusBox);
          box.tabIndex = -1;
          box.focus();
        };
        focusBox();
      }
    } catch {
      SF.notify({status: 'error', title: '未保存：网络断开', text: '更改仍保留在表单中。', duration: 0});
    } finally {
      save.removeAttribute('loading');
    }
  });
</script>
```

## 应用场景

- Larena 的记录表单：新闻、商品和页面。
- SIMAI Pro 的记录详情。
- 邮件中的草稿保存与发送。

## 注意事项

像示例中那样用字段、选项卡和通知组成表单。错误摘要、焦点和“有未保存的更改”提示由页面控制。

## 另请参阅

- [选择哪种消息](/zh-hans/recipes/notify/which-message/)
- [记录详情](/zh-hans/recipes/edit/record-card/)
- [选项卡](/zh-hans/smart/navigation/tabs/)、[文本输入框](/zh-hans/smart/forms/inputs/)、[提示消息](/zh-hans/smart/feedback/alert/)
