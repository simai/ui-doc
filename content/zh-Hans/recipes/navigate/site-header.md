---
title: "网站页眉"
description: "将标志、栏目、搜索、语言、主题和购物车排在一行。在手机上，栏目收进菜单按钮。"
---

# 网站页眉

将标志、栏目和工具放在同一行，访问者可以确认当前位置、切换栏目、搜索以及更改语言和主题。在手机上，栏目收进菜单按钮，搜索和购物车仍显示在页眉中。

## 示例

下面是水泵商城的页眉。点击“产品目录”旁的箭头可展开子栏目。点击放大镜或按 ⌘K / Ctrl+K 打开搜索，试试搜索“水泵”。打开“搜索不可用”开关后再次搜索，可看到搜索窗口内的错误状态，页眉仍可使用。

:::example {id="recipes/site-header/overview" label="AquaDrill 商城" preview=sandbox log="sf-menu-navigate sf-search-navigate sf-language-change" log_console=true log_open=false}
:::

## 适用场景

| 场景 | 方案 |
|:---|:---|
| 网站、商城、文档或门户 | 使用本方案 |
| 含多个栏目的应用，如后台或个人中心 | 使用“后台布局”方案，将栏目放在左侧 |
| 一级栏目超过七个 | 为菜单设置 `overflow="more"`，将放不下的栏目收进“更多”，当前页面所属的栏目仍留在页眉中 |
| 单语言网站 | 省略语言选择器 |
| 非商城网站 | 省略购物车，依次显示搜索、语言和主题 |

## 状态

:::example {id="recipes/site-header/states" label="页眉的不同状态" preview=sandbox}
:::

搜索错误显示在搜索窗口内。在第一个示例中打开“搜索不可用”，然后打开搜索窗口即可查看。

## 手机布局

以手机宽度打开示例。栏目和语言选择器收进菜单，页眉上依次保留搜索、主题、购物车和 ☰。在平板和桌面上，语言选择器位于搜索和主题之间，顺序为搜索、语言、主题、购物车。语言选择器是带菜单的按钮（`mode="menu"`）。页眉中的选择器位于 `tools` 插槽内，使用 `hidden sm:inline-flex`；菜单内的第二个选择器位于 `actions` 插槽内，使用 `sm:hidden`。菜单按钮的位置由网站决定，默认为左侧。商城示例将其放在最右侧、购物车之后。面板从按钮所在的一侧滑出，关闭按钮出现在原菜单按钮的位置。

:::example {id="recipes/site-header/phone" label="菜单按钮在左侧或右侧" preview=sandbox}
:::

## 密度

网站通常采用常规密度。目录或文档的页眉较窄时，可仅对页眉容器使用紧凑密度。

:::example {id="recipes/site-header/density" label="常规与紧凑密度" preview=sandbox}
:::

## 界面文案

- 栏目名称应与相应页面一致，例如“产品目录”“配送”“联系我们”。
- 搜索提示说明可搜索的内容，例如“搜索水泵、过滤器或文章”。
- 为仅含图标的按钮设置读屏名称，例如“搜索”“购物车”；为购物车数量补充说明，例如“件商品在购物车中”。
- 搜索出错时说明受影响的功能，例如“搜索不可用，请稍后再试”。页眉的其他功能仍可使用。

## 组件与配置

| 部分 | 组件 | 设置 |
|:---|:---|:---|
| 页眉 | [网站页眉](/zh-hans/smart/composite/site-header/) | 使用 `brand`、`nav` 和 `tools` 插槽；商城设置 `menu-placement="inline-end"` |
| 标志 | 链接 | 在 `slot="brand"` 中链接到首页 |
| 栏目 | [菜单](/zh-hans/smart/navigation/menu/) | 使用 `orientation="horizontal"` 和 `appearance="navigation"`。点击箭头在下方的面板中展开子栏目，用 `current` 标识当前项 |
| 工具 | [图标按钮](/zh-hans/smart/actions/icon-buttons/)、[语言选择器](/zh-hans/smart/navigation/language/) | 在 `tools` 插槽中按搜索、语言、主题、购物车的顺序排列，菜单按钮放在最后，间距为 `gap-1/3` |
| 手机上的语言选择器 | [语言选择器](/zh-hans/smart/navigation/language/) | 在 `actions` 插槽中使用 `sm:hidden`，使选择器随栏目一起收入 ☰ 菜单；页眉中的选择器使用 `hidden sm:inline-flex` |
| 主题 | [图标按钮](/zh-hans/smart/actions/icon-buttons/) | `theme-cycle` 用一个按钮循环切换：先切换到与当前显示相反的主题，再切换到另一种主题，最后跟随系统 |
| 搜索 | [搜索](/zh-hans/smart/composite/search/) | `sf-search` 窗口通过 `provider` 获取数据，快捷键为 ⌘K / Ctrl+K |

## 无障碍

键盘操作顺序如下。

