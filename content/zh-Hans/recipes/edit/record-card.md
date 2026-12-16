---
title: "记录详情卡片"
description: "展示单条记录的详情页，包括返回列表的路径、带操作按钮的页头、按字段名和值排列的详情，以及变更历史。"
---

# 记录详情卡片

点击列表中的一行即可打开详情页，查看某个网站、订单或用户的完整记录。页头提供返回列表的路径和针对这条记录的操作。下方的卡片按“字段名—值”展示详情，点击“编辑”即可修改。历史记录显示这条记录发生过哪些变化。

## 示例

页头的“⋯”菜单收纳其余操作。危险操作放在最后，用分隔线与其他操作隔开。屏幕较窄时，历史记录移到详情下方。

:::example {id="recipes/record-card/overview" label="网站" preview=sandbox log="sf-menu-context-select" log_console=true log_open=false}
:::

## 适用场景

- 用户打开一条记录主要是为了查看，偶尔需要修改。
- 信息可以用简短的字段值表达，例如地址、类型、截止日期、负责人或金额。

如果用户经常逐项修改记录，请使用[记录属性](/zh-hans/sets/view/properties/)，让用户直接编辑每个值。如果只需汇总两到四个数字，无需单独设置字段名列，请使用[指标卡片](/zh-hans/recipes/notify/dashboard/)。

## 状态

加载时，在原位置用等高的骨架屏预留空间。空值显示为“未指定”。某项数据有问题时，在对应行标明状态并给出简短说明。如果记录不存在或用户无权访问，显示空状态并说明接下来可以做什么。

:::example {id="recipes/record-card/states" label="状态" preview=sandbox}
:::

## 手机布局

在手机上，各区块从上到下排列，先显示详情，再显示历史记录。页头保留“⋯”菜单，详情区的“编辑”操作显示为图标按钮。将示例切换到全屏，再选择手机宽度即可查看效果。

:::example {id="recipes/record-card/phone" label="手机" preview=sandbox}
:::

## 密度

管理后台采用紧凑布局。在页面根元素上设置 `data-sf-density="compact"`，即可将详情行和按钮的尺寸缩小一级。

:::example {id="recipes/record-card/density" label="显示密度" preview=sandbox}
:::

## 组成部分

| 部分 | 组件 | 配置方式 |
|:---|:---|:---|
| 路径和标题 | [页面标题栏](/zh-hans/smart/composite/page-header/) | 用 `heading` 显示记录名称，在 `path` 插槽中放入[面包屑导航](/zh-hans/smart/navigation/breadcrumbs/)，最后一项不设链接 |
| 打开网站 | [按钮](/zh-hans/smart/actions/buttons/) | 设置 `appearance="outline"`、`scheme="on-surface"` 和 `href` |
| 其他操作 | [图标按钮](/zh-hans/smart/actions/icon-buttons/)和[上下文菜单](/zh-hans/smart/navigation/context-menu/) | 设置 `icon="more_horiz"`、`aria-label` 和 `aria-haspopup="menu"`。危险操作设置 `danger: true` 并放在最后 |
| 详情区块 | [卡片](/zh-hans/components/content/card/) | 使用带 `h2` 标题的 `section.sf-card`。“编辑”按钮使用 `appearance="ghost"` 和 `scheme="on-surface"` |
| 详情 | [描述列表](/zh-hans/smart/content/list-description/) | 设置 `empty-text="未指定"`。用行的 `status` 表示状态，用 `mono` 和 `copy` 展示可复制的路径 |
| 历史记录 | [时间线](/zh-hans/smart/content/list-timeline/) | 设置 `size="1/2"`，最新事件排在最上方 |

## 无障碍

- 每个区块使用带 `h2` 标题的 `section`，方便读者按标题浏览。
- 详情采用描述列表，使屏幕阅读器能连贯地读出字段名和值。行状态也应有文字说明，不能只用颜色表示。
- “⋯”按钮的无障碍名称是“更多网站操作”，并提示它会打开菜单。危险操作位于菜单末尾。
- 点击路径的复制按钮后，屏幕阅读器应播报“已复制”。
- 键盘焦点依次经过页面路径、“打开网站”、“⋯”、“编辑”，最后移到详情列表中可操作的行。

## 设计建议

:::example {id="recipes/record-card/do-dont" label="设计建议"}
:::

