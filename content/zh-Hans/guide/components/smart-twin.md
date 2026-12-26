---
title: "普通组件与对应的智能组件"
description: "了解同名的普通组件和智能组件之间的关系，以及如何按页面需求选用。"
---

# 普通组件与对应的智能组件

许多组件都有一个同名的智能组件，例如 `.sf-button` 与 `<sf-button>`、`.sf-input` 与 `<sf-input>`。应该选哪一个，取决于页面需要的行为。

两者共用一套样式。智能组件会在内部生成**相同的类**：`<sf-button appearance="outline" scheme="primary" size="1">` 会生成 `<button class="sf-button sf-button--outline sf-button--primary sf-button--size-1">`。智能按钮的 Loader 规则明确依赖普通按钮组件，其样式正是由后者提供的。

这意味着：

- 智能按钮与手写标记生成的按钮外观相同，切换主题时两者都会更新。
- 设置名称一致：修饰类 `sf-button--outline` 与属性 `appearance="outline"` 表达同一种外观。
- 修正样式时只需改动普通组件一处。

按需求选择：

| 需求 | 适合的组件 |
|:---|:---|
| 只需要外观，由服务器或项目模板生成标记 | 普通组件 |
| 需要管理状态、事件、数据，或需要比原生控件更复杂的键盘交互 | 智能组件 |
| 使用浏览器原生提交表单 | 一般使用普通字段；需要额外交互逻辑时选智能组件 |

有关智能组件的内部结构，见 [智能组件](/zh-hans/guide/smart-components/)。

**另请参阅：** [组件的通用设置](/zh-hans/guide/components/settings/#组件的通用设置)、[智能组件](/zh-hans/guide/smart-components/)。
