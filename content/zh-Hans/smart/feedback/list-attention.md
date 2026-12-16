---
title: "待处理事项"
description: "列出需要人工处理的问题，最严重的问题排在前面。每项都有状态、说明和一个操作。"
---

# 待处理事项

:badge[sf-list-attention]{variant=outline scheme=on-surface size=1/2} :badge[1.4.5]{variant=outline scheme=on-surface size=1/2}

在概览页面列出需要人工处理的问题，如服务器异常、站点检查、导入和迁移错误、更新准备情况、存储完整性或表单错误汇总。标题旁显示问题总数；每项包含状态、标题、一行说明和一个操作，严重问题排在前面。如果没有问题，列表可以完全隐藏且不占空间。

需要在所有页面提醒用户立即处理的状态，请用[通知横幅](/zh-hans/smart/feedback/alert-bar/)；页面内容中的单条消息使用[提示框](/zh-hans/smart/feedback/alert/)。

## 示例

:::example {id="smart-components/list-attention/overview" label="服务器运行状况" preview=sandbox log_console=true log_open=false}
:::

## 标记

通过服务器输出的 JSON 数据块或 `items` 属性传入问题列表。直接将组件放在页面上，无须再套一层卡片，这样空列表可不占空间。

```html
<sf-list-attention label="服务器运行状况">
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "down", "status": "error", "title": "shop.example 无响应",
       "text": "已持续 12 分钟，状态码 502", "action": {"label": "重新启动", "event": "restart"}},
      {"id": "cert", "status": "warning", "title": "证书将在 6 天后过期",
       "action": {"label": "续期", "href": "/sites/posuda/ssl/"}}
    ]}
  </script>
</sf-list-attention>
```

问题字段：

| 字段 |  | 值 |
| :--- | :--- | :--- |
| `id` | 必填 | 宿主应用为该问题指定的标识符，事件中会携带它。 |
| `title` | 必填 | 简述发生了什么。 |
| `status` |  | 可选 `error`、`warning`、`info` 或 `success`；`danger` 按 `error` 处理，其他值按 `info` 处理。 |
| `text` |  | 显示在标题下方的一行详细说明。 |
| `action` |  | `{label, href}` 表示链接；`{label, event}` 表示点击后发送事件的按钮。 |

缺少 `id` 或 `title` 的问题会被跳过。列表仅负责排序、计数和渲染。宿主负责检查问题、执行操作，并在问题出现或解除时重新传入完整列表。

## 变体

### 标题

