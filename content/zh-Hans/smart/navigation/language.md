---
title: "语言选择器"
description: "显示当前语言代码的按钮可打开语言菜单并切换站点语言，语言达到八种时提供搜索。"
---

# 语言选择器

:badge[sf-language]{value=1.10.4 variant=outline scheme=on-surface size=1/2}

使用语言选择器切换网站语言。页头通常使用一个带图标和当前语言代码的按钮，点击后打开菜单；当语言达到八种时，菜单中出现搜索框。在设置页可以横排展示各语言，在表单中也可作为字段使用。适合网站页头和个人资料设置。

## 示例

:::example {id="smart-components/language/overview" label="语言数量" preview=sandbox log="change" log_console=true log_open=false}
:::

## HTML 标记

使用 BCP 47 语言代码提供语言列表，以空格或逗号分隔：

```html
<sf-language languages="zh-Hans en"></sf-language>
```

每种语言都用自己的名称显示，如“简体中文”、“English”、“Deutsch”和“العربية”。菜单行还会显示页面语言中的名称，例如“Deutsch 德语”；两者相同时仅显示一次。常见语言的名称随组件提供，其他名称由浏览器提供。可通过 `items` 自定义列表和名称，以元素属性或 JSON 块传入；此时忽略 `languages`：

```html
<sf-language>
  <script type="application/json" data-sf-settings>
    {"items": [{"code": "de", "label": "Deutsch"}, {"code": "zh-Hans"}]}
  </script>
</sf-language>
```

