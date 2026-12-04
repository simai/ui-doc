---
title: "智能组件"
description: "了解 SIMAI Framework 智能组件标准 simai.smart-component 1.3.15 和 1.4 版的五文件目录结构，以及组件接口、初始视图、在元素上声明的端口、共享运行时、组合规则、服务器数据、合作伙伴软件包、本地化、无障碍和检查。"
---

# 智能组件

SIMAI Framework 的智能组件标准既适用于单个开关，也适用于整个管理后台界面。本章介绍如何将组件放到页面上、组合成界面、接入数据，以及编写自己的组件。

> **标准版本。** 本章基于 `simai.smart-component` 1.3.15、共享词汇表 `simai.smart-vocabulary` 1.1.5，以及 1.4 版组件目录结构，其中五个文件由作者编写。SIMAI Framework 的每个智能组件都有符合标准的清单和初始视图，目录也遵循 1.4 版结构。旧概念在新模型中的对应项见[与旧模型对照](/zh-hans/guide/smart-components/comparison/)。

## 组件模型概览

每个智能组件都公开同样的四类接口成员：

:::diagram {engine=mermaid title="智能组件接口：输入设置和动作，输出值和事件"}
flowchart LR
    settings["设置"] --> box["智能组件：部件或组合组件"]
    actions["动作"] --> box
    box --> values["值"]
    box --> events["事件"]
:::

- **设置**和**动作**是输入。页面或父组合组件提供设置，并请求执行动作。
- **值**和**事件**是输出，分别表示组件当前持有的状态和已经发生的事情。
- 页面、Studio 和 AI 工具接触到的公开接口仅包含这四个列表。

