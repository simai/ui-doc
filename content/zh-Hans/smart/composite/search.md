---
title: "站内搜索"
description: "通过顶栏按钮或快捷键打开搜索窗口，使用大号输入框、分组筛选、搜索结果和快捷操作。"
---

# 站内搜索

:badge[sf-search]{value=1.14.0 variant=outline scheme=on-surface size=1/2}

通过顶栏按钮、`Command/Control+K` 或 `/` 打开搜索窗口。桌面端在浅色遮罩上显示大号圆角输入框及下方的结果卡片；手机上占满屏幕，顶部放置输入框和返回箭头。网站通过静态 JSON 索引、自定义函数或接入的数据源提供结果。

## 示例

:::example {id="smart-components/search/overview" label="按钮"}
:::

## 标记结构

在标记中放置 `<sf-search>`、触发按钮和结果来源（`index` 或 `provider`）：

```html
<sf-search index="/search-index.json">
  <sf-button icon-start="search" text="搜索" appearance="tonal" scheme="on-surface" radius="rounded"></sf-button>
</sf-search>
```

- 未指定 `slot` 的子元素属于 `trigger` 插槽，点击即可打开窗口。按钮由页面本身渲染，因此脚本加载前后顶栏外观一致。
- 页面其他位置的按钮可通过 `for` 指定其 `id`，多个标识符用空格分隔。
- `index` 是静态索引的地址；`provider` 是响应查询的函数。详见[数据](#数据)。

将触发按钮放在页面其他位置：

```html
<sf-button-icon id="search-button" icon="search" aria-label="搜索"></sf-button-icon>
<sf-search for="search-button" index="/search-index.json"></sf-search>
```

## 变体

### 外观类似输入框的按钮

使用 `on-surface-variant` 配色的[按钮](/zh-hans/smart/actions/buttons/)，将文字放在行首（`text-position="start"`），快捷键放在行末（`shortcut="mod+k"`），即可呈现搜索字段的外观。

:::example {id="smart-components/search/field" label="按钮"}
:::

### 窄屏上的图标

图标按钮可以节省手机顶栏空间。`keys="false"` 隐藏底部按键提示，`popular="false"` 隐藏热门搜索。

:::example {id="smart-components/search/icon" label="图标"}
:::

### 仅显示结果

窗口中的各区块默认开启，可按网站需要关闭。此例隐藏了分组筛选（`scopes`）、最近搜索（`recent`）、快捷操作（`actions`）和路径（`path`）。

:::example {id="smart-components/search/quiet" label="对话框"}
:::

### 接入数据源

此数据源会声明自身支持的功能。窗口因此还显示“您是不是要找……”拼写建议和预览面板。预览面板根据示例窗口宽度决定是否显示，可打开响应式预览查看效果。接入方法见[自定义结果来源](#自定义结果来源)。

:::example {id="smart-components/search/host" label="已接入的数据源"}
:::

## 行为

### 搜索窗口的内容

窗口悬浮在公共遮罩上，使用统一的圆角和阴影。无边框输入框位于顶部，下方用一条线分隔。其后依次显示筛选项和结果行，首次使用方向键后还会出现按键提示。结果行采用菜单和列表的样式：显示 20 px 图标，人员结果可用规格 1/2 的[头像](/zh-hans/smart/content/avatars/)，类型标记和时间位于行末。匹配文字保留原色并加粗，不加底色。

输入框为空时显示最近搜索、热门搜索按钮和快捷操作。输入查询后显示筛选按钮，再按组显示结果和组标题。

| 设置 | 区块 |
|:---|:---|
| `scopes` | 筛选按钮：先显示“全部”，再为各组显示带数量的按钮 |
| `recent` | 最近搜索，每条均可移除，也可点击“清空” |
| `popular` | 输入框为空或没有结果时显示热门搜索 |
| `actions` | 执行命令的结果，可附快捷键提示 |
| `path` | 结果名称下方显示路径 |
| `keys` | 底栏：↑↓ 选择，↵ 打开，Esc 清空或关闭 |

等待响应时保留原结果并降低对比度；一秒后在上方显示旋转指示器和“正在搜索…”。若响应较快，会直接替换结果。无结果时显示“找不到与‘…’相关的结果”，下方列出热门搜索；数据源不可用时显示错误和“重试”，无权限时显示“无权访问”。

在示例中打开搜索并输入一个词：“медленно”（慢）在三秒后返回结果，“пусто”（空）找不到任何内容，“ошибка”（错误）显示带“重试”的不可用数据源，“закрыто”（关闭）显示“无访问权限”状态。日志显示对数据源的每次调用及其响应。

:::example {id="smart-components/search/states" label="等待、空响应和错误" preview=sandbox log="sf-search-intent" log_console=true log_open=false}
:::

窗口或容器窄于 60rem 时，搜索占满屏幕，输入框开头显示返回按钮。

### 数据

`index` 指定 JSON 文件地址。内置数据源只读取一次，在名称、路径和正文中匹配查询的每个词，不区分大小写。名称以查询开头的记录优先，然后是名称包含查询的记录，最后是其他匹配项。

```json
{
  "groups": [
    {"id": "pages", "label": "页面"},
    {"id": "components", "label": "组件"},
    {"id": "actions", "label": "动作"}
  ],
  "popular": ["表格", "主题", "按钮"],
  "items": [
    {"group": "pages", "title": "带边框的表格", "path": "工具类 › 表格", "href": "/utilities/table/", "icon": "table", "text": "边框 滚动"},
    {"group": "components", "title": "sf-button", "path": "智能组件", "href": "/smart/button/", "icon": "widgets"},
    {"group": "actions", "title": "切换主题", "path": "命令", "action": "theme", "icon": "contrast", "shortcut": "⇧⌘L"}
  ]
}
```

索引也可以直接是记录数组。记录的 `url` 等同于 `href`。若 `path` 为列表，各部分将以 › 连接。

`provider` 属性接收响应查询的函数，通常是异步函数。本页示例使用此方式。

```js
document.querySelector('sf-search').provider = async (query, {scope, signal}) => {
  const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`, {signal});
  return response.json(); // {groups, items, popular}
};
```

- 打开窗口时函数收到空查询，此时可返回快捷操作（含 `action` 的记录）及 `popular`。
- 此后，用户暂停输入 120 ms 时调用函数，并通过 `signal` 取消上一次调用。
- `scope` 表示当前筛选项，仅供参考。请返回所有组，确保各筛选按钮上的计数准确；筛选由组件完成。
- 记录字段包括 `id`、`group`、`title`、`path`、`href` 或 `action`、`icon`（Material Symbols 名称）、`shortcut`（操作旁显示的快捷键）和 `text`（仅供静态索引匹配，不显示）。

### 从数据源搜索

`data-sf-source` • `data-sf-fields` • `data-sf-scope-field` • `data-sf-more`

带 `data-sf-source` 属性时，如果页面没有连接自己的端口，搜索会自行向服务器上的数据源查询：输入的词作为搜索请求发送，记录按数据源的角色变为结果，`data-sf-scope-field` 指定分组筛选的字段（如果数据源支持 `aggregate`），`data-sf-more` 是全部结果页面的地址。如果数据源支持 `settings`，最近的查询保存在其个人设置中。此类搜索不提供热门查询、拼写纠正、预览和命令。详见[从数据源搜索](/zh-hans/guide/smart-components/data/#从数据源搜索)。

```html
<sf-search data-sf-source="site-search" data-sf-endpoint="/data"
           data-sf-scope-field="section" data-sf-more="/search/"></sf-search>
