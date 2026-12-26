---
title: "页面语言"
description: "使用 SF.language 设置页面语言，为任意语言添加或覆盖个别组件文本。"
---

# 页面语言

Framework 组件使用页面语言。脚本可像[语言选择器](/zh-hans/smart/navigation/language/)一样调用 `SF.language` 切换语言。你还可以为新语言注册文本，或只替换某一个标签。页面上的组件会自动重新渲染。

## 用法

```js
SF.language.use('zh-Hans');                                     // 整个页面使用的语言
SF.language.register('sf-pager', 'zh', {next: '下一页'});  // 覆盖一个标签
SF.language.registerAll('de', {'sf-pager': {next: 'Weiter'}});
const stop = SF.language.onChange(() => redraw());
```

| 成员 | 行为 |
|:---|:---|
| `current(node)` | 返回节点当前使用的语言区域标记，包括地区。默认读取 `<html>`。 |
| `use(language)` | 选择页面语言并写入 `<html lang>`。调用 `use(null)` 恢复标记中声明的语言。返回选定的语言。 |
| `register(component, language, words)` | 为一个组件添加或替换某种语言的文本。新条目会与现有条目合并。为 `words` 传入 `null` 可删除已注册的补充文本。 |
| `registerAll(language, {component: words})` | 一次为多个组件注册文本。 |
| `known(component)` | 列出已为该组件注册文本的语言。 |
| `components()` | 列出已注册文本的组件。 |
| `onChange(listener)` | 语言或文本变化时调用 `listener`。返回一个取消订阅函数。 |
| `forget()` | 清除已注册的文本并重置语言选择。 |

## 可用时机

核心脚本 `core.js` 执行后即可调用。

## 示例

按钮可切换页面语言，第三个按钮为分页器提供自定义的“下一页”标签。分页器重新渲染后，日志显示每次切换后的语言。

:::example {id="guide/functions/language" label="页面语言" preview=sandbox log_console=true}
:::

## 特殊情况

- 拥有自身 `lang` 属性的区域会在 `use()` 更改页面语言后继续保留原来的语言。
- 直接设置在元素上的标签（如分页器的 `next-label`），在切换语言或通过 `register` 注册新文本后仍然优先使用。
- 调用 `register` 时缺少组件名或语言会抛出 `TypeError`。

## 另请参阅

- [界面语言](/zh-hans/guide/size-and-type/language/)说明组件如何确定语言和文本。
- [语言选择器](/zh-hans/smart/navigation/language/)提供现成的网站语言切换控件。
- [组件文本](/zh-hans/guide/functions/text/page-text/)说明项目脚本如何按节点的语言获取文本。
