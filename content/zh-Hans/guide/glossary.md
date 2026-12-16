---
title: "术语表"
description: "SIMAI Framework 指南中的术语、英文名称、代码标识与详细说明。"
---

# 术语表

下表列出指南中使用的术语、英文名称或代码标识，并链接到相应章节。Core、Loader、Recipe 等通常直接使用的英文名称和代码标识列在表末。

| 术语 | 英文名称／代码标识 | 定义 | 相关章节 |
|:---|:---|:---|:---|
| 响应式尺寸等级 | `--sf-space-1`, `--sf-text--size-1` | 同一个尺寸等级分别为移动模式和桌面模式提供一个值。 | [响应式尺寸](/zh-hans/guide/size-and-type/adaptive-sizing/) |
| 内容块 | block | 针对某种用途设计的布局示例。项目可以将它保存为 Recipe 模板并重复使用。内容块没有独立的模式，也不构成新的框架类型或层级。 | [布局与内容块](/zh-hans/guide/introduction/levels/#布局与内容块)、[区块](/zh-hans/guide/layouts/building/block/) |
| 浏览器探测 | browser probe | 在真实浏览器中打开页面，测量实际渲染结果的检查。 | [浏览器探测](/zh-hans/guide/standards/framework-checks/#浏览器测试) |
| 标准版本 | `version` | 标准某一版的完整版本号，格式为 `<主版本>.<次版本>.<修订号>`，与标准标识 `id` 分开记录。 | [标准封装格式](/zh-hans/guide/standards/what-is/#标准封装文件)、[命名与版本](/zh-hans/guide/standards/map/#名称与版本) |
| 格式版本 | `schema_version` | 表示数据格式主版本的整数。新增兼容字段时，格式版本保持不变。 | [命名与版本](/zh-hans/guide/standards/map/#名称与版本) |
| 垂直尺寸约定 | `simai.vertical-sizing` | 以机器可读的形式规定字号、行高、控件高度和间距。 | [垂直尺寸约定](/zh-hans/guide/size-and-type/adaptive-sizing/#垂直尺寸约定) |
| 发行版本 | release | 经过验证的一次构建。项目以整个构建为单位锁定所使用的框架版本。 | [发布版本](/zh-hans/guide/introduction/structure/#发布版本)、[发行版本与发行记录](/zh-hans/guide/connection/delivery/#发行版本与发行记录) |
| 悬浮层级 | elevation, `--sf-surface-popup` + `--sf-shadow-overlay` 等组合 | 用一组表面色和阴影表示元素相对于页面的高度，例如微微凸起的表面、弹出层或窗口。 | [表面与阴影](/zh-hans/guide/colour/elevation/)、[悬浮层级](/zh-hans/guide/size-and-type/borders-and-radii/#悬浮层级) |
| 维护方检查 | owner gate | 框架变更必须通过的各层检查，核心检查由 `npm test` 运行。 | [维护方检查](/zh-hans/guide/standards/framework-checks/#所有者的发布检查) |
| 文档检查 | docs gate | 公共契约一旦变更，相应文档必须在同一次交付中更新。 | [文档检查](/zh-hans/guide/standards/framework-checks/#文档发布检查) |
| 控件边框 | `--sf-outline` | 用于标识用户需要找到的控件的边框颜色角色，保持 3∶1 的对比度。 | [边框](/zh-hans/guide/colour/colour-roles/#边框)、[边框](/zh-hans/guide/size-and-type/borders-and-radii/#边框) |
| 区域边框 | `--sf-outline-variant` | 用于区域边界和内部分隔线的低对比度颜色角色。 | [边框](/zh-hans/guide/colour/colour-roles/#边框)、[边框](/zh-hans/guide/size-and-type/borders-and-radii/#边框) |
| 设计令牌 | design token, `--sf-*` | 用一个有名称的 CSS 变量记录一项设计决策。 | [设计令牌](/zh-hans/guide/colour/design-tokens/) |
| 动态复合组件 | `simai.dynamic-composite-component` | 通过意图与应用交互、使用应用数据的复合组件。 | [服务器数据](/zh-hans/guide/smart-components/data/)、[动态复合组件（`simai.dynamic-composite-component`）](/zh-hans/guide/standards/map/#动态复合组件-simai-dynamic-composite-component) |
| 布局文档 | Document, `simai.composition.document` | 已通过验证的页面节点树，其中的变体已经选定，所需数据也已填入。 | [Recipe、Document 与 HTML](/zh-hans/guide/layouts/introduction/recipe-document-html/) |
| 变更生命周期 | `simai.change-lifecycle` | 公开名称退出使用的流程：先保留一段兼容期，再按计划移除。 | [变更生命周期](/zh-hans/guide/connection/change-lifecycle/)、[变更生命周期（`simai.change-lifecycle`）](/zh-hans/guide/standards/map/#变更生命周期-simai-change-lifecycle) |
| 变更日志 | `contracts/changes/journal.json` | 以机器可读的形式列出需要使用方采取行动的变更。 | [变更日志](/zh-hans/guide/connection/change-lifecycle/#变更日志) |
| 发行记录 | release lock, `ui-<revision>.lock.json` | 机器可读的发行文件，记录源码修订版本、源码来源、构建器和校验和。 | [发行版本与发行记录](/zh-hans/guide/connection/delivery/#发行版本与发行记录) |
| 发行版本标识 | release ID, `ui-<revision>` | 根据构建提交哈希的前 12 个字符生成的发行版本名称。 | [发布版本](/zh-hans/guide/introduction/structure/#发布版本)、[发行版本与发行记录](/zh-hans/guide/connection/delivery/#发行版本与发行记录) |
| 格式名称 | `schema` | 数据格式的不带版本号的名称，形式为 `simai.<名称>`。 | [命名与版本](/zh-hans/guide/standards/map/#名称与版本) |
| 级联层 | cascade layer, `@layer sf.*` | 具有预定优先级的具名 CSS 层。 | [级联层](/zh-hans/guide/colour/cascade-layers/) |
| 特效目录 | effects catalog, `simai/ui-effects`, `SF_BOOT_CONFIG.effects` | 一组可直接使用的背景特效，锁定到指定提交。每个文件都按目录索引中记录的 SHA-256 值校验。 | [特效目录](/zh-hans/guide/layouts/building/background-effects/#特效目录) |
| 产品包构建记录 | package receipt | 机器可读的产品包构建记录，包含文件校验和，以及构建和验证该包时所用的框架发行版本。 | [产品组件包](/zh-hans/guide/introduction/structure/#产品组件包)、[版本管理](/zh-hans/guide/connection/versions/) |
| 焦点环 | focus ring, `--sf-focus--*` | 显示键盘焦点的统一轮廓线。使用 CSS `outline` 绘制，线宽为 2 px，与元素相距 1 px，两者均以像素计。 | [焦点](/zh-hans/guide/size-and-type/focus/) |
| 组件 | component, `.sf-*` | 可以反复使用的界面元素，具有稳定的 HTML 结构和预设样式。 | [什么是组件](/zh-hans/guide/components/what-is/#什么是组件) |
| 容器色 | `-container` | 同一颜色角色下较柔和的半透明填充色。 | [颜色角色、前景色与容器色](/zh-hans/guide/colour/colour-roles/#角色-前景角色与容器) |
| 契约测试 | contract test | 根据源码或契约验证某项机制是否符合约定的测试。 | [维护方检查](/zh-hans/guide/standards/framework-checks/#所有者的发布检查) |
| 断点 | breakpoint, `sm:` … `xxl:` | 视口达到该宽度时，相应的响应式工具类开始生效。 | [视口断点](/zh-hans/guide/utilities/conditions/#视口断点) |
| 尺寸阶梯 | size ladder, `size` | 所有组件共用的尺寸等级：`1/3`、`1/2`、`1`、`2` 和 `3`。 | [统一的尺寸阶梯](/zh-hans/guide/size-and-type/size-ladder/)、[所有组件共用的尺寸阶梯](/zh-hans/guide/components/settings/#组件共用的尺寸阶梯) |
| 逻辑侧 | logical side, `inline-start`, `inline-end` | 用行内方向的起点和终点表示两侧，方向随文字书写方向而变化。 | [文本方向](/zh-hans/guide/size-and-type/directions/) |
| 布局 | layout, composition | 以可验证的 JSON 描述页面的结构。 | [什么是布局](/zh-hans/guide/layouts/introduction/what-is-layout/) |
| 智能组件清单 | `smart.manifest.json`, 标准 `simai.smart-component-manifest` | 供程序读取的组件说明，列出属性、事件、状态和就绪程度。 | [组件目录与清单](/zh-hans/guide/smart-components/folder/) |
| 类型清单 | type manifest, `simai.composition.type-manifest` | 布局节点类型的契约，规定其数据、设置、插槽和渲染器。 | [类型清单](/zh-hans/guide/layouts/reference/type-manifest/) |
| 插入点 | insertSlot | Recipe 模板中供调用方传入内容的位置。 | [Recipe 术语](/zh-hans/guide/layouts/building/recipe-templates-and-variants/#recipe-术语) |
| 组件修饰类 | `sf-<component>--<value>` | 用于选择组件变体的 CSS 类。 | [组件结构：根元素、部件、修饰类与状态](/zh-hans/guide/components/what-is/#组件结构-根-部件-修饰类与状态) |
| 意图 | intent | 组件发送给应用的消息，表达用户希望执行的操作。应用决定如何处理。 | [服务器数据](/zh-hans/guide/smart-components/data/)、[工作原理：通过意图修改文档](/zh-hans/guide/layouts/editor/overview/#工作原理-通过意图修改文档) |
| 一致性测试套件 | conformance kit | 针对某一宿主端口版本提供的示例数据、意图和预期响应。 | [一致性测试套件](/zh-hans/guide/standards/ports/#测试套件) |
| 页面区域 | `layout.regions`, `layout.region` | 页面中位置固定、带有无障碍地标的区域。 | [页面区域](/zh-hans/guide/layouts/building/slots/#页面区域) |
| 智能组件共享运行时 | shared Smart runtime, `core/js/smart-base.js` | 每页只加载一次的文件，包含 Lit、智能组件基类和共享模块。Core 在首次遇到智能元素时加载它，各智能组件模块不再重复包含这些内容。 | [Smart 组件的共用基类](/zh-hans/guide/connection/loader/#smart-组件的共用基类) |
| 前景色角色 | `--sf-on-*` | 在对应角色的背景上用于文字和图标的颜色。 | [颜色角色、前景色与容器色](/zh-hans/guide/colour/colour-roles/#角色-前景角色与容器) |
| 延迟依赖 | lazy relation, `{name, lazy: true}` | 在规则中声明的一种依赖关系。Loader 在 `sf-loader-ready` 后利用浏览器空闲时间加载，也可以在收到请求时立即加载。 | [依赖](/zh-hans/guide/connection/loader/#依赖) |
| 组件包 | component package, `SF_BOOT_CONFIG.packages` | 一组带有独立目录和规则文件的智能组件。Loader 根据页面声明加载它们，产品包也采用这种方式。组件包遵循 `simai.component-package` 标准。现行版 1.1.3 沿用自 1.1.0 起锁定的清单模式 2.5.0；历史版本 1.0.0 使用模式 2.2.0。 | [组件包](/zh-hans/guide/connection/loader/#组件包)、[组件包（`simai.component-package`）](/zh-hans/guide/standards/map/#组件包-simai-component-package) |
| 产品包 | product package, `SF_BOOT_CONFIG.packages.<name>` | 某一产品的智能组件集合，也可包含复合组件。组件仓库中的源码锁定到框架源码的特定修订版本，由 `sf-build` 构建，连同构建记录一起随产品分发，采用产品的许可证。例如，Larena 使用 SIMAI Pro 仓库 `simai/ui-pro` 中的 `pro` 包。 | [产品组件包](/zh-hans/guide/introduction/structure/#产品组件包)、[组件包](/zh-hans/guide/connection/loader/#组件包) |
| 调色板 | palette | 同一颜色从近白到近黑的 16 个色调。 | [颜色基础值与调色板](/zh-hans/guide/colour/palettes/) |
| 依赖清单 | `simai.composition.dependencies` | 列出构建这份布局文档时实际用到的全部依赖。 | [依赖清单与缓存](/zh-hans/guide/layouts/content-and-data/snapshots-and-cache/#依赖清单与缓存) |
| 高度设置 | `height` | 决定控件内容上下两侧留出多少空间。 | [高度设置 height](/zh-hans/guide/size-and-type/size-ladder/#高度设置-height) |
| 区域密度 | density, `data-sf-density="compact"` | 作用于一个区域或整个应用的桌面设置。区域中的组件统一缩小一个尺寸等级，高度、内边距、图标和文字一起调整。 | [密度](/zh-hans/guide/size-and-type/density/) |
| 表面色 | surface, `--sf-surface-page`, `--sf-surface-area`, `--sf-surface-card`, `--sf-surface-popup` | 页面、区域、卡片或弹出层等位置使用的中性背景色。 | [表面色](/zh-hans/guide/colour/surfaces/)、[表面及其内容](/zh-hans/guide/colour/colour-roles/#表面及其内容) |
| 宿主端口 | host port, `simai.composite-host-port` | 组件与应用之间显式声明、带版本号的接口。 | [宿主端口](/zh-hans/guide/smart-components/data/#端口)、[端口与测试套件](/zh-hans/guide/standards/ports/) |
| 路由端口 | routing port | 组件在组合布局中与其他组件连接时使用的带类型输入或输出。 | [角色与连接](/zh-hans/guide/smart-components/assemblies/#角色与绑定)、[布局中的复合组件](/zh-hans/guide/layouts/building/composite-smart-component/) |
| 发行包 | distribution, `ui` | 供项目直接引入的框架构建文件，提供压缩版和可读版。产品组件包随对应产品分发。 | [分发与发行版本](/zh-hans/guide/connection/delivery/)、[产品组件包](/zh-hans/guide/introduction/structure/#产品组件包) |
| 交互规则 | `simai.interaction-rules` | 规定智能组件如何加载、与其他组件通信以及渲染内容的标准。 | [组件交互规则](/zh-hans/guide/standards/interaction-rules/) |
| 别名 | alias | 为保持兼容而保留的旧属性名、属性值、类名或事件名。 | [两个阶段](/zh-hans/guide/connection/change-lifecycle/#两个阶段)、[规范名称与兼容性](/zh-hans/guide/components/settings/#标准名称与兼容性) |
| 基础值 | primitive, `--sf-primary-40`, `--sf-a4` | 保存具体数值、不会随主题改变的设计令牌。 | [三个层次：基础值、角色与组件令牌](/zh-hans/guide/colour/design-tokens/#三个层级-基础值-角色与组件令牌)、[基本单位与基础值等级](/zh-hans/guide/size-and-type/scales/#基本单位与基础值等级) |
| 透明度等级 | alpha scale | 分为三个系列的 11 个不透明度等级。 | [透明度](/zh-hans/guide/colour/transparency/) |
| 组件公共变量 | public variable, `--sf-button-radius` | 组件对外提供的样式变量。组件名和属性名之间用一个连字符连接，名称保持稳定，变更必须记入变更日志。 | [组件变量](/zh-hans/guide/components/what-is/#组件变量) |
| 类型注册表 | type registry | 组合节点的类型清单及其渲染器的集合。 | [节点类型](/zh-hans/guide/layouts/introduction/levels/#节点类型) |
| 窗口模式 | windows mode, `data-sf-effect-windows`, `capabilities: ["windows"]` | 在一组卡片后面绘制同一个背景特效，只有作为窗口的卡片能透出该特效。 | [窗口模式](/zh-hans/guide/layouts/building/background-effects/#窗口模式) |
| 特效主题模式 | theme mode, `data-sf-effect-theme` | 用 `auto`、`dark` 或 `light` 指定已挂载的特效使用哪种配色方案。 | [主题模式](/zh-hans/guide/layouts/building/background-effects/#主题模式) |
| 渲染器 | renderer | 将布局文档中某类节点转换成标记的函数。 | [页面生成流程](/zh-hans/guide/layouts/introduction/document-flow/#页面生成流程) |
| 颜色角色 | color role, `--sf-primary`, `--sf-on-surface` | 按用途命名、随主题取值的颜色令牌。 | [颜色角色](/zh-hans/guide/colour/colour-roles/) |
| 分区 | `layout.section` | 页面布局中具有独立语义的一部分。 | [分区](/zh-hans/guide/layouts/building/section/) |
| 布局插槽 | slot | 节点中用于放置子节点的具名位置。允许使用的插槽由类型清单声明。 | [插槽与顺序](/zh-hans/guide/layouts/building/slots/) |
| 智能组件插槽 | `slot="…"` | 自定义元素中接收标签使用方所传内容的具名位置。 | [内容与插槽](/zh-hans/guide/smart-components/slots/) |
| 输入快照 | `simai.composition.inputs` | 在一次构建期间固定不变的设置和内容。 | [输入快照](/zh-hans/guide/layouts/content-and-data/snapshots-and-cache/#输入快照) |
| 复合智能组件 | composite smart component, `kind: "composite"` | 由多个智能组件组成、通过共享逻辑协同工作的智能组件。 | [复合智能组件](/zh-hans/guide/introduction/levels/#复合智能组件)、[组合智能组件](/zh-hans/guide/smart-components/assemblies/) |
| 标准 | standard, Standard Contract | 明确规定系统必须满足的要求，并通过哈希锁定所采用的版本。 | [什么是标准](/zh-hans/guide/standards/what-is/#什么是标准)、[标准契约的格式](/zh-hans/guide/standards/what-is/#标准的格式-standard-contract) |
| 几何尺寸标准 | geometry standard | 规定如何使用统一的尺寸阶梯、间距和对齐轴，并通过实际测量验证这些规则。 | [几何尺寸的标准与验证](/zh-hans/guide/size-and-type/geometry/#几何尺寸的标准与验证) |
| 主题 | theme, `theme-light`, `theme-dark` | 设置 `color-scheme` 的类，决定颜色角色从 `light-dark()` 取浅色值还是深色值。 | [主题](/zh-hans/guide/colour/themes/#主题) |
| 值类型 | value type, `record-ids` | 可通过 `layout.scope` 路由传递的值的类型。类型来自固定集合，每种类型都有自己的模式和验证规则。 | [路由值类型](/zh-hans/guide/layouts/reference/value-types/) |
| 组件令牌 | component token, `--sf-button--background-color` | 组件某一部件使用的内部变量，变体和状态通过它改变外观。项目定制样式时使用组件公共变量。 | [三个层次：基础值、角色与组件令牌](/zh-hans/guide/colour/design-tokens/#三个层级-基础值-角色与组件令牌)、[组件变量](/zh-hans/guide/components/what-is/#组件变量)、[修改设计](/zh-hans/guide/colour/themes/#调整设计) |
| 就绪级别 | readiness | 表示智能组件经过何种程度的验证，从 `inventoried` 到 `accepted`。`host-required` 表示必须有宿主端口才能运行。 | [组件就绪程度](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) |
| 工具类条件 | condition, `md:`, `hover:`, `cq-md:` | 指定工具类在什么情况下生效的前缀。 | [工具类生效条件](/zh-hans/guide/utilities/conditions/) |
| 容器条件 | container condition, `query-container`, `cq-*` | 根据容器宽度决定工具类是否生效，与视口宽度无关。 | [容器宽度](/zh-hans/guide/utilities/conditions/#容器宽度) |
| 工具类 | utility | 只控制一个属性的无前缀 CSS 类，其值取自设计令牌。 | [工具类](/zh-hans/guide/introduction/levels/#工具类)、[什么是工具类](/zh-hans/guide/utilities/what-is/) |
| 背景特效 | background effect, `simai.effect`, `effect.json`, `SF.Effects` | 在页面某一区域中显示的动态背景，由清单和提供 `mount` 的模块组成。特效使用自身支持的配色方案绘制，所在区域采用与绘制结果一致的主题。 | [背景特效](/zh-hans/guide/layouts/building/background-effects/)、[配色方案、颜色和对比度](/zh-hans/guide/layouts/building/background-effects/#配色方案-颜色和对比度) |
| Recipe 片段 | fragment | 可复用的 Recipe 组成部分，不接收参数，也不提供插入点。 | [Recipe 术语](/zh-hans/guide/layouts/building/recipe-templates-and-variants/#recipe-术语) |
| 界面片段 | interface fragment, `simai.interface-fragment` | 放在具名页面区域中的复合组件。其说明声明区域、端口、输入与输出、访问权限、地址键和预算。Recipe 片段属于另一种机制。 | [界面片段](/zh-hans/guide/layouts/building/interface-fragments/)、[界面片段（`simai.interface-fragment`）](/zh-hans/guide/standards/map/#界面片段-simai-interface-fragment) |
| Recipe 模板 | template | 页面或分区的通用结构，可以接收参数和插入内容。 | [Recipe 术语](/zh-hans/guide/layouts/building/recipe-templates-and-variants/#recipe-术语) |
| 智能组件模板 | template, `templateContext()` | 接收允许传入的值并返回 Lit 标记的函数。 | [标记与模板](/zh-hans/guide/smart-components/markup/) |
| 参考宿主 | reference host | 组件测试中用来运行一致性测试套件的宿主实现。 | [参考宿主](/zh-hans/guide/standards/ports/#参考宿主) |
| 界面语言 | `lang`, `page-language.js` | 规定组件如何为自身生成的界面文字选择语言。 | [界面语言](/zh-hans/guide/size-and-type/language/) |
| Core | `distr/core` | 框架核心，包含样式、设计令牌、主题、Loader 和智能组件基础运行时。 | [设计令牌与 Core](/zh-hans/guide/introduction/levels/#设计令牌与-core)、[源码与发行包](/zh-hans/guide/introduction/structure/#源码与发行包) |
| Loader | `SF.Loader` | Core 中的加载模块，根据标记中出现的类名和标签加载相应模块。 | [Loader](/zh-hans/guide/introduction/structure/#loader)、[Loader 的工作原理](/zh-hans/guide/connection/loader/) |
| Recipe | `simai.composition.recipe`, 标准 `simai.composition-recipe` | 页面的构建规则，包括模板、变体选择和输入。 | [为什么需要三种表示](/zh-hans/guide/layouts/introduction/recipe-document-html/#为什么需要三种表示)、[模板、插入点与变体](/zh-hans/guide/layouts/building/recipe-templates-and-variants/)、[Recipe（`simai.composition-recipe`）](/zh-hans/guide/standards/map/#recipe-simai-composition-recipe) |
| 智能组件 | smart component, `<sf-*>` | 以自定义标签表示的元素，具有自身的行为、状态和事件。 | [智能组件](/zh-hans/guide/introduction/levels/#智能组件)、[智能组件](/zh-hans/guide/smart-components/) |
| `change` | 事件 | 所有控件统一使用的事件，表示值的更改已经确认。 | [自动替换条目](/zh-hans/guide/connection/updating/#自动替换条目)、[`change` 事件](/zh-hans/guide/smart-components/page/#change-事件) |
| `SF.deprecations` | — | 记录智能组件在当前页面读取过的旧名称的列表。 | [查看运行页面中的弃用项](/zh-hans/guide/connection/change-lifecycle/#查看运行页面中的弃用项)、[旧名称的别名](/zh-hans/guide/smart-components/names/#旧名称的别名) |
| `sf-upgrade` | `scripts/sf-upgrade.mjs` | 根据变更日志更新项目的工具。 | [sf-upgrade 工具](/zh-hans/guide/connection/updating/#sf-upgrade-工具) |
| `sf-build` | `ui-builder/bin/sf-build.js`, `libs/api.js` | 构建框架和组件包的工具。它执行两次构建并校验产物逐字节一致，生成组件包构建记录，支持用 `--out` 指定输出目录。 | [构建组件包：sf-build](/zh-hans/guide/introduction/structure/#构建组件包-sf-build) |
