---
title: "记录列表"
description: "在后台列出站点、订单或用户，显示记录数和主要操作，支持搜索、按状态筛选及点击行打开记录。"
---

# 记录列表

后台常将所有同类记录放在一页，例如站点、订单、用户或邮件。页面标题显示记录数和一个主要操作，下方依次是搜索、筛选和列表。点击一行打开记录，其余操作放在行菜单中。

## 示例

输入“博客”或选择“有问题”。如果没有匹配项，列表会显示空状态和“显示全部”按钮。点击一行可打开记录，每行都有“⋯”菜单。

:::example {id="recipes/resource-list/overview" label="网站" preview=sandbox log="sf-list-open sf-list-apply change" log_console=true log_open=false}
:::

## 适用场景

- 同类记录超过一屏，用户需要查找并打开某一条记录。
- 每条记录都有名称和一行简短的补充信息，例如域名和类型、作者和日期，或金额和客户。

若需要并排比较金额、日期、负责人等多个字段，请使用[数据视图表格](/zh-hans/sets/view/table/)。若只有三到五条记录且无需搜索，则在卡片内使用[列表](/zh-hans/smart/content/list/)，省略页面标题。

## 状态

列表有四种状态。尚无记录时，显示空状态和一个“创建”操作。搜索无结果时，说明搜索了什么，并提供恢复全部记录的按钮。加载时在原位显示骨架行。加载失败时显示错误提示和“重试”按钮。

:::example {id="recipes/resource-list/states" label="状态" preview=sandbox}
:::

## 手机布局

手机上的标题保留记录数和创建图标。搜索框占满一行，分段控件在下一行铺满宽度。列表行保持原样。将示例切换到全屏并选择手机宽度即可查看。

:::example {id="recipes/resource-list/phone" label="手机" preview=sandbox}
:::

## 密度

后台界面使用紧凑密度。在页面根元素设置 `data-sf-density="compact"`，输入框、分段控件、按钮和列表行都会缩小一级。

:::example {id="recipes/resource-list/density" label="密度" preview=sandbox}
:::

## 组件与配置

| 部分 | 组件 | 设置 |
| :--- | :--- | :--- |
| 标题、路径与记录数 | [页面标题栏](/zh-hans/smart/composite/page-header/) | 使用 `heading` 和 `count`；将[面包屑](/zh-hans/smart/navigation/breadcrumbs/)放入 `path` 插槽 |
| 主要操作 | [按钮](/zh-hans/smart/actions/buttons/) | 在 `actions` 插槽使用默认的主色实心按钮。每个界面只放一个 |
| 次要操作 | [按钮](/zh-hans/smart/actions/buttons/) | `appearance="outline"` `scheme="on-surface"` |
| 搜索 | [文本输入框](/zh-hans/smart/forms/inputs/) | `input-type="search"`, `icon-start="search"`, `aria-label` |
| 筛选 | [分段控件](/zh-hans/smart/actions/segmented/) | 使用带滑块的轨道，放置两三个带 `count` 的简短选项，确保在手机上可排在一行 |
| 记录行 | [列表](/zh-hans/smart/content/list/) | 脚本设置 `text`、`supporting` 和 `icon`。仅给有问题的记录设置 `badge`；用 `actions` 配置行菜单 |
| 没有匹配项 | [空状态](/zh-hans/smart/feedback/empty-state/) | 放入列表的 `empty` 插槽，使用 `kind="nothing-found"`，提供一个“显示全部”操作 |

为后台页面根元素设置 `data-sf-density="compact"`，所有部件会同时缩小一级，详见[密度](/zh-hans/guide/size-and-type/density/)。

## 无障碍

- 搜索框的无障碍名称为“搜索网站”，结果应播报为“找到 3 个网站”。
- “全部／有问题”是一组互斥选项，可用左右方向键切换。
- 每个列表行是一个 `Tab` 停靠点，按 `Enter` 打开记录。“⋯”是单独的按钮，其名称为“网站操作”。
- 用文字标明问题，例如“证书”“无备份”，使用户无需凭颜色判断。
- 键盘顺序为页面路径 →“导出”→“创建网站”→ 搜索框 → 分段控件 → 列表行。

