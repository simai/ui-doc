---
title: "后台布局"
description: "左侧列出栏目，页面标题上方显示当前位置。用户既能辨认自己所在的位置，也能找到其他栏目。在手机上，通过菜单按钮打开栏目列表。"
---

# 后台布局

在左侧列出栏目，在页面标题上方显示路径，用户可以随时确认当前位置并前往其他栏目。整个应用使用紧凑密度。在手机上，侧栏折叠为菜单按钮，点击后，导航面板从同一侧滑出。

## 示例

下面是用 Larena 搭建的商城后台。选择侧栏中的栏目后，该项会成为当前项，页面标题也会更新。“产品目录”可以展开子栏目。将示例缩窄到手机宽度，侧栏便会折叠为菜单按钮。

:::example {id="recipes/admin-frame/overview" label="商城后台" preview=sandbox log="sf-menu-navigate" log_console=true log_open=false}
:::

## 适用场景

| 场景 | 方案 |
|:---|:---|
| 多栏目应用，如网站后台、SIMAI Pro 或个人中心 | 使用本方案 |
| 网站、商城或文档 | 使用“网站页眉”方案，将栏目横向排列在页眉中 |
| 需要并排显示分组和菜单项 | 暂不支持双列，当前方案是在单列中展示两级菜单 |

## 状态

无论处于哪种状态，布局框架都保留在原处，菜单始终可用，只有页面内容发生变化。

:::example {id="recipes/admin-frame/states" label="后台布局的不同状态" preview=sandbox}
:::

## 手机布局

以手机宽度打开第一个示例。侧栏会消失，左侧出现菜单按钮。点击按钮会从同一侧打开包含相同菜单的面板，选择栏目后面板关闭。标题上方的路径缩短为一行“⋯ › 上级页面”。

## 密度

后台通常采用紧凑密度，菜单行高和按钮高度为 32 像素，字号为 14 像素。仅当产品另有设计时才使用常规密度，例如网站个人中心。两种密度下，侧栏宽度都是 16rem。

:::example {id="recipes/admin-frame/density" label="常规与紧凑密度" preview=sandbox}
:::

## 界面文案

- 栏目使用名词命名，例如“页面”“订单”“备份”。
- 按用途为菜单分组，例如“网站”“管理”。
- 面包屑只列出上级页面；当前页面的名称已经显示在标题中。
- 主要按钮明确说明操作，例如“创建页面”。
- 错误提示应说明哪些功能仍可用，例如“服务器未响应。其他栏目仍可使用。”

## 组件与配置

| 部分 | 组件 | 设置 |
|:---|:---|:---|
| 栏目侧栏 | [菜单](/zh-hans/smart/navigation/menu/) | 使用 `appearance="navigation"`；分组格式为 `{group: true, label, items}`；仅在第一级显示图标。用 `current` 标识当前项，用 `search` 启用搜索 |
| 侧栏宽度 | 页面样式 | 两种密度均为 `16rem`。视口窄至 60rem 时改为菜单按钮和面板 |
| 路径 | [面包屑](/zh-hans/smart/navigation/breadcrumbs/) | `slot="path"` 和 `current="none"` 仅显示上级页面 |
| 标题、数量和操作 | [页面标题栏](/zh-hans/smart/composite/page-header/) | 使用 `heading` 和 `count`，主按钮放入 `actions` 插槽 |
| 空状态和错误 | [空状态](/zh-hans/smart/feedback/empty-state/) | `kind="no-data"`、`kind="error"` |
| 菜单按钮和面板 | [图标按钮](/zh-hans/smart/actions/icon-buttons/)、[抽屉](/zh-hans/smart/overlays/drawer/) | `aria-controls` 指向面板的 ID；抽屉使用 `placement="inline-start"` 和 `controlled` |
| 密度 | `data-sf-density="compact"` | 应用于整个应用 |

## 无障碍

键盘操作顺序如下。

