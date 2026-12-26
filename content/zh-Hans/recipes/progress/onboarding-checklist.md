---
title: "入门任务清单"
description: "让用户按任意顺序完成初始设置，用“已完成 3/5 项”说明进度，并在任务全部完成后隐藏清单。"
---

# 入门任务清单

安装网站、接入 SIMAI Pro 或注册门户后，用户需要选择主题、添加徽标、创建页面、绑定域名、邀请同事。任务可以任意排序，也可推迟。用带完成计数的清单展示这些任务，点击一行即可进入相应操作。全部完成时显示“全部完成”，下次访问不再显示清单。

## 示例

在示例中，点击尚未完成的任务即可标记为完成。在实际产品中，点击行会打开任务，完成后由服务器设置标记。进度条和已完成数/总数会自动更新，最后一项完成时显示“全部完成”。

:::example {id="recipes/onboarding-checklist/overview" label="入门任务" preview=sandbox log="sf-list-open sf-button-group-change" log_console=true log_open=false}
:::

## 适用场景

| 场景 | 做法 |
|:---|:---|
| 有多项不分先后的初始设置 | 卡片中放置[列表](/zh-hans/smart/content/list/)、已完成数/总数和[进度条](/zh-hans/smart/feedback/progress-bar/) |
| 任务打开的栏目暂无内容 | 显示首次使用的空状态并提供一个主要操作，见[空状态与首次操作](/zh-hans/recipes/progress/empty-state/) |
| 所有任务都已完成 | 最后一项完成后立即显示“全部完成”和“隐藏列表”；下次登录时不再显示 |

以下情况请选择其他方案：

- 安装或结账等有严格先后顺序的操作，使用[步骤导航](/zh-hans/smart/navigation/steps/)。
- 任务由服务器执行时，参阅[长时间运行的任务](/zh-hans/recipes/progress/long-job/)。
- 只需就界面的某一部分提供指引时，使用[提醒](/zh-hans/smart/feedback/alert/)。

## 状态

:::example {id="recipes/onboarding-checklist/states" label="状态" preview=sandbox}
:::

向网站管理员显示初始设置清单。编辑者和访客无需看到清单或权限不足的提示。若某项任务通向受限栏目，在该栏目内解释权限限制。

## 手机布局

手机上卡片占满宽度，标题右侧保留“已完成 3/5”，说明下方显示进度条。长任务名称按词换行，“隐藏列表”位于列表下方靠右。全屏打开示例并选择手机视口即可查看。

:::example {id="recipes/onboarding-checklist/phone" label="手机" preview=sandbox}
:::

## 密度

后台和 SIMAI Pro 可在页面根元素使用 `data-sf-density="compact"`，同时缩小行、文本和进度条。示例左侧为默认密度，右侧为紧凑密度。

:::example {id="recipes/onboarding-checklist/density" label="密度" preview=sandbox}
:::

## 界面文案

| 位置 | 推荐文案 | 避免使用 |
|:---|:---|:---|
| 标题 | “入门任务”或“从这里开始” | “用户引导”或“配置向导” |
| 任务 | 用动词和对象，例如“添加徽标”“绑定域名” | 只写“徽标”“域名”，无法说明要做什么 |
| 辅助说明 | 预计时间，例如“2 分钟”，或“已完成” | “未完成”或“必填！” |
| 进度 | “已完成 3/5 项” | 清单只有五项却只显示“60%” |
| 完成 | “全部完成，网站已上线。” | “恭喜您！入门进度已达 100%。” |
| 隐藏 | “隐藏列表”，可从“帮助 → 入门任务”恢复 | “不再显示”且没有恢复入口 |

## 组成部分

| 部分 | 组件 | 设置 |
|:---|:---|:---|
| 标题和“已完成 3/5” | 页面标记 | 使用与卡片层级匹配的标题。计数使用弱化颜色，对读屏软件隐藏，进度条会播报它 |
| 一句话说明用途 | 文字 | “完成这五项任务后网站即可上线，顺序不限。” |
| 总进度 | [进度条](/zh-hans/smart/feedback/progress-bar/) | `value` 为已完成数 ÷ 总数 × 100；设置 `value-text="已完成 3/5 项任务"` 和 `label`。全部完成后设置 `status="success"` |
| 任务 | [列表](/zh-hans/smart/content/list/) | 用脚本设置每行的 `text`、`supporting`、`icon`。已完成时使用 `check_circle` 和“已完成”；待办时使用 `radio_button_unchecked` 和预计时间。监听 `sf-list-open` 打开任务 |
| 隐藏列表 | [按钮](/zh-hans/smart/actions/buttons/) | `appearance="ghost"`、`scheme="on-surface"`；随时可用 |
| 目标栏目为空 | [空状态](/zh-hans/smart/feedback/empty-state/) | `kind="first-use"`、栏目的 `icon`，以及一个操作，如“绑定域名” |

用图标和行内文字标记已完成，无需为列表行添加新的状态。即使不看颜色，用户也能通过图标形状和文字辨别状态。

