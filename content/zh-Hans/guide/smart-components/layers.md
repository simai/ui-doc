---
title: "对话框与面板"
description: "了解模态框、侧面板、弹出层、菜单、下拉列表和通知如何共用浮层栈、管理焦点并报告关闭原因，以及如何通过规则请求用户确认。"
---

# 对话框与面板

对话框、侧面板、弹出层、菜单、下拉列表和通知都显示在页面上方。SIMAI Framework 核心使用同一个栈管理这些浮层。本页介绍浮层栈、焦点管理、如何标记关闭原因，以及怎样通过组合规则请求用户确认。

## 共享浮层栈

显示在页面上方的每个组件都在**文档的共享浮层栈**中注册，并声明以下信息：

```json
"layer": {"kind": "modal", "locks-page": true, "traps-focus": true}
```

| 字段 | 含义 |
|:---|:---|
| `kind` | `modal` 表示对话框，`panel` 表示面板，`surface` 表示弹出层，`toast` 表示通知。 |
| `locks-page` | 锁定页面滚动。 |
| `traps-focus` | 将键盘焦点限制在浮层内。 |

- 栈根据打开顺序，从同一组令牌中为各浮层分配 z-index。最后打开的浮层位于最上方。
- 只有最上层处理 Escape、浮层外部的点击和 Tab，下面的浮层不响应这些操作。

## 记录浮层的来源

浮层通过 portal 渲染到宿主外部（`body` 末尾）时，仍会携带：

- 宿主的实际 `lang` 和 `dir`；
- 最近一个声明了主题的祖先元素所提供的主题；
- 宿主公开声明的 CSS 变量的计算值。

因此，浮层的外观和语言与它仍在宿主位置时一致。如果声明了 `locks-page`，它也仍会锁定页面。

## 焦点

带有 `traps-focus` 的浮层会执行以下操作：

- 打开时将焦点移入浮层。
- 位于栈顶时，让 Tab 和 Shift+Tab 在浮层内部循环。
- 关闭时，将焦点还给打开时获得焦点的元素。如果该元素已不存在，则依次尝试新的栈顶浮层、最近的页面地标（landmark），最后回退到 `body`。

关闭栈中较低位置的浮层不会移动焦点。

## 带原因的关闭

关闭之前，浮层发出**可拒绝的请求** `<tag>-close {reason, unsaved}`；实际关闭后，再发出说明结果的事件 `<tag>-closed {reason}`。

| `reason` | 触发关闭的操作 |
|:---|:---|
| `close` | 点击浮层自身的关闭按钮。 |
| `escape` | 按下 Escape。 |
| `outside` | 点击遮罩或浮层以外的区域。 |
| `cancelled` | 显式执行取消动作。 |
| `api` | 规则或脚本请求执行动作。 |

- `unsaved` 来自浮层的 `unsaved` 设置，由页面直接设置，或与表示“表单已修改”的数据键绑定。
- `dismissible: false` 禁用 `escape` 和 `outside` 两种关闭方式，显式请求的动作仍可执行。
- 面板将 `cancel` 动作转换为 `close {reason: cancelled}`。

```js
const panel = document.querySelector('#record');
panel.addEventListener('sf-drawer-close', (event) => {
  if (event.detail.unsaved && !confirm('关闭? 输入的内容不会保存.')) {
    event.preventDefault();
  }
});
```

## 请求用户确认

规则步骤 `ask` 打开浮层并等到它关闭，返回 `{accepted, reason, value}`。

- 只有触发浮层的确认动作时，`accepted` 才为真，例如使用页脚中承担 `confirm` 角色的控件，或带有 `data-sf-action="<id>.confirm"` 的按钮。
- 回答写入该步骤指定的键，并保留原因链。后续规则可以检查回答，例如 `{"check": {"left": {"key": "answer.accepted"}, "op": "yes"}}`。

```html
<sf-modal id="ask-delete" heading="删除记录?">
  <p slot="content">记录删除后无法恢复.</p>
  <div slot="footer" class="flex gap-1/2">
    <button type="button" class="sf-button sf-button--danger sf-button--size-1" data-sf-action="ask-delete.confirm">
      <span class="sf-button-text-container">删除</span>
    </button>
    <button type="button" class="sf-button sf-button--outline sf-button--on-surface sf-button--size-1" data-sf-action="ask-delete.close">
      <span class="sf-button-text-container">取消</span>
    </button>
  </div>
</sf-modal>
```

## 另请参阅

- [规则](/zh-hans/guide/smart-components/rules/)包含带 `ask` 的示例解析。
- [在页面中使用组件](/zh-hans/guide/smart-components/page/)介绍可拒绝的请求和 `data-sf-action`。
- [无障碍](/zh-hans/guide/smart-components/accessibility/)介绍按键及其动作。