- **用文字标明空值。** 显示“未指定”。只显示短横线，用户可能以为数据尚未加载。
- **用文本展示详情。** 需要修改时，点击区块的“编辑”按钮。使用只读输入框容易让人误以为表单无法填写。
- **用描述列表排列字段。** 字段名和值应作为一行来阅读。表格单元格之间的边框会割裂这对信息。
- **保留一个跳转按钮，其余操作放入“⋯”菜单。** 页头提供链接和菜单。将“删除”放入菜单，避免在“编辑”旁单独放置醒目的红色按钮。

## 供 AI 使用的代码

```html
<!-- SIMAI Framework“记录详情卡片”示例，版本 ui-1ed6b6c9a040。
规则：
1. 管理界面的根元素使用 data-sf-density="compact"。
2. sf-header-page 的 heading 显示记录名称；在 slot="path" 中放入 sf-breadcrumbs，最后一项省略 href。
3. 在 slot="actions" 中，用带 href 的 sf-button 提供跳转操作，设置 appearance="outline" 和 scheme="on-surface"。其余操作由 sf-button-icon 打开 sf-menu-context popup；按钮使用 icon="more_horiz"、aria-label 和 aria-haspopup="menu"。危险操作设为 danger: true，放在 separator 后的最后一项。
4. 区块使用 section.sf-card，包含 h2 class="m-0 text-1 weight-medium" 和 sf-button appearance="ghost" scheme="on-surface" icon-start="edit" text="编辑"。
5. 详情使用 sf-list-description empty-text="未指定"，行状态使用 status，路径和键使用 mono 和 copy。不要用只读输入框或带边框的表格展示详情。
6. 历史记录使用 sf-list-timeline size="1/2"。在 md:grid-col-3 中，详情占 md:col-span-2，其余空间显示历史记录。窄屏上历史记录移到详情下方。 -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="北风商店">
      <sf-breadcrumbs slot="path" aria-label="页面路径" items='[{"label":"网站","href":"/sites/"},{"label":"北风商店"}]'></sf-breadcrumbs>
      <sf-button slot="actions" appearance="outline" scheme="on-surface" icon-start="open_in_new" text="打开网站" href="https://northwind.example/"></sf-button>
      <sf-button-icon slot="actions" id="record-more" icon="more_horiz" appearance="outline" scheme="on-surface" aria-label="更多网站操作" aria-haspopup="menu"></sf-button-icon>
    </sf-header-page>
    <sf-menu-context id="record-menu" popup aria-label="网站操作"></sf-menu-context>
    <div class="grid grid-col-1 md:grid-col-3 gap-3 items-cross-start">
      <section class="sf-card md:col-span-2" aria-labelledby="record-facts">
        <div class="flex items-cross-center gap-2">
          <h2 id="record-facts" class="flex-1 m-0 text-1 weight-medium">详情</h2>
          <sf-button appearance="ghost" scheme="on-surface" icon-start="edit" text="编辑"></sf-button>
        </div>
        <sf-list-description empty-text="未指定">
          <script type="application/json" data-sf-settings>{"items": [
            {"label": "地址", "value": "northwind.example", "href": "https://northwind.example/"},
            {"label": "证书", "value": "有效期至 12 月 14 日", "status": "success"},
            {"label": "网站根目录", "value": "/var/www/nord-wind/public", "mono": true, "copy": true},
            {"label": "负责人", "value": ""}
          ]}</script>
        </sf-list-description>
      </section>
      <section class="sf-card" aria-labelledby="record-history">
        <h2 id="record-history" class="m-0 text-1 weight-medium">历史记录</h2>
        <sf-list-timeline size="1/2" label="网站历史记录">
          <script type="application/json" data-sf-settings>{"items": [
            {"id": "h1", "time": "2026-11-10T04:00:00+08:00", "status": "success", "title": "已创建备份"}
          ]}</script>
        </sf-list-timeline>
      </section>
    </div>
  </div>
</div>
<script type="module">
  const anchor = document.querySelector('#record-more');
  const menu = document.querySelector('#record-menu');
  await customElements.whenDefined('sf-menu-context');
  menu.entries = [
    {id: 'stop', text: '停止网站', icon: 'pause_circle'},
    {type: 'separator'},
    {id: 'delete', text: '删除网站', icon: 'delete', danger: true},
  ];
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
</script>
```

每个区块都有独立的描述列表，字段名列的宽度也由各自的列表决定。

## 另请参阅

- [记录列表](/zh-hans/recipes/find/resource-list/) — 打开记录详情卡片的入口
- [设置表单](/zh-hans/recipes/edit/settings-form/) — 点击“编辑”后打开的表单
- [删除](/zh-hans/recipes/remove/delete/) — “⋯”菜单中的删除操作