1. 按 Tab 依次到达标志、栏目、搜索、语言、主题和购物车（手机上的语言选择器位于 ☰ 菜单内）。带子栏目的栏目分别提供链接和展开箭头按钮。
2. 聚焦箭头后，按 Enter 或空格打开面板。按 Escape 关闭面板，焦点回到箭头。
3. 在任意位置按 ⌘K / Ctrl+K 打开搜索。按一次 Escape 清空输入，再按一次关闭窗口。
4. 在手机上，菜单按钮会报告面板是否展开。面板打开期间，焦点保持在面板内；使用关闭按钮后，焦点返回菜单按钮。

| 元素 | 读屏软件播报的内容 | 来源 |
|:---|:---|:---|
| 当前栏目 | “产品目录，当前页面” | 菜单的 `current` |
| 购物车 | “购物车，2 件商品在购物车中” | `aria-label` 和 `badge-label` |
| 主题 | “主题：浅色。点击切换为深色” | `theme-cycle` |
| 语言 | “网站语言：简体中文” | 语言选择器的 `label` |
| 搜索窗口 | “搜索商城”对话框 | 搜索组件的 `label` |

## 设计要点

:::example {id="recipes/site-header/do-dont" label="推荐做法与反例" preview=sandbox}
:::

- **用一个按钮切换主题。** 循环切换按钮只占一个位置，并说明点击后会切换到哪种主题。
- **购物车靠边放置。** 先安排搜索，再放页面设置。购物车是商城的主要操作，排在这些工具之后；在手机上，菜单按钮位于购物车之后。
- **将标志链接到首页。** 栏目列表中无需另加“首页”。

## 可复制给 AI 的示例

```html
<!-- SIMAI Framework “网站页眉”方案，发行版 ui-1ed6b6c9a040。
规则：
1. 页眉使用 sf-header-site。在 slot="brand" 中放置链接到首页的标志。
2. 栏目使用 sf-menu orientation="horizontal" appearance="navigation"。用 current 标识当前栏目，超过七个栏目时设置 overflow="more"。
3. slot="tools" 中的顺序为搜索、语言、主题、购物车；非商城网站省略购物车。使用 gap-1/3 设置间距。
4. 用一个 sf-button-icon theme-cycle 切换主题。语言选择器使用 sf-language mode="menu"，单语言网站可省略。
5. 在手机上将语言选择器收入 ☰ 菜单。slot="tools" 中选择器的外层使用 class="hidden sm:inline-flex"；另一个 sf-language 放入 slot="actions"，使用 class="sm:hidden"。平板和桌面上将语言选择器显示在页眉中。
6. 手机上的菜单按钮默认在左侧。商城使用 menu-placement="inline-end"，将其放在购物车之后的最右侧。
7. 仅含图标的按钮需设置 aria-label，购物车数量需设置 badge-label。
8. 用带 provider 的 sf-search 搜索。搜索出错时只在窗口中报告错误，保持页眉可用。 -->
<sf-header-site menu-placement="inline-end">
  <a slot="brand" href="/">AquaDrill</a>
  <sf-menu label="商城栏目" orientation="horizontal" appearance="navigation" current="catalog" items='[{"id":"catalog","label":"产品目录","href":"/catalog/"},{"id":"delivery","label":"配送","href":"/delivery/"},{"id":"contacts","label":"联系我们","href":"/contacts/"}]'></sf-menu>
  <span slot="tools" class="flex items-cross-center gap-1/3">
    <sf-button-icon icon="search" appearance="ghost" scheme="on-surface" aria-label="搜索"></sf-button-icon>
    <span class="hidden sm:inline-flex"><sf-language languages="zh-Hans en" mode="menu" label="网站语言"></sf-language></span>
    <sf-button-icon theme-cycle appearance="ghost" scheme="on-surface"></sf-button-icon>
    <sf-button-icon icon="shopping_cart" appearance="ghost" scheme="on-surface" aria-label="购物车" badge-count="2" badge-label="件商品在购物车中"></sf-button-icon>
  </span>
  <div slot="actions" class="sm:hidden"><sf-language languages="zh-Hans en" mode="menu" label="网站语言"></sf-language></div>
</sf-header-site>
<sf-search label="搜索商城" placeholder="搜索水泵、过滤器或文章"></sf-search>
```

## 应用实例

| 产品 | 使用位置 |
|:---|:---|
| simai.io 和其他 SIMAI 网站 | 所有页面的页眉 |
| Larena 网站和商城 | 网站主题的页眉 |
| Docara | 文档页眉（菜单按钮在左侧） |
| ui-effects | 特效目录页眉 |

## 语言按钮

语言按钮显示图标、当前语言的简称和下拉箭头。在手机上，按钮移入 ☰ 菜单，窄页眉中保留搜索、主题和购物车。

## 另请参阅

- [网站页眉](/zh-hans/smart/composite/site-header/)：页眉的完整配置
- [菜单](/zh-hans/smart/navigation/menu/)：横向栏目与子栏目
- [搜索](/zh-hans/smart/composite/search/)：搜索窗口和数据
