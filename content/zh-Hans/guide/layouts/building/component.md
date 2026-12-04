---
title: "组件"
description: "常规组件通过带有清单和渲染器的注册类型加入布局。"
---

# 组件

常规组件（参见[什么是组件](/zh-hans/guide/components/what-is/)）以**注册类型**的形式加入布局。类型清单规定允许的数据、设置和变体。组件的 HTML 标记由该类型的渲染器生成，无须在 JSON 中重复。对于无须管理复杂状态的按钮、卡片、字段或菜单，可以使用常规组件。需要自行管理状态的元素参见[布局中的智能组件](/zh-hans/guide/layouts/building/smart-component/)。

```json
{
  "id": "product-42",
  "type": "project.product-card",
  "data": {"title": "扶手椅", "price": "RUB 12,900"},
  "presentation": {"preset": "catalog"}
}
```

此节点要求先注册 `project.product-card` 的清单和渲染器（参见[自定义类型](/zh-hans/guide/layouts/reference/custom-type/)）。未知属性或变体会在渲染前被校验器拒绝。组件参数以组件参考为准，本节仅说明组件如何加入节点树。
