---
title: "面包屑导航"
description: "显示从网站根目录到当前页面的路径，并自动折叠过长的路径。"
---

# 面包屑导航

:badge[sf-breadcrumbs]{variant=outline scheme=on-surface size=1/2} :badge[1.2.11]{variant=outline scheme=on-surface size=1/2}

面包屑标出当前页面在站点层级中的位置，前面是上级栏目的链接，最后是当前页名称。过长的路径会自动折叠。可以用字符串或结构化数据定义路径。对于超过两级且需要返回上级栏目的页面，使用面包屑。

无需 JavaScript 的静态标记见基于 CSS 类的[面包屑](/zh-hans/components/navigation/breadcrumbs/)。

## 示例

:::example {id="smart-components/breadcrumbs/overview" label="商品路径" preview=sandbox log="sf-breadcrumbs-press" log_console=true log_open=false}
:::

## HTML 标记

使用 `items` 定义各项：

```html
<sf-breadcrumbs aria-label="商品路径" items="目录::href=/catalog|灯具"></sf-breadcrumbs>
```

简写形式用字符串定义路径。以 `|` 分隔各项，在 `::` 后填写以逗号分隔的字段，例如 `目录::href=/catalog|灯具`。支持 `href`、`icon`、`target`、`rel`、`aria-label` 以及 `disabled` 标志。完整形式是 JSON 数组，使用相同的字段，并在 `label` 中指定标签。还可以使用具有相同属性的 `<sf-breadcrumbs-item>` 子元素。

最后一项表示当前页面，显示为纯文本，带有 `aria-current="page"`。设置 `href` 的项会渲染成链接。未设置地址的项会渲染成按钮，点击后由应用通过事件处理。

## 变体

### 图标

