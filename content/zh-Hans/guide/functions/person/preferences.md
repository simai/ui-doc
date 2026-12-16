---
title: "视图偏好"
description: "使用 SF.Preferences 在浏览器和宿主应用中保存列顺序、列宽、排序方式及列表密度。"
---

# 视图偏好

用户调整列顺序、列宽、排序或列表密度后，通常希望下次打开时仍看到同一视图。`SF.Preferences` 为各组件提供统一的保存方式。组件在首次渲染前即可按键同步读取偏好值，浏览器会在本地保存它。如果宿主（如 Larena）支持用户偏好，也会收到一份副本。

## 用法

```js
const key = 'sf-table/orders';
const view = SF.Preferences.read(key);              // 已保存的值或 null
SF.Preferences.write(key, {density: 'compact'});
const stop = SF.Preferences.subscribe(key, (value) => apply(value));
SF.Preferences.remove(key);                          // “重置视图”
```

| 成员 | 行为 |
|:---|:---|
| `read(key)` | 立即返回宿主提供的值，否则返回浏览器中的副本。两者均不存在时返回 `null`。 |
| `readMerged(...keys)` | 按字段合并多个值，从通用到具体，例如 `readMerged('sf-table/*', 'sf-table/orders')`。 |
| `write(key, value)` | 将普通 JSON 值写入浏览器。如已连接宿主，最后一次写入后 400 毫秒发送。重复值会被跳过，键无效时返回 `false`。 |
| `remove(key)` | 从浏览器和宿主移除该值，并以 `null` 通知订阅者。 |
| `subscribe(key, listener)` | 宿主提供新值、其他标签页修改值或值被删除时，调用 `listener(value, key)`。返回取消订阅函数。 |
| `preload(values)` | 以 `{key: value}` 的形式为当前用户提供宿主偏好。与浏览器副本不同的值会替换旧值，并通知订阅者。 |
| `useHost(adapter)` | 通过 `{save(key, value), remove(key), load?(keys)}` 连接宿主适配器。 |
| `load(keys)` | 请求宿主尚未提供的键。 |
| `hosted` | 表示是否已连接宿主。 |
| `flush()` | 立即将待写入的值发送给宿主。用户离开页面时也会自动执行。 |

键的格式为 `<component>/<instance>`，例如 `sf-table/orders`，最长 200 个字符。各部分可包含字母、数字及 `_ . * : -` 中的字符。

## 可用时机

核心脚本 `core.js` 执行后即可调用。

## 示例

示例宿主将偏好存于内存，通过 `preload` 预先提供，并记录收到的值。选择密度后会写入偏好，宿主在 400 毫秒后收到。点击重置可将其删除。

:::example {id="guide/functions/preferences" label="视图偏好" preview=sandbox log_console=true}
:::

可以在首次读取前，把宿主的值写入页面标记：

```html
<script type="application/json" data-sf-preferences>{"sf-table/orders": {"density": "compact"}}</script>
```

## 特殊情况

- 如果键缺失或无效，`read` 返回 `null`，`write` 返回 `false`，不会保存任何内容。
- 本地写入不会触发自身的订阅回调。
- 浏览器存储不可用时（如处于沙箱框架或受浏览器设置限制），`read` 只能返回宿主预先提供的值。写入宿主从未提供的键，不会让 `read` 能够读取它。

## 另请参阅

- [Smart 组件的视图偏好](/zh-hans/guide/smart-components/view-preferences/)列出每个组件会记住哪些设置。
- [交互规则](/zh-hans/guide/standards/interaction-rules/)介绍偏好的存储位置与重置方法。
