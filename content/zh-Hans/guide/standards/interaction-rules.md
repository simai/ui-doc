---
title: "组件交互规则"
description: "`simai.interaction-rules` 标准规定智能组件如何加载、与其他组件通信以及渲染，使新增组件可以沿用同一套约定。"
---

# 组件交互规则

**交互规则**标准（`simai.interaction-rules`）规定简单或复合智能组件如何加载、与其他组件通信以及渲染。规则同时适用于纵向关系（复合组件及其子部件）和横向关系（页面上并列的组件）。新组件因此可以沿用共同约定：一次用户操作触发一次渲染，所有组件的加载体验一致，一个组件故障不会导致其他组件失效。

此标准不继承其他标准，适用于 Framework 及组件包中的普通组件和复合组件。产品页面（如管理页面）在此基础上遵循产品自身的标准。

## 操作与渲染

| 要求 | 级别 | 要点 |
| :--- | :--- | :--- |
| `one-action-one-render` | 必须 | 每次用户操作最多向宿主发出一个意图，并对受影响的部分渲染一次。此后只呈现请求实际经历的状态：先加载，再显示响应。渲染后测量时直接写入样式，不再请求渲染。 |
| `updates-coalesce` | 必须 | 组件将更新合并到一帧中。同一任务内的多次属性变更仅触发一次渲染。 |
| `stale-answers-dropped` | 必须 | 依据请求序号或所属轮次丢弃已被后续请求取代的响应，只渲染最新请求的结果。 |

组件如何调度渲染见[组件模型](/zh-hans/guide/smart-components/model/)；关于只接受最新响应的规则，见[骨架屏](/zh-hans/guide/smart-components/first-paint/#骨架屏)。

## 状态

| 要求 | 级别 | 要点 |
| :--- | :--- | :--- |
| `five-states` | 必须 | 组件的每个请求有五种状态：加载中、有数据、空、无访问权限和错误。各组件和端口统一使用这五种状态。 |
| `loading-is-a-skeleton` | 必须 | 加载时显示与最终组件形状相同的骨架屏，而非文本或空响应。组件从加载状态开始，第一帧就应显示骨架屏。 |
| `empty-states-by-one-component` | 必须 | 使用 `sf-empty-state` 显示空、无访问权限和错误状态。在列表或菜单中显示为一行，在页面上显示为独立区块。发生错误时提供重试。 |
| `pending-not-unavailable` | 必须 | 宿主尚未准备好时，让请求保持等待。不能用 `unavailable` 表示“还没准备好”：`unavailable` 表示操作失败，用户会看到错误。 |
| `no-flash-of-wrong-state` | 必须 | 组件只显示真实状态。在首次响应之前不显示“空”，在确定记录之前不显示“不可用”，在样式加载之前不显示无样式的内容。 |

关于状态、加载代码前的骨架屏和空状态，参见[服务器数据](/zh-hans/guide/smart-components/data/)；关于等待宿主，参见[服务器数据](/zh-hans/guide/smart-components/data/)。

## 组件之间的联系

| 要求 | 级别 | 要点 |
| :--- | :--- | :--- |
| `vertical-props-events-port` | 必须 | 复合组件通过属性和 HTML 特性向子部件传递数据，并监听它们的事件。子部件不访问父组件或相邻部件。只有最外层的复合组件通过声明的端口与宿主通信。 |
| `horizontal-through-routes` | 必须 | 并列组件只通过已声明的组合端口和路由通信（`simai.interface-fragment`），不在 DOM 中查找彼此。 |
| `page-state-through-preferences` | 必须 | 影响多个组件的用户视图偏好通过 `SF.Preferences` 传递；其他状态不得通过全局对象共享。 |

关于纵向通信，参见[组件组装](/zh-hans/guide/smart-components/assemblies/)和[服务器数据](/zh-hans/guide/smart-components/data/)；关于横向通信，参见[角色与连接](/zh-hans/guide/smart-components/assemblies/#角色与绑定)和[界面片段](/zh-hans/guide/layouts/building/interface-fragments/)；关于视图偏好，参见[个性化视图](/zh-hans/guide/smart-components/view-preferences/)。

## 标记、资源与几何尺寸

| 要求 | 级别 | 要点 |
| :--- | :--- | :--- |
| `repeats-are-light-markup` | 必须 | 大量重复的内容（单元格、列表行、单元格内的标签）使用带 Framework 组件类的标记渲染，不为每个值创建智能元素。智能元素用于可交互或具有自身状态的内容。 |
| `assets-asked-together` | 必须 | 一次性集中请求页面所需的样式和脚本。组件不应在渲染期间逐个发现依赖部件，也不应重复请求页面上已有的资源。 |
| `stable-geometry` | 必须 | 指针下的内容不得发生位移。面板宽度不因内容改变，列表在加载期间保持行高，骨架屏与加载完成后元素的外框尺寸相差不超过尺寸阶梯的一级。 |
| `motion-respects-the-person` | 必须 | 当 `prefers-reduced-motion` 生效时，停止动画和脉动：骨架屏保持静止，跳过过渡。 |

关于普通组件与智能组件，参见[组件及其智能版本](/zh-hans/guide/components/smart-twin/)；关于集中加载，参见[Loader 的工作方式](/zh-hans/guide/connection/loader/)；关于几何尺寸，参见[几何规范与验证](/zh-hans/guide/size-and-type/geometry/)；关于动效，参见[动效](/zh-hans/guide/size-and-type/motion/)。

## 故障与检查

| 要求 | 级别 | 要点 |
| :--- | :--- | :--- |
| `failure-is-contained` | 必须 | 组件在渲染时失败，会发出 `sf-component-error` 事件。其边界显示带重试操作的错误状态，其余页面继续工作。 |
| `work-runs-without-a-frame` | 必须 | 即使没有动画帧（例如 iframe 位于视口外或标签页被隐藏），组件或 Loader 调度的工作也必须执行，由短时备用定时器触发。 |
| `enforced-by-checks` | 必须 | 每条规则都有构建检查，包括每次操作触发的渲染次数、五种状态、是否通过 DOM 访问其他组件、骨架屏几何尺寸、每个单元格的元素数和减弱动态效果。组件违反规则即无法通过检查。 |

故障处理见[错误处理](/zh-hans/guide/smart-components/quality/#出错时的行为)和[片段边界](/zh-hans/guide/layouts/building/interface-fragments/#片段边界)；用于测量这些行为的浏览器测试见[浏览器测试](/zh-hans/guide/standards/framework-checks/#浏览器测试)。

符合性由作者逐条说明；能够测量的行为则由 Framework 的浏览器测试验证，包括每次操作的渲染次数、初始无样式帧、单个表格行的开销，以及面板宽度是否保持不变。

## 另请参阅

- [标准一览](/zh-hans/guide/standards/map/)说明该标准在整个体系中的位置。
- [服务器数据](/zh-hans/guide/smart-components/data/)介绍请求状态、骨架屏和空状态。
- [组件组装](/zh-hans/guide/smart-components/assemblies/)介绍纵向及横向连接。
- [质量](/zh-hans/guide/smart-components/quality/)介绍智能组件的故障处理与检查。
