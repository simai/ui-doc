---
title: "页面标题栏"
description: "应用工作页中的路径、标题、返回按钮、收藏、页面操作和标签页。"
---

# 页面标题栏

:badge[sf-header-page]{variant=outline scheme=on-surface size=1/2} :badge[1.12.0]{variant=outline scheme=on-surface size=1/2}

页面标题栏位于应用工作页顶部，包含路径、标题、收藏星标、页面操作和标签页。管理后台、SIMAI Pro 和邮件等使用侧边菜单的应用没有全局顶栏，每个页面都在[管理菜单](/zh-hans/sets/admin/admin-menu/)旁的工作区内以标题栏开头。菜单标明当前位置，标题栏说明当前页面及可用操作。普通网站使用[网站顶栏](/zh-hans/smart/composite/site-header/)。

## 示例

:::example {id="smart-components/page-header/overview" label="记录列表的标题栏"}
:::

## 标记结构

为标题栏指定标题，通过插槽传入路径和操作：

```html
<sf-header-page heading="解决方案目录">
  <sf-breadcrumbs slot="path" aria-label="页面路径" items='[…]'></sf-breadcrumbs>
  <sf-button slot="actions" icon-start="add" text="新建"></sf-button>
</sf-header-page>
```

`heading` 指定页面名称。组件将它渲染为 `h1`，使用第四级标题字号和行高（20/24，手机为 16/18）。这是工作页自身的标题。长标题在一行末尾用省略号截断。

`count` 显示没有表格底栏的页面（如文件夹或设置分区）的记录数。列表页由表格底栏显示“第 1–50 条，共 448 条”，标题栏不重复显示。值为空时隐藏计数。

可用插槽如下。

- `path`：标题行上方的页面路径，通常使用[面包屑导航](/zh-hans/smart/navigation/breadcrumbs/)。
- `actions`：位于行末，按钮间距 8 px。每页唯一的实心主按钮放在最后；描边按钮和低强调按钮排在前面，并保持页面指定的顺序。组件移动原节点，使阅读顺序、`Tab` 顺序和视觉顺序一致。
- `start`：标题前的元素，例如从列表打开详情时的返回按钮（带 `arrow_back` 图标的 ghost 样式 `sf-button-icon`），或手机上的 ☰。
- `tabs`：页面视图，使用 `type="underline"` 的 `sf-tabs`。标签页的线条构成标题栏下边缘；将标签放入插槽，避免另起一栏或添加间距。

页面决定 `actions` 中按钮的外观，标题栏负责排列。星标和“适用于所有站点”的文字由组件按页面语言（俄语或英语）提供，无需手动传入。

## 变体

### 放不下的操作

