---
title: "面向 AI 的接口"
description: "了解如何生成和使用智能组件标准的机器可读摘要 simai.smart-component.ai.json，查阅规则、清单示例和部件目录，并用补丁编辑清单。"
---

# 面向 AI 的接口

标准提供机器可读的摘要 `simai.smart-component.ai.json`，其模式为 `simai.smart-component.ai.v2`。AI 工具可以借此在页面上使用智能组件、将部件组合成界面并编写规则。完整标准是规范性依据，摘要必须与之保持一致。

## 摘要的生成方式

每次发布时，`build-ai-summary.mjs` 根据四类来源生成摘要：

- 标准版本及其规则模型；
- 词汇表中的动词、变更和描述数据流状态的事实事件；
- 通过验证的清单示例，包括单个部件、记录视图、带确认的删除操作、延迟加载的分区、嵌套组合组件、联动表单，以及在备选分支中读取执行结果的列表。配套内容还有一份布局（选项卡位于 `<x-role>` 之上）和两份词典文件，涵盖角色文案、带复数形式的消息键、固定选项和列标题；
- 由 `build-parts-catalogue.mjs` 生成的部件目录 `parts-catalogue.json`。关于部件的信息全部取自这份目录。

**部件目录**汇集了 SIMAI Framework 及其组件集中实际发布的组件接口。接口名称按标准统一，实际组件标有 `real: true` 并注明源码位置；没有现成组件的任务使用测试环境中的替代部件，标有 `real: false`。面向用户的字符串设置（`label`、`text`、`title`、`placeholder`、`hint` 及以这些词结尾的名称）不计入接口：目录只在 `words` 中列出设置名。这样，AI 就知道固定文案应保存在词典中。验证工具也从同一目录查找部件，所以它验证的接口与 AI 看到的接口一致。

第 37 项检查用于确保摘要与标准一致。每个内嵌示例及其布局和词典都必须通过清单、组合和文案检查；摘要中的部件目录必须与 `parts-catalogue.json` 一致。

## 摘要的内容

| 分区 | 内容 |
|:---|:---|
| `model` | 接口的四个部分、`leaf` 与 `assembly` 两种组件、类型，以及允许的顶层字段。 |
| `assembly` | 数据键及其写入方、派生键、角色结构、规则（触发条件、步骤、读取、判断和并发执行）、执行顺序、边界、实例标识符和作用域。 |
| `host_answers`、`data_states` | 宿主响应（包括 `cancelled` 结果）和七种数据状态。 |
| `events`、`verbs` | 按动词命名的事件、DOM 名称模板、数据流事实、禁止的用法，以及词汇表中的所有动词、它们携带的内容和对应的俄语词条。 |
| `page` | `data-sf-action` 按钮和三种插槽。 |
| `look`、`language`、`naming` | 外观、语言选择顺序、命名规则、软件包前缀和保留名称。 |
| `first_paint`、`saving` | 骨架屏和组合组件首帧；清单的保存格式、补丁编辑与版本。 |
| `quality_profile` | 质量配置的数值，包括从 300 条记录起使用可视窗口、每条记录 30 个节点、渲染时限和因果链深度 32。 |
| `recipes` | 常见任务的实现方案。 |
| `do_not` | 禁止的操作。 |
| `manifest_examples` | 完整且有效的清单、布局和词典文件。可借鉴结构，名称应按实际用途填写。 |
| `parts_catalogue` | 可以使用的部件、它们的接口、`real` 标记及列在 `words` 中的文案设置。 |
| `source_files` | 标准、词汇表、示例、注册表和生成脚本的位置。 |

## 摘要示例

```json
{
  "schema": "simai.smart-component.ai.v2",
  "standard": "simai.smart-component 1.3.14",
  "vocabulary": "simai.smart-vocabulary 1.1.5",
  "events": {
    "declared_as": "the verb (open, saved, change)",
    "request": "<tag>-<verb> (sf-table-open)",
    "fact": "<tag>-<verb>ed (sf-property-view-saved)",
    "no": ["colons", "-intent suffix", "role names in DOM event names", "sf- in a manifest event name"]
  },
  "recipes": [
    {"task": "open a modal from a page button",
     "do": "<button data-sf-action=\"<modal-id>.open\">"}
  ],
  "parts_catalogue": {
    "parts": {
      "sf-search-field": {"real": false, "family": "field",
        "words": ["label", "placeholder"],
        "values": {"query": {"type": "string", "default": ""}},
        "events": {"change": {"carries": {"query": "string"}}},
        "actions": {"reset": {}}}
    }
  },
  "quality_profile": {"window_from_entries": 300, "nodes_per_entry": 30, "cause_chain_depth": 32}
}
```

