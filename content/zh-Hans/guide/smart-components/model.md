---
title: "组件模型"
description: "了解标准术语、四类接口成员、以动词声明的事件、类型、默认值与当前值、受控值、动作结果与取消、副作用，以及接口版本。"
---

# 组件模型

本页介绍标准中的术语和组件接口。页面、父组合组件和 Studio 只能通过这个接口与组件交互。部件和组合组件使用相同的接口模型。

## 术语

| 术语 | Studio 中的名称 | 含义 |
|:---|:---|:---|
| 组件 | 组件 | 一个 `sf-…` 标签及其接口、标记、行为、外观、示例和文案。 |
| 部件 | 部件 | 无部件的智能组件 |
| 组合组件 | 组合组件 | 部件组成的智能组件；每个实例拥有自己的总线 |
| 构成部件 | 部件 | 置于组合组件中的智能组件的角色 |
| 角色 | — | 在组合组件中的位置名称：该位置的部件应具备什么能力 |
| 接口 | 接口 | 组件的设置、值、事件和操作 |
| 设置 | 设置 | 从外部指定的值：属性或特性 |
| 值 | 值 | 组件持有并对外暴露的内容：`checked`，`selected` |
| 事件 | 事件 | 组件报告的时刻：`open`，`saved` |
| 动作 | 动作 | 智能组件在请求下执行的操作：`refresh`，`open {id}` |
| 总线 | 总线 | 实例组合组件的自有数据和规则 |
| 数据（键） | 数据 | 总线上的命名值：类型和一个拥有者 |
| 绑定 | 绑定 | 从部件设置或值到键的线 |
| 默认连接点 | 默认连接点 | 部件自身提供的默认绑定 |
| 规则 | 规则 | «当此事件发生时——执行步骤，仅当……」 |
| 执行轮次 | 执行轮次 | 一个事件及其触发的所有规则 |
| 模板 | 模板 | 标记文件；智能组件的模板可以有多个 |
| 布局 | 布局 | 组合组件模板：其部件位置在哪里 |
| 清单 | 描述 | 智能组件的可读契约，文件 `component.json` |
| 示例 | 示例 | 命名的设置集合及其预期结果 |
| 派生键 | — | 由其他键计算得出的键，没有写入方。 |
| 实例作用域 | — | 启动一个实例后运行的所有内容；随实例一同结束 |
| 契约指纹 | — | 组件接口的哈希值；加载时进行比对 |
| 软件包 | — | 一起通过同一插件发布的智能组件 |

## 接口的四个部分

| 构成部件 | 方向 | 含义 | 元素上的表现形式是怎样的？ |
|:---|:---|:---|:---|
| `settings`：设置 | 输入 | 值，外部数据 | 属性和特性 |
| `values`：值 | 输出 | 智能组件持有并展示部件 | 只读属性和事件 `change` |
| `events`：事件 | 输出 | 他报告的时刻 | DOM事件；在清单中事件以动词形式命名 |
| `actions`：操作 | 输入 | 他按要求在做什么 | 生成的方法；在组合组件中通过规则调用它们 |

切换器示例 `sf-switch`:

| 构成部件 | 它有哪些部件？ |
|:---|:---|
| 设置 | `size`, `label`, `description`, `help`, `disabled`, `name`, `value` |
| 值 | `checked`; `effective-checked`：人所见的视图，考虑继承关系 |
| 事件 | `change` |
| 动作 | 没有；`checked` 作为设置写在外部 |
| 家族，名称，键位，变量 | `family: switch`; 来自 `label` 或 `aria-label` 的名称；`Space` 切换 `checked`；`--sf-switch-checked-background-color` |

