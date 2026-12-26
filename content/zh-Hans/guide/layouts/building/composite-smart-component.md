---
title: "布局中的复合组件"
description: "复合智能组件通过实现支持的插槽加入布局，并通过 `layout.scope` 连接相邻组件。"
---

# 布局中的复合组件

复合智能组件将多个智能组件整合为一个交互流程（参见[组件组合](/zh-hans/guide/smart-components/assemblies/)）。它在布局中表现为带有插槽的类型，每个插槽都须有对应的实现。例如，复合组件可为工具栏、内容和分页控件声明插槽。

将复合组件置于共同的 `layout.scope` 父节点下，就能**无须编写项目代码进行连接**。父节点的路由将一个组件的输出传递给另一个组件的输入。例如，一个表格中选中的行可作为另一个表格的上下文，后者进入加载状态，通过意图向应用请求数据。关于路由、类型化端口和应用响应，参见[角色与连接](/zh-hans/guide/smart-components/assemblies/)和[服务器数据](/zh-hans/guide/smart-components/data/)。

在布局中，路由只引用**端点和已公开的端口**。校验文档时，如果路由指向不存在的端口，或端口值类型不兼容，就会报错（参见[路由值类型](/zh-hans/guide/layouts/reference/value-types/)）。放置在页面的命名区域中、与其他组件并列的复合组件称为[界面片段](/zh-hans/guide/layouts/building/interface-fragments/)。

复合组件的插槽只有经过实现和测试验证，才成为契约的一部分。使用清单中没有声明的插槽会返回 `slot_unknown`（参见[插槽规则](/zh-hans/guide/layouts/building/slots/#插槽规则)）。带筛选器的表格或分步向导等可复用流程适合做成复合组件。对于多个部件无法构成可复用组件的独有页面，可以使用内置类型和区块构建。