## 无障碍

- 使用真实的“入门任务”标题，并通过 `aria-labelledby` 为卡片区域命名。
- 进度条名称为“入门任务”，值为“已完成 3/5 项任务”。对读屏软件隐藏标题旁的计数，避免重复播报。
- 读出每行任务名称和辅助文字，如“已完成”或“2 分钟”，让用户通过文字了解状态。
- 用礼貌播报区域（`role="status"`）提示“已完成：添加徽标。进度：4/5”。“全部完成”也以同样方式播报。
- 键盘顺序：`Tab` 进入列表，方向键切换行，`Enter` 打开任务，下一个焦点为“隐藏列表”。隐藏后，将焦点移到说明如何恢复清单的消息上。
- 仅在“全部完成”时使用绿色进度条。

## 设计要点

:::example {id="recipes/onboarding-checklist/do-dont" label="设计要点"}
:::

- **允许独立完成各项任务。** 编号步骤会让人误以为必须先添加徽标才能绑定域名；清单允许任意顺序。
- **显示完成数量。** 只有五项的清单用“已完成 3/5 项”比单独给出百分比更清楚。
- **只在完成时显示一次结果。** 最后一项完成后显示“全部完成”，下次访问时不再显示清单。
- **随时可以隐藏。** 提供“隐藏列表”，并在帮助菜单中提供恢复入口。

## 供 AI 使用的示例代码

复制完整代码块，即可获得卡片标记和组装规则。

```html
<!-- SIMAI Framework 方案“入门任务清单”，版本 ui-1ed6b6c9a040。
规则：
1. 可按任意顺序完成的任务使用带 sf-list 和 sf-progress-bar 的卡片。sf-steps 用于必须按顺序执行的步骤。
2. 标题级别与卡片匹配；旁边用弱化颜色显示已完成数/总数，设置 aria-hidden="true"，由进度条播报数值。
3. sf-progress-bar 的 value = 已完成数 ÷ 总数 × 100，value-text 采用“已完成 N/M 项任务”，label 为卡片名称。全部完成时设置 status="success"。
4. sf-list 每行的 text 包含动词和对象。已完成时使用 check_circle 和 supporting“已完成”，待办时使用 radio_button_unchecked 和预计时间。无需添加新的行状态。
5. 点击行（sf-list-open）打开任务，真正完成后由服务器标记为完成。
6. 页面通过 role="status" 播报进度变化，如“已完成：添加徽标。进度：4/5”。
7. 最后一项完成后立即显示“全部完成”，下次登录时隐藏清单。“隐藏列表”使用 sf-button appearance="ghost" scheme="on-surface"，可从帮助菜单恢复。
8. 如果任务打开的栏目为空，使用 sf-empty-state kind="first-use" 并提供一个操作。后台使用 data-sf-density="compact"。 -->
<section class="sf-card flex flex-col gap-1" data-sf-density="compact" aria-labelledby="start-title">
  <div class="flex content-main-between items-cross-baseline gap-1">
    <h3 id="start-title" class="m-0 text-1 weight-medium">入门任务</h3>
    <span class="text-1/2 color-on-surface-variant" aria-hidden="true">已完成 3/5</span>
  </div>
  <p class="m-0 text-1/2 color-on-surface-variant">完成这五项任务后网站即可上线，顺序不限。</p>
  <sf-progress-bar value="60" label="入门任务" value-text="已完成 3/5 项任务"></sf-progress-bar>
  <sf-list id="start-list" label="入门任务列表"></sf-list>
  <div class="flex content-main-end"><sf-button appearance="ghost" scheme="on-surface" text="隐藏列表"></sf-button></div>
  <p class="sr-only" role="status" id="start-live"></p>
</section>
<script type="module">
  const list = document.querySelector('#start-list');
  await customElements.whenDefined('sf-list');
  list.setItems({items: [
    {id: 'theme', text: '选择外观', supporting: '完成', icon: 'check_circle'},
    {id: 'logo', text: '添加徽标', supporting: '完成', icon: 'check_circle'},
    {id: 'page', text: '创建第一个页面', supporting: '完成', icon: 'check_circle'},
    {id: 'domain', text: '绑定域名', supporting: '5 分钟', icon: 'radio_button_unchecked'},
    {id: 'team', text: '邀请同事', supporting: '1 分钟', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-open', (event) => { location.href = `/admin/start/${event.detail.id}/`; });
</script>
```

## 使用场景

| 产品 | 界面 |
|:---|:---|
| Larena 后台 | 首次启动网站 |
| SIMAI Pro | 入门任务 |
| simai.io 门户 | 从这里开始 |

## 另请参阅

- [列表](/zh-hans/smart/content/list/)：列表行、图标和辅助文字
- [进度条](/zh-hans/smart/feedback/progress-bar/)：完成进度和可读的数值说明
- [空状态与首次操作](/zh-hans/recipes/progress/empty-state/)：任务打开的目标栏目
- [长时间运行的任务](/zh-hans/recipes/progress/long-job/)：由服务器执行的任务
