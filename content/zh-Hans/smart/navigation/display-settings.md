---
title: "显示设置"
description: "通过按钮打开面板，调整整个网站的字号、配色方案、间距、图片显示和动画。"
---

# 显示设置

:badge[sf-display-settings]{variant=outline scheme=on-surface size=1/2} :badge[1.3.0]{variant=outline scheme=on-surface size=1/2}

访客可在显示设置中放大文字、更换配色、加宽间距、将图片设为灰度或隐藏，并停止动画。这些选项可以补充设备自身的设置。面板保存用户的选择，SIMAI Framework 核心将其应用于每个页面，包括没有该面板的页面。适用于需要低视力阅读模式的学校、图书馆或机构网站，也适用于希望为读者提供字号和对比度设置的其他网站。其用途以及与整体无障碍设计的关系见[显示设置](/zh-hans/guide/accessibility/display-settings/)。

## 示例

示例是一页图书馆网站，包含页头、新闻、消息、卡片、表格、表单和代码。打开页头上方的“低视力阅读模式”，选择“字号增大”“加宽间距”或隐藏图片，整页都会随之变化。按 `Escape` 关闭面板。代码见 JavaScript 选项卡。

:::example {id="smart-components/display-settings/overview" label="网站页面，带有顶部栏面板" preview=sandbox log="sf-display-settings-change" log_console=true log_open=false}
:::

本例的预览框会继承文档本身的颜色并覆盖所选配色，因此框内颜色与实际效果有差别。在站点页面上，配色方案会同步改变文字、边框、按钮、标记和链接的颜色。

## HTML 标记

```html
<sf-display-settings label="弱视模式"></sf-display-settings>
```

- `label` 同时用作按钮文字和面板的无障碍名称，默认为“显示设置”。在俄罗斯网站上，用户常按旧名称查找，可将其标为“低视力阅读模式”。
- 无需更多：面板本身在浏览器中保存选择，核心在每页应用该选择。

## 变体

### 按钮或面板