`overflow`、`priority` · 默认 `more` · [属性参考](#属性)

放不下的操作从行末开始移入末端的 ⋯“更多”菜单。菜单按钮为低强调图标按钮，大小与操作按钮相同。`priority` 决定保留顺序：`1` 最重要，数字越大越先移出，未指定优先级的最先移出，`priority="pin"` 始终保留。主操作和已按下的切换按钮也始终保留。只要标题有足够空间，操作就与标题同排；必须保留的操作放不下时才另起一行。行宽小于 32rem 时，只保留主操作、已按下的按钮和 `pin`，其余收入“更多”。设置 `overflow="wrap"` 可改为换行排列。

:::example {id="smart-components/page-header/overflow" label="宽标题栏和窄标题栏"}
:::

### 返回按钮和标签页

`start`, `tabs`

从列表打开的页面在行首放置返回按钮。将各视图的标签放入 `tabs` 插槽，标签的下划线也是标题栏的下边缘。

:::example {id="smart-components/page-header/back-tabs" label="带返回按钮和标签页的订单详情"}
:::

### 会话标题栏

`start`, `media`, `description`, `heading-level`

与他人的会话将返回按钮放在 `start`，将头像放在姓名前的 `media` 插槽。用 `heading` 设置姓名，`description` 显示“在线”“昨天在线”等状态，`actions` 放置会话操作。未指定 `size` 的头像会根据行高调整：有 `description` 时为 `1`，仅有标题时为 `1/2`。嵌入已有 `h1` 的页面时设置 `heading-level="2"`，只改变标签，不改变视觉样式。`heading` 插槽也可放控件，例如 AI 会话中的助手选择器。

:::example {id="smart-components/page-header/conversation" label="会话标题栏"}
:::

### 适用于所有站点的页面

`level="install"` 在标题旁显示“适用于所有站点”。用户、软件包和更新等适用于整个安装实例的页面可使用此标记。默认值 `site` 不显示标记。

:::example {id="smart-components/page-header/install" label="安装实例级页面"}
:::

## 状态

### 收藏

`star` 控制星标。省略属性时隐藏；`off`（或 `false`）和 `on`（或 `true`）分别表示未收藏与已收藏。仅在确实支持收藏的页面上显示星标。

星标是切换按钮（`sf-button-icon appearance="toggle"`）。未选中时无背景；选中时使用柔和的主色背景和 1 px 内边框，图标始终为线框。名称和提示均为“收藏”，当前状态由 `aria-pressed` 表示。

:::example {id="smart-components/page-header/state-star" label="未选中和已选中的星标"}
:::

## 行为

### 固定在顶部

`sticky` · 默认关闭 · [属性参考](#属性)

设置 `sticky` 后，标题栏固定在滚动工作区的上边缘，上下各留半级间距。内容滚入标题栏下方时，标题栏显示浮起的表面和阴影，收起路径，仅保留标题行。

### 装饰性标题栏

`expressive` · [属性参考](#属性)

`expressive` 使用向下渐隐的主色背景，容器带内边距和圆角。标题栏窄于 30rem 时保持简洁样式。在根节点或容器上设置 `data-sf-style="expressive"`，可为内部所有标题栏启用该样式，设置 `data-sf-style="strict"` 则关闭。

### 页面位置和操作尺寸

`actions` 中的按钮应与页面其他控件使用同一级尺寸。例如 `sf-input--size-1` 字段旁使用尺寸 1 的按钮（智能按钮用 `size="1"`，基于类的按钮用 `sf-button--size-1`）。纯图标按钮应提供名称：`<sf-button-copy>` 使用 `label`，基于类的按钮使用 `aria-label`。

标题栏本身没有外侧留白。将它和其他内容一起放入带内边距的页面容器，否则路径、标题和操作会贴紧窗口边缘。

```html
<main class="p-4 flex flex-col gap-3">
  <sf-header-page heading="解决方案设置">
    <sf-breadcrumbs slot="path">…</sf-breadcrumbs>
    <sf-button-copy slot="actions" value="https://larena.test/admin/solutions/42" icon="link" text="复制链接" label="复制页面链接" size="1"></sf-button-copy>
  </sf-header-page>
  <form>…</form>
</main>
```

### 收藏

`star`、`sf-header-page-toggle` 事件 · [属性参考](#属性)

点击星标会触发可取消的 `sf-header-page-toggle` 事件，`event.detail.on` 表示用户想要的状态。如果未取消，组件自行切换 `star`。若状态保存在服务器上，请取消事件，等待响应后再设置 `star`，避免显示尚未保存的状态。

:::example {id="smart-components/page-header/favourite" label="在服务器上保存收藏状态" preview=sandbox log="sf-header-page-toggle" log_open=true}
:::

若管理菜单也标记了同一页面，收到服务器响应后调用 `<sf-admin-menu>` 的 `refresh()` 方法以重新加载收藏。

## 无障碍

- 标题栏内的 `h1` 已为页面命名，页面中应只保留这一个 `h1`。
- 星标使用普通 `Tab` 顺序，通过 `aria-pressed` 表明状态。其标签说明收藏或取消收藏操作。`Enter` 和 `Space` 可切换状态。
- 焦点按标记顺序移动：先是路径，然后是星标和操作。纯图标操作按钮要设置 `aria-label`。
- 为路径提供无障碍名称，如 `aria-label="页面路径"`。

## API 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `heading` | 字符串 | 空 | — | 页面名称，使用第四级标题样式（20/24）。应用工作页在此处命名自身，是 C21 中 h1 使用第六级样式的例外（C161 (2)）；网站页面仍使用自己的 h1。 |
| `heading-level` | 整数 | `1` | 1 至 6 | 标题元素的层级为 1 至 6，默认为页面自身的 `h1`。嵌入已有 `h1` 的页面（例如嵌入的会话）时使用 `2`。标签变化，但仍使用第四级标题样式。 |
| `description` | 字符串 | 空 | — | 标题下的一行次要文字，采用 `1/3` 文本规格（12/16；与标题合计为规格 `1`）。在会话中可显示“在线”“昨天在线”等状态。留空时不生成该行。 |
| `count` | 字符串 | 空 | — | 宿主提供的记录数（例如 448、约 1,200），适用于没有表格底栏的文件夹和设置分区。列表页由底栏提供总数（C161 (6)）。留空时隐藏。 |
| `level` | 字符串 | `site` | `site`, `install` | `install` 标记适用于所有站点的页面。 |
| `expressive` | 布尔值 | 否 | — | 装饰样式：使用主色调 50、强度 16（深色主题为 24）的向下渐隐背景，带圆角和内边距。窄于 30rem 时保持简洁。默认关闭；可在根元素或容器上设置 data-sf-style="expressive" 为内部全部标题栏启用，设置 data-sf-style="strict" 关闭。 |
| `overflow` | 字符串 | `more` | `more`, `wrap` | 操作放不下时的行为（C155 (7)、C161 (4)）。默认 `more` 保持单行，将放不下的操作从末端移入 ⋯“更多”；`priority` 指定顺序（1 最重要，`pin` 始终保留）。实心主操作和已按下的切换按钮保留。`wrap` 则允许换行。 |
| `sticky` | 布尔值 | 否 | — | 将标题栏固定在工作区（最近的滚动容器，否则为窗口）顶部，行上下各留半级间距。开始时标题栏为平面，内容滚入其下方后浮起（C20）并收起路径，宿主标记 `data-scrolled`。默认关闭（C161 (7)）。 |
| `star` | 布尔值 | 否 | — | 省略属性时不显示星标。`false`（或 `off`）与 `true`（或 `on`）分别显示未选中和已选中的星标。 |

#### 各组件共有的属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

HTML 属性对应同名的驼峰式 JavaScript 属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的属性名为 `templateName`。

### 方法

没有公开方法。

### 事件

事件在元素本身触发并向上冒泡，命名中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `sf-header-page-toggle` | `{ on: boolean }` | 用户点击星标，请求收藏（`on`）或取消收藏（`off`）。自行处理请求的应用需取消事件后写入 `star`。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-header-page>`，契约 `smart.header-page`，版本 `1.12.0` |
| 分发 | Framework 版本 `ui-da57c86bfa12` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已编写文档并通过专门的场景检查，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 代码加载期间，服务器通过 `data-sf-skeleton="block"` 显示区块占位。见[代码加载前的占位](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 无专属读屏角色，由组件提供名称。`Tab` 可移至星标和操作，`Enter` 或空格可切换收藏状态。 |
| 源码 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/header-page` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-header-page` |

## 相关内容

- [管理菜单](/zh-hans/sets/admin/admin-menu/)：与标题栏并排显示的管理导航。
- [面包屑导航](/zh-hans/smart/navigation/breadcrumbs/)：提供给 `path` 插槽的页面路径。
- 实用教程：[管理后台布局](/zh-hans/recipes/navigate/admin-frame/)、[记录详情](/zh-hans/recipes/edit/record-card/)、[磁贴概览](/zh-hans/recipes/notify/dashboard/)、[空分区和首个操作](/zh-hans/recipes/progress/empty-state/)、[记录列表](/zh-hans/recipes/find/resource-list/)、[设置表单](/zh-hans/recipes/edit/settings-form/)
