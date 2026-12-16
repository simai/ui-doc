---
title: "重置原生外观"
description: "移除浏览器对表单控件的默认装饰，改用自己的类设置外观。"
---

# 重置原生外观

`appearance-none` 设置 `appearance: none`，移除下拉列表的箭头、搜索框的系统边框和复选框的勾选标记等原生外观。适用于完全由框架类设置样式的控件。

## 示例

左侧控件使用浏览器原生外观，右侧使用 `appearance-none` 和自定义边框。复选框的勾选标记也会消失，需要自行绘制。

:::example {id="utilities/forms/appearance" label="使用 appearance-none 的表单控件"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `appearance-none` | `appearance: none` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

重置后，控件看起来像普通区块，边框、内边距、背景和文字颜色均通过类设置。

```html
<select class="appearance-none w-full p-x-2 p-y-1 border border-outline radius-ui bg-surface-area color-on-surface">
  <option>莫斯科</option>
  <option>喀山</option>
</select>
```

移除下拉箭头后，应添加其他展开提示，例如在字段右侧放置图标。复选框和单选按钮还需自定义选中、聚焦和禁用状态。

## 限制

- 此类不支持视口宽度或状态前缀，也没有用于恢复浏览器原生外观的配套类。
- 重置会移除勾、圆点和箭头等可见状态提示。请提供替代标记，使用户能看出当前选择。
- 通过 [`accent-*`](/zh-hans/utilities/forms/accent-color/) 设置的标记颜色不会对 `appearance-none` 元素生效。

## 相关内容

- [控件强调色](/zh-hans/utilities/forms/accent-color/)
- [输入框](/zh-hans/components/forms/inputs/)
