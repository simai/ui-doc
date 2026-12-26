---
title: "刷新区块"
description: "SF.FragmentRefresh 通过区块自身的链接和表单刷新图表、表格或计数器。页面其余部分保持原样。禁用 JavaScript 时，链接仍可正常使用。"
---

# 刷新区块

工作页面经常包含带有独立控件的区块，例如可切换周或月的图表、带筛选条件的表格或计数器。点击这类链接时，只需重新绘制对应的区块。Framework 核心的 `SF.FragmentRefresh` 按照[界面片段](/zh-hans/guide/layouts/building/interface-fragments/)标准（`simai.interface-fragment` 1.1.1，契约版本 1）处理刷新。

产品只需通过标记声明区块，无须编写专用脚本。区块的链接和表单仍是普通的 `<a href>` 和 `<form method="get">`。没有 JavaScript 时，它们会使用相应的 URL 参数加载整个页面。

## 启用

在页面外壳中启用一次刷新功能：

```html
<script>
  SF.FragmentRefresh.enable({scope: '/admin'});
</script>
```

| 设置 | 含义 | 默认值 |
|:---|:---|:---|
| `scope` | 启用刷新功能的路径前缀 | `/` |
| `onFullLoad` | 用于接管页面完整加载的函数 `(url, reason)` | — |
| `timeoutMs` | 等待响应的时限，单位为毫秒 | `10000` |

| 成员 | 行为 |
|:---|:---|
| `enable(options)` | 启用页面上的区块刷新。再次调用会替换设置。 |
| `disable()` | 禁用刷新并中止正在进行的请求。 |
| `refresh(element, url, {history})` | 从脚本按 URL 刷新区块。`history` 可取 `push`（默认）、`replace` 或 `none`。 |
| `contract` | `1`，即核心支持的契约版本。 |
| `enabled` | 启用刷新时为 `true`。 |

从 `core.runtime` 1.69.0 开始，执行 `core.js` 后就可以访问此对象。在调用 `enable()` 前，它不会执行任何操作。

## 区块标记

```html
<section data-sf-fragment="env.load-history"
         data-sf-fragment-keys="period scale"
         data-sf-fragment-mode="data"
         data-sf-fragment-contract="1">
  <nav aria-label="时段">
    <a href="?period=7d">周</a>
    <a href="?period=30d">月</a>
  </nav>
  <nav data-sf-fragment-history="replace" aria-label="刻度">
    <a href="?scale=linear">线性</a>
    <a href="?scale=log">对数</a>
  </nav>
  <sf-chart-line data-sf-fragment-part="network"></sf-chart-line>
  <script type="application/json" data-sf-fragment-data>{"parts": {"network": {"data": []}}}</script>
</section>
```

| 属性 | 含义 |
|:---|:---|
| `data-sf-fragment` | 区块在页面上唯一的名称，含一个点，如 `env.load-history`。 |
| `data-sf-fragment-keys` | 区块拥有的 URL 参数，以空格分隔，最多 16 个。 |
| `data-sf-fragment-mode` | `data` 表示服务器返回各部分的数据，`html` 表示返回整个区块的标记。 |
| `data-sf-fragment-contract` | `1`，即契约版本。 |
| `data-sf-fragment-reads` | 此区块依赖的其他区块的参数，可选。 |
| `data-sf-fragment-port` | 区块的数据端口，格式为 `<标准>@<主版本>`，可选。 |
| `data-sf-fragment-part` | 在 `data` 模式下接收服务器字段的区块部分。 |
| `<script type="application/json" data-sf-fragment-data>` | `data` 模式下区块的初始数据，格式与服务器响应一致。 |
| `data-sf-fragment-history="replace"` | 点击组内链接时替换当前历史记录。 |
| `data-sf-fragment-sets` | 如果无法从链接判断所设置的参数，可通过此属性在链接或链接组上显式声明。 |
| `data-full-load` | 让区块内的链接或表单加载整个页面。 |

每个 URL 参数只能有一个所有者。如果两个区块声明了同一参数或使用相同名称，两者都会退回普通模式：链接将加载整个页面，控制台记录一条错误，文档上会触发 `sf-fragment-conflict`。

## 哪些链接会触发刷新

