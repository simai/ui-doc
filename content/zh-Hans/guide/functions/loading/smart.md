---
title: "定义 Smart 组件"
description: "通过 SF.smart、SF.SfBaseElement、SF.html、SF.render 和 SF.nothing，基于共享模块创建项目自己的组件。"
---

# 定义 Smart 组件

项目可与 Framework 组件使用同一套基础模块，从属性读取配置、使用页面语言，并通过模板渲染内容。`SF.smart` 提供基类和辅助函数。基类与模板函数也可直接从 `SF` 访问。

## 用法

```js
await SF.loadSmartBase();
const {SfBaseElement, html} = SF.smart;

class ProjectGreeting extends SfBaseElement {
  static get props() { return {name: {type: String, default: '访客'}}; }
  template() { return html`<p>你好，${this.getProp('name')}！</p>`; }
}
ProjectGreeting.define('project-greeting');
```

| 成员 | 作用 |
|:---|:---|
| `SF.smart.SfBaseElement`, `SF.SfBaseElement` | Smart 元素基类。子类通过 `static get props()` 声明选项，用 `template()` 渲染内容，再用 `define(tag)` 注册标签。 |
| `SF.smart.html`, `SF.html` | Lit 的模板标签，用于渲染 Smart 元素。 |
| `SF.smart.render`, `SF.render` | 调用 `render(template, node)`，将模板渲染到指定节点。 |
| `SF.smart.nothing`, `SF.nothing` | 表示模板中的空位置，不渲染任何内容。 |
| `toBoolean`, `toNumber`, `normalizeEnum`, `parseJsonAttribute`, `toAttributeName` | 用于解析布尔值、数字、枚举和 JSON，或将属性名称从 JavaScript 写法转换成 HTML 写法。 |

## 可用时机

页面上的首个 Smart 元素会加载基础模块，脚本也可主动调用 [`await SF.loadSmartBase()`](/zh-hans/guide/functions/loading/smart-base/)。两者都没有时，`SF.smart` 不可用。

## 示例

`project-greeting` 从属性读取姓名并显示问候语。按钮修改属性后，组件会重新渲染，日志也会显示新姓名。

:::example {id="guide/functions/smart" label="定义 Smart 组件" preview=sandbox log_console=true}
:::

## 特殊情况

- 项目标签应使用自己的前缀。`sf-` 前缀专供 Framework 组件使用。
- 项目必须自行引入组件脚本。如需让 Loader 按标签加载它，请将其注册为[组件包](/zh-hans/guide/connection/loader/#组件包)。

## 另请参阅

- [组件模型](/zh-hans/guide/smart-components/model/)介绍 Smart 组件的构成。
- [项目接入](/zh-hans/guide/connection/project-setup/)说明框架与项目组件的职责边界。
