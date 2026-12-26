---
title: "面板与属性字段"
description: "用不遮挡画布的面板展示内容块库和当前节点的属性。"
---

# 面板与属性字段

本页介绍编辑器的停靠侧栏，以及用于配置所选节点的属性字段。

## 侧栏

可以将内容块库和所选节点的属性放在画布旁边。`<sf-drawer>` 的 `docked` 模式会将面板设为页面的一部分，不显示遮罩，也不限制键盘焦点。带有 `data-sf-drawer-dock-host` 的容器会根据打开面板的宽度增加内边距。

```html
<div class="editor-page" data-sf-drawer-dock-host>
  <sf-editor-overlay for="canvas" accepts="blocks"></sf-editor-overlay>
  <div id="canvas"></div>
</div>
<sf-drawer id="blocks" docked open placement="inline-start" title="内容块">
  <sf-sortable group="blocks" mode="copy" label="内容块库">…</sf-sortable>
</sf-drawer>
<sf-drawer id="properties" docked open placement="inline-end" title="属性">…</sf-drawer>
```

面板行为如下：

- 左右面板可以同时打开，两侧内边距分别计算。
- 窄屏上面板覆盖在页面上方，页面宽度保持不变。
- 如果行内编辑器或拖动操作已处理 Escape，面板不会再次响应该键而关闭。
- 变量 `--sf-drawer-dock-block-start` 设置面板上方编辑器页头所占的高度。

停靠面板适合需要频繁在画布与设置之间切换的工作台。对于简短的确认操作或调整后立即返回页面的设置，请使用 `<sf-modal>` 或普通模态 Drawer。参见[侧栏](/zh-hans/smart/overlays/drawer/)。

## 节点属性字段

属性面板无需逐个类型手动编写。类型可提供**编辑器清单**（`simai.composition.editor-manifest`），描述允许编辑的字段：写入位置（`props`、`data` 或 `presentation`）、字段类型、边界、选项、默认值和标签键。

字段类型固定为 `choice`（列表选择）、`integer`（整数）、`text`（字符串）和 `toggle`（开关）。例如，区段可选择 `surface` 或 `contrast` 预设，分栏数取 1 至 12，标题级别取 1 至 6。

编辑器清单本身不会修改 Recipe 或 Document。权限提示仅提供用于查询产品注册表的名称，框架不据此授予或拒绝权限。翻译、权限、草稿、保存和发布均由产品负责。无脚本环境可以使用服务端备用渲染器 `renderFieldFallback` 显示字段，并用 `parseFieldSubmission` 解析提交的表单。
