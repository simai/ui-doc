---
title: "变更生命周期"
description: "Framework 的公共名称（HTML 属性、取值、事件、类、令牌、实用类、选项、对象属性或组件）在移除前都会提前公告。"
---

# 变更生命周期

公共名称在移除前会提前公告。每次涉及属性、取值、事件、类、令牌、实用类、选项或组件的此类变更都会记入日志。旧名称在过渡期内继续可用，到预告的日期才会移除。本文介绍这一流程。如何把变更应用到项目中，见[更新项目](/zh-hans/guide/connection/updating/#更新项目)。

生命周期规则位于 `ui-source` 仓库的 `contracts/lifecycle-policy.json` 和 `simai.change-lifecycle` 标准中。

## 按日期移除

已弃用的名称**按日历日期**移除。弃用时即公布移除日期，项目可以提前安排切换到规范名称。

## 两个阶段

1. **兼容期**（`compat`）。旧名称作为别名仍然有效。日志会给出替代名称和移除日期。文档示例仅使用规范名称，各组件参考页的“旧名称”表列出历史命名。如果组件通过别名读取旧名称，运行时会记录到 `SF.deprecations`。默认情况下不输出控制台警告（见[查看运行页面中的弃用项](#查看运行页面中的弃用项)）。
2. **已移除**（`removed`）。分发包已移除处理旧名称的代码。组件不再读取旧名称，`SF.deprecations` 也不再记录它。日志条目永久保留，方便仍锁定任意旧版本的项目升级。

## 时间安排

每月 1 日执行**清理**。
- 从弃用之日算起，**至少经过 30 天后的首次清理**才会移除该名称。
- 每个条目的期限**最多可延长一次，最长 30 天**。必须在到期前说明哪个产品仍依赖该名称，以及何时迁移。
- 清理前 **7 天**，Framework 检查会对即将到期的条目发出警告，但不会因此失败。

例如，10 月 9 日弃用，30 天后为 11 月 8 日，此后第一个月初是 **12 月 1 日**。9 月 30 日弃用的名称会在 11 月 1 日移除。

如果日志中仍有已过移除日期的兼容期条目，发行版便无法发布。这样可确保旧名称不会超期留在分发包中。

## 变更日志

**变更日志**是公开仓库 [`simai/ui-source`](https://github.com/simai/ui-source) 中的机器可读文件 `contracts/changes/journal.json`（格式为 `simai.change-journal`）。日志和 `sf-upgrade` 工具均位于 `ui-source`，不随 `ui` 发布（见 [sf-upgrade 工具](/zh-hans/guide/connection/updating/#sf-upgrade-工具)）。所有需要项目修改的变更都记在这里。日志只追加，从不删除历史条目。

文件是一个 JSON 对象，包含格式名称、生命周期规则引用和条目列表：

```json
{
  "schema": "simai.change-journal",
  "schema_version": 1,
  "policy": "contracts/lifecycle-policy.json",
  "records": [
    {"id": "attribute-type-to-appearance", "stage": "compat", "…": "…"}
  ]
}
```

脚本通过 `records` 字段读取条目。各字段含义如下：

| 字段 | 含义 |
|:---|:---|
| `id`、`summary`、`recorded_on` | 改了什么、为什么改以及记录日期 |
| `kind` | 变更类型：`attribute` HTML 属性、`value` 取值、`event` 事件、`class` 类、`token` 令牌、`utility` 实用类、`option` 选项、`property` 对象属性、`component` 组件、`behaviour` 行为、`format` 数据格式名称、`global` 为 `window.SF` 中的名称 |
| `items` | 各旧名称（`from`）、替代名称（`to`）和相应组件（`component`）；省略 `component` 的项目适用于所有组件 |
| `deprecated_on`、`remove_after` | 弃用日期和移除日期。条目不含版本号。凡发行版所用的源码（发行记录的 `build_inputs.source.commit`）已包含该条目，规则便适用于该版本 |
| `stage` | `compat` 或 `removed` |
| `rewrite` | 是否可自动替换（`rename-attribute`、`rename-value`、`rename-event`、`rename-class` 等，或 `replace-component`）、需手动处理（`manual`），或无可替换的名称（`none`） |
| `examples`、`manual` | 替换前后的示例以及手动修改说明 |
| `extended_to`、`extension_reason` | 延期日期和原因（如果有） |
| `removed_on`、`removed_in_pair` | 移除日期及对应发行版本 |

条目示例（已简化，`items` 中仅保留一个组件）：

```json
{
  "id": "attribute-type-to-appearance",
  "stage": "compat",
  "kind": "attribute",
  "items": [{"component": "sf-button", "from": "type", "to": "appearance"}],
  "deprecated_on": "2026-10-09",
  "remove_after": "2026-12-01",
  "rewrite": "rename-attribute",
  "examples": {
    "before": "<sf-button type=\"outline\">",
    "after": "<sf-button appearance=\"outline\">"
  }
}
```

条目本身说明能否自动替换（`rewrite`）、旧名称可用到哪一天（`remove_after`），以及正确的代码写法（`examples`）。工具如何使用这条记录，见[示例：应用日志条目](/zh-hans/guide/connection/updating/#示例-应用日志条目)。

日志内容每月都会变化。请查看日志文件获取当前完整列表。

## 查看运行页面中的弃用项

Smart 组件会记录通过别名读取的已弃用属性及其取值。可在浏览器中查看列表：

```js
SF.deprecations.list();
```

每行包含组件名、类型（属性或取值）、旧名称、规范名称和出现次数。控制台默认不输出警告。如需实时警告，请在根元素上添加属性：

```html
<html data-sf-deprecations="warn">
```

也可以执行 `SF.deprecations.warn = true`。

列表的覆盖范围如下：

- `core.js` 加载后即提供 `SF.deprecations`，即使页面上没有 Smart 元素。Smart 组件读取旧名称时才会填入记录。
- 它只显示 Smart 组件解析的 HTML 属性及其值。
- 只有通过别名读取的旧名称才会被记录。某些旧名称由组件自己的代码解析，即使设置 `data-sf-deprecations="warn"` 也不会显示，例如 `sf-badge` 的 `scheme` 使用旧状态词时。各组件参考页“旧名称”表的“状态”列说明哪些名称会被记录。列表为空不代表页面没有旧名称，完整检查需要 `sf-upgrade`。
- 列表不显示旧类名、实用类、令牌或事件名，需用 `sf-upgrade` 扫描项目源码（见 [sf-upgrade 工具](/zh-hans/guide/connection/updating/#sf-upgrade-工具)）。例如 `token-heading-font-unused` 条目规定，2026-12-01 后将从核心移除不被任何规则读取的 `--sf-heading--font-family`、`--sf-heading--font-weight` 和 `--sf-heading--font-style`。普通标题（`h1`–`h6`、`sf-h-1`…`sf-h-6`）的字体和字重使用 `--sf-heading--family` 和 `--sf-heading--weight`；展示标题 `sf-display-*` 使用 `--sf-display--family` 和 `--sf-display--weight`，也可给标题添加自定义类。手动迁移时，将值移到这些变量并从项目主题移除旧变量（见[全部变量](/zh-hans/guide/colour/all-tokens/)）。
