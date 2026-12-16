---
title: "设计原则"
description: "贯穿本指南的框架设计原则。"
---

# 设计原则

本指南的其余部分均遵循以下原则。

1. **单一事实来源。** 只在源码中修改框架，发行包由源码生成。文档、参考资料和机器可读契约均基于同一份源码生成并与之核对。
2. **发布与版本锁定。** 项目使用指定的框架版本。升级时应主动选择新的发布版本。
3. **可预期的变更。** 公开名称在移除前会发出通知。凡是需要项目修改的变更，均在变更日志中注明移除日期，并遵循[变更生命周期与兼容性](/zh-hans/guide/connection/change-lifecycle/)所述的流程。
4. **同一问题采用同一规则。** 所有控件共享尺寸阶梯、配置名称、颜色角色和值变更事件 `change`。违反这些规则应视为缺陷。
5. **Web 标准。** 框架使用浏览器原生能力，包括 CSS 变量、级联层、`light-dark()`、支持从左到右和从右到左书写的逻辑属性、HTML 自定义元素（Custom Elements）以及键盘无障碍操作。项目无需打包工具或 npm。
6. **机器可读契约。** 智能组件有清单，变更有日志，发行包有发布记录，布局有 JSON Schema。指南面向人，契约面向 AI 和自动检查，两者描述相同的行为。
7. **开放的基础。** Core、加载器、工具类、组件、智能组件、标准和端口均采用 Apache 2.0 许可证，可用于商业项目。该许可不授予 SIMAI 和 SIMAI Framework 名称的使用权。产品包中的组件遵循所属产品的许可证（见[产品组件包](/zh-hans/guide/introduction/structure/#产品组件包)），发行包中的第三方代码保留其原有许可。
8. **通过包扩展框架。** 各项目共用同一个核心，因而可以集中更新。加载器、智能组件基础和语言系统只通过以下已声明的扩展点进行扩展：
   - 包注册：使用 `SF.RuleLoader.registerPackage` 与 `SF_BOOT_CONFIG.packages` 声明，见[组件包](/zh-hans/guide/connection/loader/)。
   - 语言注册：使用 `SF.language.register` 和 `SF.language.registerAll`，见[自定义语言与显式选择语言](/zh-hans/guide/size-and-type/language/)。
   - 主题选择：见[页面如何选择主题](/zh-hans/guide/colour/themes/)和[自定义项目主题](/zh-hans/guide/colour/themes/)。
   - 组合类型注册表：见[构建与渲染 API](/zh-hans/guide/layouts/reference/api/)和[自定义类型](/zh-hans/guide/layouts/reference/custom-type/)。

   用于扩展框架的组件包，是由其维护者提供且符合 `simai.component-package` 标准的一组智能组件（见[产品组件包](/zh-hans/guide/introduction/structure/#产品组件包)和[组件包（`simai.component-package`）](/zh-hans/guide/standards/map/)）。包只添加功能，不替换框架文件，也不改写页面上的框架代码。公开扩展 API 提供兼容性保证，其变更均通过变更日志发布，见[变更生命周期与兼容性](/zh-hans/guide/connection/change-lifecycle/)。