组件面向现代浏览器，仅依赖主流浏览器引擎普遍支持的功能。单个引擎独有的能力可作为可选增强。标准不指定最低浏览器版本，详见[浏览器](/zh-hans/guide/smart-components/runtime/#浏览器)。

组件在内部可以是作者直接用代码实现的**部件**，也可以是由多个部件组成的**组合组件**。后者由三个概念描述：

| 概念 | 含义 |
|:---|:---|
| **部件** | 在组合组件中承担搜索、列表、数据源等角色的组件。 |
| **数据** | 组合组件中具有名称的值，每个值只由一方负责写入。 |
| **规则** | 按“当……发生 → 仅当……成立 → 执行……”的顺序处理事件。 |

部件通过读写数据协作，由规则处理事件，无需直接调用彼此。组合组件公开的接口与部件相同，因此也可以嵌入更大的组合组件中。

## 按任务查阅

| 任务 | 相关页面 |
|:---|:---|
| 将组件放到页面上 | [组件模型](/zh-hans/guide/smart-components/model/)、[在页面中使用组件](/zh-hans/guide/smart-components/page/)、[插槽](/zh-hans/guide/smart-components/slots/) |
| 用组件构建界面 | [组合组件](/zh-hans/guide/smart-components/assemblies/)、[规则](/zh-hans/guide/smart-components/rules/)、[服务器数据](/zh-hans/guide/smart-components/data/)、[视图偏好](/zh-hans/guide/smart-components/view-preferences/) |
| 显示和编辑记录属性 | [按属性类型渲染字段](/zh-hans/guide/smart-components/field-renderers/)、[属性类型示例集](/zh-hans/guide/smart-components/property-types/) |
| 编写组件 | [组件目录与清单](/zh-hans/guide/smart-components/folder/)、[加载与共享运行时](/zh-hans/guide/smart-components/runtime/)、[标记与模板](/zh-hans/guide/smart-components/markup/)、[检查](/zh-hans/guide/smart-components/quality/)、[作者指南](/zh-hans/guide/smart-components/authors/) |
| 使用 Studio 或 AI | [Studio 编辑器](/zh-hans/guide/smart-components/studio/)、[面向 AI 的接口](/zh-hans/guide/smart-components/ai/) |
| 发布合作伙伴或项目组件 | [合作伙伴与项目包](/zh-hans/guide/smart-components/packages/)、[检查](/zh-hans/guide/smart-components/quality/) |

## 本节页面

- [组件模型](/zh-hans/guide/smart-components/model/)：了解接口的四个部分、类型、值、动作及其结果、副作用和版本。
- [在页面中使用组件](/zh-hans/guide/smart-components/page/)：在元素上监听事件、请求动作，绑定 `data-sf-action` 按钮，并处理可拒绝的请求。
- [组件目录与清单](/zh-hans/guide/smart-components/folder/)：了解开发目录、作者编写的五个文件、构建生成的文件、保留名称、完整清单、保存的视图、契约指纹和示例。
- [标记与模板](/zh-hans/guide/smart-components/markup/)：编写 HTML 模板，从标记恢复状态，并接管已有的静态标记。
- [组合组件](/zh-hans/guide/smart-components/assemblies/)：定义只有一个写入方的数据、派生键、角色、绑定和布局；按条件显示部件，为每条记录创建角色，并区分对外接口、组件边界与实例作用域。
- [首屏渲染与延迟加载](/zh-hans/guide/smart-components/first-paint/)：在构建时为每个组件生成初始快照，由快照或实际数据行生成骨架屏，在代码运行前预留空间，再接管标记。组合组件分三个阶段渲染，避免布局偏移。部件可以立即启动，也可以在显示或展开时启动。
- [加载与共享运行时](/zh-hans/guide/smart-components/runtime/)：了解页面上智能元素共用的运行时、其 ABI、加载顺序和浏览器支持策略。
- [规则](/zh-hans/guide/smart-components/rules/)：配置触发条件、允许的步骤、读取与判断、等待宿主响应、备选分支、并发执行和循环防护。
- [服务器数据](/zh-hans/guide/smart-components/data/)：使用端口和在元素上声明的端口，处理首次响应、后台重新验证、数据源、宿主响应、七种数据状态、变更和数据流。
- [视图偏好](/zh-hans/guide/smart-components/view-preferences/)：保存用户对外观的调整，了解存储键、值的字段、`SF.Preferences`、宿主存储及重置方法。
- [插槽](/zh-hans/guide/smart-components/slots/)：在组件内呈现页面内容，为插槽定义接口，或为每条记录提供插槽。
- [表单字段](/zh-hans/guide/smart-components/forms/)：管理表单值、重置与校验，将组合组件用作表单，并处理继承的值。
- [按属性类型渲染字段](/zh-hans/guide/smart-components/field-renderers/)：使用 `SF.fieldRenderers` 根据记录属性的类型呈现只读字段、编辑字段和单元格。
- [属性类型示例集](/zh-hans/guide/smart-components/property-types/)：并排查看每种属性类型的只读视图和编辑控件。
- [记录、行与节点](/zh-hans/guide/smart-components/entries/)：处理记录状态、选择、单元格内的记录，以及长列表的可视窗口。
- [对话框与面板](/zh-hans/guide/smart-components/layers/)：管理共享的浮层栈、焦点和关闭原因，并向用户请求确认。
- [外观](/zh-hans/guide/smart-components/look/)：决定何时使用设置、模板或新组件，了解公开的 CSS 变量及其层级。
- [语言](/zh-hans/guide/smart-components/language/)：使用词典文件、规则中的消息键和固定列表的文案，了解语言优先级和复数形式。
- [无障碍](/zh-hans/guide/smart-components/accessibility/)：指定准确的无障碍名称、按键及其动作，定义组合组件向屏幕阅读器播报的内容。
- [名称与共享词汇](/zh-hans/guide/smart-components/names/)：为标签、动词和数据命名，并为旧名称提供别名。
- [合作伙伴与项目包](/zh-hans/guide/smart-components/packages/)：使用独立前缀，通过公开接口交互，并按包的主版本管理元素注册表。
- [检查](/zh-hans/guide/smart-components/quality/)：执行构建检查、发布前的后台测试、质量配置与 CI 检查，并使用调试日志。
- [作者指南](/zh-hans/guide/smart-components/authors/)：更改契约后重新生成文件，更改视图后重新生成快照，更改文件后更新版本。
- [Studio 编辑器](/zh-hans/guide/smart-components/studio/)：了解组合编辑器如何呈现组件模型，以及如何在打开和保存时保留所有信息。
- [面向 AI 的接口](/zh-hans/guide/smart-components/ai/)：使用机器可读的标准摘要、清单示例和部件目录，通过补丁修改清单。
- [与旧模型对照](/zh-hans/guide/smart-components/comparison/)：查找旧模型中的概念在新标准中的对应项。

## 参考资料

- 作者标准：`simai.smart-component` 1.3.15。1.4 版的五文件目录结构见 `simai/ui-source` 中的 `docs/developer/component-files-1.4-report.md`。
- 共享运行时和在元素上声明的端口：见 `simai/ui-source` 中的 `docs/developer/shared-runtime.md` 和 `docs/developer/early-port.md`。
- 关联说明、清单与版本核对：`simai.linkage` 1.0.0。
- 共享词汇、动词与状态：`simai.smart-vocabulary` 1.1.5。
- AI 摘要：`build-ai-summary.mjs` 根据标准、词汇表、示例清单和已发布部件的接口目录 `parts-catalogue.json` 生成 `simai.smart-component.ai.json`。

如有歧义，以英文版标准为准。
