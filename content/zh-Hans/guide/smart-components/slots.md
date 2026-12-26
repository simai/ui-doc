---
title: "插槽"
description: "使用普通插槽、覆盖设置的插槽、带 accepts 接口的插槽或按记录重复的插槽，将页面内容放入智能组件，并了解组件如何拒绝不兼容的内容。"
---

# 插槽

插槽是组件中供页面插入内容的位置，可容纳文本、按钮、整块内容或具有指定接口的部件。部件和组合组件都可以提供插槽。页面插入的内容始终归页面管理。

## 声明插槽

```json
"slots": {"content": {"default": true}, "footer": {}, "label": {"replaces": "label"}}
```

```html
<sf-modal id="edit" heading="编辑记录">
  <form slot="content">…</form>
  <div slot="footer">
    <button type="button" data-sf-action="edit.close">取消</button>
  </div>
</sf-modal>
```

| 字段 | 含义 |
|:---|:---|
| `default` | 未指定 `slot` 属性的内容放入此插槽。 |
| `replaces` | 插槽内容优先于指定设置的文本。 |
| `accepts` | 接收实现特定接口的部件，详见下文。 |
| `each` | 对每条记录重复此插槽，详见下文。 |
| `bind` | 为插入的部件声明绑定，方式与角色相同。 |

## 普通插槽

- 组件将页面提供的节点**移动到指定位置**，不复制节点，也不根据 HTML 字符串重建节点。因此，页面添加的事件处理器、节点状态及节点本身的身份都得以保留。
- 插槽内容发出的事件属于页面，不会传给组件内部的规则。
- 普通插槽中的内容只能通过公开动作向组合组件发出请求，例如 `data-sf-action="<宿主 ID>.<动作>"`，无法直接调用组合组件的规则。

## 接收部件的插槽

> **运行时尚未实现。** 标准定义了此功能，但当前的组合组件运行时尚未为这些插槽建立绑定。带有 `accepts` 或 `each` 的插槽不会连接其中的部件，也不会返回 `needs-template` 或 `unknown-slot`。

```json
"slots": {
  "detail": {"accepts": "record-view@1", "bind": {"settings.record-id": "chosen"}}
}
```

- **`accepts` 指定什么。** 它以 `<名称>@<主版本>` 指定接口，可以是共用特征，也可以是格式相同的接口目录。
- **哪些内容兼容。** 候选部件的清单必须在 `"implements"` 中声明相同接口及主版本，还要声明该接口所需的全部设置、事件和事件携带的字段，且类型一致。
- **事件名**由接口决定，格式为 `sf-<接口>-<动词>`，与插入内容的标签名无关。
- **何时检查。** 内容元素完成定义后才检查。组合组件等待定义的时间有限，默认上限为 1.5 秒。
- **绑定。** 带 `accepts` 的插槽和角色一样可以声明 `bind`。其中的部件承担名为 `<插槽>` 的角色，规则监听 `<插槽>.<事件>`。
- **在角色上使用相同接口。** 组合组件的角色也可以声明 `"accepts": "<名称>@<主版本>"`。合作伙伴包中的组件可通过插槽或此类角色加入 SIMAI 组合组件，详见[合作伙伴与项目包](/zh-hans/guide/smart-components/packages/)。

## 拒绝不兼容的内容

标准为带有 `accepts` 或 `each` 的插槽定义了以下拒绝原因。当前运行时尚未返回这些原因。

如果内容不兼容，或目标插槽没有在组件中声明，标准规定：

- 不将内容放入插槽，也不为其建立绑定；
- 将内容隐藏在宿主中，并添加 `data-sf-refused="<原因>"` 属性；
- 在日志中记录插槽、标签和拒绝原因。

| 原因 | 说明 |
|:---|:---|
| `no-interface` | 清单未声明 `implements`。 |
| `other-interface` | 部件实现的是其他接口。 |
| `major-mismatch` | 主版本不匹配。 |
| `missing-setting` | 缺少接口要求的设置。 |
| `missing-event` | 缺少接口要求的事件。 |
| `carries-mismatch` | 事件携带的字段类型不匹配。 |
| `not-defined` | 元素未在规定时间内完成定义。 |
| `needs-template` | 按记录重复的插槽收到的内容不是 `<template>`。 |
| `unknown-slot` | 组件没有声明这个插槽。 |

## 每条记录的插槽

> **运行时尚未实现。** 标准定义了此功能，但当前的组合组件运行时尚未为这些插槽建立绑定。带有 `accepts` 或 `each` 的插槽不会连接其中的部件，也不会返回 `needs-template` 或 `unknown-slot`。

一个节点无法同时出现在多行中。因此，按记录重复的插槽为每条记录创建一个模板实例，而不是移动页面上的同一个节点。

```json
"slots": {
  "row-tools": {"accepts": "row-tools@1", "each": "items",
                "bind": {"settings.record-id": "entry.id"}}
}
```

以下示例中的 `sf-record-list` 和 `sf-row-tools` 用于说明接口，发行包中没有这两个标签。

```html
<sf-record-list id="orders">
  <template slot="row-tools">
    <sf-row-tools></sf-row-tools>
  </template>
</sf-record-list>
```

- 指定 `"each": "<列表键>"` 的插槽只接受一个 `<template>`。其他内容会以 `needs-template` 为由被拒绝。
- 组合组件为每条记录创建一个模板实例，并根据插槽的 `bind` 建立绑定，例如 `"settings.record-id": "entry.id"`。
- 模板实例按记录标识符关联，重新渲染时会保留。
- 页面上的事件处理器不会复制到模板实例中，只绑定已声明的接口。
- 实例中的部件承担角色 `<插槽>[<记录标识符>]`。
- 只有 `each` 而没有 `accepts` 的插槽仅用于重复呈现内容。

## 另请参阅

- [组合组件](/zh-hans/guide/smart-components/assemblies/)介绍插槽绑定所遵循的角色与绑定模型。
- [Studio 编辑器](/zh-hans/guide/smart-components/studio/)介绍插槽在部件树中的呈现方式。
- [检查](/zh-hans/guide/smart-components/quality/)介绍插槽检查。
