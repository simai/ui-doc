---
title: "间距参考值"
description: "查看各级 --sf-space-* 在窄屏和宽屏上对应的基础刻度与像素值。"
---

# 间距参考值

间距刻度随视口宽度变化，同一级在窄屏上通常小于宽屏。每个值都对应[尺寸刻度](/zh-hans/guide/size-and-type/scales/#基本单位与基础值等级)中的一级。

桌面端的基础间距 `1` 和默认字号均为 16 px。移动端的基础间距为 12 px，默认字号为 14 px。较小等级使用分数，较大等级使用整数。

## 适用场景

需要查询某个等级的具体间距，或根据设计稿中的距离选择等级时，请参考下表。

## 示例

`--sf-space-1` 在窄屏上为 12 像素，在宽屏上为 16 像素，分别对应同一刻度的 `b2` 和 `b6`。

```css
.card {
    padding: var(--sf-space-1);
}
```

## 数值表

下表的像素值按 `1rem = 16px` 计算。两组数值以 `lg` 断点（60rem）为界。

| 等级 | 小于 `lg` | | 从 `lg` 起 | |
| :--- | :--- | ---: | :--- | ---: |
| `--sf-space-0` | `0` | 0px | `0` | 0px |
| `--sf-space-1/4` | `var(--sf-a4)` | 4px | `var(--sf-a4)` | 4px |
| `--sf-space-1/3` | `var(--sf-a8)` | 8px | `var(--sf-a8)` | 8px |
| `--sf-space-1/2` | `var(--sf-a8)` | 8px | `var(--sf-b2)` | 12px |
| `--sf-space-1` | `var(--sf-b2)` | 12px | `var(--sf-b6)` | 16px |
| `--sf-space-2` | `var(--sf-b6)` | 16px | `var(--sf-c0)` | 20px |
| `--sf-space-3` | `var(--sf-b6)` | 16px | `var(--sf-c2)` | 24px |
| `--sf-space-4` | `var(--sf-c2)` | 24px | `var(--sf-c6)` | 32px |
| `--sf-space-5` | `var(--sf-c6)` | 32px | `var(--sf-d0)` | 40px |
| `--sf-space-6` | `var(--sf-c6)` | 32px | `var(--sf-d2)` | 48px |
| `--sf-space-7` | `var(--sf-d0)` | 40px | `var(--sf-d6)` | 64px |
| `--sf-space-8` | `var(--sf-d2)` | 48px | `var(--sf-e0)` | 80px |

## 避免的做法

不要用固定像素替代等级。视口变化时，等级对应的值会调整，而固定数字不会。也不要在既有刻度上叠加自定义的一套数字，否则必须手动协调两套间距。