`label`、`heading-level` • 默认名称为“待处理事项”，默认标题级别为 `3` • [参考](#属性)

`label` 指定列表标题，问题总数显示在标题旁。省略时，俄语页面使用内置的待处理事项标签，其他语言默认为“Needs attention”。`heading-level` 指定标题在页面结构中的级别，从 `2` 到 `6`。

:::example {id="smart-components/list-attention/heading" label="默认标题与自定义标题" preview=sandbox}
:::

### 密度

容器上的 `data-sf-density` • [密度](/zh-hans/guide/size-and-type/density/)

列表没有独立的尺寸设置，采用所在区域的密度。在页面主栏使用常规密度；侧面板或摘要区可在容器上设置 `data-sf-density="compact"`，使文字、图标、操作按钮和行高与相邻组件一起缩小。

:::example {id="smart-components/list-attention/sizes" label="常规和紧凑密度" preview=sandbox}
:::

## 状态

### 没有问题

`empty`, `empty-text` • 默认值 `none` • [参考](#属性)

`empty="none"` 在列表为空时不显示内容。`empty="line"` 显示带勾号的低强调文本行，使用“一切正常”或通过 `empty-text` 指定的文案。

:::example {id="smart-components/list-attention/empty" label="没有问题" preview=sandbox}
:::

## 行为

### 顺序

问题按严重程度排列：错误、警告、信息、成功。同一状态内沿用宿主提供的顺序。宿主可读取元素的 `data-status` 获取当前显示的最高严重级别，通过 `data-empty` 判断列表是否为空。

当所在列宽度小于 360 px 时，操作移至文字下方。

### 操作与事件

点击操作链接会触发 `sf-list-attention-navigate`，携带 `{id, status, href}`。使用路由器的页面可取消此请求并自行导航；否则由浏览器访问 `href`。按住修饰键点击或使用鼠标中键时，浏览器会在其他位置打开链接，不向应用发送此请求。

点击操作按钮会触发 `sf-list-attention-apply`，携带 `{action, scope, ids, id, status}`。`action` 取自操作的 `event`，`scope` 为 `entry`，`ids` 为 `[id]`。宿主执行操作，然后重新传入列表。页首示例会取消两个链接的导航并记录事件，“重新启动”则移除相应问题。

```js
const list = document.querySelector('sf-list-attention');
list.addEventListener('sf-list-attention-apply', async (event) => {
  await restartSite(event.detail.id);
  list.items = await loadProblems();
});
```

## 无障碍

- 列表所在区域以自己的标题命名，各问题组成语义列表。
- 每项的状态在标题前以文字读出，例如“错误：……”，因此无需仅凭图标辨别。
- `Tab` 按顺序遍历各项操作，`Enter` 打开链接，`Enter` 或空格激活按钮。
- 列表不抢占焦点，也不会自动播报新增问题；如需主动播报，由宿主应用负责。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `label` | 字符串 | — | — | 标题，省略时使用页面语言的待处理事项名称，英语为“Needs attention”。标题旁按严重程度分别显示汇总徽标。 |
| `heading-level` | 整数 | `3` | 2 至 6 | 页面结构中的标题级别。 |
| `frame` | 字符串 | `card` | `card`, `none` | 默认的 `card` 在带细边框和圆角的表面上显示列表，页头和页脚构成卡片的上下栏。`none` 仅显示列表，各行与页面正文边缘对齐。 |
| `triage` | 布尔值 | 否 | — | 为每项提供“⋯”菜单，可“推迟一天”“推迟一周”，有权限时还可选择“不再提醒”。选择后发送 `snooze {id, until}` 或 `dismiss {id}` 请求，再暂缓该问题并显示可“撤销”的通知；点击撤销会发出 `undo`。带 `help` 的问题即使未启用此设置也会有菜单，其中只包含“了解此检查”。 |
| `dismissible` | 布尔值 | 否 | — | 用户可对问题选择“不再提醒”。只有页面可授予此权限；单项的 `dismissible: false` 可收回该项权限，`dismissible: true` 不能自行授予权限。 |
| `checked-at` | 字符串 | 空 | — | 最近一次检查时间，接受 ISO 日期时间或毫秒数。底栏显示“5 分钟前检查”“14:05 检查”或“11 月 9 日 14:05 检查”等文字，并提供发送 `recheck` 的“重新检查”按钮。空列表行显示“一切正常 · 检查于……”。 |
| `limit` | 整数 | `5` | 最小值为 0 | 最多显示的行数。其他问题可通过“所有问题 (N)”（`more-href`）访问，或点击“显示全部 (N)”在原处展开。`0` 显示所有行。分组视图始终显示所有行。 |
| `more-href` | 字符串 | 空 | — | 全部问题的页面地址。底部的“所有问题 (N)”会成为链接，点击时先发送可取消的 `all {href}` 请求。 |
| `group` | 字符串 | `none` | `none`, `severity` | `severity` 用于完整检查页面。错误、警告、建议各有一个默认展开的组，“已通过”组默认收起。受影响对象数在独立一列中对齐，检查时间显示在标题区。 |
| `empty` | 字符串 | `line` | `none`, `line` | 无任何项目时，默认的 `line` 显示标题和带勾号的低强调 `empty-text` 文本。若有 `checked-at`，还会显示检查时间及“重新检查”按钮。`none` 不渲染任何内容，也不占空间。 |
| `empty-text` | 字符串 | — | — | `empty="line"` 时显示的低强调文字。省略时俄语页面使用表示“一切正常”的内置文案，其他页面默认为“All is well”。 |
| `items` | 列表 | `[]` | — | 需要人工处理的问题。每项结构为 `{id, status error\|warning\|info\|success, title, text?, object?: {label, href?}, since?, source?, affected?, help?, dismissible?, action?: {label, href} 或 {label, event}}`。`object` 指受影响对象，带 `href` 时显示为链接；`since` 是问题的开始时间（ISO 日期时间或毫秒数），用于显示持续时长；`source` 指来源分区或检查；`affected` 是受影响对象数，在分组模式中单列显示；`help` 是“⋯”菜单中的检查说明链接。`dismissible: false` 移除该项的“不再提醒”，应用的 `dismissible` 决定是否授予此权限，项目只能收回它。通过属性或服务器输出的 JSON 数据块设置。问题出现或解除后重新传入完整列表。按严重程度（`error`、`warning`、`info`、`success`）排序；同一状态内，带 `since` 的项目按出现时间从早到晚排列，其余沿用应用顺序。缺少 `id` 或 `title` 的项会跳过；未知状态按 `info` 处理。 |
| `passed` | 列表 | `[]` | — | 分组模式中的“已通过”检查。每项为字符串或 `{id?, title, text?}`，位于问题之后的折叠组中。 |

#### 通用属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板的名称，`default` 为内置模板。 |
| `root-class` | 字符串 | 空 | — | 为渲染的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个 HTML 属性都有对应的驼峰式元素属性，例如 `icon-start` 对应 `iconStart`。例外是 `template`，其元素属性名为 `templateName`。

### 方法

没有公开方法。

### 事件

事件在元素本身触发并冒泡，事件名中的动词来自[统一词汇表](/zh-hans/guide/smart-components/names/)。基类提供的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-list-attention-navigate` | `{ id: string, status: string, href: string, part: string }` | 用户点击某项的操作链接（`action`）、对象链接（`object`）或“⋯”菜单中的“了解此检查”（`help`）。事件携带 `{id, href}`。页面可取消请求并交给路由器导航，否则浏览器会访问 `href`。修饰键点击或鼠标中键点击直接在其他位置打开链接。 |
| `sf-list-attention-apply` | `{ action: string, scope: string, ids: array, id: string, status: string }` | 用户点击没有 `href` 的问题操作按钮时触发。`action` 为操作的 `event` 值，`ids` 包含该问题的 `id`。宿主执行操作（如重启任务或打开窗口）后重新设置列表。 |
| `sf-list-attention-snooze` | `{ id: string, until: string }` | 用户在“⋯”菜单中选择“推迟一天”或“推迟一周”。`until` 为一天或七天后的 ISO 时间。取消请求时不作更改；否则立即暂缓该项，并显示带“撤销”按钮的通知。应用负责记录截止时间，在到期前不再传入该项。 |
| `sf-list-attention-dismiss` | `{ id: string }` | 用户选择“不再提醒”，仅在 `dismissible` 允许时可用。取消请求时不作更改；否则隐藏该项，并显示带“撤销”按钮的通知。应用负责保存此选择。 |
| `sf-list-attention-undo` | `{ id: string, action: string }` | 用户在暂缓或不再提醒的通知中点击了“撤销”。`action` 为 `snooze` 或 `dismiss`。该项会返回列表，应用应清除已保存的选择。 |
| `sf-list-attention-recheck` | 空对象 | 用户点击与 `checked-at` 一同显示的“重新检查”。应用应重新执行检查并更新 `items` 和 `checked-at`。 |
| `sf-list-attention-all` | `{ href: string }` | 用户点击“所有问题 (N)”。若配置 `more-href`，该控件为链接，先发出可由路由器取消的请求。否则按钮显示“显示全部 (N)”，若请求未取消，所有行在原处展开。 |

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-list-attention>`，契约 `smart.list-attention`，版本 `1.4.5` |
| 发行版本 | Framework 版本 `ui-22467e65a6a9` |
| [可用程度](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段，后续版本可能调整。已按组件自身的使用场景编写文档并完成测试，尚未在产品中验证。 |
| 代码加载前 | 没有占位视图。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其识别为页面区域，由组件设置名称。按 Tab 依次访问每项的对象链接、操作和“⋯”菜单，再到页脚的“重新检查”和“所有问题”。Enter 打开链接，Enter 或空格激活按钮。“⋯”菜单中使用方向键移动、Enter 选择、Escape 关闭并恢复焦点。 |
| 源文件 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/list-attention` |
| 类名规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-list-attention` |

## 另请参阅

- [通知横幅](/zh-hans/smart/feedback/alert-bar/)：在页眉上方显示需要立即处理的状态。
- [提示框](/zh-hans/smart/feedback/alert/)：在页面正文中显示单条消息。
- [空状态](/zh-hans/smart/feedback/empty-state/)：说明没有数据时应显示什么。
- 界面配方：[指标卡概览](/zh-hans/recipes/notify/dashboard/)。
