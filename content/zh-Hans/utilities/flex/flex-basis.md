---
title: "弹性基准尺寸"
description: "设置弹性容器分配剩余空间或收缩子项之前的初始尺寸。"
---

# 弹性基准尺寸

`basis-*` 设置 `flex-basis`，即弹性项沿主轴的初始尺寸。可使用容器尺寸的分数、百分比或关键字。需要让一行中的项目按特定比例分配宽度时可使用这些类。

## 示例

### 分数

分数以容器宽度为基准。上方标签显示行内各项所用的类。

:::example {id="utilities/flex/flex-basis" label="二分之一、三分之一、四分之一和十二分之一"}
:::

### 百分比

`basis-1` … `basis-100` 以一个百分点为步长指定容器宽度的百分比。

:::example {id="utilities/flex/flex-basis-percent" label="basis-10, basis-25, basis-50, basis-75, basis-100"}
:::

### auto、0 和 px

两个项目都使用 `grow` 时，会共享剩余空间。使用 `basis-auto` 时，两项从各自的文本宽度开始，因此文字长的一项仍然更宽。使用 `basis-0` 时，两项从零开始，最终宽度相同。

:::example {id="utilities/flex/flex-basis-auto" label="basis-auto, basis-0 和 basis-px"}
:::

### 视口宽度

宽度前缀从指定断点起生效。调整视口：窄屏时每行一项，从 `md` 起每行两项；第二个示例从 `lg` 起每行四项。

:::example {id="utilities/flex/flex-basis-responsive" label="按视口宽度设置基准尺寸"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `basis-auto` | `flex-basis: auto` | — |
| `basis-1/2` | `flex-basis: 50%` | — |
| `basis-1/3` | `flex-basis: 33.333333%` | — |
| `basis-2/3` | `flex-basis: 66.666667%` | — |
| `basis-1/4` | `flex-basis: 25%` | — |
| `basis-3/4` | `flex-basis: 75%` | — |
| `basis-1/5` | `flex-basis: 20%` | — |
| `basis-2/5` | `flex-basis: 40%` | — |
| `basis-3/5` | `flex-basis: 60%` | — |
| `basis-4/5` | `flex-basis: 80%` | — |
| `basis-1/6` | `flex-basis: 16.666667%` | — |
| `basis-5/6` | `flex-basis: 83.333333%` | — |
| `basis-1/12` | `flex-basis: 8.333333%` | — |
| `basis-5/12` | `flex-basis: 41.666667%` | — |
| `basis-7/12` | `flex-basis: 58.333333%` | — |
| `basis-11/12` | `flex-basis: 91.666667%` | — |
| `basis-full` | `flex-basis: 100%` | — |
| `basis-px` | `flex-basis: 1px` | — |
| `basis-0` | `flex-basis: 0` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:basis-auto`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- `basis-1/2` … `basis-11/12` 适用于分栏布局，支持二、三、四、六、十二等分。
- `basis-1` … `basis-100` 适用于等级中没有的百分比。
- `basis-auto` 从 `width` 或内容获取基准尺寸。
- `basis-0` 与 `grow` 配合时，剩余空间会均分，不受内容初始宽度影响；[`flex-1`](/zh-hans/utilities/flex/flexibility/) 效果相同。
- `basis-full` 和 `basis-1/1` 都表示整个容器宽度，在允许换行的容器中独占一行。

### 可换行的多列布局

基准尺寸可与 `flex-wrap` 配合。`basis-full` 让每行只放一个项目，再用宽度前缀增加每行的项目数。

```html
<div class="flex flex-wrap">
  <div class="basis-full md:basis-1/2 lg:basis-1/3">卡片</div>
  <div class="basis-full md:basis-1/2 lg:basis-1/3">卡片</div>
  <div class="basis-full md:basis-1/2 lg:basis-1/3">卡片</div>
</div>
```

## 限制

- 基准尺寸是初始值。空间不足且允许 `flex-shrink` 时，项目会收缩；允许 `flex-grow` 时，则可扩展。两个 `basis-1/2` 加上 `gap` 会超过容器宽度，因此项目可能收缩。
- 弹性容器使用 `flex-col` 时，基准尺寸指定高度。
- `basis-0` 不能让元素小于其最小内容尺寸；长单词或图片仍可能阻止收缩。

## 相关内容

- [弹性项的伸缩](/zh-hans/utilities/flex/flexibility/)
- [弹性项的增长](/zh-hans/utilities/flex/flex-grow/)
- [弹性项的收缩](/zh-hans/utilities/flex/flex-shrink/)
- [弹性项换行](/zh-hans/utilities/flex/flex-wrap/)
