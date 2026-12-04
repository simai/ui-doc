---
title: "内容轮播"
description: "依次显示幻灯片，支持箭头、指示点和缩略图导航。"
---

# 内容轮播

:badge[sf-slider]{variant=outline scheme=on-surface size=1/2} :badge[1.5.0]{variant=outline scheme=on-surface size=1/2}

内容轮播一次显示一张幻灯片，可通过箭头、圆点、缩略图或手势切换。适合需要依次浏览的素材，需要比较的内容应在页面中并排展示。

纯类名版本见[内容轮播](/zh-hans/components/overlays-media/slider/)。`<sf-slider>` 会在传入的幻灯片外构建轮播标记并启用交互行为。

## 示例

:::example {id="smart-components/slider/overview" label="效果" preview=sandbox log="change" log_console=true log_open=false}
:::

## 标记

每个直接的子元素带有 `slot="slide"` 变成一个幻灯片：

```html
<sf-slider>
  <article slot="slide">第一张幻灯片</article>
  <article slot="slide">第二张幻灯片</article>
</sf-slider>
```

请将单张卡片的标题、文本和操作放在同一个元素内。元素之间的空白和注释不计作幻灯片。`slide-class` 可向每张幻灯片的包装元素添加工具类。

## 变体

### 图片和卡片

