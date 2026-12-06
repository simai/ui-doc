---
title: "管理菜单"
description: "通过导航端口提供应用数据，在管理后台显示分区图标栏、分区侧栏、搜索、收藏夹、通知和个人菜单。"
---

# 管理菜单

:badge[sf-admin-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.18.0]{variant=outline scheme=on-surface size=1/2}

管理菜单通过分区导航栏和当前分区栏组织管理界面的导航，并提供搜索、收藏、通知和个人资料入口。应用决定显示哪些内容、允许哪些操作，菜单负责请求并展示结果。可在管理界面或其他带侧边菜单的应用中使用。[页面页眉](/zh-hans/smart/composite/page-header/)显示页面标题、记录数和页面操作。

**该组件由 `admin` 包提供。** 源码位于 `simai/ui-admin` 仓库，随 [`admin` 组件包](/zh-hans/sets/admin/)独立于 SIMAI Framework 发布，采用 [Pro 许可](/zh-hans/sets/licence/)。完整的组件包文档，以及后台页面框架与通知说明，见 [admin.simai.io（俄文）](https://admin.simai.io/ru/components/admin-menu/)。

## 示例

在图标栏选择一个分区，点击放大镜或按 `Cmd+K` / `Ctrl+K` 打开搜索，点击菜单项旁的星标将其加入收藏，使用顶部的方形按钮切换服务器，再从底部打开个人菜单。示例下方的日志会显示菜单向应用发出的请求。

:::example {id="smart-components/admin-menu/overview" label="通过导航端口驱动菜单" log="sf-admin-menu-navigate sf-admin-menu-query sf-admin-menu-toggle sf-admin-menu-open sf-admin-menu-save sf-admin-menu-read sf-admin-menu-sign-out sf-admin-menu-column-change"}
:::

示例使用页面内存中的演示宿主响应请求。实际应用由自己的服务器返回数据。

## 使用方法

### 引入组件包

在核心脚本上声明 `admin` 包后，页面即可加载该元素：

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="admin"></script>
```

如需固定版本，在包名后加上版本号，例如 `data-sf-sets="admin@1.2.2"`。如需使用自己的构建地址，在核心脚本执行前设置 `SF_BOOT_CONFIG.packages.admin`。详见[引入组件包](/zh-hans/sets/connect/)。

### 导航端口

端口是一个对象，包含 `port`、`version`、`capabilities` 字段和返回应用响应的 `raise(intent, payload)` 方法。通过 `connectPort(port)` 将端口交给菜单。菜单接受版本为 `1.0.0` 至 `1.2.0` 的 `simai.admin-navigation-port`，会拒绝其他端口。端口尚未连接时，菜单显示导航占位内容。

应用通过 `capabilities` 声明支持的功能。未声明的功能没有对应控件。

| 功能 | 菜单提供的界面 | 意图 |
|:---|:---|:---|
| — | 菜单和菜单项导航 | `navigation.load`、`item.open` |
| `site-switch` | 有多个站点时显示站点选择器 | `site.switch`、`sites.search` |
| `search` | 按 `Cmd+K` 或 `Ctrl+K` 打开 [`sf-search`](/zh-hans/smart/composite/search/)，搜索分区、记录和命令。可按应用定义的分组筛选，查看最近的查询，并用 [`sf-kbd`](/zh-hans/components/content/kbd/) 显示快捷键 | `search.query`、`search.choose` |
| `favourites` | 菜单项旁的星标和收藏夹 | `favourite.toggle` |
| `menu-profiles` | 菜单配置方案和自定义模式 | `view.profile`、`view.create`、`view.rename`、`view.delete`、`view.save`、`view.reset` |
| `notifications` | 带未读数的通知铃铛 | `notifications.load`、`notifications.read` |
| `preferences` | 将主题和语言作为用户偏好；主题设置位于个人菜单的 [`sf-settings`](/zh-hans/smart/navigation/settings/) 菜单项中 | `preference.theme`、`preference.language` |
| `sign-out` | 个人菜单中的退出登录选项 | `session.sign-out` |

应用对意图的响应是一个对象，其 `answer` 字段取值为 `applied`、`refused` 或 `unavailable`。`raise` 抛出异常时，菜单按 `unavailable` 处理。如果对 `navigation.load` 返回 `applied`，响应包含完整菜单：`revision`、`current`、`items`、`favourites`、`profiles`、`rights` 和 `person`；还可通过 `context` 提供当前对象的菜单。`items` 中每项的结构为 `{key, kind, level, label, icon, href, children}`。`kind` 可取 `root`、`section`、`page`、`divider`、`heading`、`link`。`level="install"` 表示所有站点共用的项。菜单只显示未读数和待处理数，记录总数由[页面标题栏](/zh-hans/smart/composite/page-header/)显示。

选择菜单项时，菜单先发出 `item.open` 意图，收到 `applied` 后再发出携带 `{key, href}` 的 `sf-admin-menu-navigate` 事件。使用自有路由器的应用应监听此事件完成导航。如果页面因未保存的更改等原因暂时不能离开，可以调用 `preventDefault` 取消事件，当前菜单项、页面和焦点都会保留。每个意图还有一个按操作命名的事件，例如 `sf-admin-menu-open`、`-toggle`、`-save`、`-query`（完整列表见下文）。页面可据此观察用户请求，响应则由端口返回。

如果从菜单外部修改了收藏或分区，例如点击了页面标题栏中的星标，请调用 `refresh()` 让菜单再次请求 `navigation.load`。

```js
const menu = document.querySelector('sf-admin-menu');
await customElements.whenDefined('sf-admin-menu');
menu.connectPort({
  port: 'simai.admin-navigation-port',
  version: '1.0.0',
  capabilities: ['search', 'favourites', 'preferences'],
  raise: (intent, payload) => api.adminNavigation(intent, payload),
});

document.addEventListener('sf-admin-menu-navigate', (event) => {
  if (event.detail.href) router.push(event.detail.href);
});
```

### 对象菜单

打开服务器或站点等对象后，应用在响应的 `context` 字段中提供对象菜单。菜单在第二列显示它，替代原来的分区内容。

:::example {id="smart-components/admin-menu/object" label="当前服务器的菜单"}
:::

### 在页面中提供首次响应

服务器可以把 `navigation.load` 的首次响应写入 `data-sf-settings` 数据块，作为 `first-answer` 设置。菜单即可直接显示分区，之后再由端口响应，无需先显示占位内容。下面的示例可以完全独立于端口运行。

:::example {id="smart-components/admin-menu/first-answer" label="使用首次响应显示菜单"}
:::

尚未收到响应时，宽屏上占位内容的列数由服务器通过 `expected-columns` 指定：没有打开分区时为 `1`，已有打开的分区时为 `2`。预先指定正确的列数，可以避免数据到达后菜单宽度跳动。

### 分区侧栏

用户可手动显示或隐藏分区侧栏，也可按 `Ctrl/Cmd+B` 切换。选项以 `sf-admin-menu/main` 为键保存在[个人视图偏好](/zh-hans/guide/smart-components/view-preferences/)中。页面可以调用 `showColumn()`、`hideColumn()` 和 `toggleColumn()` 控制侧栏，并从 `sf-admin-menu-column-change` 事件的 `{open}` 得知其展开或收起状态。

在窄屏上，菜单默认收起。页面可用自己的按钮设置 `open` 以展开菜单。

## 无障碍

- 菜单是 `navigation` 区域。其默认名称为英语，请通过 `aria-label` 提供页面语言的名称，例如“管理后台导航”。
- 菜单项为链接或按钮，遵循正常的 `Tab` 顺序；`Enter` 和 `Space` 可打开菜单项或分区。
- 上下文菜单打开后，焦点移至第一个可操作项。按 `Escape` 可将焦点移回打开菜单的按钮。
- `Cmd+K` 或 `Ctrl+K`（`search-shortcut`）在页面上方打开搜索。按 `Escape` 会依次关闭搜索、站点选择器和个人菜单。
- “完成”、`Escape` 和“结束自定义”都会退出自定义模式，并将焦点移回打开它的按钮。

## API 参考

本节根据 `admin-5e9efe2d552a` 版本的 `admin` 包组件清单整理，对应的框架版本为 `ui-22467e65a6a9`。参考内容随版本更新。如需修正说明，请修改清单。

每个属性都对应一个同名的驼峰式元素属性，例如 `search-placeholder` 对应 `searchPlaceholder`。`template` 对应的元素属性名为 `templateName`。

| | |
|:---|:---|
| 标签 | `<sf-admin-menu>` |
| 用途 | 通过应用的导航端口显示分区图标栏、分区侧栏、搜索、收藏、通知和自定义模式。 |
| 契约 | `smart.admin-menu`，版本 `1.18.0` |
| 分发 | `admin` 组件包（`SF_BOOT_CONFIG.packages.admin`） |
| [生命周期](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 实验阶段，API 可能随版本变化 |
| [就绪条件](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | `host-required` |
| 脚本加载前的占位内容 | 服务器输出 `data-sf-skeleton="menu"`；组件未为加载数据另设骨架屏，见[脚本加载前的占位框](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间) |

### 属性

- `template` — 类型为 `string`，默认值及可选值均为 `default`，表示内置渲染模板。
- `root-class` — 类型为 `string`，默认为空。为渲染出的元素附加 CSS 类。
- `root-style` — 类型为 `string`，默认为空。为渲染出的元素设置样式，例如 `max-width: 20rem`。
- `search-shortcut` — 类型为 `string`，默认为 `mod+k`。指定在页面任意位置打开搜索的快捷键；空值表示禁用。
- `current` — 类型为 `string`，默认为空。通过键指定当前页面所属的菜单项。留空时按页面地址匹配。
- `expected-columns` — 类型为 `integer`，默认值为 `2`，范围为 1 至 2。指定应用响应前宽屏占位菜单的列数：未打开分区时（例如在仪表板上）为 `1`，打开分区时为 `2`。列数正确可避免响应到达后改变宽度；该值并不限制最终菜单。
- `open` — 类型为 `boolean`，默认值为 `false`。页面用自己的按钮打开菜单时设置此值。手机上，为 `false` 时菜单隐藏（`data-open`）。在 `sf-admin-shell` 之外省略此值时，菜单会显示自己的“菜单”按钮和抽屉。在 `sf-admin-shell` 内，由外壳顶部栏的按钮打开菜单。
- `first-level` — 类型为 `string`，默认值为 `overlay`，可选值为 `expanded`、`overlay`、`rail`。在桌面端，`overlay` 显示图标栏。指针停留 300 毫秒或焦点移入图标栏后，一级菜单在内容上方展开。指针离开 150 毫秒后关闭。`expanded` 在正常文档流中显示名称和图标。`rail` 只显示图标，提示框会显示名称和数量。用户在个人资料中的“菜单外观”设置优先，按用户存入 `SF.Preferences` 的 `sf-admin-menu/main`，字段为 `firstLevel`。平板上启用 `adapt="auto"` 时，`expanded` 按 `overlay` 显示（R10）。手机上始终使用抽屉（R11）。使用触摸输入时，`overlay` 的行为与 `rail` 相同（R14）。最终状态反映在 `data-first-level`（`expanded`、`overlay`、`rail` 或 `drawer`）和 `data-resolved` 中。
- `panels` — 类型为 `string`，默认值为 `two`，可选值为 `one`、`two`。`two` 并排显示一级菜单和分区栏。`one` 在同一面板中显示两级菜单。`branches` 决定根项的打开方式。隐藏分区栏的按钮会变成固定按钮，用来切换面板的展开和收起状态。此偏好按用户存入 `sf-admin-menu/main` 的 `collapsed` 字段。结果反映在 `data-panels` 中。
- `branches` — 类型为 `string`，默认值为 `inline`，可选值为 `inline`、`flyout`、`drill`。只用于单面板布局，用来指定根项的打开方式。`inline` 在原位展开。`flyout` 在图标栏模式下于根项旁打开浮出面板（R7），在 `expanded` 和 `overlay` 模式下则在原位展开（R8）。`drill` 进入根项并提供“返回”行。在手机上，`flyout` 会转换为 `drill`（R12）。双面板布局不使用此属性。结果反映在 `data-branches` 中。
- `side` — 类型为 `string`，默认值为 `start`，可选值为 `start`、`end`。决定菜单位于页面的哪一侧，使用逻辑方向，在从右向左书写的页面上镜像显示。叠层和浮出面板朝页面内部打开，手机抽屉从该侧滑出。设为 `side="end"` 时，`sf-admin-shell` 将菜单放在其行的末端。结果反映在 `data-side` 中。
- `adapt` — 类型为 `string`，默认值为 `auto`，可选值为 `auto`、`none`。在 44rem 到 72rem 宽的平板上，`auto` 将 `expanded` 显示为 `overlay`，以便为内容留出空间（R10）。`none` 保留配置值，直到宽度缩小到手机范围。两种设置在手机上均使用抽屉。
- `aria-label` — 类型为 `string`，默认值为 `Admin menu`，长度至少为 1。
- `first-answer` — 类型为 `object`。随页面输出的 `navigation.load` 首次响应（`data-sf-settings` 中的 JSON）。菜单立即根据该对象渲染，随后再由端口响应。

### 布局文档中的属性

在[布局文档](/zh-hans/guide/layouts/building/smart-component/)（`simai.composition.document.v1`）中，`smart.admin-menu` 类型的节点支持：

- 属性：`template`、`search-shortcut`、`current`、`expected-columns`、`open`、`first-level`、`panels`、`branches`、`side`、`adapt`、`aria-label`。

各属性的含义和类型与同名 HTML 属性一致。字符串值需写成字符串，例如 `"size": "1"`；传入数字 `1` 会得到 `schema_enum` 或 `schema_type` 诊断。布尔值使用 `true` 或 `false`。

### 方法

- `refresh()` — 返回 `object`。外部修改了菜单内容（例如在页面标题栏中切换星标）后，重新向应用读取导航。尚未连接端口时不执行操作。
- `toggle(args: object)` — 返回 `object`。通过 `favourite.toggle` 将菜单项加入或移出用户收藏夹。没有端口时拒绝请求。
- `showColumn()` — 返回 `object`。重新显示分区侧栏，内容为当前对象的菜单或当前页面所属的分区。没有内容时不会打开。页面的“显示侧栏”按钮可调用此方法。
- `hideColumn()` — 返回 `object`。隐藏分区侧栏，保留图标栏，隐藏的列不再占用空间。
- `toggleColumn()` — 返回 `object`。切换侧栏的显示状态，与 Ctrl/Cmd+B 的效果相同。
- `setHostPort(host: object)` — 返回 `object`。连接通过 `simai.admin-navigation-port` 响应的应用。菜单随后用响应数据替换占位内容。
- `connectPort(port: object)` — 返回 `object`。SIMAI Framework 的基础操作 `connect-port {port}`，传入的导航端口存为 `sfPort`。返回连接结果：其他端口返回 `refused other-port`，不支持的版本返回 `port-unsupported`。`setHostPort` 提供相同的连接行为。

### 事件

所有事件都在元素本身触发并冒泡。事件名称中的动词见[命名与通用词汇](/zh-hans/guide/smart-components/names/)。基础元素的通用事件见[组件模型中的基础接口](/zh-hans/guide/smart-components/model/#基础接口)。

- `sf-admin-menu-query` — `detail`: `{ kind: "site" | "search", query: string, requestId?: string, intent?: string, payload?: object }`。发出站点查询或搜索查询，`kind` 为 `site` 或 `search`。
- `sf-admin-menu-reset` — `detail`: `{ kind: any, id?: any, intent?: string, payload?: object }`。重置视图时，`kind` 为 `view`。
- `sf-admin-menu-navigate` — `detail`: `{ id: any, key: string, href: string|null, region?: boolean }`。应用已接受 `item.open`，当前页面对应此菜单项。应用可使用自己的路由器导航。页面尚未准备好离开时（例如有未保存的更改），调用 `preventDefault` 可保留当前菜单项、页面和焦点，并阻止打开对象菜单链接。用户稍后确认后，页面应自行导航，并通过 `current` 指定当前项。未取消事件时，该项成为当前项。
- `sf-admin-menu-refresh` — `detail`: `{ kind: string, intent: string, payload: object, reason?: string|null, site?: any }`。已向应用请求 `navigation.load` 或 `notifications.load`。
- `sf-admin-menu-open` — `detail`: `{ kind: string, intent: string, payload: object, id: any, href?: string|null, group?: string|null }`。已请求 `item.open`、`site.switch`、`view.profile` 或 `search.choose`。
- `sf-admin-menu-toggle` — `detail`: `{ kind: string, intent: string, payload: object, id: any, on: boolean, layer?: "overlay" | "drawer" | "flyout" | "inline", open?: boolean, source?: "user" | "method" | "adapt" }`. 以 `kind: "favourite"` 请求 `favourite.toggle`。显示层打开或关闭时，事件报告 `kind: "layer"`、层类型（`layer`）、开关状态（`open`）、触发来源（`source`），以及浮出面板或原位分支对应的根项 `id`。叠层和抽屉的 `id` 为 `null`。
- `sf-admin-menu-save` — `detail`: `{ kind: string, intent: string, payload: object, values?: object, id?: any, revision?: number|null }`。已请求保存用户偏好或执行 `view.save`。
- `sf-admin-menu-create` — `detail`: `{ kind: string, intent: string, payload: object }`。已请求 `view.create`。
- `sf-admin-menu-rename` — `detail`: `{ kind: string, intent: string, payload: object, id: any, title: string }`。已请求 `view.rename`。
- `sf-admin-menu-delete` — `detail`: `{ kind: string, intent: string, payload: object, ids: array }`。已请求 `view.delete`。
- `sf-admin-menu-read` — `detail`: `{ kind: string, intent: string, payload: object, ids: array }`。已请求 `notifications.read`。`ids` 为已读通知的键（空数组表示全部），`payload` 为端口接收的 `{keys, all}`。
- `sf-admin-menu-sign-out` — `detail`: `{ kind: string, intent: string, payload: object }`。已请求 `session.sign-out`。
- `sf-admin-menu-column-change` — `detail`: `{ open: boolean }`。用户或页面更改了分区侧栏的显示状态，`open` 表示是否展开。设置由 `SF.Preferences` 按用户保存（`sf-admin-menu/main`、`second`）。
- `sf-admin-menu-layout` — `detail`: `{ firstLevel: "expanded" | "overlay" | "rail" | "drawer", branches: "inline" | "flyout" | "drill" | "column", panels: "one" | "two", side: "start" | "end", collapsed: boolean, resolved: array, source: "user" | "adapt" | "method" }`. 菜单实际显示的布局发生变化。`resolved` 列出改变配置值的规则标识。若由个人资料中的“菜单外观”、Cmd/Ctrl+B 或固定按钮触发，`source` 为 `user`。宽度范围或输入方式变化时为 `adapt`。页面通过 `open` 改变抽屉状态时为 `method`。首次渲染时不触发此事件。
- `sf-host-port-request` — `detail`: `{ component: object, context: object }`。组件连接时向页面请求应用端口。页面返回 `simai.admin-navigation-port` 后显示菜单；如果没有响应，则继续显示占位内容，直到端口连接。旧流程中，页面通过 `connectPort({port})` 提供端口；该事件发送至 2026 年 12 月 1 日。

### 无障碍信息

- 角色：导航（`navigation`）。
- 无障碍名称：必填。
- 按键：`Tab`、`Enter`、`Space`、`Escape`。
- 焦点：上下文菜单渲染后，焦点移至第一个可操作项。Escape 将焦点移回打开菜单的按钮。Tab 或 Shift+Tab 会关闭菜单，并从该按钮继续移动焦点。菜单外的焦点不受影响。“完成”、Escape 和“结束自定义”退出自定义模式，并将焦点移回其打开按钮。

### 最小标记

```html
<sf-admin-menu aria-label="管理后台导航" expected-columns="2"></sf-admin-menu>
```

### 源码

- `simai/ui-admin@5e9efe2d552a3e0ffd692814881143fc8066a95b:package/src/smart/admin-menu`
- `simai/ui-admin@5e9efe2d552a3e0ffd692814881143fc8066a95b:package/src/smart/admin-menu/rule.js#name=cl-admin-menu`

## 相关内容

- [页面标题栏](/zh-hans/smart/composite/page-header/)：菜单旁的页面标题栏。
- [属性视图](/zh-hans/sets/view/properties/)：由 `view` 包提供的记录卡片。
- [管理后台](/zh-hans/sets/admin/)：`admin` 组件包的内容、版本与引入方法。
- [`admin` 组件包文档](https://admin.simai.io/)：后台页面框架、通知与导航菜单。
- [管理菜单的基础类](/zh-hans/components/internal/admin-menu/)：构建该菜单所用的 SIMAI Framework 类。