```

### 自定义结果来源

搜索通过 `simai.search-port` 1.0.0 端口请求结果。`index` 和 `provider` 都是此端口的内置数据源。使用 `connectPort` 接入服务端搜索后，新数据源将替代两者。

交互示例见[接入数据源](#接入数据源)。

```js
search.connectPort({
  port: 'simai.search-port',
  version: '1.0.0',
  capabilities: ['scopes', 'recent', 'popular', 'actions', 'preview', 'spelling'],
  async raise(intent, payload, {signal} = {}) {
    if (intent === 'query.change') {
      const data = await askServer(payload, signal);
      return {answer: 'applied', sequence: payload.sequence, data};
    }
    return {answer: 'unavailable', reason: 'intent-unknown'};
  },
});
```

`raise` 统一返回 `{answer, reason?, text?, data?, sequence?}`，其中 `answer` 可为 `applied`、`refused` 或 `unavailable`。读取操作（`query.change`、`result.preview`）带有自己的 `sequence`，过期响应会被丢弃。每次请求及响应都通过 `sf-search-intent` 事件通知。

| 请求 | 触发时机 | 功能 |
| --- | --- | --- |
| `query.change` | 输入、切换筛选项、选择已有查询或拼写建议，以及打开时的空查询 | 无需声明 |
| `result.open` | 选择页面；如果请求被拒绝，窗口保持打开并说明原因 | 无需声明 |
| `action.run` | 选择命令 | `actions` |
| `recent.forget`, `recent.clear` | 删除查询或清空列表 | `recent` |
| `result.preview` | 已选中结果行，且窗口有足够空间显示预览 | `preview` |

数据源声明自身支持的功能，设置表达页面需要的功能。只有数据源支持且页面没有关闭该功能时，才渲染对应区块。

预览面板和“您是不是要找……”没有单独的开关。数据源通过声明 `preview` 和 `spelling` 启用它们。预览要求浏览器窗口至少宽 60rem，启用后搜索窗口也会加宽。组件只提供拼写建议，用户选择后才会发起新查询。

| 源码 | 声明的功能 | 最近搜索的存储位置 |
| --- | --- | --- |
| `index` | `scopes`, `recent`, `popular`, `actions` | 用户的视图偏好设置 |
| `provider` | `scopes`, `recent`, `popular`, `actions` | 用户的视图偏好设置 |
| 两者均未提供 | 不提供扩展功能，仅有输入框、结果和键盘操作 | 不存储 |
| 已接入的数据源 | 由数据源声明 | 由数据源保存，忽略 `recent-key` |

### 选择结果

按 `Enter` 打开当前结果，点击则打开对应行。窗口关闭，查询加入最近搜索，页面收到 `sf-search-navigate`，包含 `{id, href, action, query, group}`。除非页面取消事件，否则浏览器跳转到 `href`。命令结果只有 `action`，没有 `href`，需由页面执行。本页示例取消跳转，并在按钮下显示选择结果。

```js
search.addEventListener('sf-search-navigate', (event) => {
  if (event.detail.action === 'theme') {
    event.preventDefault();
    toggleTheme();
  }
});
```

### 打开搜索的快捷键

`shortcut` 接收以空格分隔的快捷键。`mod` 对应 Mac 上的 `Command` 和其他平台的 `Control`，两种修饰键均受支持。单个可打印字符（如 `/`）只在文本字段外生效。默认为 `mod+k /`，空值禁用快捷键。同页多个搜索应各自使用独立的快捷键。本页示例禁用快捷键，以免与文档站搜索冲突。

### 最近搜索

打开某条搜索结果后，查询会加入最近搜索。它属于用户个人视图设置，通过 `SF.Preferences` 保存到 `sf-search/<recent-key>`（`recent-key` 默认为 `site`）。在浏览器中对应 `localStorage` 的 `sf-pref:sf-search/site`；若服务器保存用户偏好，则由服务器存储。为站点的每个搜索设置独立键。若 `recent-key` 为空或浏览器禁止存储，历史仅保留到页面关闭。

### 搜索窗口与浮层

打开的窗口与[模态对话框](/zh-hans/smart/overlays/modal/)和[抽屉面板](/zh-hans/smart/overlays/drawer/)共用 SIMAI Framework 的浮层堆栈：只有最上层接收 `Escape` 和 `Tab`，窗口打开时页面不能滚动。若置于 `[data-sf-overlay-container]` 内，窗口只覆盖该区块，页面仍可滚动。本页示例即如此。

可通过 `open()`、`close({reason})` 和 `toggle()` 从代码控制窗口。`sf-search-open` 和 `sf-search-close` 可取消；`sf-search-opened` 和 `sf-search-closed` 表示操作已完成。关闭事件的 `detail.reason` 可为 `close`、`escape`、`outside` 或 `api`。

### 外观

| 变量 | 控制的样式 |
|:---|:---|
| `--sf-search-inline-size` | 窗口宽度（36rem，显示预览时 48rem） |
| `--sf-search-inset-block-start` | 距浏览器窗口顶部的距离（4rem） |
| `--sf-search-background-color` | 窗口背景 |
| `--sf-search-scrim-color` | 遮罩（默认使用公共窗口遮罩） |
| `--sf-search-mark-color` | 匹配文字的背景色（默认无背景，仅加粗） |
| `--sf-search-radius` | 窗口圆角 |
| `--sf-search-list-max-block-size` | 结果行区域的最大高度 |

SIMAI 网站沿用 Framework 的默认值。这些变量供 SIMAI Framework 的主题和作用域使用。

## 无障碍

- 搜索窗口是模态对话框，名称取自 `label`，默认为“站内搜索”。
- 输入框是 `combobox`。方向键移动结果选中项，焦点留在输入框。结果使用 `listbox`，各选项位于相应的组标题下。礼貌播报的动态区域会报告结果数量。
- 触发按钮带 `aria-haspopup="dialog"`、`aria-expanded`、`aria-keyshortcuts`，并在窗口打开时带 `aria-controls`。
- 输入框内的关闭按钮与 `Escape` 相同：有内容时清空并保留焦点；内容为空时关闭窗口。点击遮罩也会关闭。

| 按键 | 说明 |
|:---|:---|
| `Command/Control+K`, `/` | 打开窗口；窗口已打开时选中输入框内的文字 |
| `↓` `↑` | 移动选中项 |
| `Enter` | 打开选中的结果；若选中最近搜索，则将其填入输入框 |
| `Escape` | 清空非空输入框；输入框为空时关闭窗口并归还焦点 |
| `Tab` | 只在窗口内的按钮间移动 |

## API 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `index` | 字符串 | 空 | — | 静态 JSON 索引地址（记录数组或 `{groups, items, popular}`）。内置 `index` 数据源只读取一次，匹配时不区分大小写，声明 `scopes`、`recent`、`popular` 和 `actions`。使用 `provider` 或已接入的端口时不读取。 |
| `for` | 字符串 | 空 | — | 页面上用于打开窗口的元素 `id`，多个值以空格分隔。也可通过 `trigger` 插槽提供触发元素。 |
| `shortcut` | 字符串 | `mod+k /` | — | 打开窗口的快捷键，以空格分隔。`mod` 通常对应 Mac 上的 Command 和其他系统的 Control，两者均可。单个可打印字符（如 `/`）只在文本字段外生效。留空时禁用。 |
| `label` | 字符串 | — | — | 窗口的无障碍名称。默认使用页面语言对应的“站内搜索”（英文为 Site search）。 |
| `placeholder` | 字符串 | — | — | 输入框占位文字。默认使用页面语言对应的“搜索本站”（英文为 Search the site）。 |
| `scopes` | 布尔值 | 是 | — | 查询有内容时，在结果上方显示单选 sf-tag-group：“全部”在首位，后接各结果组及数量。Tab 只停留一次，←/→ 在组内移动，选中项有勾号。只有宿主声明 `scopes` 时才显示筛选项。 |
| `recent` | 布尔值 | 是 | — | 输入框为空时显示最近查询（最多 5 条）和从窗口打开的页面（最多 3 条）。每条可单独删除，也可清空两个列表（`recent.forget`、`recent.clear`）。这些数据属于宿主，只有声明 `recent` 时才显示。 |
| `recent-key` | 字符串 | `site` | — | 内置数据源（`index`、`provider`）用此名称保存当前用户的最近搜索，作为个人视图设置。对应 `SF.Preferences` 键 `sf-search/<recent-key>`，浏览器中使用 `localStorage` 的 `sf-pref:sf-search/<recent-key>`。为每个搜索指定独立键；留空时仅在当前页面存续期间保存。外接数据源自行保存并忽略此键。 |
| `popular` | 布尔值 | 是 | — | 输入框或结果为空时，将数据中的热门搜索（`popular`）显示为按钮。只有数据源声明 `popular` 时才显示。 |
| `actions` | 布尔值 | 是 | — | 执行命令而非打开页面的结果（kind 为 `action`，可附快捷键提示）。输入框为空时列为快捷操作，有查询时作为独立结果组，通过 `action.run` 执行。要求数据源声明 `actions`。 |
| `path` | 布尔值 | 是 | — | 在结果名称下方第二行显示路径。此项由面板设置，路径来自每条结果，不依赖数据源声明的功能。 |
| `keys` | 布尔值 | 是 | — | 窗口底部的按键提示。首次按 ↑ 或 ↓ 后才出现，一行最多三项：移动选中项，以及当前状态下 Enter 和 Escape 的作用。窄窗口隐藏第三项，触屏上不显示。此行为由面板控制，无需宿主声明。 |
| `provider` | 对象 | `null` | — | 可直接提供异步函数 `(query, {scope, signal})`，返回 `{groups: [{id, label}], items: [{id, group, title, path, href \| action, icon, shortcut}], popular: [text]}`。输入为空时也会调用，以获取快捷操作和热门搜索。内置 `simai.search-port` 包装此函数并声明 `scopes`、`recent`、`popular`、`actions`。用 `connect-port` 接入的数据源优先。此项仅支持通过属性赋值。 |

#### 各组件共有的属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

HTML 属性对应同名的驼峰式 JavaScript 属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 说明 |
|:---|:---|:---|
| `open()` | 对象 | 以空查询打开窗口。若页面取消 `sf-search-open` 则不打开。 |
| `close(args: object)` | 对象 | 关闭窗口。若已关闭或页面取消 `sf-search-close`，则不执行。 |
| `toggle()` | 对象 | 窗口关闭时打开，打开时关闭。 |

### 事件

事件在元素本身触发并向上冒泡，命名中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `sf-search-open` | 空对象 | 窗口即将打开，页面可取消此请求。 |
| `sf-search-opened` | 空对象 | 窗口已打开且焦点位于输入框。 |
| `sf-search-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | 窗口即将关闭，并报告原因：关闭按钮或返回箭头（`close`）、空输入框中按 Escape（`escape`）、点击遮罩（`outside`），或程序操作与选择结果（`api`）。 |
| `sf-search-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | 窗口已关闭，并报告关闭原因。 |
| `sf-search-navigate` | `{ id: string, href: string, action: string, query: string, group: string }` | 通过 Enter 或点击选择了结果。窗口关闭，查询已记录。页面可取消事件以自行导航或执行操作，否则浏览器将前往 `href`。命令结果包含 `action`，不含 `href`。 |
| `sf-search-intent` | `{ intent: "query.change" \| "result.open" \| "result.preview" \| "action.run" \| "recent.forget" \| "recent.clear", payload: object, answer: object }` | 端口的唯一事件（`simai.search-port` 的每个请求都会标明该事件）。通知面板发出的请求及其响应，包括 `applied`、`refused`、`unavailable` 及面板自行提供的响应。页面可旁观整个交换过程。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-search>`，契约 `smart.search`，版本 `1.14.0` |
| 分发 | Framework 版本 `ui-87018fb0417e` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已编写文档并通过专门的场景检查，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 没有占位视图。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 作为对话框朗读，由组件命名。`Ctrl/Cmd+K` 或文本字段外的 `/` 可打开窗口。`↓` 和 `↑` 移动选中项，`Enter` 打开结果。`Esc` 清空输入框；字段为空时关闭窗口并归还焦点。 |
| 源码 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/search` |
| 类名规则 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-search` |

## 相关内容

- [网站顶栏](/zh-hans/smart/composite/site-header/)：将搜索按钮放入 `tools` 插槽。
- [按钮](/zh-hans/smart/actions/buttons/)：带快捷键提示的搜索触发按钮。
- 实用教程：[网站顶栏](/zh-hans/recipes/navigate/site-header/)
