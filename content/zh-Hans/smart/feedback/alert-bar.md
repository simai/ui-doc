---
title: "通知横幅"
description: "在页眉上方显示通栏通知，提示当前需要处理的错误、警告或信息。"
---

# 通知横幅

:badge[sf-alert-bar]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

通知横幅位于网站或管理界面的页眉上方，占满整行。磁盘即将写满、备份失败、站点无响应或有更新可用时，可以用它提示用户采取行动。同一横幅容纳所有通知，最严重的一条排在首位，并决定横幅的颜色。

无须立即处理的消息适合用[浮动通知](/zh-hans/smart/feedback/toast/)；需要保留在页面内容中的消息则使用[提示框](/zh-hans/smart/feedback/alert/)。

## 示例

:::example {id="smart-components/alert-bar/overview" label="通知" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

## 标记

每页只在页眉上方放置一个横幅。服务器可以输出包含通知列表的 JSON 数据块，也可以通过 `items` 属性设置列表。

```html
<sf-alert-bar>
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "disk", "level": "error", "text": "磁盘使用率已达 98%。",
       "source": "服务器", "time": "2026-11-05T09:58:00Z",
       "action": {"label": "释放空间", "href": "/server/disk/"}},
      {"id": "backup", "level": "warning", "text": "shop.example 网站上次备份失败。",
       "action": {"label": "查看备份", "href": "/backups/"},
       "acknowledge": {"label": "已读"}}
    ]}
  </script>
</sf-alert-bar>
```

通知字段如下。

| 字段 |  | 值 |
| :--- | :--- | :--- |
| `id` | 必填 | 宿主应用为该状态指定的标识符，每个事件都会携带它。 |
| `level` | 必填 | 可取 `error`、`warning` 或 `info`。 |
| `text` | 必填 | 用一句话说明发生了什么。 |
| `source` |  | 通知来源，例如“服务器”或“站点 shop.example”。 |
| `time` |  | 发生时间，使用 ISO 8601 格式。24 小时内显示为“5 分钟前”等相对时间，更早的通知显示日期和时间。 |
| `action` |  | `{label, href}`：一个操作链接。 |
| `acknowledge` |  | `{label}`：“已读”按钮。省略 `label` 时使用默认标签。 |
| `dismissible` |  | 设置为 `false` 时，用户无法关闭警告或信息。 |

列表为空时隐藏横幅。状态出现或解除后，宿主应用应重新传入完整列表。

## 变体

### 级别

通知的 `level` 决定其含义和颜色：`error` 表示错误，`warning` 表示警告，`info` 表示信息。横幅采用排序后第一条通知的颜色。

:::example {id="smart-components/alert-bar/levels" label="通知级别" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

### 尺寸

`size` • 默认值 `1/2` • [参考](#属性)

`size` 控制横幅的尺寸档位。管理界面页眉上方的横幅默认使用 `1/2`，使用较大字号的网站页面可选 `1`。文字行高、图标、按钮和内边距随档位一起调整。

:::example {id="smart-components/alert-bar/sizes" label="1/2 和 1 两种尺寸" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

## 状态

### 折叠状态

`minimized` • [参考](#属性)

含有错误的横幅无法关闭，但可以折叠成一条细栏，保留颜色和通知数量。点击细栏可展开横幅。通过 `minimized` 可让横幅初始即折叠，以便在页面跳转后保留用户的选择。列表中出现新的错误时，横幅会自动展开。

:::example {id="smart-components/alert-bar/state-minimized" label="折叠状态" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

## 行为

### 多条通知的排列顺序

横幅按错误、警告、信息排序，同一级别按 `time` 从新到旧排列。默认只显示第一条。若还有隐藏通知，操作区后面会出现“另有 N 条”按钮，N 为隐藏数量。点击后会在下方列出其余通知，每条都有自己的操作、已读按钮和关闭控件。再次点击同一按钮（此时显示“收起列表”）或按 `Escape` 可以收起列表，焦点返回按钮。列表不设分页或翻页箭头。

横幅自身宽度小于 38rem（608 px）时，图标、文字和关闭按钮占第一行，操作按钮与“另有 N 条”移至文字下方。操作按钮的宽度始终与标签相符；空间缩小时先让通知文字换行，再将操作区移到下一行。

### 关闭

- **警告**可隐藏一天。事件 `sf-alert-bar-close` 携带 `hide: "day"`。
- **信息**可永久隐藏，事件携带 `hide: "always"`。
- **错误**无法关闭；对应按钮会折叠整个横幅。

关闭或标记已读的通知会立即从横幅消失。横幅不保存这一决定。宿主应用负责记录用户的选择，并在下次传入列表时排除该通知。

### 事件

所有事件均会冒泡，并可穿过 Shadow DOM 边界。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-alert-bar-navigate` | `{id, level, href}` | 点击操作链接时触发。事件可取消：默认由浏览器访问 `href`；使用路由器的页面可以取消事件并自行导航。 |
| `sf-alert-bar-acknowledge` | `{id, level}` | 用户确认已看到该状态时触发。事件可取消。 |
| `sf-alert-bar-close` | `{id, level, hide, reason}` | 关闭通知时触发。`hide` 为 `day` 或 `always`，`reason` 为 `close`（点击按钮）或 `api`（调用 `close()`）。事件可取消。 |
| `sf-alert-bar-minimize` | `{minimized}` | 含错误的横幅已折叠（`true`）或展开（`false`）。 |

```js
const bar = document.querySelector('sf-alert-bar');
bar.addEventListener('sf-alert-bar-close', (event) => {
  const {id, hide} = event.detail;
  fetch('/api/alerts/hide', {method: 'POST', body: JSON.stringify({id, hide})});
});
```

### 从脚本关闭

`close(id)` 执行与关闭按钮相同的操作，原因为 `reason: "api"`。方法返回 `{outcome: 'applied'}` 或 `{outcome: 'refused', reason}`。拒绝原因 `missing` 表示横幅中没有此通知，`danger` 表示该项是错误或设置了 `dismissible: false`，`prevented` 表示页面取消了事件。

## 无障碍

- 横幅是一个具名区域。名称取自 `label`；未提供时俄语页面使用“重要通知”，其他语言默认使用“Important notices”。中文页面可将其设为“重要通知”。
- 横幅不会主动获取焦点。屏幕阅读器不会主动播报随页面一同生成的横幅。后续新增的错误会立即播报（`role="alert"`），其他通知则等到合适的时机播报（`role="status"`）。
- 所有控件都是原生按钮或链接，并按正常的 `Tab` 顺序排列。如果关闭通知时焦点所在的控件一并消失，焦点会移至横幅中的下一个控件。
- 通过正文说明发生了什么，让用户无需辨别颜色即可理解通知。
- 设置 `prefers-reduced-motion: reduce` 时禁用动画。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `size` | 字符串 | `1/2` | `1/2`, `1` | 控制横幅文字、图标、按钮和间距。管理界面页眉上方适合 `1/2`，文字较大的网站页面适合 `1`。 |
| `label` | 字符串 | — | — | 区域名称。省略时按页面语言使用内置的“重要通知”标签，英语为“Important notices”。 |
| `minimized` | 布尔值 | 否 | — | 将错误横幅折叠成显示通知数量的细栏，点击可重新展开。只有最高级别为错误时才可折叠。页面可以保存并重新设置此状态。出现新错误时横幅会展开。 |
| `items` | 列表 | `[]` | — | 当前通知列表，每项为 `{id, level, text, source?, time?, action?: {label, href}, acknowledge?: {label}, dismissible?}`。`level` 为 `error`、`warning` 或 `info`（旧值 `danger` 按 `error` 处理）。通过元素属性或服务器输出的 JSON 数据块传入；新增或解除通知时，应用重新设置完整列表。横幅按错误、警告、信息排序，同级按 `time`（ISO 8601）从新到旧排列，并采用第一条通知的颜色。`dismissible: false` 禁止关闭警告和信息；错误只能折叠。 |

#### 通用属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板的名称，`default` 为内置模板。 |
| `root-class` | 字符串 | 空 | — | 为渲染的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个 HTML 属性都有对应的驼峰式元素属性，例如 `icon-start` 对应 `iconStart`。例外是 `template`，其元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 说明 |
| :--- | :--- | :--- |
| `close(args: object\|string)` | 对象 | 按关闭按钮的规则关闭指定 `id` 的通知，并发送带有 `reason: api` 的 `sf-alert-bar-close`。拒绝原因：`missing` 表示没有此项，`danger` 表示此项为错误或设置了 `dismissible: false`，`prevented` 表示页面取消了 `sf-alert-bar-close`。 |

### 事件

事件在元素本身触发并冒泡，事件名中的动词来自[统一词汇表](/zh-hans/guide/smart-components/names/)。基类提供的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-alert-bar-navigate` | `{ id: string, level: string, href: string }` | 用户点击通知的操作链接时触发。使用路由器的页面可以取消事件并自行导航，否则浏览器会访问 `href`。按住修饰键点击或使用鼠标中键时，浏览器会在其他位置打开链接，无须向应用发出此请求。 |
| `sf-alert-bar-acknowledge` | `{ id: string, level: string }` | 点击“已读”时触发。应用应记录所有受影响用户已确认此状态，直到问题再次出现。若事件未被取消，该项会从横幅中移除，直到应用再次设置列表。 |
| `sf-alert-bar-close` | `{ id: string, level: string, hide: "day" \| "always", reason: "close" \| "api" }` | 用户关闭通知（`reason: close`）或页面调用 `close(id)`（`reason: api`）时触发。警告隐藏一天，信息永久隐藏。该项立即消失，但横幅不保存选择；应用须在下次传入列表时排除它。错误不能关闭。 |
| `sf-alert-bar-minimize` | `{ minimized: boolean }` | 错误横幅已折叠（`minimized: true`）或重新展开（`false`）。点击可改变状态，新错误也会使横幅展开。事件在状态更新后发出，页面可保存该值，在下页恢复 `minimized`。 |

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-alert-bar>`，契约 `smart.alert-bar`，版本 `1.8.0` |
| 发行版本 | Framework 版本 `ui-22467e65a6a9` |
| [可用程度](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段，后续版本可能调整。已按组件自身的使用场景编写文档并完成测试，尚未在产品中验证。 |
| 代码加载前 | 代码加载时，服务器通过 `data-sf-skeleton="block"` 为组件预留块状骨架。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其识别为页面区域，名称由组件提供。`Tab` 依次移至操作链接、已读按钮、当前通知的时间提示、“另有 N 条”以及关闭或折叠按钮。展开后继续按行遍历操作、已读和关闭控件；行内时间只是文本，不占焦点。按 Enter 或空格激活按钮，按 Enter 打开操作链接。在横幅或展开列表中的任意位置按 Escape 可收起列表，并将焦点返回“另有 N 条”。 |
| 源文件 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/alert-bar` |
| 类名规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-alert-bar` |

## 另请参阅

- [提示框](/zh-hans/smart/feedback/alert/)：页面正文中的持久消息。
- [浮动通知](/zh-hans/smart/feedback/toast/)：在界面上方短暂显示操作结果。
- 界面配方：[系统通知栏](/zh-hans/recipes/notify/system-bar/)。
