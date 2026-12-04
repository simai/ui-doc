---
title: "骨架屏"
description: "占据其未来形态的可加载内容的位置。"
profile: reference
---

# 骨架屏

:badge[sf-skeleton]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

骨架预先占据可加载内容的位置，并重复其形态：文本行、头像、图片。在内容替换时界面不会发生偏移。对于没有已知几何结构的短时操作，请使用 [spinner](/zh-hans/components/feedback/spinner/)，对于无数据情况，请使用 [placeholder](/zh-hans/components/feedback/placeholder/)。

## 示例

:::example {id="components/skeleton/basic" label="加载个人资料"}
:::

## 标记结构

上方示例展示了最简标记：容器 `sf-skeleton` 和其中的图形 `sf-skeleton-text`。

- `sf-skeleton` 以无间隔的列形式构建图元，并携带运动类。若图元不携带运动类，则图元为静态的。
- `sf-skeleton-text`为一个图形。其高度由 `sf-skeleton-text--size-*` 设置，宽度由宽度工具（`w-full`，`w-1/2`）或框架尺寸决定。
- 形状在图元本身上通过类进行更改：`sf-skeleton-circle`, `sf-skeleton-square`, `sf-skeleton-rounded`, `sf-skeleton-icon`.
- 容器对屏幕阅读器不可见（`aria-hidden="true"`）；未来内容区域获取 `aria-busy="true"`。

## 变体

### 形状

没有类的表单形状——带按钮和字段圆角的文本行（`--sf-radius--ui`）。`sf-skeleton-circle` 提供用于头像或图标圆形，`sf-skeleton-square` 为— 位于按钮或缩略图位置的方形，带有按钮和字段的圆角，`sf-skeleton-rounded` 为— 位于卡片或图片位置的块，带有卡片的圆角（`--sf-radius--surface`）。没有宽度和高度的形状——是该层级的方形：在尺寸 `1` 处，其高度与按钮相同。`sf-skeleton-icon` 使宽度等于高度——用于方形图标或圆形头像，配合 `sf-skeleton-circle`。

:::example {id="components/skeleton/overview" label="骨架形态"}
:::

### 尺寸