1. 按 Tab 首先到达各菜单项，读屏软件会将当前项读作当前页面。
2. 聚焦“产品目录”的展开按钮后，按 Enter 或空格展开菜单，再按 Tab 依次访问链接。
3. 接下来依次是路径、页面标题、“创建页面”和内容区。
4. 在手机上，菜单按钮会报告面板的展开状态。面板打开期间，焦点保持在面板内；按 Escape 关闭面板并将焦点移回按钮。

| 元素 | 读屏软件播报的内容 | 来源 |
|:---|:---|:---|
| 菜单 | “后台栏目”导航 | 菜单的 `label` |
| “订单”旁的数量 | “订单，12” | 菜单项的 `count` 字段 |
| 菜单按钮 | “栏目，已折叠” | `aria-label`、`aria-controls` |
| 面板 | “shop.example.com”对话框 | 抽屉的 `heading` |

## 设计要点

:::example {id="recipes/admin-frame/do-dont" label="推荐做法与反例" preview=sandbox}
:::

- **用背景色和粗体标示当前栏目。** 用户一眼就能找到当前位置。
- **保持布局稳定。** 只在内容区显示加载或错误状态，菜单和页眉保持原位。
- **让面板从菜单按钮所在的一侧展开。** 用户的视线和手指无需移到屏幕另一端。

## 可复制给 AI 的示例

```html
<!-- SIMAI Framework “后台布局”方案，发行版 ui-1ed6b6c9a040。
规则：
1. 整个应用使用 data-sf-density="compact"。
2. 左侧 16rem 的侧栏使用 sf-menu appearance="navigation"。用 {group: true, label, items} 分组，最多两级，仅第一级有图标。current 指向当前栏目；栏目较多时启用 search。
3. 在 sf-header-page 的标题上方放置 sf-breadcrumbs slot="path" current="none"，只显示上级页面。用 count 显示记录数，把主操作放在 sf-button slot="actions" 中。
4. 宽度缩至 60rem 时隐藏侧栏，显示 sf-button-icon icon="menu" aria-label="栏目" aria-controls="<面板 ID>"。sf-drawer placement="inline-start" controlled 使用同一菜单，选择栏目即关闭面板。
5. 在内容区用 sf-empty-state 展示空状态和错误。菜单与页眉保持原位，首次加载用与列表行等高的 sf-skeleton 占位。 -->
<div class="frame" data-sf-density="compact">
  <aside class="frame-side" aria-label="后台栏目">
    <sf-menu appearance="navigation" label="后台栏目" current="pages" items='[{"group":true,"label":"网站","items":[{"id":"pages","label":"页面","href":"/admin/pages","icon":"description"},{"id":"orders","label":"订单","href":"/admin/orders","icon":"shopping_bag","count":12}]}]'></sf-menu>
  </aside>
  <main>
    <sf-header-page heading="页面" count="148">
      <sf-breadcrumbs slot="path" current="none" items='[{"label":"网站","href":"/admin"}]'></sf-breadcrumbs>
      <sf-button slot="actions" icon-start="add" text="创建页面"></sf-button>
    </sf-header-page>
  </main>
</div>
<sf-drawer id="nav-panel" placement="inline-start" controlled heading="shop.example.com">…</sf-drawer>
<style>
.frame { display: grid; grid-template-columns: 16rem minmax(0, 1fr); }
@media (max-width: 60rem) { .frame { grid-template-columns: minmax(0, 1fr); } .frame-side { display: none; } }
</style>
```

## 应用实例

| 产品 | 使用位置 |
|:---|:---|
| Larena 管理后台 | 网站和商城的所有栏目 |
| SIMAI Pro | 整个应用 |
| simai.io 门户 | 个人中心（常规密度） |

## 注意事项

在手机上，关闭按钮位于面板远端的角落。要让分组菜单以背景色标记当前栏目，请像示例一样使用 `appearance="navigation"`。

## 另请参阅

- [菜单](/zh-hans/smart/navigation/menu/)：分组、层级和搜索
- [页面标题栏](/zh-hans/smart/composite/page-header/)：路径、数量和操作
- [抽屉](/zh-hans/smart/overlays/drawer/)：手机上的导航面板
