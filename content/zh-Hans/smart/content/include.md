---
title: "载入页面片段"
description: "从站内地址载入页面片段，可立即加载或在接近视口时加载。加载时显示骨架，失败后可重试。"
---

# 载入页面片段

:badge[sf-include]{variant=outline scheme=on-surface size=1/2} :badge[1.2.4]{variant=outline scheme=on-surface size=1/2}

按地址加载服务器单独返回的页面片段，例如新闻区块、服务端生成的列表，或用户滚动到附近时才加载的页脚。

## 示例

:::example {id="smart-components/include/overview" label="新闻"}
:::

上方区块从指定地址加载新闻，下方片段包含会自动初始化的组件。

## 标记

片段只需指定地址：

```html
<sf-include src="/parts/news/"></sf-include>
```

`src` 是片段地址，像链接一样相对于当前页面解析。更改 `src` 会加载新片段并替换旧片段。空 `src` 不发出请求，保留占位内容。加载期间的自定义占位内容应放入 `placeholder` 插槽：

```html
<sf-include src="/parts/news/">
  <div slot="placeholder"><p>正在加载新闻…</p></div>
</sf-include>
```

## 状态

### 加载中

`lines` · 默认值：`3` · [参考](#属性)

默认使用含有 `lines` 行的[骨架屏](/zh-hans/smart/feedback/skeleton/)作为加载占位。行数范围为 1 至 20，默认为 3，最后一行较短。未提供地址时持续显示占位内容。通过 `placeholder` 插槽可替换默认骨架屏。

重新加载时也会显示占位内容。若片段高度已知，可用 `--sf-include-min-block-size` 预留空间，避免片段加载后页面发生位移。

:::example {id="smart-components/include/state-loading" label="四行骨架"}
:::

### 错误

网络错误、CORS 拒绝或 200–299 范围外的响应都会显示一行错误状态，包含图标、“无法加载此页面片段”的消息，以及调用 `refresh()` 的“重试”按钮。

:::example {id="smart-components/include/state-error" label="地址未响应"}
:::

## 行为

### 加载时机

`load` 指定请求发生的时间：

- `now`（默认）在元素进入页面时立即加载；
- `view` 在区块距离视口不足 200 px 时加载一次。如果浏览器不支持可见性检测，则立即加载。

```html
<sf-include src="/parts/news/"></sf-include>
<sf-include src="/parts/reviews/" load="view"></sf-include>
```

### 插入的内容

响应以文本方式读取，然后作为 HTML 插入。如果响应是完整文档，则取其中的 `<body>`。

- **脚本不会执行。** 组件移除 `<script>` 中的代码、`onclick` 等事件处理程序以及 `javascript:` 地址，仅保留用于配置的 JSON（`<script type="application/json" data-sf-settings>`），供片段中的组件读取数据。请在组件中实现交互行为。
- **片段中的组件会正常初始化。** 智能组件、基于类的组件和工具类的加载与渲染方式与页面其他部分一致。
- **此处理不等于 HTML 清理。** 片段应使用网站自行控制的标记。对于不可信来源提供的 HTML，请使用 [`SF.sanitizeHtml`](/zh-hans/guide/functions/text/sanitize-html/) 清理。

### 请求

组件调用 `fetch(src)`，设置 `credentials: 'same-origin'` 和请求头 `Accept: text/html`。同源请求会携带页面的 cookie；跨源请求不携带 cookie，且需要目标服务器通过 CORS 允许访问。同一时间只保留一个请求：更改 `src`、调用 `refresh()` 或移除元素都会取消之前的请求。访问权限由服务器控制，服务器可返回标记或相应的拒绝状态码。

### 重试

`refresh()` 重新加载片段，返回一个 Promise。加载成功时结果为 `{outcome: 'applied'}`；失败时为 `{outcome: 'refused', reason}`，原因可为 `no-src`、`network` 或 `http`；被新请求取代或元素被移除时为 `{outcome: 'cancelled'}`。页面按钮可通过 `data-sf-action="<id>.refresh"` 调用此方法，无需编写脚本。

### 事件

- `sf-include-loaded` 的详情为 `{src, status}`。此时片段已经插入，监听器可在元素内找到它。
- `sf-include-load-failed` 的详情为 `{src, status, reason}`。`reason` 为 `network` 时，`status` 为 `null`；为 `http` 时，`status` 为服务器返回的状态码。

```js
document.querySelector('#news').addEventListener('sf-include-load-failed', (event) => {
  console.warn('新闻加载失败', event.detail.status);
});
```

## 无障碍

- 在部分内容加载时，该区域保持 `aria-busy="true"`。
- 错误消息位于礼貌播报的状态区域中，屏幕阅读器会在适当时机读出它。
- 如果焦点位于“重试”按钮上，则重新加载时会将焦点保留在组件区域内。
- 片段作为普通标记插入文档，因此标题层级和地标应承接所在页面的结构。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `src` | 字符串 | 空 | — | 返回 HTML 的片段地址。默认从同源服务器请求；跨源地址仅在目标服务器通过 CORS 允许时可用。更改地址会加载新片段，留空不会发出请求，组件持续显示占位内容。 |
| `load` | 字符串 | `now` | `now`, `view` | 片段的加载时机。`now` 在元素进入页面时立即加载；`view` 通过 IntersectionObserver 在元素距离视口不足 200 px 时加载一次，浏览器不支持时改为立即加载。 |
| `lines` | 整数 | `3` | 从 1；到 20 | 页面未提供自定义占位内容时，指定加载期间骨架屏中的文本行数。 |

#### 所有组件的通用属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 行为 |
| :--- | :--- | :--- |
| `refresh()` | 对象 | 立即重新加载 `src`，不受 `load` 设置影响。加载成功时返回 `applied`，没有地址或请求失败时返回 `refused {reason: no-src \| network \| http}`，新的加载请求（更改 `src` 或再次调用 `refresh`）取代原请求或元素被移除时返回 `cancelled`。错误状态的“重试”按钮调用此方法。 |

### 事件

事件由元素自身发出并冒泡，事件名中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-include-loaded` | `{ src: string, status: number }` | 片段已加载并显示在页面上。`src` 是按原样传入的地址，`status` 为 HTTP 状态码。事件在标记插入后发出，监听器可在元素内找到该片段。 |
| `sf-include-load-failed` | `{ src: string, status: number\|null, reason: "network" \| "http" }` | 片段未能加载。`reason` 为 `network` 时表示请求失败或跨源服务器拒绝 CORS，`status` 为 `null`；为 `http` 时表示服务器返回 200–299 范围外的状态码，`status` 为该状态码。组件显示错误消息及“重试”按钮。 |

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-include>`，契约 `smart.include`，版本 `1.2.4` |
| 发行版本 | Framework 版本 `ui-22467e65a6a9` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已编写文档并通过专门的场景检查，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 代码加载期间，组件位置显示块状骨架屏（服务器输出 `data-sf-skeleton="block"`）；等待数据时，组件显示自身的占位内容。参见[代码加载前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 组件没有专用的屏幕阅读器角色，会自行设置名称。出错时，按 `Tab` 可移至“重试”按钮，按 `Enter` 或 `空格` 可重试。 |
| 源文件 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/include` |
| 类名规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-include` |

## 另请参阅

- [占位骨架](/zh-hans/smart/feedback/skeleton/) — 默认模板。
- [动画类型](/zh-hans/utilities/animation/animation-type/) — 区块进入视口时的淡入效果。