`layout` · 默认值 `disclosure` · [参考](#属性)

| 值 | 什么时候开始 |
| :--- | :--- |
| `disclosure` | 页眉或页脚处的按钮；面板在其下方展开。 |
| `panel` | 面板保持打开状态，无按钮：自有设置页面，底端。 |

:::example {id="smart-components/display-settings/panel" label="页面上的面板" preview=sandbox}
:::

### 字体和链接

`show-font`, `show-links` • 默认关闭 • [手册](#属性)

网站作者可启用两组额外设置：“字体”提供站点默认字体、无衬线和衬线字体；“链接”控制下划线。使用配色方案时，链接始终带下划线。

:::example {id="smart-components/display-settings/extra" label="带字体和链接" preview=sandbox}
:::

## 行为

### 面板中有哪些内容？

| 组 | 变体 |
| :--- | :--- |
| 文本 | 100%、125%、150%、175% 和 200%：文本大小为浏览器尺寸比例，而非替换 |
| 颜色 | 如网站所示；黑色配白色，白色配黑色，黄色配黑色，蓝色配天蓝色，棕色配奶油色 |
| 间隔 | 常规或更广：行、段落、字母和单词，符合 WCAG 1.4.12 |
| 图片 | 彩色、黑白或隐藏；隐藏图片位置处为其描述 `alt` |
| 运动 | 如何在系统或停止：动画和过渡处于 |
| 普通版本 | 一切如网站所示，选择被遗忘 |

如果系统使用强制颜色（`forced-colors`），“颜色”组会禁用，并提示“颜色由系统设置”。如果设备已启用减少动态效果，“动态效果”组也会提示这一状态。

### 选择存储在哪里

设置仅保存在用户浏览器的 `localStorage` 中，不使用 Cookie，也不向服务器发送数据。核心会通过 `data-sf-scheme`、`data-sf-text-scale`、`data-sf-text-spacing`、`data-sf-images`、`data-sf-motion`、`data-sf-font` 和 `data-sf-links` 属性将选择写到 `<html>` 上；网站也可自行设置这些属性。脚本可通过 [`SF.displaySettings`](/zh-hans/guide/functions/person/display-settings/) 读取和写入设置。

### 事件与重置

用户修改设置后会收到 `sf-display-settings-change`，其中的 `{settings, previous, setting}` 包含 `setting`，用来标识有变化的设置（`scheme`、`textScale`、`textSpacing`、`images`、`motion`、`font`、`links`）或 `reset`。事件发送前，页面已应用用户的选择。只读属性 `settings` 返回当前选择。`reset()` 方法与点击“标准模式”效果相同。

```js
const panel = document.querySelector('sf-display-settings');
panel.addEventListener('sf-display-settings-change', (event) => {
  console.log(event.detail.setting, event.detail.settings);
});
```

### 外观

开放变量：`--sf-display-settings-background`（面板表面），`--sf-display-settings-border-color`（边缘），`--sf-display-settings-label-color`（组标签），`--sf-display-settings-gap`（组之间），`--sf-display-settings-group-gap`（组内）。

## 无障碍

- 按钮为普通按钮，带有 `aria-expanded`；`Escape` 关闭面板并将焦点返回到按钮。
- 面板是以 `label` 命名的组；每项设置都是带标签的组，各个选项为带 `aria-pressed` 的切换按钮。“A−”和“A+”的无障碍名称分别为“缩小文字”和“放大文字”。
- 面板用于方便用户调整显示。网站本身仍须满足 WCAG 要求，按钮标签和旁边的说明均不应声称网站已经符合标准。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 作用 |
| :--- | :--- | :--- | :--- | :--- |
| `label` | 字符串 | — | — | 按钮标签和面板名称。未指定——“显示设置”。俄罗斯网站中，按名称查找按钮时，会显示“弱视版本”。 |
| `layout` | 字符串 | `disclosure` | `disclosure`, `panel` | `disclosure` 显示按钮，点击可在下方展开面板（`aria-expanded`）。按 Escape 关闭面板并将焦点返回按钮。`panel` 直接显示已展开的面板且不带按钮，适用于独立页面或页脚。 |
| `open` | 是/否 | 否 | — | 面板 `disclosure` 是否打开；点击按钮切换，按 Escape 关闭。 |
| `show-font` | 是/否 | 否 | — | 显示“字体”组：网站字体，无衬线或有衬线（系统字体 `--sf-sans` 和 `--sf-serif`）。默认关闭：启用站点作者。 |
| `show-links` | 是/否 | 否 | — | 显示“强调链接”。默认关闭：启用网站作者控制。在颜色方案中，链接始终被下划线。 |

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
| `reset()` | 对象 | “标准模式”将所有设置恢复为站点默认值并删除已保存的选择，触发 `change`（`setting`为`reset`）。如果用户没有修改任何设置，则返回 `{reason: unchanged}`。 |

### 事件

事件在元素本身触发并冒泡，名称中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-display-settings-change` | `{ settings: object, previous: object, setting: string }` | 当用户更改设置或选择“标准模式”时，页面先应用选择，浏览器保存后才触发此事件。数据不会发送到服务器，页面如需响应可监听该事件。 |

### 组件信息

| | |
| :--- | :--- |
| 标签 | `<sf-display-settings>`，契约 `smart.display-settings`，版本 `1.3.0` |
| 发行版本 | Framework 发行版本 `ui-da57c86bfa12` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：未来版本可能调整。已提供文档并通过专用场景测试，尚未在实际产品中验证。 |
| 脚本加载前 | 没有坯件。详情为[到代码的盒装](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间) |
| 无障碍 | 屏幕阅读器将其读作组，应提供标签或 `aria-label`。Tab 依次移到触发按钮和面板中的各按钮，Enter 或空格激活按钮。在 `disclosure` 模式的展开面板内按 Escape 可关闭面板并将焦点移回触发按钮。 |
| 源码 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/display-settings` |
| CSS 类规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-display-settings` |

## 另请参阅

- [显示设置](/zh-hans/guide/accessibility/display-settings/)为面板的作用及它不具有的功能。
- [`SF.displaySettings`](/zh-hans/guide/functions/person/display-settings/)为从脚本中选择。
- [设置](/zh-hans/smart/navigation/settings/)为产品设置菜单：主题、语言、文本大小。
- [语言选择器](/zh-hans/smart/navigation/language/)
