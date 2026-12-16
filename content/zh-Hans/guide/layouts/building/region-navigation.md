---
title: "页面区域导航"
description: "点击链接时，`SF.RegionNavigation` 只替换内容区域，保留页面外壳并将地址写入历史记录。如果响应与页面不匹配，则重新加载完整页面。"
---

# 页面区域导航

工作界面的内容外围通常有一层**页面外壳**，包括菜单、用户资料和页眉。在外壳内点击链接时，可以只替换内容区域。Framework 核心的 `SF.RegionNavigation` 负责这项工作。执行 `core.js` 后即可访问该对象，但页面须显式启用导航。区域响应由产品服务器生成，Framework 只定义契约。

## 启用

页面只需启用一次导航，指定区域名称、区域在页面上的位置、请求头名称和外壳修订版本标记：

```html
<meta name="shop-shell-revision" content="2026-10-16.3">

<header>…菜单和用户资料…</header>
<main id="shop-content">
  <h1>订单</h1>
  …
</main>

<script>
  SF.RegionNavigation.enable({
    region: 'content',
    root: '#shop-content',
    header: 'X-Shop-Region',
    revisionMeta: 'shop-shell-revision',
    scope: '/admin'
  });
</script>
```

| 设置 | 含义 | 默认值 |
|:---|:---|:---|
| `region` | 导航请求的区域名称。服务器在响应中回传该名称 | `content` |
| `root` | 页面中区域元素的选择器，或元素本身 | 必填 |
| `header` | 请求区域时使用的请求头名称，其值为区域名称 | 必填 |
| `revisionMeta` | 保存外壳修订版本的 `<meta>` 名称，版本取自其 `content` | 必填 |
| `scope` | 路径前缀，仅接管路径以此前缀开头的地址 | `/` |
| `onFullLoad` | 接管整页加载的函数 `(url, reason)` | — |

如果缺少 `root`、`header` 或 `revisionMeta`，调用将抛出 `TypeError`。再次调用 `enable()` 会替换原有设置。请求头和元标签的名称均由产品指定，Framework 不预设产品专用名称。

## 哪些链接会触发区域导航

在 `a[href]` 上单击鼠标左键，且没有按住 `Ctrl`、`Cmd`、`Shift` 或 `Alt` 时，导航会接管符合以下条件的地址：

- 与当前页面同源。
- 位于 `scope` 范围内。
- 不指向当前页面中的锚点。

带 `download` 的链接、`target` 非 `_self` 的链接、位于带 `data-full-load` 属性的元素内的链接，以及已由其他代码调用 `preventDefault()` 处理的点击，均由浏览器或原处理程序处理。

```html
<a href="/admin/orders">订单</a>            <!-- 替换区域 -->
<a href="/admin/reports" data-full-load>报表</a> <!-- 加载完整页面 -->
```

## 请求和服务器响应

导航使用站点 Cookie 向链接地址发送 `GET` 请求，并带上两个请求头：名称由 `header` 指定、值为 `region` 的请求头，以及 `Accept: application/json`。服务器须返回状态码 200，内容类型为 `application/json` 的 JSON：

```json
{
  "region": "content",
  "html": "<h1>订单</h1><shop-order-list></shop-order-list>",
  "title": "订单 — 商店",
  "assets": [
    {"key": "shop.orders", "href": "/assets/orders.css", "kind": "css"},
    {"key": "shop.orders", "href": "/assets/orders.js", "kind": "javascript"}
  ],
  "shell_revision": "2026-10-16.3",
  "url": "/admin/orders?status=new"
}
```

| 字段 | 含义 |
|:---|:---|
| `region` | 区域名称，须与设置中的 `region` 一致 |
| `html` | 区域标记，字符串 |
| `title` | 导航后的文档标题，可选 |
| `assets` | 区域资源，可选。各项包含 `href`、`kind`（`css` 或 `javascript`）和可选的 `key`，后者写入 `data-sf-asset` 属性 |
| `shell_revision` | 外壳修订版本，字符串，须与页面 `<meta>` 中的版本一致 |
| `url` | 写入历史记录的地址。如果缺失或指向其他源，则使用原链接地址 |

