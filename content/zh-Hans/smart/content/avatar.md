---
title: "头像"
description: "用图片、姓名首字母或图标表示个人或组织，可单独显示，也可配上说明。"
---

# 头像

:badge[sf-avatar]{value=1.8.8 variant=outline scheme=on-surface size=1/2}

头像用照片、姓名首字母或占位图标表示个人或组织，也可显示在线状态或认证标记。需要来源链接或一组头像时，请使用[头像组合](/zh-hans/smart/content/avatars/)。

此元素使用[头像的 CSS 类](/zh-hans/components/content/avatars/)。静态页面可直接使用这些类，无需 JavaScript。

## 示例

:::example {id="smart-components/avatar/overview" label="姓名首字母、状态与说明"}
:::

## 标记

用 `aria-label` 提供人物姓名，并指定要显示的图片、文字或用于提取首字母的姓名。

```html
<sf-avatar text="安白" aria-label="安娜·别洛娃"></sf-avatar>
```

`template` 选择布局：`default` 显示单个头像，`label` 带说明，`card` 显示卡片（见[说明文字](#说明文字)和[卡片](#卡片)）。可用 `online-indicator`、`company-badge` 和 `verified-badge` 插槽替换状态图标。

## 变体

### 内容

`image-url`, `text`, `heading` · [参考](#属性)

依次尝试 `image-url` 图片、`text` 文字，以及从 `heading` 或显式指定的 `aria-label` 提取的姓名首字母。都未提供时显示人物图标。图片仅作装饰，人物姓名由 `aria-label` 提供。

:::example {id="smart-components/avatar/content" label="内容"}
:::

### 尺寸

`size` · 默认值：`1` · [参考](#属性)

`size` 可选 `1/4` 至 `3`，默认为 `1`。

:::example {id="smart-components/avatar/sizes" label="从 1/4 到 3 的尺寸"}
:::

### 随文本行高调整尺寸

`line` · [参考](#属性)

在正文行或表格单元格中，将头像放在说明旁时，把 `line` 设为 `1/2`、`1` 或 `2`。头像会适配相应字号的行高，不会撑高整行。

:::example {id="smart-components/avatar/line" label="随文本行高调整尺寸"}
:::

### 形状

`shape` · 默认值：`circle` · [参考](#属性)

默认头像为圆形（`circle`）。为组织或项目设置 `shape="square"` 可显示方形头像。

:::example {id="smart-components/avatar/shapes" label="圆形和方形"}
:::

### 状态标记

`status`, `aria-label` · [参考](#属性)

`status` 在头像角落添加标记。`online` 和 `offline` 表示是否在线，`company` 和 `verified` 分别标识组织和已认证资料。标记仅作装饰，请在 `aria-label` 中同时说明状态。可用 `online-indicator`、`company-badge` 和 `verified-badge` 插槽替换对应图标。

:::example {id="smart-components/avatar/status" label="status 的四种取值"}
:::

### 数字徽标和圆点

`badge-count`, `size`, `badge-dot` · [参考](#属性)

- `badge-count` 在头像上方末端显示计数徽标。传入大于 `0` 的整数；`0` 或空值会隐藏徽标。徽标随 `size` 调整，尺寸为 `1/4`、`1/3` 和 `1/2` 时，计数以圆点表示。
- `badge-dot` 用无数字的圆点提示有新内容。
- `badge-cap` 指定显示上限，默认为 `99`。超过上限时显示为 `99+`。
- `badge-label` 可替换“未读”和“有新内容”等文案。用 `|` 分隔复数形式，用 `{count}` 表示数量。

提示会附加到按钮的无障碍名称中，例如“安娜·别洛娃，3 条未读消息”，其中始终包含准确数量。`status` 状态标记保留在头像下方末端。参见[锚定徽标](/zh-hans/components/feedback/badges/#锚状徽标)。

:::example {id="smart-components/avatar/badge" label="数字徽标和圆点"}
:::

### 说明文字

`heading`, `description`, `no-wrap` · [参考](#属性)

`template="label"` 在头像旁显示 `heading` 姓名和第二行 `description`。`no-wrap` 禁止换行，两行内容溢出时均以省略号结尾。

:::example {id="smart-components/avatar/label" label="说明文字"}
:::

### 卡片

`heading`, `meta`, `description` · [参考](#属性)

`template="card"` 展示卡片：图片、`heading` 和带 `meta-icon` 图标的 `meta`（或 `description`）信息行。通过 `card-variant` 选择图片比例 `square` 或 `portrait`，用 `image-alt` 提供替代文本。没有照片时，卡片按相同比例保留图片位置：`heading` 中有姓名时显示色调底色上的首字母（`hue` 为空时为 `hue="auto"`），没有姓名时在中性底色上显示人物图标。

:::example {id="smart-components/avatar/card" label="有照片和无照片的卡片" preview=sandbox}
:::

### 姓名首字母的颜色

`hue`, `heading`, `aria-label` · [参考](#属性)

姓名首字母头像默认为灰色。通过 `hue` 从[固定调色板](/zh-hans/guide/colour/palettes/#静态调色板)中选择色相；两种主题都使用浅色背景和深色文字。这样可以通过颜色和字母区分会话列表中的用户。

`hue="auto"` 根据姓名选择八种色相之一（`pink`、`amber`、`lime`、`green`、`teal`、`sky`、`indigo`、`violet`）。依次读取 `heading`、`aria-label`、`text`。相同姓名在各浏览器和服务端生成同一颜色，因此服务器可预先输出 CSS 类。没有姓名时保留灰色。

色相只应用于首字母：有图片时显示图片，占位人物图标仍为灰色。`--sf-avatar-background-color` 的优先级高于色相。静态标记写作 `sf-avatar sf-avatar--text sf-hue-teal`。

:::example {id="smart-components/avatar/tones" label="姓名首字母的颜色"}
:::

## 状态

### 禁用

`disabled` · [参考](#属性)

`disabled` 禁用 `default` 和 `label` 模板中的头像按钮。

:::example {id="smart-components/avatar/state-disabled" label="可用与禁用的头像"}
:::

## 行为

### 点击与脚本创建

在 `default` 和 `label` 模板中，头像是原生按钮。组件没有专属事件，监听标准 `click` 事件即可打开个人资料或菜单。

```js
const avatar = await SF.createAsync('avatar', {
  text: '安白',
  ariaLabel: '安娜·别洛娃',
  status: 'online',
});
document.querySelector('.team').append(avatar);
avatar.addEventListener('click', () => openProfile('anna'));
```

## 使用场景

### 用户菜单

页头中的头像打开当前用户的[菜单](/zh-hans/smart/navigation/context-menu/)。第一行显示姓名和邮箱，便于确认当前账户。之后依次放置个人资料、通知、主题和设置，最后单独放置“退出登录”。`badge-count` 可以在打开菜单前提示新消息。无障碍名称应包含姓名和用途，例如“安娜·别洛娃，用户菜单”；`aria-haspopup="menu"` 表明按钮会打开菜单。

:::example {id="smart-components/avatar/user-menu" label="头像"}
:::

### 访客与登录

访客在同一位置看到“登录”按钮。按钮和头像都使用 `size="1/2"`，登录后页头高度保持一致。

:::example {id="smart-components/avatar/sign-in" label="访客与登录"}
:::

## 无障碍

- 在 `default` 和 `label` 模板中，头像是可用 `Tab` 聚焦的按钮。用 `aria-label` 给出人物姓名。省略时，俄语页面默认读出俄语的“头像”，其他页面读出“Avatar”，都无法标识具体人物。
- 图片和状态图标对屏幕阅读器隐藏。重要状态应包含在名称中，例如“玛丽亚·科兹洛娃，在线”。
- 在 `label` 模板中，`heading` 的可见姓名和按钮的 `aria-label` 应表达相同含义。前者是按钮旁的文字，后者为按钮提供名称。
- `card` 模板没有按钮。使用 `image-alt` 指定图片的替代文本。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `size` | 字符串 | `1` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3` | 头像尺寸从 `1/4` 到 `3`：`1/4` 和 `1/3` 用于小字号旁的标记，默认 `1`，个人资料使用 `2` 或 `3`。桌面端六档依次为 16、24、32、40、48、56 px。`1/4` 在任意屏幕和密度下均为 16 px（C132 (5)）。紧凑区域（`data-sf-density="compact"`）中，从 `1/3` 起每档降低一级，六档为 16、20、24、32、40、48 px；手机端为 16、20、28、36、44、52 px。`1/3` 及以上尺寸显示两个首字母，`1/4` 显示一个（C152 (3)）。 |
| `line` | 字符串 | 空 | 空、`1/2`、`1`、`2` | 头像高度与指定字号的一行文本相同，适用于行内或单元格中与说明文字并排展示。 |
| `shape` | 字符串 | `circle` | `circle`, `square` | `circle`（默认）用于个人，`square` 用于组织、项目、群组、频道、机器人或应用（C152 (4)）。方形圆角随尺寸增大：`1/4`、`1/3` 为 4 px，`1/2`、`1` 为 8 px，`2`、`3` 为 12 px。 |
| `href` | 字符串 | 空 | — | 提供地址后，头像成为指向个人资料的链接，Tab 导航只停一次，人物姓名即链接名称（C152 (1)）。没有链接或其他操作时，头像具有 `img` 角色和无障碍名称，不进入 Tab 顺序，也不显示悬停环。若头像是菜单或弹层的触发器（`slot="trigger"` 或宿主上的 `aria-haspopup`），则作为按钮。 |
| `image-url` | 字符串 | 空 | — | 图片地址。图片加载前先显示 `text`（或 `heading`）提供的首字母，缺省时显示占位图标。图片加载成功后覆盖占位内容，失败则移除图片（C152 (2)）。地址为空时先尝试首字母，再取 `icon`（默认为 `person`）。 |
| `image-alt` | 字符串 | 空 | — | 图片提供可见姓名以外的信息时，用此属性设置替代文本。 |
| `no-wrap` | 是/否 | 否 | — | 在 `label` 和 `card` 模板中将标题和说明分别限制为一行，溢出时以省略号截断。`label` 模板在每行的 `title` 中保留完整文字。省略此设置时允许换行，超出行宽的单词也会折行。 |
| `text` | 字符串 | 空 | — | 无图片时或图片加载完成前显示的首字母。留空时从 `heading` 提取，忽略组织形式、头衔和姓名中的连接词；邮箱地址使用“@”之前的首字母。在 `1/4` 尺寸下只显示一个字母。 |
| `icon` | 字符串 | 空 | — | 机器人、系统或服务的占位图标（Material Symbols 名称）。没有图片或文字时，用该图标替代从姓名提取的首字母，姓名仍用作头像名称。若未设置，优先使用姓名首字母，否则使用 person。图标与 person 一样显示在中性色背景上。 |
| `hue` | 字符串 | 空 | 空、`auto`、`red`、`orange`、`amber`、`yellow`、`lime`、`green`、`teal`、`cyan`、`sky`、`blue`、`indigo`、`violet`、`purple`、`pink`、`brown`、`gray` | 首字母使用固定调色板的色相：背景使用该色相的 container，文字使用 on-container。留空时为中性外观。auto 依次使用 heading、aria-label 或文字，按稳定哈希映射到八个色相之一（pink、amber、lime、green、teal、sky、indigo、purple），在浏览器和服务端结果一致。没有姓名时使用中性色。图片和占位图标不受影响。没有图片的 card 模板也在有色背景上显示首字母，hue 为空时使用 auto。--sf-avatar-background-color 和 --sf-avatar-color 的优先级更高。 |
| `expressive` | 是/否 | 否 | — | 可选装饰效果：64 px 及以上的有色首字母头像使用同色封面，背景向远角渐变到下一档容器色，文字颜色不变。标准尺寸档位最高为 3（56 px），因此仍使用平面效果。图片、中性头像和占位图标也保持平面效果。默认禁用；在根节点或容器设置 data-sf-style="expressive" 可对其内部头像启用，设置 data-sf-style="strict" 可关闭。 |
| `status` | 字符串 | `none` | `none`, `online`, `away`, `offline`, `company`, `verified` | 角落的状态标记：`online` 显示实心圆点，`away` 应宿主要求显示空心环，`offline` 不绘制任何图形（C152 (5)：长列表中的灰点容易误导为“此处有新内容”）。`company` 和 `verified` 使用各自的图标，`none` 不显示。在线、离开和离线状态会以页面语言加入无障碍名称。 |
| `heading` | 字符串 | 空 | — | 人物姓名。在 label 和 card 模板中显示，也用于提取首字母。未指定 aria-label 时用作头像的无障碍名称。 |
| `description` | 字符串 | 空 | — | label 和 card 模板中姓名下方的一行文字，例如职务或团队。 |
| `meta` | 字符串 | 空 | — | 卡片中的简短信息，例如城市，前面显示 meta-icon 图标。 |
| `meta-icon` | 字符串 | 空 | — | card 模板中 meta 前的图标，值为 Material Symbols 名称。 |
| `card-variant` | 字符串 | `square` | `square`, `portrait` | card 模板图片的比例：square（默认）或 portrait（位于文本上方的竖图）。 |
| `disabled` | 是/否 | 否 | — | 将头像显示为禁用状态。如果是按钮，同时禁用其交互。 |
| `badge-count` | 字符串 | 空 | — | 头像计数徽标。正整数显示计数，0 或空值隐藏徽标。超过 badge-cap 时显示上限加“+”，如“99+”。头像的无障碍名称和徽标提示始终包含准确数量，例如“安娜·别洛娃，3 条未读消息”。锚点尺寸为 1/3 或 1/2 时显示为圆点。 |
| `badge-dot` | 是/否 | 否 | — | 用圆点表示有新内容。未设置 badge-count 时只显示圆点；已设置计数时，计数也改以圆点表示。无障碍名称中会加上同义文字，默认使用对应语言的“有新内容”或“new”，可用 badge-label 替换。 |
| `badge-cap` | 整数 | `99` | 不小于 1 | 徽标上显示的最大数字。超过时添加加号，例如“99+”。 |
| `badge-label` | 字符串 | 空 | — | 屏幕阅读器和悬停提示使用的徽标文案。圆点使用完整短语，如“有新内容”。计数使用以“\|”分隔的复数形式和 `{count}` 占位符，例如 `{count} 条新消息\|{count} 条新消息\|{count} 条新消息`。 |
| `aria-label` | 字符串 | 空 | — | 留空时先取标题，再取文本，最后使用页面语言的默认文案。 |

#### 所有组件的通用属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

没有公开方法。

### 事件

没有组件专属事件。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-avatar>`，契约 `smart.avatar`，版本 `1.8.8` |
| 发行版本 | Framework 版本 `ui-87018fb0417e` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已编写文档并通过专门的场景检查，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 没有占位元素。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 作为图片呈现，建议提供可见说明或 `aria-label`。支持 `Tab` 聚焦。 |
| 源文件 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/avatar` |
| 类名规则 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-avatar` |

## 另请参阅

- [头像的 CSS 类](/zh-hans/components/content/avatars/)：相同的外观，无需智能元素。
- [头像组合](/zh-hans/smart/content/avatars/)：预设的头像布局。
- 相关方案：[邮件和会话列表](/zh-hans/recipes/find/mail-chat-list/)
