---
title: "复制按钮"
description: "复制指定值或元素文本，以对勾显示成功状态，并向读屏软件播报结果。"
---

# 复制按钮

:badge[sf-button-copy]{variant=outline scheme=on-surface size=1/2} :badge[1.7.8]{variant=outline scheme=on-surface size=1/2}

复制按钮将密钥、命令、链接等值写入剪贴板。复制成功后，图标会短暂变成对勾，读屏软件播报“已复制”。如果剪贴板不可用，按钮会选中文本，方便用户手动复制。

不使用 JavaScript 的静态标记请参阅[基于 CSS 类的复制控件](/zh-hans/components/actions/clipboard/)。

## 示例

点击数值旁的按钮可将其写入剪贴板，图标会短暂变成对勾。示例下方的日志会显示复制的内容，也可以粘贴到任意输入框中查看。

:::example {id="smart-components/copy-button/overview" label="接入方式" preview=sandbox log_console=true log_open=false}
:::

按钮需要指定要复制的文本来源和按钮名称。下面以复制命令为例：

```html
<code id="copy-button-command">npm install @simai-studio/ui</code>
<sf-button-copy target="#copy-button-command" label="复制命令"></sf-button-copy>
```

## 适用场景

- **用户需要将值带到其他位置**时，例如密钥、标识符、命令或记录链接。
- **较长或不便于突出显示的值** — 通过鼠标复制不方便。
- **名称应说明复制对象。** 页面有多个复制按钮时，请分别命名，如“复制命令”。

## 不适用的场景

- **用户需要打开目标**时，使用[链接](/zh-hans/smart/content/reference-link/)或设置了地址的[按钮](/zh-hans/smart/actions/buttons/)。
- **正文中的简短内容**，如数字、名称或单词，用户可以直接选中。额外的复制按钮可能让界面变得杂乱。
- **正文中的代码**可以在容器上启用点击复制（`data-sf-code-copy`，参见[复制正文中的代码](/zh-hans/guide/functions/actions/code-copy/)），无需单独的按钮。

## 常见用法

### 复制内容