`sf-skeleton-text--size-1/7`、`sf-skeleton-text--size-7` · [参考](#类名)

`sf-skeleton-text--size-1/7` 至 `sf-skeleton-text--size-7` 类按 Framework 字号刻度决定占位形状的高度。模拟一行文字时，请选择加载后实际文字的字号。骨架条的高度等于对应字体的大写字母高度，即字号的 0.727 倍，并四舍五入为偶数像素：字号为 12、14、16、20 和 24 像素时，骨架条分别高 8、10、12、14 和 18 像素。骨架条在对应的行高内垂直居中，多行按正文的行高排列，因此加载期间保留的空间与实际文字相同，数据到达时布局不会跳动。圆形、方形、图标以及指定了高度的形状只占其实际高度。变量 `--sf-skeleton-text--height` 设置计算骨架条、图标和未指定尺寸的形状时使用的字号；`--sf-skeleton-text--line` 独立设置行高。`1/7`、`1/6` 和 `1/5` 级别均比最小号正文更细，适合绘制分隔线或标题下划线。

:::example {id="components/skeleton/sizes" label="图形尺寸"}
:::

### 运动

`sf-skeleton--animation-pulse`、`sf-skeleton--animation-wave`、`sf-skeleton--animation-none` · [参考](#类名)

容器上的类会控制其所有图元的运动：`sf-skeleton--animation-pulse` 轻微改变透明度，`sf-skeleton--animation-wave` 为图元添加光晕效果，`sf-skeleton--animation-none` 保持图元静止。在系统设置中关闭运动效果时，pulse 和 wave 会自动关闭。

:::example {id="components/skeleton/motion" label="骨架的运动"}
:::

## 无障碍

- 图形通过 `aria-hidden="true"` 隐藏于屏幕播报之外，并不会获得焦点。
- 在加载期间，临时获取内容区域将获得 `aria-busy="true"`，替换后则获得 `aria-busy="false"`。如果加载过程明显耗时，请通过 `sr-only` 或带有 `role="status"` 的区域进行说明。
- 加载错误会用清晰的消息和恢复操作替代骨架。
- 在强制颜色模式下，图形将使用文本系统颜色绘制，且高光将被关闭。

## JavaScript

组件注册类 `Skeleton`，该类收集来自参数的图形容器。`SF.Loader` 在 `sf-loader-init` 事件发生于 `window` 时出现；`SF.Loader.ready('Skeleton', callback)` 在类注册时传递该类。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Skeleton', (Skeleton) => {
  const skeleton = new Skeleton({param: {count: 3, size: '1', width: '100%, 80%, 60%', animation: 'wave'}});
  document.querySelector('#comments').append(skeleton.render());
}));
```

参数：`count`（每组 1 到 20 个图形），`size`（高度层级），`width` 和 `height`（以逗号分隔的列表，每图形对应一个值：百分比或 Framework 尺寸，例如 `d2`），`animation`（`pulse`为默认值，`wave`，`none`），`variant`（`text`，`circle`，`square`，`rounded`），`type: 'icon'`（用于正方形图形）。容器自动获取 `aria-hidden="true"`。组件不发送事件。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-skeleton` |
| 组成部分 | `sf-skeleton-circle`, `sf-skeleton-icon`, `sf-skeleton-rounded`, `sf-skeleton-square`, `sf-skeleton-text`, `sf-skeleton-text--size-1`, `sf-skeleton-text--size-1/2`, `sf-skeleton-text--size-1/3`, `sf-skeleton-text--size-1/4`, `sf-skeleton-text--size-1/5`, `sf-skeleton-text--size-1/6`, `sf-skeleton-text--size-1/7`, `sf-skeleton-text--size-2`, `sf-skeleton-text--size-3`, `sf-skeleton-text--size-4`, `sf-skeleton-text--size-5`, `sf-skeleton-text--size-6`, `sf-skeleton-text--size-7` |
| 修饰类 | `sf-skeleton--animation-none`, `sf-skeleton--animation-pulse`, `sf-skeleton--animation-wave` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-skeleton`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-skeleton-background-color` | 条纹和填充图形。 | `var(--sf-skeleton-base)` |
| `--sf-skeleton-highlight-color` | 在波浪动画中穿过条带的光。 | `var(--sf-surface-container-active)`；取决于 animation |
| `--sf-skeleton-radius` | 条带的角；圆保持为圆。 | `var(--sf-radius--ui)` |
| `--sf-skeleton-gap` | 重复条带之间的距离（行依次排列，无间隔）。 | `0` |
| `--sf-skeleton-animation-duration` | 一个脉冲或一个波。 | `calc(var(--sf-duration-slow) * 3)`；取决于 animation |

```css
.sf-skeleton {
  --sf-skeleton-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-skeleton`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-skeleton-duration` | `calc(var(--sf-duration-slow) * 3)` | `animation` |
| `--sf-skeleton-highlight` | `var(--sf-surface-container-active)` | `background-image` |
| `--sf-skeleton-text--bar` | 未指定，由修饰类设置，例如 `.sf-skeleton-text`：`calc(var(--sf-skeleton-text--height) * 0.727)` | `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-skeleton-text--box` | 未指定，由修饰类设置，例如 `.sf-skeleton-text--size-1`：`var(--sf-ui-1--control-height)` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-skeleton-text--height` | 未指定，由修饰类设置，例如 `.sf-skeleton-text--size-1`：`var(--sf-text-size-1)` | `--sf-skeleton-text--bar`, `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block`, `width`, `inline-size` |
| `--sf-skeleton-text--icon` | 未指定，由修饰类设置，例如 `.sf-skeleton-text--size-1`：`var(--sf-text-height-1)` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-skeleton-text--line` | 未指定，由修饰类设置，例如 `.sf-skeleton-text--size-1`：`var(--sf-text-height-1)` | `margin-top`, `margin-bottom`, `margin-block` |

## 另请参阅

- [加载指示器](/zh-hans/components/feedback/spinner/)
- [占位符](/zh-hans/components/feedback/placeholder/)
- [骨架为智能组件](/zh-hans/smart/feedback/skeleton/)
