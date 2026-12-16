---
title: "首屏加载"
description: "在首屏直接显示服务端渲染的菜单，在列表和卡片的位置预留骨架，并在发起刷新的按钮上显示加载状态。"
---

# 首屏加载

根据网络速度和数据量，后台、邮件或聊天页面可能瞬间打开，也可能要等几秒。首屏应让用户看清内容布局，并在数据到达时保持布局稳定。菜单由服务端直接输出；列表和卡片使用尺寸匹配的骨架；刷新时让触发操作的按钮显示加载状态。

## 示例

选择网络速度，重新加载“新闻”栏目。菜单立即出现，列表和卡片在原位用数据替换骨架。点击“刷新”后，进度直接显示在按钮上。

:::example {id="recipes/first-paint/overview" label="新闻" preview=sandbox log="sf-menu-navigate sf-empty-state-action" log_console=true log_open=false}
:::

## 适用场景

| 场景 | 做法 |
|:---|:---|
| 已知内容是行、指标卡或卡片等固定形状 | 在最终显示内容的位置预先放置骨架 |
| 加载有时超过 0.3 秒 | 首屏就显示骨架 |
| 数据分批到达 | 每部分就绪时分别替换其骨架 |
| 菜单和页头由服务端渲染 | 首屏直接显示，无需骨架 |
| 操作由按钮触发 | 在该按钮上设置 `loading` |
| 区域很小且内容形状不固定，如文件图标或“正在准备文件…”一行文字 | 使用带说明的加载指示器 |

避免用一个加载指示器占据整个页面或栏目，否则用户看不到布局，不清楚要等多久，数据到达时页面还会跳动。

## 状态

:::example {id="recipes/first-paint/states" label="状态" preview=sandbox}
:::

超过 10 秒时，在骨架下说明正在执行的任务，例如“正在加载 12,400 条记录，预计需要一分钟”。

## 手机布局

手机上把菜单收起为按钮，列表占满可用宽度，继续使用同样的骨架。全屏打开示例并选择手机视口即可查看。

:::example {id="recipes/first-paint/phone" label="手机" preview=sandbox}
:::

## 密度

紧凑的后台列表中，骨架行和数据行应保持相同高度，并一起随密度缩小。

:::example {id="recipes/first-paint/density" label="密度" preview=sandbox}
:::

## 界面文案

- 骨架的形状已经表示正在加载，无需再显示“加载中…”。
- 独立的加载指示器旁可用辅助文字颜色显示小字号说明，如“正在准备文件…”。
- 超过 10 秒后，在骨架下补充状态说明，如“正在加载 12,400 条记录，预计需要一分钟”。

## 组成部分

| 部分 | 组件 | 设置 |
|:---|:---|:---|
| 菜单 | [菜单](/zh-hans/smart/navigation/menu/) | 服务端输出，首屏直接显示，无需骨架 |
| 列表骨架，使用列表自身的加载状态 | [列表](/zh-hans/smart/content/list/) | 设置 `loading`，将数据传入 `items` 后再移除 `loading` |
| 与指标卡同尺寸的骨架 | [骨架屏](/zh-hans/smart/feedback/skeleton/) | `kind="rounded"`、`width="100%"`，`height` 与指标卡一致（`var(--sf-e1)`） |
| 呼吸动画 | [骨架屏](/zh-hans/smart/feedback/skeleton/) | `animation="pulse"`（默认） |
| 正在执行操作的按钮 | [按钮](/zh-hans/smart/actions/buttons/) | `loading` |
| 小区域的加载指示器 | [加载指示器](/zh-hans/smart/feedback/spinner/) | `size="1/2"`、`label`，并在旁边显示说明 |
| 空状态和错误状态 | [空状态](/zh-hans/smart/feedback/empty-state/) | `kind="first-use"`、`kind="error"` |

## 无障碍

- 将加载区域标记为繁忙，对读屏软件隐藏装饰性骨架。
- 数据到达后保持当前焦点，无需额外播报。
- 忙碌按钮播报操作正在进行。独立加载指示器是带无障碍名称的状态区域。
- 系统要求减少动态效果时，停止呼吸动画。

## 设计要点

:::example {id="recipes/first-paint/do-dont" label="设计要点" preview=sandbox}
:::

- **骨架与数据匹配。** 按预计行数和最终行高预留位置。
- **菜单由服务端渲染。** 只有单独请求菜单数据时，才为其使用行骨架。
- **按钮自身显示进度。** 无需弹出“正在刷新…”的轻提示，也不用在按钮旁添加加载指示器。

## 供 AI 使用的示例代码

```html
<!-- SIMAI Framework 方案“首屏加载”，版本 ui-1ed6b6c9a040。
规则：
1. 菜单和页头由服务器在首屏输出，不要用骨架替代菜单。
2. 列表在首屏使用 sf-list loading；将数据传入 items 后再移除 loading。
3. 每张指标卡或卡片的位置放置 sf-skeleton kind="rounded" width="100%" height="var(--sf-e1)"。区域设置 aria-busy="true"，骨架设置 aria-hidden。
4. 按钮发起的操作使用 sf-button loading。只有空间狭小且无法预测内容形状时才使用带说明的 sf-spinner，不要用它覆盖整个页面或栏目。
5. 超过 10 秒时，在骨架下说明当前任务和预计等待时间。 -->
<sf-menu label="后台栏目" appearance="navigation" current="news"></sf-menu>
<div id="tiles" aria-busy="true">
  <div class="news-tile" aria-hidden="true">
    <sf-skeleton kind="text" size="2" width="40%"></sf-skeleton>
    <sf-skeleton kind="text" size="1/2" width="70%"></sf-skeleton>
  </div>
</div>
<sf-list id="news" loading label="新闻"></sf-list>
<script type="module">
  const news = document.querySelector('#news');
  const answer = await fetch('/api/news').then((response) => response.json());
  news.items = answer.items;
  news.removeAttribute('loading');
</script>
```

## 使用场景

- Larena 后台的栏目、列表和概览。
- SIMAI Pro 邮件和聊天中的邮件列表及会话列表。

## 实现说明

当前列表骨架未为图标和第二行文字预留位置，因此加载中的行略矮于实际数据行。

## 另请参阅

- [骨架屏](/zh-hans/smart/feedback/skeleton/)和[加载指示器](/zh-hans/smart/feedback/spinner/)
- [空状态与首次操作](/zh-hans/recipes/progress/empty-state/)
- [文件上传进度](/zh-hans/recipes/progress/file-upload-progress/)
