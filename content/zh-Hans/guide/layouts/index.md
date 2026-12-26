---
title: "布局与组合"
description: "用可校验的 JSON 描述整个页面，在服务器或浏览器中构建页面，在编辑器中修改并完整发布。"
---

# 布局与组合

本节介绍如何描述**整个页面**，以便存储和校验、在服务器和浏览器上构建、通过鼠标编辑，以及在完整构建后一次性发布，避免访客看到半成品。

框架为此提供**布局**，即以 JSON 描述且可以校验的页面结构。代码中与布局有关的功能统称为**组合**（`SF.Composition` 和 `simai.composition.*` 模式）。

按照清单的生命周期术语，Recipe 处于 `experimental` 状态。标准已发布，外部项目的使用尚未通过验收。

本节以带两种页头样式的文章贯穿各章。一个 Recipe 包含共用的页面模板、页头位置和正文位置。配置决定使用紧凑或展开的页头，项目提供文章正文，框架据此生成完整的 Document，再渲染为 HTML。

搭建页面可从[布局的用途](/zh-hans/guide/layouts/introduction/what-is-layout/)读到[插槽与顺序](/zh-hans/guide/layouts/building/slots/)。要将布局接入产品及其数据，可从[模板、插入项与变体](/zh-hans/guide/layouts/building/recipe-templates-and-variants/)读到[内容与数据](/zh-hans/guide/layouts/content-and-data/)。开发编辑器时请参阅[页面编辑器](/zh-hans/guide/layouts/editor/)。[参考资料](/zh-hans/guide/layouts/reference/)提供技术细节，[布局示例](/zh-hans/guide/layouts/examples/)则逐一解析实例。

## 与其他章节的关系

以下章节介绍布局所依赖的技术。

- 可用作布局类型的组件见[什么是组件](/zh-hans/guide/components/what-is/)；智能组件、复合组件、路由和宿主端口见[组件组合](/zh-hans/guide/smart-components/assemblies/)和[服务端数据](/zh-hans/guide/smart-components/data/)。
- 如何使用片段组成工作界面并在不重新加载整个页面的情况下切换内容区域，见[界面片段](/zh-hans/guide/layouts/building/interface-fragments/)和[页面区域导航](/zh-hans/guide/layouts/building/region-navigation/)。
- 为生成的 HTML 设置样式所用的工具类见[布局工具类](/zh-hans/guide/utilities/layout/)。
- 锁定版本和升级见[如何锁定发布版本](/zh-hans/guide/connection/versions/)和[如何更新项目](/zh-hans/guide/connection/updating/#更新项目)。
- Composition Recipe 在框架标准中的位置见 [Recipe（`simai.composition-recipe`）](/zh-hans/guide/standards/map/)。自动检查和 AI 工作流程见[框架如何自检](/zh-hans/guide/standards/framework-checks/)和[配合 AI 使用](/zh-hans/guide/standards/ai/)。

## 本部分的章节

- [布局入门](/zh-hans/guide/layouts/introduction/)
- [构建布局](/zh-hans/guide/layouts/building/)
- [内容与数据](/zh-hans/guide/layouts/content-and-data/)
- [页面编辑器](/zh-hans/guide/layouts/editor/)
- [参考资料](/zh-hans/guide/layouts/reference/)
- [布局示例](/zh-hans/guide/layouts/examples/)