`separator-icon`、`home-label`、`home-icon` · [参考](#属性)

使用 `icon` 为项目添加图标。使用 `separator-icon` 更换分隔符，默认值为 `chevron_right`。当第一项没有自己的标签时，通过 `home-label` 和 `home-icon` 设置其标签和图标。

:::example {id="smart-components/breadcrumbs/icons" label="图标"}
:::

### 长路径

`max-items` · 默认值 `0` · [参考](#属性)

当路径无法放在一行时，组件将中间项折叠到“…”按钮中，保留首项和末尾几项。点击该按钮时，事件的 `item.hiddenItems` 字段会包含隐藏项。也可为 `max-items` 指定不小于 3 的上限；超过上限同样会折叠。默认值 `0` 表示不限制项数。

:::example {id="smart-components/breadcrumbs/long-path" label="长路径"}
:::

### 当前页面

`current` · 默认值 `last` · [参考](#属性)

使用 `current="last"` 时，最后一项表示当前页面，显示为文本并带有当前页标记。使用 `current="none"` 时，面包屑仅包含页面标题上方的祖先层级，当前页由标题标明，每个带地址的层级都可点击。`sf-header-page` 的页头默认使用后一种方式。

:::example {id="smart-components/breadcrumbs/current" label="当前页与标题上方的上级路径"}
:::

### 相邻栏目

`siblings` · [参考](#属性)

使用 `siblings` 在面包屑项后显示箭头按钮，点击后打开同级栏目菜单。例如可以从“平底锅”直接切换到“汤锅”，无需先返回目录。各项在 `siblings` 中以 `{label, href}` 列表定义同级栏目。没有同级栏目的项不显示箭头按钮。

:::example {id="smart-components/breadcrumbs/siblings" label="邻区栏目菜单"}
:::

## 状态

### 禁用项

在项数据中设置 `disabled` 标志即可禁用该项。

:::example {id="smart-components/breadcrumbs/state-disabled" label="禁用项"}
:::

## 行为

### 点击项目

点击项目会触发可冒泡且可取消的 `sf-breadcrumbs-press` 事件。事件的 `event.detail` 包含 `item`（项目数据，如 `label`、`href`、`value`、`ellipsis` 等）、`index`（该项在当前可见项目中的索引）及 `items`（所有可见项目）。对于“…”按钮，`item` 还包含 `ellipsis: true` 和 `hiddenItems`。辅助方法 `onItemClick(handler)` 向处理函数传入项目数据、`detail` 和事件本身，调用形式为 `(item, detail, event)`。

`event.preventDefault()` 只能取消展开“…”的行为。它不会阻止链接跳转；带 `href` 的项仍是普通链接。

单页应用可为项目指定 `value` 并省略 `href`。这样项目就会渲染成按钮，由页面负责导航。

```js
const crumbs = document.querySelector('sf-breadcrumbs');
crumbs.onItemClick((item) => {
  if (item.href || item.ellipsis) return;
  router.navigate(item.value);
});
```

示例中的路径项设置了 `value`，没有 `href`。页面内的小型路由器显示所选栏目，无需重新加载页面。

:::example {id="smart-components/breadcrumbs/router" label="无刷新跳转" preview=sandbox log="sf-breadcrumbs-press" log_open=false}
:::

## 无障碍

- 根元素是带无障碍名称的 `nav` 地标。简体中文页面上的默认名称为“面包屑导航”。如果同一页面有多条路径，请通过 `aria-label` 给每条路径命名。
- “…”按钮的默认无障碍名称使用页面语言，简体中文为“显示隐藏的层级”。可通过 `expand-label` 自定义。
- 链接和“…”按钮都可通过 `Tab` 依次获得焦点。当前页不会获得焦点，并带有 `aria-current="page"`。
- 分隔符和装饰图标对辅助技术隐藏；只有图标的项使用 `aria-label` 作为无障碍名称。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 作用 |
| :--- | :--- | :--- | :--- | :--- |
| `current` | 字符串 | `last` | `last`, `none` | 决定哪一项表示当前页面。last：优先采用明确标记 current 的项，否则采用最后一项，但 current: false 的项除外。none：只显示页面标题上方的上级路径，每个有地址的项目都可点击。sf-header-page 的 path 插槽默认使用 none。 |
| `siblings` | 是/否 | 否 | — | 在面包屑后显示按钮，以菜单列出同级项目（items[].siblings）。默认关闭。 |
| `separator-icon` | 字符串 | `chevron_right` | — | — |
| `home-icon` | 字符串 | `home` | — | — |
| `home-label` | 字符串 | 空 | — | — |
| `item-class` | 字符串 | 空 | — | — |
| `link-class` | 字符串 | 空 | — | — |
| `current-class` | 字符串 | 空 | — | — |
| `separator-class` | 字符串 | 空 | — | — |
| `container-class` | 字符串 | 空 | — | — |
| `expand-label` | 字符串 | — | — | 为空时使用页面语言的文本，简体中文为“显示隐藏的层级”，英语为“Show hidden breadcrumbs”。 |
| `expand-on-ellipsis` | 是/否 | 是 | — | 点击“…”时是否在旁边打开菜单显示隐藏项。设为 false 时，由页面自行处理 sf-breadcrumbs-press。 |
| `max-items` | 整数 | `0` | 从 0 | 路径的最大可见项数（至少为 3），包括首项、“…”和末尾项目。默认为 0，表示不限制数量，仅在空间不足时折叠。 |
| `aria-label` | 字符串 | 空 | — | 为空时使用页面语言的文本，简体中文为“面包屑导航”，英语为“Breadcrumb”。 |
| `items` | 列表 | `[]` | — | — |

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
| `getCapturedItems()` | 列表：对象 | 读取捕获的 sf-breadcrumbs-item 子元素并转换为普通项目对象（label、href、icon、current、active、disabled、ellipsis、target、rel、itemClass、containerClass、ariaLabel、value、hiddenItems）。 |
| `getDisplayItems(items?: array)` | 列表：对象 | 返回当前实际显示的项目。省略项收起时，将因 max-items 限制或空间不足而隐藏的项目放入一个省略项。所有项目会重新编号，最多一个项目标记为当前项。 |
| `setState(nextState?: object)` | 对象 | 将每个键写为标签属性（camelCase 转换为 kebab-case）。数组序列化为 JSON；true 写为空属性；false、null、undefined 删除属性。返回该元素。 |
| `onItemClick(handler: function, options?: object\|boolean)` | 对象 | 添加 sf-breadcrumbs-press 处理函数，传入 (item, detail, event)。返回该元素。 |

### 事件

事件在元素本身触发并冒泡，名称中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-breadcrumbs-press` | `{ item: object, index: number, items: array }` | — |

### 组件信息

| | |
| :--- | :--- |
| 标签 | `<sf-breadcrumbs>`，契约 `smart.breadcrumbs`，版本 `1.2.11` |
| 发行版本 | Framework 发行版本 `ui-da57c86bfa12` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：未来版本可能调整。已提供文档并通过专用场景测试，尚未在实际产品中验证。 |
| 脚本加载前 | 加载脚本期间，组件位置先显示行状占位元素（服务端输出 `data-sf-skeleton="line"`）。参见[脚本加载前的占位布局](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其识别为导航区域。需要提供标签或 `aria-label`。用 `Tab` 导航，用 `Enter` 激活链接，用 `Enter` 或 `空格` 激活“…”按钮。 |
| 源码 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/breadcrumbs` |
| CSS 类规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-breadcrumbs` |

## 另请参阅

- [步骤条](/zh-hans/smart/navigation/steps/)：展示顺序流程的各个阶段。
- [树形导航](/zh-hans/smart/navigation/tree/)：一次展示完整的栏目层级。
- [基于 CSS 类的面包屑导航](/zh-hans/components/navigation/breadcrumbs/)：在静态标记中展示相同的路径。
- 相关方案：[后台框架](/zh-hans/recipes/navigate/admin-frame/)、[记录详情](/zh-hans/recipes/edit/record-card/)、[记录列表](/zh-hans/recipes/find/resource-list/)
