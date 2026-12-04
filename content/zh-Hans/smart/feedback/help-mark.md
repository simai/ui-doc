---
title: "问号帮助提示"
description: "标签旁的问号标记。点击可查看简短说明，支持触摸屏，说明中可包含链接。"
---

# 问号帮助提示

:badge[sf-help-mark]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

将问号按钮放在标签旁，点击即可查看字段或设置的含义。要在悬停图标按钮时显示其名称，请使用[工具提示的 CSS 类](/zh-hans/components/overlays-media/tooltip/)。

## 示例

:::example {id="smart-components/help-mark/overview" label="字段说明"}
:::

## 标记

请为问号标记提供说明文字和无障碍名称。

```html
<sf-help-mark label="了解更多：解决方案代码"
  text="用拉丁字母编写的唯一模块名称，例如 simai.billing。"></sf-help-mark>
```

- `text` 指定说明文字；需要链接或列表时，使用 `content` 插槽代替。
- `heading` 是显示在说明上方的简短标题。
- `label` 是按钮的无障碍名称，默认含义为“了解更多”。

```html
<sf-help-mark label="了解更多：访问级别">
  <div slot="content">权限由角色决定。详情请参阅 <a class="sf-link" href="/help/access">访问权限指南</a>.</div>
</sf-help-mark>
```

说明内容的最大宽度为 20rem。

## 变体

### 外观

问号本身没有背景和边框，只显示图标，其颜色比字段标签的文字稍淡。悬停时加深到正文颜色，键盘聚焦时显示焦点环。这样既能看清问号，又不会让它抢过字段标签。

:::example {id="smart-components/help-mark/look" label="字段标签旁和行内的问号"}
:::

### 尺寸

`size` • 默认值 `1/2` • [参考](#属性)

`size` 可取 `1/3`、`1/2`（默认）或 `1`。按钮在行内垂直居中，可以超出行框，但不会撑高正文行或字段标签行。用于字段标签时推荐 `1/3`。

:::example {id="smart-components/help-mark/sizes" label="问号标记的尺寸"}
:::

### 显示位置

`placement` • 默认值 `auto` • [参考](#属性)

`placement` 可取 `auto`（默认在下方，空间不足时翻转）、`top`、`bottom`、`start` 或 `end`。

:::example {id="smart-components/help-mark/placement" label="显示位置"}
:::

## 行为

### 选择问号帮助提示还是工具提示

|  | [工具提示](/zh-hans/smart/feedback/tooltip/) | 问号帮助提示 |
| :--- | :--- | :--- |
| 用途 | 图标按钮的简短名称，例如“删除”或“复制” | 解释字段或设置的含义 |
| 打开方式 | 悬停或获取焦点时打开，随后自动消失 | 点击打开，保持显示直到关闭 |
| 触摸屏支持 | 不支持 | 支持 |
| 内容中能否放置链接 | 不可以 | 可以 |

### 打开与关闭

帮助说明仅在点击、轻触或按 `Enter`、空格时打开，悬停不会打开。再次点击、按 `Escape` 或点击外部可关闭。脚本可使用 `open()` 和 `close()`。切换时会发送 `sf-help-mark-opened` 或 `sf-help-mark-closed`。

### 放在字段标签旁

```html
<label for="solution-code">解决方案代码</label>
<sf-help-mark label="了解更多：解决方案代码" heading="解决方案代码" size="1/3"
              text="用拉丁字母编写的唯一模块名称，例如 simai.billing。"></sf-help-mark>
<input id="solution-code" name="code">
```

将问号放在 `<label>` 旁边。若放进标签内，它会成为该标签的关联控件；点击标签文字会打开帮助说明，而不是进入字段。完整标记见[带标签说明的文本字段](/zh-hans/components/forms/inputs/#带有标签文字说明的字段)。

## 无障碍

- 通过 `label` 为按钮设置无障碍名称，默认含义为“了解更多”。最好具体说明主题，例如“了解更多：解决方案代码”。名称只写入 `aria-label`，不设置 `title`，避免屏幕阅读器又把同一个名字当作说明重复播报。
- 按钮通过 `aria-expanded` 表示展开状态。打开说明后，屏幕阅读器会在合适的时机播报内容，焦点保留在按钮上。
- 当说明中有链接或其他控件时，在按钮上按 `Tab` 会进入说明；焦点离开按钮和说明后，说明关闭。若没有可聚焦元素，`Tab` 继续移到下一项，说明保持打开，直到按 `Escape`、再次点击按钮或点击外部。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `text` | 字符串 | 空 | — | 帮助文字。需要链接或列表时，使用 `content` 插槽。 |
| `heading` | 字符串 | 空 | — | 显示在说明上方的短标题，打开时最先播报，默认不显示。`title` 是其旧名称，有效至 2026-12-01。 |
| `label` | 字符串 | — | — | 按钮的无障碍名称，默认含义为“了解更多”。建议补充说明的主题，例如“了解更多：解决方案代码”。 |
| `size` | 字符串 | `1/2` | `1/3`, `1/2`, `1` | 问号的图标尺寸档位为 `1/3`、`1/2`（默认）或 `1`，可与字段标签对齐。点击区域至少为 24 px；桌面端 `1/3` 档为 28 px。 |
| `placement` | 字符串 | `auto` | `auto`, `top`, `bottom`, `start`, `end` | 帮助说明相对于问号的展开方向：`auto`（默认在下方，空间不足时翻转）、`top`、`bottom`、`start` 或 `end`。 |

#### 通用属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板的名称，`default` 为内置模板。 |
| `root-class` | 字符串 | 空 | — | 为渲染的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个 HTML 属性都有对应的驼峰式元素属性，例如 `icon-start` 对应 `iconStart`。例外是 `template`，其元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 说明 |
| :--- | :--- | :--- |
| `open()` | 对象 | 打开帮助说明。 |
| `close()` | 对象 | 关闭帮助说明。 |

### 事件

事件在元素本身触发并冒泡，事件名中的动词来自[统一词汇表](/zh-hans/guide/smart-components/names/)。基类提供的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-help-mark-opened` | 空对象 | — |
| `sf-help-mark-closed` | 空对象 | — |

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-help-mark>`，契约 `smart.help-mark`，版本 `1.7.0` |
| 发行版本 | Framework 版本 `ui-da57c86bfa12` |
| [可用程度](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已用于 Studio，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 没有占位视图。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其识别为按钮。建议提供标签或 `aria-label`。键盘支持 `Enter`、空格、`Esc` 和 `Tab`。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/help-mark` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-help-mark` |

## 另请参阅

- [工具提示](/zh-hans/smart/feedback/tooltip/)
- [弹出面板](/zh-hans/smart/overlays/popover/)
