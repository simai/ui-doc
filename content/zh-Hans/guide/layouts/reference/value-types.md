---
title: "路由值类型"
description: "`layout.scope` 路由允许传递哪些类型的值，了解每种值的结构、限制和拒绝规则。"
---

# 路由值类型

经 `layout.scope` 路由从组件输出端口送至另一个组件输入端口的值，必须属于指定类型。每种类型都有模式和校验规则。校验成功会返回不可变副本，失败则抛出 `TypeError`，不会自动转换类型。只有输入和输出的类型相同时，路由才有效，否则返回 `route_type_mismatch`。

## 类型名称

类型名不包含版本，例如 `record-ids`、`record-removed` 和 `collection-changed`。旧标识（如 `record-ids.v1`）表示相同类型。到 2026-12-01 为止，端口清单、片段描述、路由、`static sfPorts` 以及端口响应的效果均可使用旧标识。移除日期记录在[变更日志](/zh-hans/guide/connection/change-lifecycle/#变更日志)的 `value-types-without-version` 条目下。路由比较无版本名称，因此 `record-ids` 输出可连接 `record-ids.v1` 输入，反向也可。规则由 Composition Routing 1.1.0 定义。

框架内置的 `sf-table` 清单及 `<sf-page-host>` 输出使用旧标识，连接它们的路由接受两种形式。`SF.Composition.VALUE_TYPES` 的键同样使用旧标识。

## 通用规则

- 代码、端口清单模式（`distr/core/contracts/composition-port-manifest.v1.schema.json`）和片段描述模式 1.2.0（`distr/core/contracts/interface-fragment.v1.schema.json`）使用相同列表，两种模式均接受两种名称形式。浏览器中的 `SF.Composition.VALUE_TYPES` 为每个类型提供 `summary`、`schema` 和 `check(value)`。
- 每个值的 JSON 表示不得超过 64 KiB，超出时整个值都会被拒绝。
- 对象类型是封闭的，未声明的键或缺少必填键都会导致拒绝。
- 记录 ID 可以是最多 256 个字符且不含控制字符的非空字符串，也可以是 JavaScript 安全整数。修订版本同理，但字符串长度上限为 128 个字符。
- 集合名必须是非空字符串，最长 128 个字符，不含控制字符。
- 简短标识（`reason` 或计数器的 `key`）以小写拉丁字母开头，后面最多可接 127 个小写字母、数字、点、下划线、冒号或连字符，例如 `created`、`requests.new`。

## 复合组件内部传递的值

这些类型用于连接同一任务中的组件，例如把第一张表中的选中行作为第二张表的上下文。

| 类型 | 值 | 拒绝条件 |
|:---|:---|:---|
| `record-ids` | 最多 1000 个唯一记录 ID 的有序列表；空列表表示未选中任何记录 | 类型不是数组、超过 1000 项、ID 无效或重复 |
| `record-id` | 单条记录的 ID 或表示“无”的 `null` | ID 无效 |
| `text` | 最长 2000 字符的纯文本，不解释为标记或查询语言 | 不是字符串或超过 2000 字符 |
| `boolean` | 严格的 `true` 或 `false` | 任何其他值，包括 `0`、`1` 和 `"true"` |

## 页面级值

这些类型在同一页面的[界面片段](/zh-hans/guide/layouts/building/interface-fragments/)之间流转。它们说明**什么内容在何处发生了变化**，而不传递实际数据。收到 `record-changed` 的片段会以自身权限通过宿主端口重新读取记录。

| 类型 | 值结构 | 含义 |
|:---|:---|:---|
| `record-changed` | `{collection, id, revision, fields?}` | 集合中的记录发生变化，取得修订版本 `revision`；可选 `fields` 列出已变更字段的键，最多 256 个且不得重复 |
| `record-removed` | `{collection, id}` | 记录已从集合删除 |
| `collection-changed` | `{collection, reason}` | 集合变化，需要重新读取列表；`reason` 是简短标识，如 `created`、`imported`、`reordered` 或 `settings` |
| `files-moved` | `{ids, from, to}` | 文件已移动。`ids` 包含 1–1000 个唯一 ID；`from` 和 `to` 为文件夹，`null` 表示根目录 |
| `counter` | `{key, value}` | 指定计数器发生变化。`key` 是简短标识（如 `notifications`、`requests.new`），`value` 是非负整数 |
| `navigation` | `{url, region}` | 在命名区域中打开同一站点的地址。`url` 是路径，`region` 是区域名 |
| `preference-changed` | `{key}` | 用户修改了视图偏好；`key` 为 `SF.Preferences` 的键（`sf-table/<key>`、`sf-table/*`、`sf-admin-menu/main`），不传递具体设置值 |

拒绝规则：

- `record-changed` 缺少 `revision`、带多余键（如 `values`）、集合名为空或 `fields` 中有重复项时会被拒绝。
- `record-removed` 缺少 `id` 或 `id: null` 时会被拒绝。
- `collection-changed` 缺少 `reason`，或 `reason` 不符合简短标识规则（如 `Created!`）时会被拒绝。
- `files-moved` 的 `ids` 为空或包含重复项、文件夹既非有效 ID 也非 `null` 时会被拒绝。
- `counter` 的 `value` 为负数或小数、或 `key` 使用大写字母时会被拒绝。
- `navigation` 只接受以单个斜线开头、最多 2048 个字符的路径。外部站点地址（`https://…`）、无协议地址（`//…`）及 `javascript:` 均被拒绝。区域名以小写拉丁字母开头，后接最多 31 个小写字母、数字或连字符。
- `preference-changed` 的键不能为空、不能含空格，长度不得超过 256 个字符，也不能含有多余的 `value` 键。

## 校验值

`SF.Composition.checkPortValue(type, value)` 使用与 `sf-composition-scope` 交付前相同的规则校验值，返回冻结副本或抛出 `TypeError`。服务端可以从 `distr/core/js/composition/index.mjs` 调用相同函数。

```js
const moved = SF.Composition.checkPortValue('files-moved', {
  ids: [41, 42],
  from: null,
  to: 'f-2'
});
Object.isFrozen(moved); // true

try {
  SF.Composition.checkPortValue('navigation', {url: '//other.example/', region: 'content'});
} catch (error) {
  error instanceof TypeError; // true: 其他站点的地址
}
```

组件通过 `sf-port-output` 事件及 `detail: {port, value}` 发送值，通过 `sfPortInput(port, value, meta)` 接收。元素用 `static sfPorts = {outputs, inputs}` 声明端口和类型。`sf-composition-scope` 按输出类型校验值；无效值不会送达，路由会进入错误状态。

## 另请参阅

- [角色与连接](/zh-hans/guide/smart-components/assemblies/)：`layout.scope` 路由。
- [界面片段](/zh-hans/guide/layouts/building/interface-fragments/)：片段描述、输出与输入。
- [界面片段（`simai.interface-fragment`）](/zh-hans/guide/standards/map/)：规范要求。
- [诊断信息](/zh-hans/guide/layouts/reference/diagnostics/)：文档校验错误码。
