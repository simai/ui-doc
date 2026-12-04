---
title: "骨架屏"
description: "数据加载期间，用与待显示内容形状相同的占位元素预留空间。"
---

# 骨架屏

:badge[sf-skeleton]{variant=outline scheme=on-surface size=1/2} :badge[1.3.3]{variant=outline scheme=on-surface size=1/2}

数据加载期间，骨架屏用灰色文本行、头像、图片或卡片轮廓为内容预留位置。读者能提前了解布局，数据到达时页面也不会跳动。未来布局未知时使用[加载指示器](/zh-hans/smart/feedback/spinner/)；已知完成比例时使用[进度条](/zh-hans/smart/feedback/progress-bar/)。

此元素基于[骨架屏的 CSS 类](/zh-hans/components/feedback/skeleton/)构建。没有 JavaScript 的静态页面也可直接使用这些类。

## 示例

:::example {id="smart-components/skeleton/overview" label="正在加载作者卡片"}
:::

## 标记

单行文本占位只需一个不带属性的标签。

```html
<sf-skeleton></sf-skeleton>
```

将骨架屏放在等待数据的区域内，位置应与即将显示的内容一致。在该区域设置 `aria-busy="true"`（参见“无障碍”）。

## 变体

### 形状

`kind` • 默认值 `text` • [参考](#属性)

`kind` 决定形状：`text` 表示文本行（默认），`circle` 表示圆形，`square` 用于按钮或缩略图的正方形，`rounded` 用于卡片或图片的圆角块。文本行和正方形沿用按钮、字段的圆角（`--sf-radius--ui`），圆角块沿用卡片圆角（`--sf-radius--surface`）。省略 `width` 和 `height` 时，圆形、正方形和圆角块的宽高均按当前档位确定；在尺寸 `1` 下与按钮和头像等高。没有 `type` 的圆形适合作为头像占位，见页首示例。`type="icon"` 使形状与当前档位的图标等大，用于图标占位。

:::example {id="smart-components/skeleton/kind" label="占位元素的形状"}
:::

### 尺寸

`size` • 默认值 `1` • [参考](#属性)

`size` 按文字标尺决定每个形状的高度，范围为 `1/7` 至 `7`，默认为 `1`。请选择与将要显示的文字相同的档位。

:::example {id="smart-components/skeleton/sizes" label="按字号档位设置占位高度"}
:::

### 行数

`count`, `width`, `height` • [参考](#属性)

`count` 指定单个元素绘制的形状数（1 至 20）。`width` 和 `height` 接受以逗号分隔的列表，各值依次循环使用。例如，一个元素可用 `width="100%,80%,60%"` 绘制三条不同长度的文本行。允许的值为百分比、尺寸令牌（`a8`、`b4` 等）或 `var(--sf-…)`，其他值会被忽略。

:::example {id="smart-components/skeleton/lines" label="行数"}
:::

### 动画

`animation` • 默认值 `pulse` • [参考](#属性)

使用 `animation` 选择动画：`pulse` 平缓地改变透明度（默认），`wave` 让高光扫过形状，`none` 表示静止。系统要求减少动态效果时，所有形状均保持静止。

:::example {id="smart-components/skeleton/animation" label="占位元素的动画"}
:::

## 行为

### 用实际内容替换骨架屏

骨架屏本身无法判断数据何时就绪。由应用先用它占位，收到响应后再替换成实际内容。

```js
const region = document.querySelector('#author');
region.setAttribute('aria-busy', 'true');
const author = await api.getAuthor(id);
region.replaceChildren(renderAuthor(author));
region.removeAttribute('aria-busy');
```

示例在 1.5 秒后收到响应。点击按钮可重新显示骨架屏并加载卡片。

:::example {id="smart-components/skeleton/replace" label="收到响应后的卡片" preview=sandbox}
:::

## 无障碍

- 这些装饰性形状不获取焦点，并对屏幕阅读器隐藏。
- 由包含骨架屏的区域传达加载状态：设置 `aria-busy="true"`，待内容就绪后移除该属性。
- 如果等待时间较长，用带 `role="status"` 的文本统一播报一次，无需为每个形状分别播报。
- 骨架屏用于正在加载的内容。发生错误或结果为空时，应以文字说明情况。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `size` | 字符串 | `1` | `1/7`, `1/6`, `1/5`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7` | — |
| `width` | 字符串 | `100%` | — | 每个形状的宽度。多个值以逗号分隔，依次循环使用。可选百分比、`a0`–`a9` 或 `b0`–`b9` 的尺寸或 `var(--sf-...)`；其他值会被忽略。默认为 100%。 |
| `height` | 字符串 | 空 | — | 每个形状的高度。多个值以逗号分隔，依次循环使用。可选百分比、`a0`–`a9` 或 `b0`–`b9` 的尺寸或 `var(--sf-...)`；其他值会被忽略。省略时使用当前尺寸档位的高度。`type="icon"` 的形状忽略宽度和高度设置。 |
| `count` | 整数 | `1` | 1 至 20 | — |
| `animation` | 字符串 | `pulse` | `pulse`, `wave`, `none` | — |
| `kind` | 字符串 | `text` | `text`, `circle`, `square`, `rounded` | 占位形状：文本行、圆形、正方形或圆角块。 |
| `type` | 字符串 | 空 | 空，`icon` | `type="icon"` 表示图标占位，可与任意 `kind` 搭配。 |
| `items` | 字符串 | 空 | — | — |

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
| `setState(nextState: object)` | 对象 | 将每个键写为 kebab-case 属性。false、null、undefined 或空字符串会移除该属性，true 会设置空属性值，其他值转为字符串。 |

### 事件

没有专属事件。基础元素的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-skeleton>`，契约 `smart.skeleton`，版本 `1.3.3` |
| 发行版本 | Framework 版本 `ui-da57c86bfa12` |
| [可用程度](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段，后续版本可能调整。已按组件自身的使用场景编写文档并完成测试，尚未在产品中验证。 |
| 代码加载前 | 没有占位视图。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 未指定单独的屏幕阅读器角色。建议提供文字标签或 `aria-label`。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/skeleton` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-skeleton` |

## 另请参阅

- [骨架屏的 CSS 类](/zh-hans/components/feedback/skeleton/)：使用 CSS 类显示加载占位。
- [加载指示器](/zh-hans/smart/feedback/spinner/)：用于布局未知的等待状态。
- 界面配方：[选项卡片](/zh-hans/recipes/find/choice-cards/)、[页面首帧](/zh-hans/recipes/progress/first-paint/)。
