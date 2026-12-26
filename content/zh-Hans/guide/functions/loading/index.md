---
title: "加载与就绪"
description: "等待 Loader 和 Smart 组件基础模块就绪，按需加载、创建元素，定义项目组件或获取组件集 API。"
---

# 加载与就绪

SIMAI Framework 分阶段加载：先是核心，再是 Loader、Smart 组件基础模块，最后是各个组件。使用这些函数可判断需要的部分是否就绪，或加载页面上尚未提供的部分。

- [等待 Loader 就绪](/zh-hans/guide/functions/loading/ready/)：等待 Loader 启动。
- [按需加载](/zh-hans/guide/functions/loading/loader/)：加载标记中没有的元素，监听页面区域中的新组件。
- [等待元素定义](/zh-hans/guide/functions/loading/when-defined/)：等待页面上已有的标签完成定义。
- [创建元素](/zh-hans/guide/functions/loading/create/)：在脚本中创建组件元素。
- [加载 Smart 组件基础模块](/zh-hans/guide/functions/loading/smart-base/)：在没有 Smart 元素的页面上获取基础模块。
- [定义 Smart 组件](/zh-hans/guide/functions/loading/smart/)：使用基类和模板函数编写项目组件。
- [组件集 API](/zh-hans/guide/functions/loading/package/)：访问组件集导出的函数。