没有区域请求头时，同一地址返回普通 HTML 页面。HTML 和 JSON 共用地址，服务器应将区域请求头列入 `Vary`，防止缓存混用响应。登录重定向应保持为重定向；导航会识别并加载整个页面。

## 何时加载整个页面

导航不会留下替换到一半的页面。以下情况会触发整页加载：

- 响应中的外壳修订版本与页面版本不符，说明外壳本身已更改。
- 响应状态码不是 200、请求经历重定向，或响应类型不是 `application/json`。
- 响应中区域名称不同、`html` 不是字符串、缺少 `shell_revision`，或 `assets` 不是列表。
- 15 秒内未收到响应，或请求失败。
- 页面缺少区域元素或保存修订版本的 `<meta>`。

在整页加载前，`document` 会收到 `sf-region-fallback` 事件，其 `detail` 为 `{url, reason}`。如果设置了 `onFullLoad`，则调用该函数，页面留在原处。

## 导航过程

1. `document` 收到可取消的 `sf-region-navigate` 事件，其 `detail` 为 `{url, region}`。调用 `preventDefault()` 可取消导航。
2. 中止尚未完成的旧请求，只应用最新请求的结果。
3. 超过 150 毫秒仍未收到响应时，区域获得 `aria-busy`，并显示带 `data-sf-region-loading` 的骨架屏。页面外壳保持原样。
4. 替换前加载区域的样式表，避免新内容在无样式状态下闪现。
5. 将地址写入历史记录并替换区域内容。当浏览器支持 View Transitions 且用户未请求减少动态效果时，使用视图过渡。已移除的元素会断开连接并释放路由、监听器和计时器。文档标题取自 `title`。
6. 替换后加载区域脚本，在原位置初始化元素。
7. 滚动至顶部，并将焦点移至区域内的第一个 `h1`。如果它没有 `tabindex`，则设置为 `"-1"`。
8. `document` 收到 `sf-region-load` 事件，其 `detail` 为 `{url, region, title}`。

## 每项资源只加载一次

区域资源包括响应中的 `assets` 和 `html` 中的 `<link rel="stylesheet">`、`<script src>` 标签。导航从标记中提取这些资源并负责加载，每个地址在当前页面生命周期内只加载一次。页面已有的资源不再请求。若两个区域使用同一文件，它们会等待同一请求。没有 `src` 的内联 `<script>` 会被移除且不会执行；区域代码应以文件提供。

即使某个文件加载失败，也会显示区域，由依赖该文件的组件自行报告状态。

## 后退与前进

导航会标记每条历史记录，包括最初打开页面时的记录。后退和前进会按记录中的地址重新请求区域，并按相同步骤替换。后退时还会恢复该记录的滚动位置。导航自行管理滚动恢复（`history.scrollRestoration = 'manual'`）。

## 从代码控制导航

| 成员 | 行为 |
|:---|:---|
| `enable(options)` | 启用导航并返回 `true` |
| `navigate(url)` | 与点击链接相同。返回的 Promise 在成功替换区域时解析为 `true`，在取消导航或退回整页加载时解析为 `false`。导航未启用时直接打开地址 |
| `disable()` | 移除点击及历史记录监听器，并中止未完成的请求 |
| `enabled` | 启用导航时为 `true` |

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `sf-region-navigate` | `{url, region}` | 请求前，可取消 |
| `sf-region-load` | `{url, region, title}` | 区域已替换、脚本已加载，并已将焦点移至标题 |
| `sf-region-fallback` | `{url, reason}` | 加载整个页面前 |

以上三个事件均在 `document` 上触发。

## 另请参阅

- [界面片段](/zh-hans/guide/layouts/building/interface-fragments/) — 区域中可以放置哪些内容，以及片段如何释放资源。
- [路由值类型](/zh-hans/guide/layouts/reference/value-types/) — 使用 `navigation` 值在区域内导航。
- [Loader 的工作原理](/zh-hans/guide/connection/loader/) — 各 `SF.*` 对象何时可用。
- [界面片段（`simai.interface-fragment`）](/zh-hans/guide/standards/map/) — `region-navigation` 和 `full-load-fallback` 要求。