- 类型为 `list` 或 `object` 的设置只能通过 JavaScript 属性传入。其余设置可通过 HTML 属性传入，并提供对应的 camelCase 形式的 JavaScript 属性。
- 用户可以更改的值（`checked`、`value`）也可以由外部通过同名设置写入。接口只需在 `values` 中声明一次。
- **事件用动词声明**，例如 `open`、`saved`、`change`。构建过程据此生成 DOM 事件名 `<标签>-<动词>`，详见[在页面中使用组件](/zh-hans/guide/smart-components/page/#事件名称)。
- 组合组件（`"kind": "assembly"`）还会在接口中加入 `keys`、`roles`、`layouts` 和 `rules`，详见[组合组件](/zh-hans/guide/smart-components/assemblies/)。

## 基础接口

每个元素都继承基础接口。该接口只在标准中声明一次，无需在各个清单中重复：

| 构成部件 | 名称 |
|:---|:---|
| 设置 | `template`：用什么模板绘制，`root-class`，`root-style` |
| 动作 | `focus`, `blur`, `connect-port {port}` (别名 `setHostPort`) |
| 值 | `shown` 表示元素在已打开的容器内可见；`started` 表示组合组件已经启动该元素。 |
| 事件 | `sf-props-change`, `sf-updated`, `sf-after-render`, `sf-component-error` |

渲染阶段事件由基类统一提供。组件不会再定义 `modal:ready` 或 `modal:update` 等重复事件。组件的成员名也不得与基类成员重名，以免生成的动作与基类发生冲突。

## 类型

| 类型 | 它存储什么 |
|:---|:---|
| `string` | 行 |
| `enum` | `values`的一个 |
| `boolean` | 是或否 |
| `number` | 数量；可声明 `"integer": true`, `min`, `max`, `step` |
| `list` | 列表；可命名记录字段：`"of": {"<字段>": "<类型>"}` |
| `object` | 对象 |
| `state` | 七种数据状态之一，详见[服务器数据](/zh-hans/guide/smart-components/data/)。 |
| `id` | 字符串或整数；比较时按字符串比较，返回时保留原始类型。 |
| `icon` | 图标名称；根据图标字体进行验证 |
| `date` | ISO 8601 日期字符串 |

两个标志适用于任何类型：

- `"optional": true` 表示没有值，是独立的**未设置**状态。它既不等于空字符串，也不等于 `false`。布尔 HTML 属性有三种形式：省略属性、存在属性，以及显式写为 `"false"`。
- `"nullable": true`：`null` 可接受：「无数值」，「无边界」。

事件携带的字段和动作参数也可以使用 `enum`，并通过 `values` 列出取值。

## 默认值、当前值和显示值

当值由用户更改时，有两个状态：

- **默认**：属性；其返回重置表单；
- **当前**：属性。

清单声明 `"default-from": "<属性>"`。除非指定 `"reflect": true`，HTML 属性不会反映当前值。

未指定可选值时，用户看到的内容可能与存储值不同。此时组件应声明第二个值 `effective-<名称>`，表示实际显示的内容。例如，开关尚无自身值时，`effective-checked` 表示继承而来的开关位置。

## 受控值

值可以声明为 `"controlled": true`。此时用户的操作仅表示请求：组件发出 `change`，携带期望值，等待外部将该值写回设置后才更新显示。表格排序就是一例：用户点击列标题，由宿主更改排序。

## 动作及其结果

- `with` 的参数按声明顺序放在**同一个对象**中传入，也可以按位置传参。
- 动作返回**执行结果** `applied` 或 `refused {reason}`。如果动作需要等待宿主，就返回宿主的结果：`applied`、`conflict`、`refused` 或 `unavailable`。生成的方法直接返回结果，公开接口不提供链式调用。
- 动作可以声明 `"emits": "<事件>"`。这表示它是某项用户请求的编程接口，只发出一次相应事件。
- 公开接口不提供读取方法。页面需要读取的信息应作为值公开；`getModalRoot`、`getSlotHtml` 和 `getInputElement` 等方法不属于公开接口。
- 如果值可以通过设置写入，就不单独声明 `set-<名称>` 动作。如果规则需要该动作，由组件构建过程生成。
- **`cancelled` 结果。** 处于等待中的动作也可能返回 `cancelled`，例如用户停止了操作、新的执行取代了旧的执行，或实例已从页面中移除。这属于用户或页面触发的取消，不是故障，因此不会执行备选分支。
- 动作可以通过 `concurrency`、`timeout` 和 `retry` 声明重叠调用的处理方式。这些字段与规则使用的字段相同，详见[规则](/zh-hans/guide/smart-components/rules/#并发执行)。

```json
"actions": {"refresh": {"concurrency": "latest", "timeout": 10000, "retry": {"times": 2, "delay": 500}}}
```

```js
const outcome = await document.querySelector('#orders').refresh();
if (outcome.answer !== 'applied') {
  console.warn(outcome.reason);
}
```

## 副作用

组件在 `side-effects` 字段中声明其在自身边界外对页面产生的所有影响。例如，`"side-effects": ["locks-page", "portal"]`：

| 效果 | 也就是说 |
|:---|:---|
| `locks-page` | 阻止页面滚动 |
| `portal` | 将其渲染移至 `body` 末尾 |
| `network` | 它连接到网络 |

如果组件具有未声明的副作用，就无法通过检查。未声明 `network` 的组件不能自行发出网络请求；内容由数据源部件或宿主端口提供。

## 接口版本

`version` 是必填字段，使用语义化版本号描述组件接口，而非整个 SIMAI Framework 发行包。标签名中不包含版本号。

| 界面变更 | 版本 |
|:---|:---|
| 移除或更改设置、值、事件、事件携带的字段、动作或参数；重命名也属于这一类。 | 最高位数字 |
| 成员已添加 | 平均数值 |
| 词语、示例、默认值 | 界面打印中不包含 |

构建过程会自动计算接口指纹并与上一发行版本比较，详见[组件目录与清单](/zh-hans/guide/smart-components/folder/#契约指纹)。

## 另请参阅

- [在页面中使用组件](/zh-hans/guide/smart-components/page/)介绍如何在 HTML 和 JavaScript 中使用接口。
- [组件目录与清单](/zh-hans/guide/smart-components/folder/)介绍接口声明的位置。
- [与旧模型对照](/zh-hans/guide/smart-components/comparison/)列出旧组件属性和方法在现行模型中的对应项。
