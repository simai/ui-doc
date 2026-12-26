---
title: "设备布局与指针"
description: "用 SF.device 按可用宽度确定布局、区分粗细指针，并按项目的 devices 设置筛选内容。"
---

# 设备布局与指针

`SF.device` 分别回答[触摸屏使用指南](/zh-hans/guide/size-and-type/touch-screens/)中的两个问题：组件采用哪种**布局**，`phone` 还是 `desktop`？页面使用哪种**指针**，`coarse`（触摸且未连接鼠标）还是 `fine`？组件还可使用此 API 筛选标注了 `devices` 的项目。

## 用法

```js
SF.device.layoutOf(element);          // 元素的可用宽度小于 600 px 时为 'phone'，否则为 'desktop'
SF.device.pointer();                  // 'coarse' 或 'fine'
const stop = SF.device.watchLayout(element, (layout) => redraw(layout));
SF.device.watchPointer((pointer) => redraw(pointer));

SF.device.itemsInLayout(items, 'phone');                   // 在手机布局中可见的项目
SF.device.markDevices(items, {nowrap: ['desktop']});       // 为组件项目设置默认可见布局
```

| 成员 | 行为 |
|:---|:---|
| `PHONE_BELOW` | 阈值为 `600` 像素。可用宽度低于该值时，组件采用 `phone` 布局。 |
| `LAYOUTS` | 布局名称：`['phone', 'desktop']`。 |
| `COARSE_QUERY` | 媒体查询 `(pointer: coarse) and (not (any-pointer: fine))`。 |
| `layoutOf(target)` | 传入元素时使用它的可用宽度，传入数字时直接采用该宽度。显式传入字符串 `phone` 或 `desktop` 时原样返回。 |
| `layoutOfWidth(width)` | 返回给定宽度对应的布局。宽度为零或缺失（例如尚未布局的元素）时返回 `desktop`。 |
| `layoutPlace(element)` | 返回元素本身或最近的具有 `container-type` 的祖先，查找可跨越 Shadow Root。如果测量的是页面，则返回 `null`。 |
| `watchLayout(element, callback)` | 布局改变时调用 `callback(layout)`，初次读取时不触发。返回用于停止监听的 `stop()` 函数。 |
| `pointer()` | 匹配 `COARSE_QUERY` 时返回 `'coarse'`，否则返回 `'fine'`。 |
| `watchPointer(callback)` | 指针类型变化时调用 `callback(pointer)`，返回 `stop()`。 |
| `devicesOf(item)` | 从项目的 `devices` 数组或空格分隔的字符串读取可用布局，忽略未知名称。不限制布局的项目返回 `null`。 |
| `inLayout(item, layout)` | 判断项目是否应在给定布局中显示。 |
| `itemsInLayout(items, layout, {options})` | 返回可见项目，并递归筛选嵌套的 `items`。启用 `options: true` 时还会筛选 `options`。不会修改输入数据。 |
| `markDevices(items, marks)` | 对没有自行声明 `devices` 的项目应用组件默认值，包括嵌套项目。默认值可写成 `{id: ['desktop']}` 形式的对象或 `Map`。作者提供的设置优先。返回新的项目。 |

## 可用时机

核心脚本 `core.js` 执行后即可调用。早于 `core.runtime` 的版本没有此对象。如需兼容旧版本，请先检查 `window.SF?.device`。

## 示例

点击按钮将容器宽度设为 320、480 或 720 像素。当容器的实际宽度达到 600 像素时，布局会从 `phone` 切换为 `desktop`。在未连接鼠标的触屏设备上，指针类型显示为 `coarse`。

:::example {id="guide/functions/device" label="布局与指针" preview=sandbox log_console=true}
:::

## 特殊情况

- 即使页面很宽，窄侧栏里的组件也会使用 `phone` 布局。
- 如果宿主已知布局，可直接传入布局名称，示例见[设置](/zh-hans/smart/navigation/settings/#手机和桌面)中的 `device` 属性。
- 该模块不保存状态。组件集内置的副本与核心模块给出相同结果。

## 另请参阅

- [触摸屏](/zh-hans/guide/size-and-type/touch-screens/)介绍布局与输入规则。
- [长按](/zh-hans/guide/functions/screen/long-press/)介绍 `SF.longPress`。
- [断点](/zh-hans/guide/functions/screen/breakpoints/)提供脚本可用的视口宽度阈值。