## 设计要点

:::example {id="recipes/resource-list/do-dont" label="设计要点"}
:::

- **只突出一个主操作。** “创建”使用主色实心按钮，“导出”“导入”使用描边按钮。并排放置两个实心按钮会削弱主操作的辨识度。
- **仅给异常记录加徽标。** 对已停用、证书即将到期或没有备份的记录加标记。正常记录无需逐行显示绿色“正常”，以免掩盖异常。
- **点击行即可打开记录。** 行内无需再放“打开”按钮。将其他操作（包括危险操作）放入“⋯”菜单。

## 可复制给 AI 的示例

复制整个代码块即可获得页面标记和搭建规则。

```html
<!-- SIMAI Framework「记录列表」配方，发行版 ui-1ed6b6c9a040。
规则：
1. 后台页面根元素使用 data-sf-density="compact"。
2. sf-header-page 的 heading 为记录类型，count 为数量。将 sf-breadcrumbs 放入 slot="path"。
3. 在 slot="actions" 内使用一个默认的实心按钮作为主操作，其余按钮设置 appearance="outline" scheme="on-surface"。
4. 搜索使用带 aria-label 的 sf-input input-type="search" icon-start="search" root-class="flex-1 min-w-0"。筛选使用 sf-segmented，提供两三个带 count 的短选项，在手机上一行显示。
5. 用 sf-list 显示记录行。text 为名称，supporting 为一行“域名 · 类型”。仅给有问题的行设置 badge {text, tone}，徽标文字要简短。
6. 点击行触发 sf-list-open 并打开记录。无需单独的“打开”按钮；用 list.actions 定义其他操作。
7. 无结果时，在 sf-empty-state slot="empty" kind="nothing-found" 中提供一个恢复完整列表的操作。
8. 删除时要求确认，参见“删除”配方。 -->
<div class="flex flex-col gap-3" data-sf-density="compact">
  <sf-header-page heading="网站" count="9">
    <sf-breadcrumbs slot="path" aria-label="页面路径" items='[{"label":"主机托管","href":"/hosting/"},{"label":"网站"}]'></sf-breadcrumbs>
    <sf-button slot="actions" appearance="outline" scheme="on-surface" icon-start="download" text="导出"></sf-button>
    <sf-button slot="actions" icon-start="add" text="创建网站"></sf-button>
  </sf-header-page>
  <div class="flex flex-col md:flex-row gap-2 md:items-cross-center">
    <sf-input root-class="flex-1 min-w-0" input-type="search" icon-start="search" placeholder="名称或域名" aria-label="搜索网站"></sf-input>
    <sf-segmented aria-label="要显示的网站" value="all" items='[{"value":"all","label":"全部","count":9},{"value":"problems","label":"有问题","count":4}]'></sf-segmented>
  </div>
  <sf-list id="sites" label="网站">
    <sf-empty-state slot="empty" kind="nothing-found" size="1/2" text="请更改搜索内容或显示所有网站。"></sf-empty-state>
  </sf-list>
</div>
<script type="module">
  const list = document.querySelector('#sites');
  await customElements.whenDefined('sf-list');
  list.actions = [{id: 'visit', text: '打开网站', icon: 'open_in_new'}];
  list.setItems({items: [
    {id: 's1', text: '北风商城', supporting: 'nord-wind.example · 商城', icon: 'storefront'},
    {id: 's3', text: '旅行博客', supporting: 'travel-notes.example · 博客', icon: 'article', badge: {text: '证书', tone: 'warning'}},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-open', (event) => { location.href = `/sites/${event.detail.id}/`; });
</script>
```

## 另请参阅

- [记录卡片](/zh-hans/recipes/edit/record-card/)：点击行后显示的内容
- [空列表](/zh-hans/recipes/progress/empty-state/)：尚无记录时的首屏
- [抽屉筛选器](/zh-hans/recipes/find/filter-drawer/)：需要按多个属性筛选时使用
- [删除](/zh-hans/recipes/remove/delete/)
