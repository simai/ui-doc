---
title: "复制内容"
description: "让用户复制完整的密钥、命令、编号或链接。用按钮名称说明复制对象，浏览器拒绝访问剪贴板时选中文本供手动复制。"
---

# 复制内容

用户经常需要将密钥、命令、订单号或链接粘贴到别处。将复制按钮放在值旁边，并始终复制完整值，即使屏幕只显示了一部分。按钮名称应注明复制对象。浏览器拒绝访问剪贴板时，按钮会选中文本并提示要按的快捷键。

## 示例

### 带密钥的字段

密钥比输入框长。点击输入框末尾的按钮即可复制完整密钥，下方会显示写入剪贴板的文本。

:::example {id="recipes/copy/key" label="API 密钥" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### 代码块

代码块上方的“复制”按钮复制完整代码。即使代码块显示行号，剪贴板中也不会包含行号。

:::example {id="recipes/copy/code" label="命令" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### 表格行

订单号和链接分别使用紧邻其值的复制按钮。每个按钮的名称都包含订单号。

:::example {id="recipes/copy/rows" label="订单" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### 并列的多个按钮

示例下方列出了屏幕阅读器会读出的按钮名称。每个名称都指明不同的复制对象。

:::example {id="recipes/copy/group" label="Webhook" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### 给普通按钮添加复制属性

当表格行或操作区已有按钮，需要和周围按钮保持相同外观时，给原按钮添加 `data-sf-copy` 指定文本，或用 `data-sf-copy-target` 指向元素。它会提供与复制按钮相同的反馈，无需额外的 CSS 类。

:::example {id="smart-components/copy-button/attribute" label="带复制属性的按钮" preview=sandbox log_console=true log_open=false}
:::

### 浏览器拒绝访问剪贴板

嵌入页面或网站策略可能不允许写入剪贴板。本例模拟这种情况。点击按钮后，密钥会被选中，按钮上方会提示要按的快捷键。

:::example {id="recipes/copy/denied" label="权限被拒" preview=sandbox log="sf-button-copy-copy-failed" log_console=true log_open=false}
:::

## 何时使用

| 复制对象 | 实现方式 |
|:---|:---|
| 输入框中的密钥、令牌或长标识符 | 在 `sf-input readonly` 的 `end` 插槽中放置 `sf-button-copy`，将完整密钥赋给 `value` |
| 命令或代码片段 | 有标题栏的代码块会自动添加“复制代码”按钮。没有标题栏时（`data-chrome="none"`），在代码块上方放置带 `target` 的按钮 |
| 表格行中的编号或链接 | 在值旁边放置小按钮，用 `value` 指定完整值 |
| 同一张卡片中的多个值 | 为每个值放置单独的按钮，并使用不同的名称 |
| 操作栏中的按钮或表格行中的图标 | 给自己的按钮（`sf-button`、`sf-button-icon` 或 `<button>`）添加 `data-sf-copy="文本"` 或 `data-sf-copy-target="#id"` |
| 段落中的行内代码 | 点击代码本身即可复制。参见[复制行内代码](/zh-hans/guide/functions/actions/code-copy/) |

数字、名称或单词等短文本很容易选中，无需专设复制按钮。

## 状态

成功后，按钮原地显示“已复制”，无需另弹通知。浏览器拒绝访问剪贴板时，按钮会选中文本，在上方提示快捷键，如上面的拒绝访问示例所示。对于经常复制的内容，可以放入只读输入框，并在框内末尾提供复制操作。

:::example {id="recipes/copy/states" label="状态" preview=sandbox}
:::

## 手机端

手机上输入框占满宽度，复制按钮位于框内。长值用省略号截断，但复制的始终是完整值。全屏打开示例并选择手机宽度即可查看。

:::example {id="recipes/copy/phone" label="手机端" preview=sandbox}
:::

## 密度

管理后台采用紧凑密度。根元素上的 `data-sf-density="compact"` 会将输入框和按钮缩小一档。

:::example {id="recipes/copy/density" label="密度" preview=sandbox}
:::

## 构成

| 部分 | 组件 | 实现方式 |
|:---|:---|:---|
| 值旁边的按钮 | [复制按钮](/zh-hans/smart/actions/copy-button/) | `target="#id"` 复制字段值或元素内的文本，`value` 直接指定文本 |
| 按钮名称 | [复制按钮](/zh-hans/smart/actions/copy-button/) | `label` 指明复制对象，例如“复制 API 密钥”或“复制订单号 ORD-2026-0042” |
| 图标 | [复制按钮](/zh-hans/smart/actions/copy-button/) | 链接使用 `icon="link"`，密钥使用 `icon="key"`，默认图标为 `content_copy` |
| 密钥输入框 | [文本输入框](/zh-hans/smart/forms/inputs/) | 设置 `readonly` 和 `default-value`，在 `end` 插槽内添加带 `value` 的复制按钮，作为无背景的后置操作 |
| 代码块 | [代码高亮](/zh-hans/components/content/highlight/) | 使用 `<pre><code data-lang="bash" data-lines>`。标题栏包含“复制代码”按钮。使用 `data-chrome="none"` 时，在代码块上方放置带 `target` 的 `sf-button-copy` |
| 表格 | [表格](/zh-hans/utilities/tables/tables-default-parameters/) | 在带 `text-1/2` 的 `table` 中，把 `size="1/2"` 的按钮放在单元格的值旁边，使按钮与行文字尺寸匹配 |
| 普通按钮 | [按钮](/zh-hans/smart/actions/buttons/)、[图标按钮](/zh-hans/smart/actions/icon-buttons/) | 设置 `data-sf-copy="文本"` 或 `data-sf-copy-target="#id"`，监听 `sf:copy-success` 和 `sf:copy-error` 获取结果 |
| 拒绝访问时的提示 | [复制按钮](/zh-hans/smart/actions/copy-button/) | 在反馈显示期间，按钮上方会提示“已选中，请按 Ctrl+C”（Mac 上为 ⌘C） |

## 无障碍

- 名称应明确复制对象，例如“复制 API 密钥”。
- 成功时向屏幕阅读器播报“已复制”，失败时播报具体错误。
- 用户可以通过键盘正常选择并复制只读字段中的值。
- 密钥等隐藏值通过名为“显示密钥”的按钮显示。

## 设计要点

:::example {id="recipes/copy/do-dont" label="设计要点"}
:::

- **按钮名称应指明复制对象。** 如果三个按钮都叫“复制”，屏幕阅读器用户无法区分。在表格中，按钮名称应包含相应的值，例如“复制订单号 ORD-2026-0042”。
- **复制完整值。** 从字段或完整文本读取数据。截短的“sk_test_51Hq…TqA2”粘贴到其他系统后无法使用。
- **只复制代码内容。** 行号方便阅读，但不应进入剪贴板。代码块自带的按钮和用 `target` 指向代码块的按钮都只复制代码。
- **拒绝访问时提供手动复制。** 按钮选中文本并提示快捷键，屏幕阅读器会以非打断方式播报同一提示。

## 供 AI 使用的代码

```html
<!-- SIMAI Framework 复制内容场景，版本 ui-1ed6b6c9a040。
实现规则：
1. 将 sf-button-copy 放在值旁边。target="#id" 读取字段值或元素文本，value 直接指定文本，二者只选一个。
2. 始终复制完整内容，以字段或完整文本为来源，不要使用屏幕上截短的字符串。
3. label 应写明对象，例如“复制 API 密钥”。表格中要带行内的值，例如“复制订单号 ORD-2026-0042”。避免多个按钮都叫“复制”。
4. 密钥字段使用 sf-input readonly 和 default-value，在 end 插槽添加 sf-button-copy，并将同一完整密钥赋给 value，使按钮以无背景操作的形式显示在输入框末尾。
5. 命令和代码使用 <pre><code data-lang="…" data-lines>。标题栏会自动添加“复制代码”，无需再放一个。隐藏标题栏时（data-chrome="none"），在代码块上方添加 sf-button-copy，用 target="#代码块ID" 指向它。复制结果不含行号。
6. 表格中将 sf-button-copy 放在单元格的值旁边，按钮尺寸应与文字一致：表格使用 text-1/2 时设置 size="1/2"。链接按钮使用 icon="link"。同一行的标签、值和按钮使用相同尺寸等级，文字为 1 时使用 size="1"。
7. 自定义复制按钮可在 <button>、sf-button 或 sf-button-icon 上设置 data-sf-copy="文本" 或 data-sf-copy-target="#id"。反馈相同，结果事件为 sf:copy-success {text, method} 或 sf:copy-error {code}。
8. 浏览器拒绝复制时（code 为 "denied"），按钮会自行选中文本并提示“已选中，请按 Ctrl+C”（Mac 上为 ⌘C），无需额外的提示。 -->
<div data-sf-density="compact">
  <section class="sf-card max-w-g8" aria-labelledby="key-heading">
    <h2 id="key-heading" class="m-0 text-1 weight-medium">API 访问密钥</h2>
    <sf-input label="API 密钥" name="api-key" readonly root-class="max-w-sm" default-value="demo-test-key-51Hq7Lr9Xc4Vb1Nm8Pz3TqA2xY6wE0rT8uI3oP5aS7dF">
      <sf-button-copy slot="end" value="demo-test-key-51Hq7Lr9Xc4Vb1Nm8Pz3TqA2xY6wE0rT8uI3oP5aS7dF" label="复制 API 密钥"></sf-button-copy>
    </sf-input>
    <div class="flex flex-wrap items-cross-center gap-1/2">
      <code id="webhook-secret">whsec_Zq41Lk0P</code>
      <sf-button-copy target="#webhook-secret" icon="key" label="复制 Webhook 密钥"></sf-button-copy>
    </div>
    <div class="flex flex-wrap items-cross-center gap-1/2">
      <code id="order-id">ORD-2026-0042</code>
      <sf-button-icon icon="content_copy" appearance="ghost" scheme="on-surface-variant" label="复制订单号 ORD-2026-0042" data-sf-copy-target="#order-id"></sf-button-icon>
    </div>
  </section>
</div>
```

## 另请参阅

- [复制按钮](/zh-hans/smart/actions/copy-button/)的全部设置
- [复制文本](/zh-hans/guide/functions/actions/copy-text/)介绍如何在自己的代码中复制
- [记录卡片](/zh-hans/recipes/edit/record-card/)中的路径和密钥复制按钮