| 字段 | | 值 |
| :--- | :--- | :--- |
| `code` | 必须 | BCP 47 语言代码。 |
| `label` | | 自定义语言名称，覆盖浏览器提供的名称。 |
| `short` | | 显示短标签，代替大写代码（用于 `labels="code"`）。 |
| `href` | | 此语言版本的站点地址。 |
| `missing` | | `true` 表示当前页面没有该语言的译文，见[没有译文的语言](#没有译文的语言)。 |

未设置 `value` 时，若列表中包含 `<html lang>` 指示的语言，则优先按完整代码、其次按主要语言匹配并选中；若无匹配，则选中第一项。

组件由 Framework 的基础部件组成：带 `translate` 图标的[按钮](/zh-hans/smart/actions/buttons/)、支持搜索的[上下文菜单](/zh-hans/smart/navigation/context-menu/)和[分段控件](/zh-hans/smart/actions/segmented/)。此处不用旗帜，因为旗帜代表国家或地区，同一种语言可跨多个地区使用。

## 变体

### 外观

`mode` · 默认值 `auto` · [参考](#属性)

使用 `mode="auto"`（默认）时，无论语言数量多少都采用同款触发按钮：

- 只有一种语言时，不显示选择器；
- 从两种语言起，显示由图标、当前代码和箭头组成的按钮，如“DE ▾”。切换语言时按钮宽度固定。菜单与设置面板等宽，选中的语言行以柔和底色突出；
- 从八种语言起（`search-from`），菜单增加搜索框，支持按本地名称、页面语言中的名称或代码搜索，例如“德语”、“Deutsch”和“de”都能找到德语。手机上菜单自底部展开，搜索框在上方，软键盘不会自动弹出。

`mode="inline"` 将所有语言显示在分段控件中，适用于设置页。方向键移动焦点，`Enter` 或空格选择语言。`mode="field"` 显示顶部带标签的表单字段，见[表单字段](#表单字段)。`mode="menu"` 和 `"search"` 分别强制使用普通菜单或带搜索的菜单。通过 `look` 属性和宿主上的 `data-look` 属性可读取实际显示的视图。

:::example {id="smart-components/language/looks" label="普通菜单、可搜索菜单和横条" preview=inline}
:::

### 菜单按钮

`trigger` · 默认值 `code` · [参考](#属性)

对 `mode="auto"`、`"menu"` 和 `"search"` 菜单视图，可选择以下三种按钮外观。它们打开相同的菜单：

- `code`（默认）显示翻译图标、当前语言代码和箭头，如“文A DE ▾”，让用户一眼看到当前语言；
- `icon` 仅显示“文A”翻译图标，是最窄的方形按钮。工具提示会说明当前语言，例如“语言：简体中文”，适用于空间紧张的页头；
- `name` 以链接样式显示图标和当前语言的本名（如“简体中文”），宽度随名称调整，适用于页脚等需要显示完整语言名的位置。

:::example {id="smart-components/language/triggers" label="代码、图标和语言名称" preview=sandbox log="change" log_console=true log_open=false}
:::

### 分段控件中的代码

`labels` · 默认值 `name` · [参考](#属性)

在分段模式（`mode="inline"`）中，`labels="code"` 显示 RU · EN · DE 等代码，各段的无障碍名称仍是完整的语言名。`items` 中的 `short` 字段可提供自定义短标签。按钮始终显示代码，菜单始终显示语言名称。

:::example {id="smart-components/language/compact" label="分段控件中的名称和代码" preview=inline}
:::

### 尺寸

`size` 使用统一尺寸档位：`1/3`、`1/2`、`1`（默认）、`2`、`3`。按钮和分段控件与同档的[按钮](/zh-hans/smart/actions/buttons/)等高。菜单行有两档：截至 `1/2` 使用较低的行高，从 `1` 起使用较高的行高。站点页头建议用 `1/2`，与旁边的主题切换按钮等高。

:::example {id="smart-components/language/sizes" label="从 1/3 到 3 的尺寸档位" preview=inline}
:::

### 密度

`data-sf-density` · [密度](/zh-hans/guide/size-and-type/density/)

在紧凑密度下（在屏幕或面板的根元素上设置 `data-sf-density="compact"`），语言切换器与按钮和字段一起降低一级。没有单独的密度属性；显式的 `size` 优先于密度。在手机上两个示例相同：那里密度不生效。

:::example {id="smart-components/language/density" label="常规与紧凑" preview=inline}
:::

## 状态

### 没有译文的语言

`missing`、`home` · [参考](#属性)

若当前页没有某种语言的译文，该语言仍保留在菜单中，名称下方提示“暂无译文，将打开首页”。选中后进入该语言版本的首页，地址由带 `{code}` 的 `home` 模板生成。本例中缺少德语和法语译文。

:::example {id="smart-components/language/missing" label="当前页无德语和法语译文" preview=sandbox log="change" log_console=true log_open=false}
:::

### 禁用

`disabled` 禁用分段控件或菜单按钮。仍可查看当前语言，但无法切换。提交表单时不发送禁用字段。

:::example {id="smart-components/language/state-disabled" label="禁用" preview=inline}
:::

## 行为

### 选择语言后的行为

选择后先触发可取消的 `change` 事件，此时尚未改变状态。事件携带 `{value, previous, href, dir, reason}`；`reason`为`press`（用户选择）或 `api`（调用 `select()`）。若被取消，控件恢复原语言。若未取消：

1. `value` 更新为选中的语言代码；若设置了 `remember`，还会保存该代码（见下文）；
2. 若该语言提供 `href` 地址，则打开该地址（`location.assign(href)`）；
3. 若没有地址且使用 `apply="page"`（默认），则应用到当前页面。`SF.language.use(code)` 翻译组件文字并在 `<html>` 上设置 `lang`；`<html>` 上的 `dir` 对从右向左书写的语言设为 `rtl`，其他语言则设为 `ltr`。

`apply="none"` 只更新值，适用于由服务器实际应用语言的设置表单。

本例只对预览框应用语言。选择器下方的分页器会使用刚选中的语言，而文档正文继续保持原来的语言。

:::example {id="smart-components/language/apply" label="语言" preview=sandbox log="change" log_console=true log_open=false}
:::

### 每种语言的独立地址

当站点采用 `/zh-hans/` 和 `/en/` 等分语言地址时，应为各语言提供目标地址。`href` 是含 `{code}` 的模板；`items` 中的 `href` 优先于模板：

```html
<sf-language languages="zh-Hans en" href="/{code}/"></sf-language>
```

需要保留剩余路径（如 Docara 站点的 `/zh-hans/docs/install/` → `/en/docs/install/`）或使用自有路由器时，可取消 `change` 并自行跳转：

```js
picker.addEventListener('change', (event) => {
  event.preventDefault();
  const rest = location.pathname.replace(/^\/[^/]+\//u, '/');
  location.assign(`/${event.detail.value}${rest}`);
});
```

:::example {id="smart-components/language/url" label="地址模板" preview=sandbox log="change" log_console=true log_open=false}
:::

### 记住选择

`remember="site"` 将语言代码作为用户偏好保存在 `SF.Preferences` 的 `sf-language/site` 键中。浏览器以 `sf-pref:sf-language/site` 为名称存入 `localStorage`（JSON，`"en"`），负责保存用户偏好的宿主（`SF.Preferences.useHost`）也会收到它。

站点应在首次渲染前恢复语言，以避免用户看到页面先以一种语言出现再切换。将此脚本放在 `<head>` 开头、核心加载之前：

```html
<script>
  try {
    const code = JSON.parse(localStorage.getItem('sf-pref:sf-language/site'));
    if (code) {
      document.documentElement.lang = code;
      document.documentElement.dir = /^(ar|he|fa|ur|ps|sd|ug|yi|dv|ckb|syr)(-|$)/.test(code) ? 'rtl' : 'ltr';
    }
  } catch (error) {}
</script>
```

组件读取 `<html lang>`，因此会显示该语言为选中项。为各语言提供独立地址的站点则应在服务器端重定向。

### 表单字段

`mode="field"`、`name`、`label` · [参考](#属性)

在设置表单中，`mode="field"` 将语言选择器渲染为上方带标签的下拉字段，与其他表单字段保持一致。

:::example {id="smart-components/language/field" label="表单中的界面语言" preview=sandbox log="change" log_console=true log_open=false}
:::

### 在表单中

设置 `name` 后，组件可作为表单字段提交所选语言代码。重置表单会恢复声明的初始值，禁用时不提交，无需另建语言字段。

:::example {id="smart-components/language/form" label="在表单中" preview=sandbox log="change" log_console=true log_open=false}
:::

### 来自脚本

`select({value})` 与点击一样选择语言，触发 `reason: "api"`，并返回 `{outcome: 'applied', value}` 或 `{outcome: 'refused', reason}`。`unknown` 表示列表中没有该语言，`unchanged` 表示已经选中，`disabled` 表示组件不可用，`prevented` 表示 `change` 被取消。`toggleMenu()` 用于打开或关闭 `menu` 和 `search` 视图中的菜单。

:::example {id="smart-components/language/api" label="来自脚本" preview=sandbox log="change" log_console=true log_open=false}
:::

## 用法

### 用于站点页头

使用 `size="1/2"` 可将组件放入[站点页头](/zh-hans/smart/composite/site-header/)的 `tools` 插槽，与同高度的主题切换按钮并列：

```html
<sf-header-site>
  <sf-language slot="tools" languages="zh-Hans en" size="1/2"></sf-language>
  <sf-segmented slot="tools" appearance="track" theme-switch size="1/2"></sf-segmented>
</sf-header-site>
```

### 用于设置菜单

页头空间不足时，可将语言作为一行放入设置菜单，靠近主题和字号。[设置](/zh-hans/smart/navigation/settings/)组件使用 `look="drill"` 时，“语言”下方显示当前语言，点击后在原处打开列表。选择时会发出带 `id: "language"` 的 `sf-settings-changed` 事件，站点负责打开对应语言的页面。与 `sf-language` 菜单一样，各语言以本名显示。

:::example {id="smart-components/language/settings-menu" label="设置菜单中的语言" preview=sandbox log="sf-settings-changed" log_console=true log_open=false}
:::

### 在地下室

页脚中语言与其他链接并排放置：`trigger="name"` 将当前语言名显示为链接，沿用所在位置的颜色和字号，因此页脚的小号文字也决定了它的大小。打开的菜单与页头按钮相同。

:::example {id="smart-components/language/footer" label="页脚中的语言" preview=sandbox log="change" log_console=true log_open=false}
:::

### 从右向左书写的语言

阿拉伯语、希伯来语、波斯语、乌尔都语等从右向左书写的语言会获得 `dir="rtl"`。页面布局相应镜像，起始边缘变为右侧。`change` 中的 `detail.dir` 提前告知方向，接管跳转的站点可以将它传给下一页。

:::example {id="smart-components/language/rtl" label="阿拉伯语" preview=sandbox log="change" log_console=true log_open=false}
:::

## 无障碍

- 按钮的无障碍名称包含标签和当前语言的本名，例如“语言：简体中文”。按钮显示的短代码不纳入名称。按钮还会说明它可打开菜单，以及菜单当前是否已展开。
- 分段控件是以 `label` 命名的单选组（默认采用页面语言中的“语言”，英文为“Language”）。每个选项都是单选按钮，其 `lang` 属性设为该语言，屏幕阅读器因此会用德语朗读“Deutsch”。`Tab` 将焦点移至选中项，方向键、`Home`、`End` 移动焦点，`Enter` 或空格确认选择。
- 菜单的名称由 `label` 提供，每行是以其语言本名显示的单选菜单项。方向键在各项间移动，输入字母可跳到匹配语言，`Enter` 确认，`Escape` 关闭菜单并将焦点移回按钮。带搜索的菜单打开时，焦点位于搜索框，按向下键进入结果行。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 作用 |
| :--- | :--- | :--- | :--- | :--- |
| `languages` | 字符串 | 空 | — | 语言为以空格或逗号分隔的 BCP 47 代码：“ru en de ar”、“pt-BR”。每种语言以其自身语言和英语命名：56 种受支持语言的名称随组件提供（`data/names.json`，CLDR），其他语言由浏览器命名（`Intl.DisplayNames`）。设置了 `published` 时由它取代，设置了 `items` 时取代两者。 |
| `published` | 字符串 | 空 | — | 网站已发布语言的代码（“en ru ar”；每个为 SIMAI 语言注册表中的区域设置、slug 或别名）：本地化标准 §6 的切换器（1.10.0）。列表取自注册表（`SF.locales`，核心）：已发布语言按注册表顺序排列，每种语言使用注册表中以其自身语言书写的名称，以注册表 slug 作为地址段（zh-Hans 为 zh-hans），并使用注册表中的书写方向；注册表中没有的代码会被跳过（所有者决定 C278）。它取代 `languages`；设置了 `items` 时取代两者。如果核心不发布注册表，这些代码按 `languages` 读取。 |
| `href` | 字符串 | 空 | — | 网站各语言地址的模板：`{code}` 为 BCP 47 语言代码，`{slug}` 为其地址段（注册表 slug，`zh-hans`；否则为小写代码），`{path}` 为本页路径的其余部分。“/{code}/”生成 /ru/ 和 /en/；“/{slug}/{path}”是本地化标准 §6 的规则（1.10.0）：在 /ru/framework/button/?tab=api#props 上，英语行指向 /en/framework/button/?tab=api#props——语言段被替换，路径其余部分、查询和锚点保留（如果页面路径不以语言开头，则不保留任何内容）。具有自己 `href` 的语言保留该地址。带地址的语言通过跳转切换，而不是在页面上应用，其菜单行是真正的链接：带此 `href` 和 `hreflang` 的锚点，当前页面语言带 `aria-current="page"`。 |
| `missing` | 字符串 | 空 | — | 当前页面没有译文的语言代码（如“de fr”）。这些语言仍出现在列表中，名称下方显示“暂无译文，将打开首页”，选中后进入相应语言的首页。 |
| `home` | 字符串 | 空 | — | 各语言首页地址的模板，使用 `{code}` 或 `{slug}`（“/{slug}/”），作为 `missing` 中所列语言的目标。未设置时，缺失的语言使用自己的 `href`。 |
| `mode` | 字符串 | `auto` | `auto`, `inline`, `menu`, `search`, `field` | 视图。auto 在至少有两种语言时显示带当前代码的按钮（如“DE ▾”）和菜单（menu）；从八种语言起菜单带搜索（search），手机上显示底部面板。无论多少种语言，触发按钮都只有一个。inline 在设置页以分段控件列出所有语言，方向键移动，Enter 或 Space 选择。field 为表单字段（sf-dropdown，标签在上方）。menu 和 search 强制使用相应的视图。只有一种语言时，所有模式均不显示控件。 |
| `inline-max` | 整数 | `1` | 从 1 起 | auto 模式中允许使用分段控件的最大语言数。默认值为 1，表示 auto 从两种语言起就显示菜单按钮，不会显示分段控件。要在设置页使用分段控件，请设置 mode="inline"。 |
| `search-from` | 整数 | `8` | 2个 | `auto` 模式中，达到此语言数量后菜单启用搜索。 |
| `labels` | 字符串 | `name` | `name`, `code` | 分段控件中的文字：name 显示语言本名（如“简体中文 · English”），code 显示短代码（如“ZH · EN”），无障碍名称仍为完整语言名。菜单和按钮保持各自的显示方式，按钮使用代码。旧标志 compact 在 2027-01-01 前按 labels="code" 处理并记录在 SF.deprecations 中；当前 compact 仅表示密度。 |
| `size` | 字符串 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 尺寸档位。按钮和分段控件分别采用该档位的按钮和分段控件高度。菜单行截至 1/2 档为 32 px，从 1 档起为 40 px。1/2 适用于 sf-header-site 工具插槽。 |
| `trigger` | 字符串 | `code` | `code`, `icon`, `name` | 菜单按钮（`menu`、`search` 两种外观）：默认的 `code` 显示翻译图标、当前语言代码和箭头。`icon` 只显示翻译图标，使用 `ghost` 的尺寸等级生成方形图标按钮，无障碍名称如“语言：简体中文”，也会显示在 Framework 工具提示中。`name` 显示图标和当前语言的自称（如“简体中文”“Deutsch”），以导航链接的形式呈现：继承所在位置的色彩和字号，各状态均无填充；悬停、按下、键盘聚焦及菜单打开时名称下方显示横线，聚焦时带有焦点环。宽度与名称一致，名称已经可见，无需工具提示。无障碍名称仍为“语言：简体中文”。三种按钮打开同一菜单。脚本加载前核心会预留位置（`--sf-language--trigger`，分别按代码宽度、方形图标或名称行占位）。 |
| `shrink` | 字符串 | `none` | `none`, `code` | 语言按钮所在面板需要空间时的收缩方式（组合 20、文档页头；与 sf-button 的 shrink 类似，决议 C370）。code 隐藏翻译图标，只保留当前语言代码和箭头，例如“DE ▾”，省出约一行文字高度的宽度，同时保留“语言：Deutsch”的无障碍名称和工具提示。none 禁止收缩。设有 collapse auto 或具体 collapse 档位并启用 fit 的 sf-header-site 会先通过宿主状态 data-shrunk 请求按钮收缩，再让导航收缩（C372）。图标按钮、带语言名称的按钮以及 inline 和 field 视图都不会收缩。 |
| `apply` | 字符串 | `page` | `page`, `none` | 对没有地址的语言，在 `change` 事件后执行的操作。`page` 将语言应用到页面（`SF.language.use(code)`，以及 `<html>` 上的 `lang` 和 `dir`）；`none` 仅修改值，适用于由服务器应用语言的表单。 |
| `remember` | 字符串 | 空 | — | 持久保存选择时使用的名称。所选代码作为用户偏好（`SF.Preferences` 的 `sf-language/<name>` 键）存储在浏览器的 `localStorage` `sf-pref:sf-language/<name>` 中，负责保存偏好的应用也会收到。站点应在首次渲染前恢复语言，组件会显示 `<html lang>` 所指的语言。 |
| `label` | 字符串 | — | — | 控件名称，同时用于分段组和菜单。按钮将它与当前语言的本名组合，例如“语言：简体中文”，不使用按钮上的代码作为无障碍名称。省略时采用页面语言中的“语言”，英文为“Language”。 |
| `name` | 字符串 | 空 | — | 表单字段名。组件随所属表单提交所选语言代码，重置表单时恢复初始值，禁用时不提交。 |
| `disabled` | 是/否 | 否 | — | 禁用按钮或分段控件。 |
| `value` | 字符串 | 空 | — | 所选语言代码。若未设置，则从列表中查找 `<html lang>` 指示的语言，优先完整代码，其次主要语言；若无匹配则显示第一项。 |
| `items` | 列表 | `[]` | — | 语言列表，每项为 `{code, label?, short?, href?, missing?}`。`label` 自定义随组件或浏览器提供的名称（如“Deutsch”），`short` 定义按钮和 `labels="code"` 显示的代码，`href` 为该语言站点地址；页面缺少译文时将 `missing` 设为 `true`（同 `missing`）。可通过元素属性或服务器输出的 JSON 数据块提供；一旦包含语言项便使用此列表，忽略 `languages`。 |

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
| `select(args: object\|string)` | 对象 | 按代码选择语言，与点击相同，发送带 `reason: api` 的 `change` 事件。`{reason: unknown}` 表示列表中没有该代码，`{reason: unchanged}` 表示已选中，`{reason: disabled}` 表示操作不可用，`{reason: prevented}` 表示页面取消了 `change`。 |

### 事件

事件在元素本身触发并冒泡，名称中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `change` | `{ value: string, previous: string, href: string, dir: "ltr" \| "rtl", reason: "press" \| "api" }` | 选中语言后，在任何变化之前发送此请求。取消后不发生任何变化（切换器还原）；自行跳转的网站（路由器、保留路径的 Docara 页面）会取消请求并自行跳转。未取消时，值变为所选代码，`remember` 保存它，元素按 `href` 跳转（在新标签页中打开的菜单链接行不发送 change），或在 `apply page` 模式下将语言应用到页面。用于绑定的名称。 |

### 组件信息

| | |
| :--- | :--- |
| 标签 | `<sf-language>`，契约 `smart.language`，版本 `1.10.4` |
| 发行版本 | Framework 发行版本 `ui-87018fb0417e` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：未来版本可能调整。已提供文档并通过专用场景测试，尚未在实际产品中验证。 |
| 脚本加载前 | 在加载代码时，智能组件位置显示为“块”模板（服务器输出 `data-sf-skeleton="block"`）。详情请参见 [代码加载前的盒装结构](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其识别为一组切换控件，组件自动设置名称。横排模式（mode="inline"）中，Tab 移到当前语言，方向键、Home 和 End 只移动焦点，Enter 或空格键确认选择。菜单模式（auto 从两种语言起）中，Tab 移到语言按钮，Enter 或空格键打开菜单。方向键移动，输入字母快速定位，Enter 选择，Escape 关闭并将焦点移回按钮。若提供搜索，打开时聚焦搜索字段，向下键进入结果。打开时当前语言始终可见；无搜索时，焦点落在当前语言行。在手机底部抽屉中（语言数量达到 search-from），初始焦点也是当前语言行。 |
| 源码 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/language` |
| CSS 类规则 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-language` |

## 另请参阅

- [站点页头](/zh-hans/smart/composite/site-header/)中的语言选择器。
- [分段控件](/zh-hans/smart/actions/segmented/)是两三种语言并列显示时使用的基础部件。
- [上下文菜单](/zh-hans/smart/navigation/context-menu/)提供 `menu` 和 `search` 视图中的菜单。
- 相关做法：[站点页头](/zh-hans/recipes/navigate/site-header/)