核心仅接管区块中符合同源、同路径要求的链接或 `GET` 表单。目标 URL 与当前页面之间的差异必须仅涉及此区块或其他区块的参数，片段标识符不计入。没有区块声明的参数归页面所有。更改这些参数、访问其他路径、提交 `POST`、使用 `Ctrl`、`Cmd`、`Shift`、`Alt` 修饰键，或使用 `target`、`download`、`data-full-load` 时，请求交由浏览器或[页面区域导航](/zh-hans/guide/layouts/building/region-navigation/)处理。

## 请求和服务器响应

核心向链接地址发送 `GET` 请求，保留页面上其他区块的参数，并带上 `X-SIMAI-Fragment: <区块名称>`、`X-SIMAI-Fragment-Mode: data` 或 `html`，以及 `X-SIMAI-Fragment-Contract: 1`。服务器返回状态码 200，不重定向，回传相同的 `X-SIMAI-Fragment` 和 `X-SIMAI-Fragment-Contract`，将这两个请求头列入 `Vary`，并设置 `Cache-Control: private, no-store`。

`data` 模式的响应是最大 256 KB 的 JSON：

```json
{
  "fragment": "env.load-history",
  "contract": 1,
  "state": "populated",
  "url": "/admin/servers/12?period=30d&scale=linear",
  "keys": {"period": "30d"},
  "parts": {"network": {"data": []}}
}
```

- `state` 为 `populated`、`empty` 或 `no-access`。区块获得 `data-sf-fragment-state`，没有独立状态的部分获得 `data-state`。
- `url` 和 `keys` 表示服务器实际采用的地址及对应参数。核心会据此更新地址栏。
- `parts` 仅包含当前区块的部分及其字段，字段须为元素属性或 `data-*` 特性。

`html` 模式返回区块完整的外层元素，须有且仅有一个根元素，并保留相同的区块名称。

核心先校验整个响应，再一次性绘制区块，随后更新地址栏。默认添加历史记录，设有 `data-sf-fragment-history="replace"` 的链接组则替换当前记录。页面保持原有滚动位置，焦点留在点击的链接上，`aria-current` 移至与实际参数值匹配的链接。

## 等待响应和处理错误

- 每个区块同时只保留一个请求。新请求会中止旧请求，过时的响应会被丢弃。
- 超过 150 毫秒后，区块内显示骨架屏，保持原有高度。
- 网络错误、等待超过 10 秒或收到 5xx 响应时，在区块内显示错误状态和重试按钮（`sf-fragment-error`）。
- 收到 4xx 或重定向、确认响应头缺失或不匹配、区块名称、根元素、组成部分、端口或契约不匹配、响应类型不对或 JSON 无效时，浏览器会按目标地址加载整个页面（发送 `sf-fragment-fallback` 并说明原因）。服务器因此能自行显示登录页、“无权访问”或“未找到”。区块不会只更新一部分。
- 契约版本 1 不支持定时刷新。

## 关联区块与前进、后退

区块更改自身参数时通过 `sf-fragment-parameters` 通知页面。读取这些参数（`data-sf-fragment-reads`）的每个区块会分别发出请求，独立刷新。只有参数的所有者会更新一次地址栏。

若两条历史记录之间只有区块参数不同，后退和前进仅刷新相关区块。核心会标记自己创建的记录，产品自行写入的记录仍由产品处理。

## 事件

| 事件 | 触发时机 | `detail` |
|:---|:---|:---|
| `sf-fragment-refresh` | 发请求前，可取消 | `{fragment, url, mode}` |
| `sf-fragment-load` | 区块已绘制 | `{fragment, url, mode, state}` |
| `sf-fragment-error` | 区块进入可重试的错误状态 | `{fragment, url, reason}` |
| `sf-fragment-fallback` | 退回整页加载 | `{fragment, url, reason}` |
| `sf-fragment-parameters` | 区块更改了自身参数 | `{type: 'parameters-changed', value, fragment}` |
| `sf-fragment-conflict` | 页面上某个参数或名称有两个所有者 | `{kind, name, ids}` |

## 相关内容

- [页面区域导航](/zh-hans/guide/layouts/building/region-navigation/) — 替换整个内容区域。
- [界面片段](/zh-hans/guide/layouts/building/interface-fragments/) — 定义区块行为的标准。