## AI 如何使用摘要

1. **读取模型。** 每个智能组件都公开设置、值、事件和动作四个列表。AI 通过这四个列表了解组件的接口。
2. **从目录中选择部件。** 只绑定已声明的设置和值，按动词监听已声明的事件，仅请求已声明的动作。合作伙伴包中的部件通过 `accepts` 接口接入。
3. **复用示例的结构。** 新建组合组件时，从 `manifest_examples` 中选择最接近的示例，保留结构，按应用场景更改名称。
4. **使用现成方案。** `recipes` 包含从服务器显示记录、按条件显示部件、按键计算总计、添加或移除行、防止重复提交、显示并停止流式响应、接入合作伙伴组件、分页、设置表格列标题、将宿主错误转为文案，以及在组合组件内部向部件传递端口等方案。
5. **对照 `do_not` 自查。** 例如，清单中不得编写表达式、循环或字符串拼接；修改操作不能使用 `latest`；不能在清单中用 DOM 事件全名声明事件；固定设置、选项或列的用户文案不得写入清单；部件不可直接相连，也不应在产品内部另写组件。
6. **核对词汇表。** 从 `verbs` 中选择事件动词。只有确实没有合适的动词时，才定义组件自己的动词。

## 通过补丁编辑清单

AI 通过 JSON Patch（RFC 6902）修改现有清单。工具写回时保留未编辑的字节，使差异只反映实际更改。修改规则前，补丁先核对规则标识符：

```json
[
  {"op": "test", "path": "/rules/2/id", "value": "r-open"},
  {"op": "replace", "path": "/rules/2/steps/0/to", "value": {"from": "id"}}
]
```

如果该位置已换成其他规则，补丁就不会应用。修改后的清单必须通过与其他清单相同的检查。

## 摘要的位置

摘要、标准、词汇表和俄语简版统一迁移到 `simai/ui-source` 的 `src/core/contracts/standards/simai.smart-component/<版本>/` 目录。

## 使用规则

[使用 AI](/zh-hans/guide/standards/ai/)介绍 SIMAI Framework 的通用 AI 工作规则，包括依据来源的优先级、禁止事项和结果报告。`simai.ai-development` 标准的要求见[标准一览](/zh-hans/guide/standards/map/#使用-ai-开发-simai-ai-development)。智能组件还应遵循以下规则：

- **先读契约。** 组件的机器可读契约是 `component.json` 清单和本摘要，先查阅它们，再看代码或截图。
- **只使用已声明的接口。** 页面和项目代码只使用清单中的设置、值、事件和动作，公开的 CSS 变量，以及 `window.SF` 中的公开名称（参见 [JavaScript API](/zh-hans/guide/connection/js-api/)）。不要照搬其他库的属性，也不要在新标记中使用旧名称。
- **修改源文件。** 编辑组件目录中由作者维护的五个文件，再重新生成其余文件，详见[作者指南](/zh-hans/guide/smart-components/authors/)。
- **按实际需要声明端口键。** 声明组件读取的每一个端口键，避免为假设中的未来用途增加键。
- **不要用 JSON 复制 `detail`。** 如果事件内容可能包含文件或日期，用 JSON 序列化再反序列化会改变这些值。
- **在浏览器中检查。** 在项目锁定的发行版本上进行验证，并在报告中说明已验证和未验证的范围。

## 另请参阅

- [名称与共享词汇](/zh-hans/guide/smart-components/names/)是动词和数据术语的人工阅读版。
- [规则](/zh-hans/guide/smart-components/rules/)介绍 `assembly` 分区描述的规则结构。
- [Studio 编辑器](/zh-hans/guide/smart-components/studio/)介绍清单如何保存，以及重命名会改变什么。
- [使用 AI](/zh-hans/guide/standards/ai/)介绍 AI 使用 SIMAI Framework 的通用规则。