`root-class` · [参考](#属性)

滑块有两种类型，它们的导航方式不同。

- **图片**无需附加类。箭头和圆点显示在图片上方带阴影的浮动底板上，在各种照片上都清晰可见。幻灯片区块从第一帧起保持 `ratio` 指定的宽高比。
- **卡片**使用 `root-class="sf-slider--content"`，适合新闻、评价和商品。卡片下方的同一行中，位置指示器位于行首，灰色箭头位于行末。下一张卡片露出一部分，提示用户可以继续翻页。

:::example {id="smart-components/slider/navigation-position" label="图片和卡片"}
:::

### 箭头

`arrows`, `button-type`, `button-size` · [参考](#属性)

`arrows` 控制导航箭头，默认显示。未指定 `button-type` 时，使用低调的灰色图标按钮。`button-type` 可设为 `primary`、`dark` 或 `light`，通过 `button-size` 指定按钮尺寸。

:::example {id="smart-components/slider/arrows" label="箭头样式"}
:::

### 指示点和计数器

`dots`, `dots-type` · [参考](#属性)

`dots` 控制默认显示的位置圆点。普通点为 8 像素，当前项为 24 × 8 的短条。最多七张时显示圆点，从八张起显示“2 / 12”这样的计数。叠加在图片上的圆点有底板，卡片下方的则没有。可用 `dots-type` 在彩色背景上设置底板。

:::example {id="smart-components/slider/dots-type" label="指示点和计数器"}
:::

### 缩略图

`thumbs`, `thumbs-class`, `thumb-class` · [参考](#属性)

`thumbs` 在幻灯片下方添加缩略图带。如果幻灯片中含图像或视频，缩略图显示相应媒体，否则显示该幻灯片的副本。`thumbs-class` 和 `thumb-class` 分别向缩略图带和各缩略图添加工具类。

:::example {id="components/slider/smart-thumbnails" label="带缩略图栏的轮播"}
:::

### 重试

`loop` · [参考](#属性)

`loop` 结束了序列。

:::example {id="smart-components/slider/loop" label="在边界停止或循环播放"}
:::

### 外观

`slide-class`, `thumbs-class`, `thumb-class` · [参考](#属性)

`root-class`、`slide-class`、`thumbs-class` 和 `thumb-class` 接受 SIMAI Framework 工具类，可通过它们设置颜色角色、间距和圆角，无需自定义样式。框内卡片的圆角等于外框圆角减去内边距，最小为 4。仅修改外观时，当前幻灯片和焦点保持不变。

:::example {id="components/slider/smart-customization" label="外观"}
:::

## 状态

### 到达边界

`loop` · [参考](#属性)

未启用 `loop` 时，序列有明确的首尾，到达端点后对应方向的箭头不可用。

:::example {id="smart-components/slider/state-edge" label="停在第一张的轮播"}
:::

## 行为

### 自动播放与暂停

`data-autoplay`, `data-autoplay-delay`

`data-autoplay="true"` 启用自动轮播，`data-autoplay-delay` 以毫秒指定幻灯片之间的停留时间。启用自动轮播后，组件会显示“停止轮播”按钮；只有暂停按钮可见时才会自动翻页。按钮文字说明按下后的操作，停止后变为“开始轮播”。焦点进入轮播区域后，自动轮播停止，直到再次点击按钮。指针悬停或浏览器标签页隐藏时只暂时停播。系统启用“减少动态效果”时，切换立即完成，也不会启动自动轮播。

:::example {id="smart-components/slider/autoplay" label="可暂停的自动播放"}
:::

### 动画

`space-between`, `speed` · [参考](#属性)

未设置 `space-between` 和 `speed` 时，幻灯片的间距和过渡时长取自 SIMAI Framework 设计令牌。可通过这些特性传入数值覆盖默认值。

### 通过代码控制

`slideNext()` 和 `slidePrev()` 分别向前和向后翻页。切换时发出可冒泡的 `change` 事件。`event.detail` 包含当前索引 `activeIndex`、上一个索引 `previousIndex`，以及排除 `loop` 所添加副本后的索引 `realIndex`。容器尺寸改变后可调用 `refresh()` 重新计算布局。

:::example {id="smart-components/slider/from-code" label="用代码切换幻灯片" preview=sandbox log="change" log_open=false}
:::

## 无障碍

- 轮播区域的角色描述为“轮播”，屏幕阅读器会播报区域名并读出“幻灯片，第 2 张，共 5 张”。请用 `aria-label` 为区域命名，例如“公司新闻”；默认名称表示“幻灯片”。
- 自动轮播始终提供一个可见的暂停按钮。自动翻页期间不会播报幻灯片变化。
- 站点 — 一个停靠点 `Tab`，之后通过箭头 `←` 和 `→` 进行滑动。
- 导航箭头是进入 `Tab` 顺序的按钮，名称分别为“上一张幻灯片”和“下一张幻灯片”。圆点的名称为“转到第 N 张幻灯片”。
- 可见区域之外的幻灯片不接收焦点，对辅助技术隐藏。内部链接和按钮不进入 `Tab` 顺序。
- 不要在自动滚动中隐藏关键信息的唯一副本。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `button-type` | 字符串 | `secondary` | — | 箭头的外观。secondary（默认）使用低调的灰色图标按钮：图片上方使用带阴影的浮动底板，卡片下方使用 tonal on-surface；primary 使用 primary 实色，dark 使用 on-surface 实色，light 使用 ghost on-surface。 |
| `button-size` | 字符串 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 按钮箭头的尺寸 — 尺寸 `sf-icon-button`. |
| `dots` | 是/否 | 是 | — | — |
| `dots-type` | 字符串 | `primary-container` | `primary-container`, `primary`, `surface-container`, `surface-inverse`, `primary-dark`, `primary-light`, `light`, `dark`, `clear` | 根据颜色角色设置圆点的底色。未指定时，叠加在图片上的圆点使用带阴影的浮动底板，卡片下方的圆点没有底板。圆点为 8 px，当前项显示为 24 × 8 的短条；从八张幻灯片起，改用“2 / 12”这样的计数。显式设置时可用 primary-container（primary-container 底色、on-primary-container 圆点）、primary（primary 底色、on-primary 圆点）、surface-container（略微浮起的中性底色、on-surface 圆点）、surface-inverse（反色底板、on-surface-inverse 圆点）。旧名称保留至 2027-01-01：primary-dark 对应 primary-container，primary-light 对应 primary，light 和 clear 对应 surface-container，dark 对应 surface-inverse.。 |
| `dots-size` | 字符串 | `2` | `1`, `2` | 点的尺寸层级。 |
| `thumbs` | 是/否 | 否 | — | — |
| `thumbs-class` | 字符串 | 空 | — | — |
| `thumb-class` | 字符串 | 空 | — | — |
| `arrows` | 是/否 | 是 | — | — |
| `loop` | 是/否 | 否 | — | — |
| `space-between` | 数值 | `12` | — | — |
| `speed` | 数值 | `450` | — | — |
| `slide-class` | 字符串 | 空 | — | — |
| `ratio` | 字符串 | `16/9` | `16/9`, `4/3`, `3/2`, `1/1`, `21/9`, `auto` | 图片轮播的外框比例。幻灯片区块从第一帧、代码加载之前就预留相应空间，避免页面跳动。auto 使用幻灯片自身高度。卡片轮播（root-class 为 sf-slider--content）使用卡片高度，忽略此设置。 |
| `indicator` | 字符串 | `under` | `under`, `inside` | 指定图片轮播或首屏轮播的位置指示器及暂停按钮的位置。指示器使用圆点，从八张幻灯片起显示为“2 / 12”这样的计数。`under`（默认）在图片下方留出间距显示；`inside` 叠加在图片底部，与底边相距 `--sf-space-2`，不添加底色或遮罩，计数在行末一角。卡片轮播（`root-class="sf-slider--content"`）和带缩略图的轮播始终在图片下方显示控件。 |
| `indicator-ink` | 字符串 | `auto` | `auto`, `light`, `dark`, `outline` | 指定叠加在图片上的位置指示器颜色（`indicator="inside"`）。`auto`（默认）在每次切换幻灯片、加载图片或调整尺寸时，测量圆点下方的图像区域，并通过 `--sf-duration-normal` 过渡为对比度较高的浅色（`--sf-on-surface-media`）或深色（`--sf-surface-media-active`）。如果无法测量（跨站图片缺少 CORS、视频、背景图片或图片尚未加载）、区域明暗对比达到 3:1（包括细条纹），或两种颜色中较佳者的对比度仍低于 3:1，则使用 `outline`。`light` 和 `dark` 固定使用相应颜色。`outline` 以全强度显示浅色圆点，并加上 1 px 的深色轮廓，使两种颜色中至少一种在图像任意位置均有 3:1 或更高的对比度。公共变量 `--sf-slider-indicator-ink` 的优先级最高。 |
| `aria-label` | 字符串 | 空 | — | — |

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
| `refresh()` | 对象 | 幻灯片改变后重新绑定轮播，传入 data 特性并重新创建 Swiper，保留已绑定的事件。返回当前元素。 |
| `slideNext()` | 对象 | 跳转到下一张幻灯片，相当于点击前进箭头。返回当前元素。 |
| `slidePrev()` | 对象 | 跳转到上一张幻灯片，相当于点击后退箭头。返回当前元素。 |
| `getSlider()` | 对象或空值 | 此轮播使用的 Swiper 实例；绑定前为 null。 |

### 事件

事件由元素自身发出并冒泡，事件名中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `change` | `{ activeIndex: number, realIndex: number, previousIndex: number }` | — |

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-slider>`，契约 `smart.slider`，版本 `1.5.0` |
| 发行版本 | Framework 版本 `ui-da57c86bfa12` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已编写文档并通过专门的场景检查，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 代码加载时，服务器通过 `data-sf-skeleton="block"` 为组件预留块状骨架。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其识别为页面区域。建议提供标签或 `aria-label`。可使用 `Tab` 导航。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/slider` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-slider` |

## 另请参阅

- [基于类的内容轮播](/zh-hans/components/overlays-media/slider/) — 使用静态标记构建相同的轮播。
