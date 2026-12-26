---
title: "响应式尺寸"
description: "响应式尺寸具有移动端和桌面端两种取值。"
---

# 响应式尺寸

响应式尺寸分别为移动端和桌面端提供数值，切换会自动发生，组件无需自行编写尺寸媒体查询。

## 两种模式

Framework 有**移动端**和**桌面端**两种模式，分界点是视口宽度 `60rem`，与 `lg` 前缀相同（见[屏幕宽度断点](/zh-hans/guide/utilities/conditions/#视口断点)）。两种模式直接切换，没有中间值。

每个响应式等级存储一对值，分别用于移动端和桌面端。组件引用相应的角色变量，由该变量负责切换：

```css
.project-control {
    min-block-size: var(--sf-ui-1--control-height);
}
```

模式变化时只切换令牌值，组件规则不变。

- 不要在组件中自行编写控制尺寸的 `@media`，否则它可能在模式分界处与相邻组件不一致。

## 会变化的尺寸

| 类别 | 等级 | 移动端 | 桌面端 |
|:---|:---|---:|---:|
| 字号 | `--sf-text--size-1` | 14 px | 16 px |
| 行高 | `--sf-text--height-1` | 20 px | 24 px |
| 间距 | `--sf-space-1` | 12 px | 16 px |
| 间距 | `--sf-space-4` | 24 px | 32 px |
| 控件高度 | `--sf-ui-1--control-height` | 36 px | 40 px |
| 圆角 | `--sf-radius-3` | 16 px | 24 px |

较小等级在两种模式中常常相同（`--sf-space-1/4` = 4 px，`--sf-text--size-1/3` = 12 px），较大等级的差异更明显。手机上的大标题需要缩小，而控件标签已接近便于阅读的最小字号。

完整的两端取值见[垂直尺寸参考](/zh-hans/guide/size-and-type/vertical-sizing/)，间距的各等级见[间距参考值](/zh-hans/guide/size-and-type/spacing-scale/)。

## 垂直尺寸约定

文字、间距和控件高度在同一机器可读约定 `simai.vertical-sizing` 中定义（Framework 源码的 `src/core/contracts/adaptive-sizing.v1.json`）。构建据此生成变量，`npm run adaptive-sizing:check` 验证生成结果与约定一致。

- 请修改约定文件，不要手工修改生成文件。

该约定涵盖：

- 根字号规则（浏览器的 `rem` 在模式间保持不变）；
- 模式分界点；
- 字号与行高；
- 控件高度和垂直内边距；
- 垂直间距与排版节奏。

以下内容**不在此约定范围内**，不同组件无须统一：

- 菜单嵌套层级的缩进；
- 水平内边距；
- 容器宽度与页面边距。

这些值也来自刻度，但不同组件不必完全相同。需要对齐时，例如字段与其下拉列表，则由[几何标准](/zh-hans/guide/size-and-type/geometry/#几何尺寸的标准与验证)规定。

## 图标的两套刻度

图标根据位置使用不同刻度：

- **独立图标**使用固定的 `--sf-icon-size-*` 刻度，不随模式变化。
- **控件内的图标**使用控件的行高（见[组件各部分的尺寸等级](/zh-hans/guide/size-and-type/size-ladder/#组件部件的尺寸等级)），在窄屏上随文字缩小。规则和示例见[图标尺寸](/zh-hans/guide/colour/design-tokens/#图标尺寸)。

固定图标刻度与桌面端的字号刻度一致，例如 `--sf-icon-size-1` 与 `--sf-text--size-1` 都是 16 px。同等级的控件内图标较大，因为其尺寸取自行高：宽屏上等级 `1` 的控件内图标为 24 px。

## 另请参阅

- [统一尺寸刻度](/zh-hans/guide/size-and-type/size-ladder/)：各等级的控件高度。
- [几何标准与验证](/zh-hans/guide/size-and-type/geometry/#几何尺寸的标准与验证)：几何标准。
- [屏幕宽度断点](/zh-hans/guide/utilities/conditions/#视口断点)：响应式前缀。
- [垂直尺寸参考](/zh-hans/guide/size-and-type/vertical-sizing/)：各等级的移动和桌面值。