`value`, `target` · [属性参考](#属性)

使用下列两个属性之一指定来源：`value` 直接提供文本，`target="#id"` 指向提供值的字段或提供文本的元素。上例的三个值都通过 `target` 复制，确保剪贴板中的内容与页面所示完全一致。如果页面上没有完整显示该值，请使用 `value`：

```html
<sf-button-copy value="npm install @simai-studio/ui" text="复制" label="复制命令"></sf-button-copy>
```

每次复制都会重新读取来源，因此只需更新元素属性（`button.value = …`）即可更换值。同时设置 `value` 和 `target` 会导致错误。

### 复制字段的完整值

`target` · [属性参考](#属性)

位于字段末尾的按钮可通过 `target="#id"` 指向该字段。即使屏幕只显示其中一部分，仍会复制完整值。示例下方显示实际写入剪贴板的内容。

:::example {id="smart-components/copy-button/field" label="字段值" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### 无行号代码块

`target` · [属性参考](#属性)

如果 `target` 指向代码块，剪贴板仅包含代码文本，即使启用了行号也不会复制行号。本例隐藏了代码块自带的标题栏（`data-chrome="none"`），将按钮放在其上方。示例下方显示实际复制的内容。

:::example {id="smart-components/copy-button/code" label="代码块" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

在代码块的标题处已包含“复制代码”按钮，无需再添加第二个。

### 并列的多个按钮

`label` · [属性参考](#属性)

多个复制按钮应各自采用不同的名称。读屏软件按列表朗读时，用户便可判断每个按钮复制的内容。示例下方列出按钮名称。

:::example {id="smart-components/copy-button/names" label="按钮名称" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### 任何具有属性的按钮

`data-sf-copy`, `data-sf-copy-target`

普通的 `<button>`、`sf-button` 或 `sf-button-icon` 也可复制。设置 `data-sf-copy="要复制的文本"` 或 `data-sf-copy-target="#id"` 即可，无须额外的类名。反馈与复制按钮一致：成功后显示两秒对勾，读屏软件播报“已复制”；浏览器拒绝访问时会选中文本，并提示手动复制快捷键。若现有按钮需要和相邻控件保持相同外观，例如操作栏中的文字按钮或表格行内的图标按钮，可以使用这些属性。

:::example {id="smart-components/copy-button/attribute" label="带复制属性的按钮" preview=sandbox log_console=true log_open=false}
:::

```html
<code id="order">SO-2026-11-0412</code>
<sf-button-icon icon="content_copy" label="复制订单号" data-sf-copy-target="#order"></sf-button-icon>
<sf-button text="复制安装命令" data-sf-copy="npm install @simai-studio/ui"></sf-button>
```

按钮通过 `sf:copy-success`（`text`、`method`）和 `sf:copy-error`（`code`）报告结果，示例下方的日志会显示这些事件。和专用复制按钮一样，名称应说明复制的对象。

[复制内容](/zh-hans/recipes/notify/copy/)演示如何在字段、表格和代码块中加入复制操作，以及如何处理浏览器拒绝访问的情况。

## 外观设置

### 外观

`appearance` · 默认值 `ghost` · [属性参考](#属性)

该视图显示按钮与数值相邻时的可见性程度。

:::example {id="smart-components/copy-button/appearance" label="外观样式" preview=inline}
:::

| 值 | 适用场景 |
|:---|:---|
| `ghost` | 无背景和边框，直到悬停时才显示：位于行值旁、表格中、表头处 |
| `outline` | 输入字段旁边 |
| `tonal` | 显著的独立操作 |

### 尺寸

`size` · 默认值 `1` · [属性参考](#属性)

根据相邻字段或文字选择按钮尺寸。`1` 档复制按钮与同档的字段和普通按钮等高。示例使用带边框的按钮，以便观察高度。

:::example {id="smart-components/copy-button/sizes" label="尺寸" preview=inline}
:::

在紧凑区域（`data-sf-density="compact"`）中，按钮会自动缩小一档，无需手动设置更小的尺寸。

### 图标与标签

`icon`, `success-icon`, `text` · 默认值 `icon="content_copy"` · [属性参考](#属性)

图标提示复制的对象，文字标签直接说明操作。点击后可看到复制结果图标。

:::example {id="smart-components/copy-button/icons" label="图标与标签" preview=inline}
:::

| 属性 | 作用 |
|:---|:---|
| `icon` | 空闲状态图标：`link` 用于链接，`key` 用于键值 |
| `success-icon` | 复制后图标，默认 `check` |
| `text` | 图标按钮旁的可见标签 |

## 状态

### 效果

`success-text`, `error-text`, `duration` · 默认值 `duration="2000"` · [属性参考](#属性)

复制成功后，图标会短暂变化，读屏软件会播报结果。点击示例中的按钮即可体验。

:::example {id="smart-components/copy-button/result" label="效果" preview=sandbox log_console=true log_open=false}
:::

`success-text` 和 `error-text` 自定义成功与失败消息，`duration` 指定结果显示多少毫秒。复制过程中不会响应重复点击。

浏览器拒绝访问剪贴板时（例如页面处于没有剪贴板写入权限的 iframe 中），按钮会选中文本，并在上方显示“已选中，请按 Ctrl+C”（Mac 上为 ⌘C）。提示在结果显示期间保持可见，不挤动相邻元素，并由读屏软件以礼貌模式播报。参见[浏览器拒绝访问剪贴板](/zh-hans/recipes/notify/copy/#浏览器拒绝访问剪贴板)。

## 在代码中操作

### 事件

`sf-button-copy-copied`, `sf-button-copy-copy-failed` · [事件参考](#事件)

按钮会报告复制内容或失败原因，事件显示在[示例](#示例)下方的日志中。

| 事件 | `detail` |
|:---|:---|
| `sf-button-copy-copied` | `text` 为复制的文本，`method` 指明实际使用的复制方式 |
| `sf-button-copy-copy-failed` | `code`: `empty_source`, `missing_target`, `ambiguous_source` 或 `denied` |

方法 `copy()` 从代码中复制，方式与点击相同。

```js
document.addEventListener('sf-button-copy-copied', (event) => {
  console.log(event.detail.text);
});
```

## 无障碍

`label` 是按钮的名称，应说明复制对象，默认为“复制”。页面有多个按钮时应分别命名，让读屏用户能够区分。

如果设置了 `text`，无障碍名称应以可见标签开头。例如，`text="复制"` 可搭配 `label="复制命令"`。这样使用语音控制的用户就能用屏幕上看到的文字操作按钮。

纯图标按钮没有可见文字标签。鼠标悬停或使用键盘聚焦时，SIMAI Framework 会在工具提示中显示 `label`。点击或按 `Escape` 会隐藏提示。触摸操作不会显示提示，如果需要让用户看到名称，请设置 `text`。复制结果以礼貌模式播报，不打断当前朗读。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `value` | 字符串 | 空 | — | 被复制的文本。 |
| `target` | 字符串 | 空 | — | 文本来源。使用 `#id` 指向字段（复制字段值）或元素（复制元素文本，代码块不包含行号）。不能与 `value` 同时设置。 |
| `text` | 字符串 | 空 | — | 按钮标签；没有标签时只能看到图标。 |
| `label` | 字符串 | 空 | — | 读屏软件使用的按钮名称，应说明复制的对象，如“复制命令”。默认为“复制”。 |
| `size` | 字符串 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 控件尺寸档位。默认 `1` 与相邻字段及同档按钮等高（C22）。按钮位于一行文本中的值旁边时，选择与文字一致的档位：`size="1/2"` 对应 `1/2` 文字（按钮 32 px，图标 20 px），`1` 对应 `1` 文字（按钮 40 px，图标 24 px）。位于按钮行或输入框内时使用它们的尺寸，密度变化时随所在行调整（C103）。 |
| `appearance` | 字符串 | `ghost` | `ghost`, `outline`, `tonal`, `plain` | `ghost`（默认）无常态填充，指针悬停时显示背景。也支持 `outline`、`tonal`。`plain` 是简单的图标按钮（C201），所有状态均无背景，图标默认使用 `on-surface-variant`，悬停时为 `on-surface`，按下时为 `primary`，适用于代码块或数值行等控件内部。有文字标签的复制按钮不支持 `plain`，会按 `ghost` 显示。`link` 是 `ghost` 的旧名称（C15），在 2027-01-01 之前仍按 `ghost` 处理。 |
| `icon` | 字符串 | `content_copy` | — | 点击前的图标，例如 `link` 或 `key`。 |
| `success-icon` | 字符串 | `check` | — | 复制后图标，暂时显示 `duration`。 |
| `success-text` | 字符串 | 空 | — | 成功复制的提示文字；空值时为“已复制”。 |
| `error-text` | 字符串 | 空 | — | 复制失败时的消息内容。 |
| `duration` | 整数 | `2000` | 从 0 开始 | 复制结果的可见时长为多少毫秒。 |

#### 所有组件共用的属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 说明 |
|:---|:---|:---|
| `copy()` | 对象 | 点击时执行复制操作；复制过程中，再次点击将无任何效果。 |

### 事件

事件在元素自身触发并冒泡。事件名中的动词遵循[公共词汇表](/zh-hans/guide/smart-components/names/)。基础元素的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `sf-button-copy-copied` | `{ text: string, method: "native" \| "legacy" }` | 已成功复制。`text` 是复制的内容，`method` 是采用的方式：`native` 使用浏览器的剪贴板 API，`legacy` 使用备用机制。 |
| `sf-button-copy-copy-failed` | `{ code: "empty_source" \| "missing_target" \| "ambiguous_source" \| "denied" }` | 复制失败。`empty_source` 表示内容为空，`missing_target` 表示未找到 `target` 指向的元素，`ambiguous_source` 表示同时设置了 `value` 和 `target`，`denied` 表示浏览器拒绝剪贴板访问，按钮已选中文本供用户按 Ctrl+C。 |

### CSS 变量

公开变量名称保持稳定，可在组件元素或任意祖先元素上赋值。

| 变量 | 含义 |
|:---|:---|
| `--sf-copy-button-display` | 按钮在行中的位置：值 `display`。 |
| `--sf-copy-button-vertical-align` | 按钮沿文本行对齐：值 `vertical-align`. |
| `--sf-copy-button-pending-opacity` | 在复制过程中按钮的透明度。 |
| `--sf-copy-button-success-color` | 复制成功后图标和标签的颜色。 |
| `--sf-copy-button-error-color` | 图标按钮和标签的颜色，在复制失败时。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-button-copy>`，契约 `smart.button-copy`，版本 `1.7.8` |
| 发行版本 | Framework 发行版 `ui-da57c86bfa12` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：后续版本可能变更。已在 Studio 中运行，尚未经产品验证。 |
| 代码加载前 | 没有占位元素。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 读屏软件将其识别为按钮。建议提供标签或 `aria-label`。支持 `Tab`、`Enter` 和空格。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/button-copy` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-button-copy` |

## 另请参阅

- [复制内容配方](/zh-hans/recipes/notify/copy/)：密钥字段、代码块、表格行和浏览器拒绝访问时的处理方式。
- [基于 CSS 类的复制控件](/zh-hans/components/actions/clipboard/)：无须使用智能组件。
- [按钮](/zh-hans/smart/actions/buttons/)
- [图标按钮](/zh-hans/smart/actions/icon-buttons/)
