---
title: "滚动内边距"
description: "将滚动定位点从区域边缘向内移动，为固定页眉或列表边缘留出空间。"
---

# 滚动内边距

`scroll-p*` 设置 `scroll-padding`，指定可滚动区域内的留白。浏览器通过锚点、`scrollIntoView` 或滚动吸附定位到元素时会考虑这部分空间。若区内所有元素都需要相同的间距，请在容器上设置，例如为固定页眉留白。

## 示例

横向滚动两组卡片。默认卡片紧贴列表边缘；在列表上设置 `scroll-p-inline-start-4` 后，会在行首保留间距。

:::example {id="utilities/overscroll/scroll-padding" label="列表边缘的吸附留白"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `scroll-p-{value}` | `scroll-padding: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-top-{value}` | `scroll-padding-top: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-inline-end-{value}` | `scroll-padding-inline-end: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-bottom-{value}` | `scroll-padding-bottom: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-inline-start-{value}` | `scroll-padding-inline-start: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-x-{value}` | `scroll-padding-inline-end: var(--sf-space-{value}); scroll-padding-inline-start: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-y-{value}` | `scroll-padding-top: var(--sf-space-{value}); scroll-padding-bottom: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; 从视口宽度 lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; 从视口宽度 lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; 从视口宽度 lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); 从视口宽度 lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); 从视口宽度 lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); 从视口宽度 lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); 从视口宽度 lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); 从视口宽度 lg: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); 从视口宽度 lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); 从视口宽度 lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); 从视口宽度 lg: var(--sf-e0)` |
| `--sf-a0` | `0rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-b1` | `0.6875rem` |
| `--sf-b2` | `0.75rem` |
| `--sf-b3` | `0.8125rem` |
| `--sf-b4` | `0.875rem` |
| `--sf-b5` | `0.9375rem` |
| `--sf-b6` | `1rem` |
| `--sf-b7` | `1.0625rem` |
| `--sf-b8` | `1.125rem` |
| `--sf-b9` | `1.1875rem` |
| `--sf-c0` | `1.25rem` |
| `--sf-c1` | `1.375rem` |
| `--sf-c2` | `1.5rem` |
| `--sf-c3` | `1.625rem` |
| `--sf-c4` | `1.75rem` |
| `--sf-c5` | `1.875rem` |
| `--sf-c6` | `2rem` |
| `--sf-c7` | `2.125rem` |
| `--sf-c8` | `2.25rem` |
| `--sf-c9` | `2.375rem` |
| `--sf-d0` | `2.5rem` |
| `--sf-d1` | `2.75rem` |
| `--sf-d2` | `3rem` |
| `--sf-d3` | `3.25rem` |
| `--sf-d4` | `3.5rem` |
| `--sf-d5` | `3.75rem` |
| `--sf-d6` | `4rem` |
| `--sf-d7` | `4.25rem` |
| `--sf-d8` | `4.5rem` |
| `--sf-d9` | `4.75rem` |
| `--sf-e0` | `5rem` |
| `--sf-e1` | `5.5rem` |
| `--sf-e2` | `6rem` |
| `--sf-e3` | `6.5rem` |
| `--sf-e4` | `7rem` |
| `--sf-e5` | `7.5rem` |
| `--sf-e6` | `8rem` |
| `--sf-e7` | `8.5rem` |
| `--sf-e8` | `9rem` |
| `--sf-e9` | `9.5rem` |
| `--sf-f0` | `10rem` |
| `--sf-f1` | `11rem` |
| `--sf-f2` | `12rem` |
| `--sf-f3` | `13rem` |
| `--sf-f4` | `14rem` |
| `--sf-f5` | `15rem` |
| `--sf-f6` | `16rem` |
| `--sf-f7` | `17rem` |
| `--sf-f8` | `18rem` |
| `--sf-f9` | `19rem` |
| `--sf-g0` | `20rem` |
| `--sf-g1` | `22rem` |
| `--sf-g2` | `24rem` |
| `--sf-g3` | `26rem` |
| `--sf-g4` | `28rem` |
| `--sf-g5` | `30rem` |
| `--sf-g6` | `32rem` |
| `--sf-g7` | `34rem` |
| `--sf-g8` | `36rem` |
| `--sf-g9` | `38rem` |
| `--sf-h0` | `40rem` |
| `--sf-h1` | `44rem` |
| `--sf-h2` | `48rem` |
| `--sf-h3` | `52rem` |
| `--sf-h4` | `56rem` |
| `--sf-h5` | `60rem` |
| `--sf-h6` | `64rem` |
| `--sf-h7` | `68rem` |
| `--sf-h8` | `72rem` |
| `--sf-h9` | `76rem` |
| `--sf-i0` | `80rem` |
| `--sf-i1` | `88rem` |
| `--sf-i2` | `96rem` |
| `--sf-i3` | `104rem` |
| `--sf-i4` | `112rem` |
| `--sf-i5` | `120rem` |
| `--sf-i6` | `128rem` |
| `--sf-i7` | `136rem` |
| `--sf-i8` | `144rem` |
| `--sf-i9` | `152rem` |

在 CSS 中，名称中的斜杠需要转义：`var(--sf-space-1\/4)`。

## 用法

### 在容器或元素上设置间距

`scroll-padding` 设置在滚动区域上，对其中所有元素生效。[滚动外边距](/zh-hans/utilities/overscroll/scroll-margin/)则设置在单个元素上。固定页眉页面可以直接在根元素上设置一个类：

```html
<html class="scroll-p-top-8">
```

### 方向和等级

| 模式 | 方向 |
| :--- | :--- |
| `scroll-p-{value}` | 四边 |
| `scroll-p-top-{value}`、`scroll-p-bottom-{value}` | 顶部、底部 |
| `scroll-p-y-{value}` | 顶部和底部 |
| `scroll-p-inline-start-{value}`、`scroll-p-inline-end-{value}` | 行首、行末 |
| `scroll-p-x-{value}` | 行首和行末 |

命名与普通内边距 `p-*` 一致。基础等级的旧名称 `scroll-pt-*`、`scroll-pb-*`、`scroll-py-*`、`scroll-pl-*`、`scroll-pr-*` 和 `scroll-px-*` 保留至 2027-01-01。

基础间距等级为 `0`、`1/4`、`1/3`、`1/2`、`1` 至 `8`，使用宽屏时会增大的 `--sf-space-*` 令牌。扩展等级使用具有精确数值的尺寸令牌 `a0` 至 `i9`，包括负值类 `-scroll-p-*`。扩展等级中的行侧名称为 `scroll-p-inline-start-*` 和 `scroll-p-inline-end-*`，没有 `scroll-py-*` 和 `scroll-px-*`。

```html
<div class="overflow-auto snap-x snap-mandatory scroll-p-inline-start-c6">…</div>
```

## 限制

- `scroll-p-inline-start-*` 和 `scroll-p-inline-end-*` 设置逻辑方向（`scroll-padding-inline-start` 和 `-end`），从右向左书写时两侧会互换。
- 这些留白只影响滚动定位，不会改变内容布局。要调整区块内部的留白，请使用[内边距](/zh-hans/utilities/indents/padding/)。
- 这组类不支持视口宽度或状态前缀。

## 相关内容

- [滚动外边距](/zh-hans/utilities/overscroll/scroll-margin/)
- [滚动吸附类型](/zh-hans/utilities/overscroll/scroll-snap-type/)
