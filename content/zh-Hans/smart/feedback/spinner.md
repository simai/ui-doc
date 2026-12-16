---
title: "加载指示器"
description: "使用带标签的旋转圆弧，表示结束时间未知的等待状态。"
---

# 加载指示器

:badge[sf-spinner]{value=1.5.4 variant=outline scheme=on-surface size=1/2}

加载指示器说明工作仍在进行，但无法确定还要等多久，例如等待服务器响应或生成报告。完成比例已知时使用[进度条](/zh-hans/smart/feedback/progress-bar/)；内容布局已知时使用[骨架屏](/zh-hans/smart/feedback/skeleton/)。它是 SIMAI Framework 统一的加载指示器：[按钮](/zh-hans/smart/actions/buttons/#加载中)和[图标按钮](/zh-hans/smart/actions/icon-buttons/#加载中)在 `loading` 状态下也使用它。

此元素基于[加载指示器的 CSS 类](/zh-hans/components/feedback/spinner/)构建。没有 JavaScript 的静态页面也可以直接使用这些类。

## 示例

:::example {id="smart-components/spinner/overview" label="带标签的加载指示器"}
:::

## 标记

用于等待的加载指示器需要 `infinite` 属性和标签。

```html
<sf-spinner infinite label="正在刷新列表"></sf-spinner>
```

等待时长未知时请设置 `infinite`，让动画在组件显示期间重复播放。省略它时，动画只播放一轮就停止。

`label` 在图形下方显示操作说明，例如“正在刷新列表”。省略或留空时，俄语页面使用内置的加载文案，其他页面默认为“Loading…”，所以 `<sf-spinner>` 始终有标签。

指示器始终是一段约占圆环三分之一的等长圆弧，每秒匀速旋转一周。在 2027 年 1 月 1 日之前，旧的 `kind` 值（`breathing`、`comet`、`dots`）、点状样式属性 `dots`、`filled`、`direction` 以及页面上的 `data-sf-spinner` 仍然可用，均显示同一圆弧。新标记无需添加这些旧配置。Framework 加载页面时显示的 SIMAI 标志启动画面是另一种界面。CSS 类用法见[加载指示器的标记](/zh-hans/components/feedback/spinner/#标记结构)。

## 变体

### 尺寸

`size` • 默认值 `1` • [参考](#属性)

`size` 遵循通用尺寸标尺：`1/3`、`1/2`、`1`（默认）、`2` 或 `3`。每个档位的直径与同尺寸 `sf-button` 的图标相等，线宽也与图标相同。因此既可放在按钮旁，也可直接替代按钮图标，无须单独调整。

| `size` | 窄屏直径 | 屏幕宽度大于 60rem 时的直径 |
| :--- | :--- | :--- |
| `1/3` | 16 | 16 |
| `1/2` | 16 | 20 |
| `1` | 20 | 24 |
| `2` | 24 | 28 |
| `3` | 24 | 36 |

请选择与相邻元素一致的尺寸档位。整个区域处于等待状态时适合用 `2` 或 `3`。

:::example {id="smart-components/spinner/sizes" label="尺寸"}
:::

### 颜色

独立使用时，圆弧和下方标签均采用比周围正文更弱的 `on-surface-variant` 色，不继承祖先的文字颜色。位于普通按钮、图标按钮、徽标或模态框内时，指示器采用该元素的颜色。可对渲染元素应用颜色工具类（如 `root-class="color-primary"`），或在 `<sf-spinner>` 或其祖先上设置 `--sf-spinner-color`。在彩色横幅上请使用对应的前景色，例如 `root-class="color-on-primary"`，以免灰色圆弧与背景混在一起。

:::example {id="smart-components/spinner/color" label="加载指示器颜色"}
:::

### 仅向屏幕阅读器提供标签

`label-hidden` • [参考](#属性)

`label-hidden` 隐藏可见标签，但保留无障碍名称。例如屏幕上只显示圆环，屏幕阅读器仍会播报“正在加载订单”。适用于按钮、表格行等周围文字已经说明加载对象的位置。

:::example {id="smart-components/spinner/label-hidden" label="显示或隐藏可见标签"}
:::

## 行为

### 延迟显示

`delay` • 默认值 `1000` • [参考](#属性)

组件在 `delay` 毫秒后才出现，默认延迟 1 秒。等待时间更短时不会显示，避免快速响应时一闪而过。`delay="0"` 表示立即显示。在示例中点击“加载”，左侧指示器在一秒后出现，右侧立即出现。

:::example {id="smart-components/spinner/delay" label="延迟显示"}
:::

### 从代码创建

可以通过脚本为等待的区域创建指示器，并在数据就绪后移除。

```js
const spinner = await SF.createAsync('spinner', {
  infinite: true,
  announce: true,
  label: '正在生成报告',
});
report.setAttribute('aria-busy', 'true');
report.append(spinner);
```

点击“准备报告”：区域获得 `aria-busy="true"`，带 `announce` 的加载指示器获得 `role="status"`，屏幕阅读器朗读一次“正在准备报告”。日志显示角色和标签，三秒后报告取代加载指示器。

:::example {id="smart-components/spinner/announce" label="等待提示" preview=sandbox log_console=true log_open=false}
:::

## 无障碍

- 标签默认按普通文本读取。如需在组件出现时主动播报，可设置 `announce`，元素会获得 `role="status"` 和 `aria-live="polite"`。每个区域统一播报一次即可，无须播报列表中的每个指示器。
- 为等待数据的区域设置 `aria-busy="true"`。加载结束后移除此属性，并移除加载指示器。
- 指示器不获取焦点。请求期间应禁用按钮，并在其内部或旁边显示指示器，避免直接替换原按钮。
- 系统要求减少动态效果时，不绘制旋转圆弧，而是以指示器颜色的 32% 强度显示整个静止圆环，避免将静止的部分圆弧误读为完成比例。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `size` | 字符串 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 对应档位的加载指示器与同尺寸按钮的图标等大，可直接替换它。 |
| `label` | 字符串 | — | — | 留空时使用页面语言的默认加载文字，英语为“Loading…”。 |
| `delay` | 整数 | `1000` | 最小值为 0 | 显示前等待的毫秒数。更短的等待不会显示指示器，0 表示立即显示。渲染为 data-delay；未指定时使用样式中默认的 1 秒。 |
| `label-hidden` | 布尔值 | 否 | — | 隐藏可见标签，但保留屏幕阅读器读取的名称及 announce 的播报内容，页面上只显示圆环。label="" 会采用默认的加载文案。 |
| `kind` | 字符串 | 空 | 空值，`arc` | 仅提供圆弧一种外观。旧值 breathing、comet、dots 以及页面级 data-sf-spinner 在 2027-01-01 之前仍按圆弧绘制。 |
| `infinite` | 布尔值 | 否 | — | — |
| `announce` | 布尔值 | 否 | — | — |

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
| `refreshSpinner()` | 对象 | 按当前配置重绘已经绑定的指示器根元素；尚未绑定时不执行操作。 |
| `getSpinnerRoot()` | 对象或空值 | 返回指示器内部根元素（.sf-loader-container），尚未渲染时返回 null。 |

### 事件

没有专属事件。基础元素的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-spinner>`，契约 `smart.spinner`，版本 `1.5.4` |
| 发行版本 | Framework 版本 `ui-87018fb0417e` |
| [可用程度](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段，后续版本可能调整。已按组件自身的使用场景编写文档并完成测试，尚未在产品中验证。 |
| 代码加载前 | 没有占位视图。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其识别为状态区域。建议提供标签或 `aria-label`。 |
| 源文件 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/spinner` |
| 类名规则 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-spinner` |

## 另请参阅

- [加载指示器的 CSS 类](/zh-hans/components/feedback/spinner/)：用 CSS 类绘制加载指示器。
- [进度条](/zh-hans/smart/feedback/progress-bar/)：用于完成比例已知的任务。
- [骨架屏](/zh-hans/smart/feedback/skeleton/)：为即将显示的内容预留空间。
- 界面配方：[页面首帧](/zh-hans/recipes/progress/first-paint/)。
