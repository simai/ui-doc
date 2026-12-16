---
title: "设置"
description: "紧凑的设置面板，通过开关、选项和滑块就地更改设置，可以放在按钮旁，也可直接嵌入页面。"
---

# 设置

:badge[sf-settings]{value=1.13.4 variant=outline scheme=on-surface size=1/2}

设置面板将多个可就地更改的选项集中展示，例如阅读器的主题和字号、表格密度或聊天提示音。通过数据定义设置项。组件保存这些值，由页面负责应用其含义（例如启用深色主题或紧凑表格）。需要独立设置区域时使用面板；如果只有一两项并位于通用操作菜单中，可将其放进[上下文菜单](/zh-hans/smart/navigation/context-menu/)。

## 示例

:::example {id="smart-components/settings/overview" label="设置" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

## HTML 标记

通过列表 `items` 定义设置项。服务端可以在元素内输出 JSON 块，脚本可以设置 `settings.items = [...]` 属性。打开面板的按钮是该元素的子元素，且不带 `slot` 属性：

```html
<sf-settings look="drill" label="阅读设置">
  <sf-button-icon icon="tune" appearance="ghost" scheme="on-surface" size="1/2" aria-label="阅读设置"></sf-button-icon>
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "theme", "type": "choice", "text": "主题", "icon": "contrast", "value": "system", "options": [
        {"id": "system", "text": "跟随系统", "icon": "computer"},
        {"id": "light", "text": "浅色", "icon": "light_mode"},
        {"id": "dark", "text": "深色", "icon": "dark_mode"}]},
      {"id": "sound", "type": "switch", "text": "声音", "icon": "volume_up", "value": true}
    ]}
  </script>
</sf-settings>
```

`type` 字段决定每行的绘制方式：

| `type` | 行 | `value` |
| :--- | :--- | :--- |
| `switch` | 名称和开关 | `true` 或 `false` |
| `choice` | 名称和选项 `options: [{id, text, icon?}]` | 所选项的 `id` |
| `range` | 名称、滑块和数值；`min`、`max`、`step`、`unit` | 数字 |
| `color` | 当前颜色的色点和名称；进入后可选择调色板色调或“自定义颜色…”；`options`、`custom` | 色调名称（`blue`）或颜色代码 `#rrggbb` |
| `heading` | 分区标题 | — |
| `separator` | 分隔线 | — |
| `group` | 在标题 `text` 下显示设置组 `items` | — |

每个设置都包含 `id`（事件和方法通过它识别该项）和 `text`；可选字段有 `icon`、`caption`（名称下方的第二行）和 `disabled`。值直接存储在设置项中，只有一个数据来源。`values` 属性以映射形式返回所有值：`{theme: 'dark', font: 'm', sound: true}`。

本组件使用[上下文菜单](/zh-hans/smart/navigation/context-menu/)提供的行、开关、选项、滑块和键盘交互。菜单的公共变量同样作用于设置面板。

## 变体

### 外观

`look` · 默认值 `drill` · [参考](#属性)

`look` 属性可用两种布局呈现相同的数据。第三种 `panel` 是用于配置列表的独立面板。旧名 `tiles` 在 2027 年 1 月 1 日前按 `drill` 处理，开关会显示为独立的行。

#### drill：进入下一级

这是默认视图。名称下方以小字显示当前值，行尾带箭头。点击后在同一面板中查看选项，并可返回上一级。选中项用柔和底色标记，无勾号；各选项占满面板宽度。开关留在原行。适用于较多或较长的选项，如主题、语言或字号。

:::example {id="smart-components/settings/drill" label="进入下一级" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

#### rows：逐行显示

行首显示名称，行末显示控件：并列的短选项、开关或滑块。无需进入下一级即可查看所有设置，适用于表格或列表的显示设置。

:::example {id="smart-components/settings/rows" label="行" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

#### panel：列表设置面板

`look`、`apply`、`search` · [参考](#属性)

`look="panel"` 在按钮旁的独立面板中提供列表或表格的筛选、列和排序设置。按钮放在 `sf-settings` 内，面板在按钮下方悬浮展开；手机上改为底部面板。

- **分区或选项卡。** 各组（`type: 'group'`）默认分区显示在同一滚动区域中。若面板有搜索框且组内存在字段列表，则各组改为选项卡。
- **字段列表。** `type: 'fields'` 是可勾选的长列表，例如表格列。选中的字段使用浅主题色背景，行尾显示对勾。`sortable` 允许通过行首拖动手柄或 `Alt` 加方向键重排；`pinnable` 允许使用图钉将字段固定到顶部。
- **搜索。** `search` 在各行上方显示搜索框，并随输入筛选。列表达到十行时，建议启用搜索。
- **立即应用或手动应用。** `apply="instant"`（默认）立即应用修改，页脚提供“重置”。`apply="button"` 与筛选器相同，先在面板内暂存修改，点击“应用 (N)”后生效，直接关闭会放弃未应用的修改。

:::example {id="smart-components/settings/panel" label="筛选和列" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-open sf-settings-close" log_console=true log_open=false}
:::

```html
<sf-settings look="panel" apply="button" label="滤波器">
  <sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" text="滤波器"></sf-button>
</sf-settings>
```

### 尺寸

`size` · 默认值 `1` · [参考](#属性)

菜单的尺寸档位：`1`（默认）的行高为 40 px，`1/2` 为 32 px。紧凑界面由区域设置（见下文“密度”），而不是由 `size` 设置。面板宽度与尺寸无关。

:::example {id="smart-components/settings/sizes" label="尺寸 1/2 和 1" preview=sandbox}
:::

### 密度

`data-sf-density` · [密度](/zh-hans/guide/size-and-type/density/)

在紧凑密度下（在屏幕或面板的根元素上设置 `data-sf-density="compact"`），面板行与按钮和字段一起降低一级。没有单独的密度属性；显式的 `size` 优先于密度。在手机上两个示例相同：那里密度不生效。

:::example {id="smart-components/settings/density" label="常规与紧凑" preview=inline}
:::

## 状态

### 禁用

设置项上的 `disabled` 会禁用整行，方向键会跳过且无法更改其值。选项上的 `disabled` 仅禁用该选项。

:::example {id="smart-components/settings/state-disabled" label="禁用" preview=sandbox}
:::

## 行为

### 由按钮打开或嵌入文档流

带按钮的面板悬浮在页面之上。按钮既可以是不带 `slot` 属性的子元素（`trigger` 插槽），也可以是 `for` 指定的现有页面元素：传入一个 `id` 或多个以空格分隔的 `id`。面板在按钮下方的页面顶层展开，避免被滚动容器裁切。按 `Escape` 或点击面板外部即可关闭，焦点会返回按钮。

```html
<sf-button id="table-view-settings" icon-start="tune" text="外观"></sf-button>
<sf-settings for="table-view-settings" look="rows" label="表格外观">…</sf-settings>
```

:::example {id="smart-components/settings/for" label="按钮" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

省略按钮和 `for` 时，面板直接在文档流中保持展开，如侧栏或设置页。上方各视图的示例采用这种方式。

### 主题和颜色

`type: color` · [参考](#属性)

可在同一紧凑菜单中设置主题和配色。颜色行以当前颜色的色点开头，名称下方显示当前色名。进入后可见十种色调的色点和“自定义颜色…”；选择后关闭菜单，并直接打开[颜色](/zh-hans/smart/forms/color/)对话框的“自定义”视图。值可以是色调名称（`blue`）或自定义颜色代码（`#00838f`）。用 `options` 指定可选色调，用 `custom: false` 隐藏“自定义颜色…”。

菜单负责保存值，页面负责应用主题和颜色。在目标区域添加 `theme-light` 或 `theme-dark` 类以应用主题，颜色则通过 `SF.ThemePalette` 生成的主题设置。代码见 JavaScript 选项卡。

:::example {id="smart-components/settings/theme-color" label="设置菜单中的主题和颜色" preview=sandbox log="sf-settings-change sf-settings-changed" log_console=true log_open=false}
:::

### 宽度

三种视图的面板宽度均固定为 280 px。长标题可换行，过长的值以省略号截断，通过工具提示可查看全文。用菜单公共变量 `--sf-context-menu-inline-size` 修改宽度。

:::example {id="smart-components/settings/long" label="长名称和长值" preview=sandbox}
:::

### 手机和桌面

`device` · 默认值 `auto` · [参考](#属性)

项目、选择项或列表字段可以限定在一种布局中显示：`devices: ['phone']` 或 `devices: ['desktop']`。在另一种布局中，该项隐藏，其值仍保留在 `values`、重置操作和 `remember` 中。菜单自行测量最近的尺寸容器（没有容器则测量页面）：可用宽度小于 600 px 时使用 `phone`，达到 600 px 时使用 `desktop`（见[触摸屏](/zh-hans/guide/size-and-type/touch-screens/)）。宿主若已知所用布局，可通过 `device="phone"` 或 `device="desktop"` 指定。

使用一个带 `phoneSwitch: true` 的字段列表同时设置电脑和手机端的列。字段复选框控制桌面端的可见性，行内的“在手机上显示”开关控制移动端（选项的 `phone`），两端共用顺序。此时列表值为 `[{id, checked, pinned, phone}]`。带 `phoneSwitch: false` 的系统列没有开关，但仍为其预留位置。触摸屏上开关的点击区域为 44 px。

:::example {id="smart-components/settings/phone-columns" label="桌面端和手机端的列" preview=sandbox log="sf-settings-change sf-settings-changed" log_console=true log_open=false}
:::

```js
settings.items = [{type: 'group', text: '列', items: [{
  id: 'columns', type: 'fields', text: '列', sortable: true, phoneSwitch: true,
  options: [
    {id: 'title', text: '订单', checked: true, phone: true, sortable: false, phoneSwitch: false},
    {id: 'client', text: '客户', checked: true, phone: true},
    {id: 'manager', text: '负责人', checked: true},
  ],
}]}, {id: 'nowrap', type: 'switch', text: '单行文本', value: false, devices: ['desktop']}];
```

### 修改值

用户修改设置时，先发送请求，写入后再报告结果：

| 事件 | 什么时候 |
| :--- | :--- |
| `sf-settings-change` | 用户请求修改设置。事件可取消，在写入前触发。`{id, value, previous, item}` |
| `sf-settings-changed` | 值已写入设置项并显示在相应行中。`{id, value, previous, item}` |
| `sf-settings-reset` | 请求恢复声明值，此事件可取消 |

页面通过 `sf-settings-changed` 应用设置。若需先将值保存到服务器，请取消 `sf-settings-change`，待服务器接受后用 `setValue` 响应。在此之前，该行仍显示原值。内部菜单的事件不会向外传播。

```js
settings.addEventListener('sf-settings-change', async (event) => {
  event.preventDefault();
  const {id, value} = event.detail;
  if (await save(id, value)) settings.setValue(id, value);
});
```

本例中的服务器接受除推送通知之外的修改，因此推送通知的开关保持关闭。

:::example {id="smart-components/settings/server" label="服务器" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

### 方法

| 方法 | 作用 | 回答 |
| :--- | :--- | :--- |
| `setValue(id, value)` | 向设置项写入值，不触发事件 | `applied`；或 `refused`，原因为 `not-found`（没有这项设置）或 `invalid`（该值不适用于此设置） |
| `setAll(values)` | 一次写入 `{id: 值}` 映射，例如恢复存储中的整组设置；不触发事件 | `{outcome: 'applied', count}`；若没有任何 `id` 匹配，则返回原因为 `not-found` 的 `refused` |
| `show(id)` | 打开浮动面板，在 `drill` 视图中逐层展开至目标设置并将焦点移到它 | `applied`；原因为 `not-found` 的 `refused`；原因为 `no-trigger` 的 `unavailable`；或在打开操作被取消时返回 `cancelled` |
| `reset()` | 请求 `sf-settings-reset`，恢复声明值并为每个已改变的设置触发 `sf-settings-changed` | `{outcome: 'applied', count}` 或 `cancelled` |

声明值是页面最初通过 `items` 提供的值。

:::example {id="smart-components/settings/api" label="方法" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

### 记住选择

`remember="<名称>"` 将设置作为用户偏好保存，使用 `SF.Preferences` 中的键 `sf-settings/<名称>`。浏览器将其以 `sf-pref:sf-settings/<名称>` 为名保存在 `localStorage`。若宿主保存用户偏好（`SF.Preferences.useHost`），也会收到这些值。每次修改后都会保存，在首次渲染前恢复，避免面板先显示一组值再切换。恢复时不触发事件；页面可在元素定义后读取 `values`。

```js
await customElements.whenDefined('sf-settings');
applyTheme(settings.values.theme);
```

修改一些设置后点击“重新绘制”。新元素虽然接收相同的声明值，但将显示已保存的设置。

:::example {id="smart-components/settings/remember" label="值" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

## 无障碍

- 面板是一个菜单，名称由 `label` 提供，采用页面语言（如“设置”，英文为“Settings”）。开关为 `menuitemcheckbox`，选择项为 `menuitemradio`，滑块为 `slider`。
- 按钮带有 `aria-haspopup="menu"` 和 `aria-expanded`。浮动面板打开时将焦点移到第一行，关闭时移回按钮。嵌入文档流的面板保持用户的焦点位置。
- `↓` 和 `↑` 浏览各行，`Home` 和 `End` 跳至首行和末行。`Enter` 和 `Space` 切换开关、选择选项，在 `drill` 视图中打开选择界面。`→` 进入下一级，`←` 和 `Escape` 返回上一级；在顶层按 `Escape` 关闭浮动面板。滑块上按 `←` 和 `→` 可按步长调整数值。按 `Tab` 离开面板，并关闭浮动面板。
- 与示例一样，仅含图标的按钮需要 `aria-label`。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 作用 |
| :--- | :--- | :--- | :--- | :--- |
| `look` | 字符串 | `drill` | `drill`, `rows`, `panel` | 布局。`drill` 在名称下方显示当前值及箭头，进入同一面板查看选项后可返回。`rows` 将名称放在行首，将低强调选项、开关或滑块放在行尾。若名称旁放不下选项，会自动采用 `drill` 行：值在名称下方，选项位于下一级（C176 (3)）。`panel`（C106）在独立面板中展示列表外观设置。以分区形式在同一滚动区域显示各组；当面板带搜索且组内有字段列表时使用选项卡。勾选的字段用浅主题色背景和行尾对勾标识，单选只使用背景色。桌面上以浮层打开，手机上为底部抽屉。`tiles` 是 `drill` 的旧名称，支持到 2027-01-01（C176 (5)），其开关以行呈现，订阅弃用提示的页面只收到一次通知。手机上的菜单外观使用底部抽屉（C157 (5)）。 |
| `apply` | 字符串 | `instant` | `instant`, `button` | panel 视图应用修改的方式。instant 与其他视图相同，立即依次触发 change 和 changed；页脚只显示“重置”，用于恢复指定值。button 会暂存修改，点击“应用 (N)”后才触发 change 和 changed 并关闭面板；N 为已勾选的字段和已打开的开关数。点击“重置”会在面板内恢复指定值，直接关闭则放弃未应用的修改。其他视图始终立即应用。 |
| `search` | 是/否 | 否 | — | 在 panel 视图中搜索各行。显式启用，建议十行以上使用。搜索框位于内容上方，随输入按行文字、标签和关键词筛选，不区分大小写，并将俄语的 ё 和 е 视为相同。启用搜索且组内有字段列表时，各组改为选项卡。在搜索框按向下键可进入结果行。 |
| `size` | 字符串 | `1` | `1/2`, `1` | 菜单尺寸。`1`（默认）的行高为 40 px（C22：站点和文档用普通尺寸，紧凑显示由区域密度 `data-sf-density="compact"` 决定），`1/2`为32 px。在名称下方另行显示值时，行高增加一行。 |
| `for` | 字符串 | 空 | — | 传入页面元素的 `id` 或多个以空格分隔的 `id`，点击任一指定元素即可打开面板。也可使用 `trigger` 插槽。两者均省略时，面板在文档流中保持展开。 |
| `remember` | 字符串 | 空 | — | 用于持久保存设置值的名称。作为用户偏好设置，键为 SF.Preferences sf-settings/&lt;name&gt;；浏览器 localStorage 的键为 sf-pref:sf-settings/&lt;name&gt;，自行保存用户设置的宿主也会收到这些值。每次更改后完整写入所有值，在首次渲染前恢复到设置项中。存储使用公开格式（C438 (5)）：JSON 对象 {&lt;id&gt;: &lt;value&gt;}，开关对应布尔值，选择项为选项 id，范围为数字，颜色为色名或 #rrggbb，字段列表为 [{id, checked, pinned}]。因此可在 head 中按照核心文档使用 sfPreference('sf-settings/&lt;name&gt;')，在首屏渲染前直接读取对象或 null，无需另存副本（core/js/preferences.js PREPAINT_READER）。 |
| `device` | 字符串 | `auto` | `auto`, `phone`, `desktop` | 控制哪些布局显示相应项目（核心 `SF.device`）。`auto` 测量元素的最近尺寸容器，无容器时测量页面。小于 600 px 使用 `phone`，达到 600 px 使用 `desktop`。若宿主已知布局，可直接声明 `phone` 或 `desktop`。带 `devices` 的项目仅在指定布局中显示。 |
| `label` | 字符串 | — | — | 面板的无障碍名称。省略时采用页面语言中的“设置”，英文为“Settings”。 |
| `apply-count` | 数字 | — | — | 手动应用模式中“应用 (N)”显示的计数，由页面提供，例如筛选条件位于面板以外时。必须是非负整数。若省略，面板会统计勾选的字段和已打开的开关。 |
| `close-label` | 字符串 | — | — | 浮动面板的关闭按钮名称，也适用于嵌入无独立关闭按钮的页面对话框（sf-modal、sf-drawer、&lt;dialog&gt;）的面板（C438 (1)）。默认采用页面语言中的“关闭”，英文为“Close”。 |
| `reset-label` | 字符串 | — | — | 面板底部重置按钮的文字（C438 (3)）。默认采用页面语言中的“重置”，英文为“Reset”。 |
| `search-placeholder` | 字符串 | — | — | 面板搜索框内的提示文字及其无障碍名称。默认采用页面语言中的“查找”，英文为“Find”。 |
| `empty-text` | 字符串 | — | — | 没有匹配行时显示的文字。默认采用页面语言中的“未找到结果”，英文为“Nothing found”。 |
| `pin-label` | 字符串 | — | — | 未固定行的图钉按钮文字，用于工具提示及以行名结尾的无障碍名称（如“固定：截止时间”）。默认采用页面语言中的“固定”，英文为“Pin”。 |
| `unpin-label` | 字符串 | — | — | 已固定行的图钉按钮文字。默认采用页面语言中的“取消固定”，英文为“Unpin”。 |
| `move-label` | 字符串 | — | — | 可排序列表的操作提示，说明如何移动行。默认采用页面语言中的“按 Alt 加上、下方向键调整顺序”。 |
| `items` | 列表 | `[]` | — | 每项设置均有自己的值：{id, type: switch, text, value: true}、{id, type: choice, text, value: `<id 选项>`, options: [{id, text, icon?, swatch?}]}。选项的 `swatch` 可以是 CSS 颜色或 `{light, dark}`。在任意外观中，有效颜色都会作为圆形色样显示在选项名称前，优先于图标。无效的颜色不会显示。其他设置包括 {id, type: range, text, value, min, max, step, unit}、{id, type: color, text, value: <调色板色调名称或 #rrggbb>, options?: [色名], custom?: false}。颜色行用圆点表示当前色，进入下一层后列出色块（默认十种）及“自定义颜色…”，后者打开 sf-input-color 的自定义页面。也支持 {type: heading, text}、{type: separator}、{type: group, text, items}。设置项可指定 icon 和 caption，设置项及选项均可指定 disabled；已移除 tiles 外观，因此不再读取 `tile`。可通过元素属性或服务器输出的 JSON 传入。panel 还支持字段列表 {id, type: fields, text, options: [{id, text, checked, pinned, disabled}], sortable, pinnable}，例如选择表格列。sortable 支持拖动手柄或 Alt 加方向键排序；pinnable 支持置顶。值是按顺序排列的 [{id, checked, pinned}]，固定项在前。panel 中的选择项（`choice`）也支持 sortable 和 pinnable，例如保存的筛选模板。选中项只以底色标识，手柄在行首，固定按钮在行尾，固定项在前。值仍是选中项的 id，顺序通过 arrange、arranged 事件传递（[{id, pinned}]）。单项可用 sortable: false 或 pinnable: false 禁用对应控件（例如系统列），控件位置仍保留，其他项目移动时此项保持原位。所有设置项、组内项以及字段列表或选择列表的选项都可指定 devices: ["phone"] 或 ["desktop"]（核心的 `SF.device`）。项目仅在相应布局中显示，在另一布局中隐藏，值仍然保留。字段列表开启 phoneSwitch: true 时，每个字段显示“在手机上显示”开关，对应选项的 phone 值。同一列表同时管理桌面和手机列，此时值为 [{id, checked, pinned, phone}]。选项设为 phoneSwitch: false 时不显示开关，但保留其位置。 |

#### 所有组件的通用属性

| 属性 | 类型 | 默认值 | 值 | 作用 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板的名称。`default` 为内置模板。 |
| `root-class` | 字符串 | 空 | — | 为渲染后的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染后的元素设置自定义样式，例如 `max-width: 20rem`。 |

每个 HTML 属性都有对应的驼峰式元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 作用 |
| :--- | :--- | :--- |
| `setValue(args: object)` | 对象 | 写入一个设置值，可用于响应页面取消的 `change` 或恢复已保存的值。不触发事件。拒绝原因为 `not-found` 时表示没有匹配 `id` 的设置，为 `invalid` 时表示该值不适用。 |
| `setAll(args: object)` | 对象 | 将 `{id: 值}` 映射写入具有相应 `id` 的设置项，一次调用即可恢复整组设置。不触发事件。拒绝原因 `not-found` 表示映射中的 `id` 均未匹配设置项。 |
| `show(args: object\|string)` | `Promise<object>` | 导航到一个设置项。浮动面板在触发按钮附近打开；`drill` 视图逐级展开至目标，焦点移到该行。`not-found` 表示没有匹配 `id` 的设置项；`unavailable` 且原因为 `no-trigger` 表示页面上没有触发按钮；`cancelled` 表示打开被取消。 |
| `reset()` | 对象 | 先发出 `reset` 请求，随后恢复页面最初提供的设置值。每个实际改变的设置都会触发一次 `changed`。处理器若取消 `reset`，则保留当前值。 |
| `open(args?: object)` | `Promise<object>` | 从首个触发按钮打开 `panel` 视图的面板，效果与点击相同。如果各组使用选项卡，打开指定序号的选项卡；面板已打开时直接切换。其他视图或文档流内的面板返回 `not-popup`，找不到按钮时返回 `no-trigger`；页面取消 `open` 时取消打开操作。 |
| `close()` | 对象 | 由脚本关闭已打开的 `panel` 面板（发送原因为 `api` 的 `close`，可取消）。在 `apply="button"` 模式下将放弃草稿。面板未打开时返回 `not-open`，页面取消 `close` 时取消此次关闭操作。 |

### 事件

事件在元素本身触发并冒泡，名称中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-settings-change` | `{ id: string, value: any, previous: any, item: object }` | 用户请求更改设置，在写入值前触发。取消后保留原值，直到页面通过 `setValue` 响应。 |
| `sf-settings-changed` | `{ id: string, value: any, previous: any, item: object }` | 值已写入设置项并显示在相应行中，`remember` 已保存它。页面此时可应用设置。`reset` 会为每个实际变化的设置触发一次；`setValue` 和 `setAll` 不触发。 |
| `sf-settings-reset` | 空对象 | 请求恢复声明值（`reset` 操作）。取消后保留当前值。 |
| `sf-settings-open` | 空对象 | panel 视图的浮动面板请求打开（点击触发按钮或调用 show），在面板渲染前触发。取消后面板保持关闭。其他视图打开其嵌套的 sf-menu-context，由后者发送自己的 open 事件。 |
| `sf-settings-opened` | 空对象 | panel 视图的浮动面板已打开并渲染完毕。 |
| `sf-settings-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | 当浮动面板 look="panel" 请求关闭时触发。原因可以是 escape、outside（点击外部）、close（点击关闭按钮或再次点击触发按钮）或 api（应用、按 Tab 离开或由脚本关闭）。unsaved 表示 apply="button" 模式下草稿是否有改动。取消事件会让面板保持打开。文档流内的面板若放在页面的对话框里，点击自身关闭按钮时也会发出该事件（原因为 close，C438 (1)）；若未取消，则由对话框执行自身的关闭操作。 |
| `sf-settings-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | look="panel" 的浮动面板已关闭。如果面板嵌入页面的对话框中，此事件表示对话框已响应面板的关闭按钮（原因为 close）。 |
| `sf-settings-arrange` | `{ id: string, order: array, previous: array, value: any, item: object }` | 用户移动或固定可排序的选项时（`sortable` 或 `pinnable`，`panel` 视图，如筛选模板），会在写入顺序前触发事件。取消后各行保留原顺序。手动应用模式下在点击“应用”时发送。字段列表的顺序是其值的一部分：`change` 和 `changed`。 |
| `sf-settings-arranged` | `{ id: string, order: array, previous: array, value: any, item: object }` | 新的选项顺序已写入并反映在各行中。`remember` 仅保存值（所选项），顺序需另行保存。 |

### 组件信息

| | |
| :--- | :--- |
| 标签 | `<sf-settings>`，契约 `smart.settings`，版本 `1.13.4` |
| 发行版本 | Framework 发行版本 `ui-87018fb0417e` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：未来版本可能调整。已提供文档并通过专用场景测试，尚未在实际产品中验证。 |
| 脚本加载前 | 在加载代码时，智能组件位置显示为“块”模板（服务器输出 `data-sf-skeleton="block"`）。详情请参见 [代码加载前的盒装结构](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其读作菜单，组件自动命名。`Tab` 将焦点移到面板（一个停靠点），方向键浏览各行，`Home` 和 `End` 跳至首行和末行。`Enter` 或 `空格` 切换开关、选择项目或展开子列表。`→` 进入下一级，`←` 和 `Esc` 返回。`←` 和 `→` 调整滑块，顶层按 `Esc` 关闭面板并将焦点还给按钮。 |
| 源码 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/settings` |
| CSS 类规则 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-settings` |

## 另请参阅

- [上下文菜单](/zh-hans/smart/navigation/context-menu/)提供面板使用的菜单，以及混合菜单中用于显示值的行。
- [语言选择器](/zh-hans/smart/navigation/language/)可独立切换站点语言。
- [图标按钮](/zh-hans/smart/actions/icon-buttons/)可用来打开面板。
- 相关做法：[列表上方的工具栏](/zh-hans/recipes/find/list-toolbar/)
