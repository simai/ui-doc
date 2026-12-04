---
title: "头像组合"
description: "展示预设的头像组合：带来源链接的用户、头像组、附说明的头像和个人资料头像。"
---

# 头像组合

:badge[sf-avatar-group]{variant=outline scheme=on-surface size=1/2} :badge[1.5.3]{variant=outline scheme=on-surface size=1/2}

头像组合有四种常见形式：带来源的用户、显示剩余人数的头像组、带两行说明的头像以及个人资料头像。单头像、带说明的头像和卡片请使用[头像](/zh-hans/smart/content/avatar/)，它支持屏幕阅读器名称和完整的尺寸档位。

也可使用 CSS 类实现[头像](/zh-hans/components/content/avatars/)、头像组、说明文字和卡片，静态标记无需 JavaScript。

## 示例

:::example {id="smart-components/avatars/overview" label="用户与来源"}
:::

## 标记

通过 `template` 选择组合，其余属性由模板决定：

```html
<sf-avatar-group template="user" name="安娜·别洛娃" source="simai.ru"></sf-avatar-group>
```

- `user`：用 `image-url` 指定图片、`name` 指定姓名、`source` 指定带链接图标的来源。
- `group`：由 `avatars` 提供头像列表，`avatars-more` 指示额外人数。
- `label`：由 `avatar-url` 提供图片，`label-text` 和 `label-second-text` 提供两行说明。
- `profile`：带认证标记的个人资料头像。
- `default`：由 `image-url` 提供单个头像，`active` 添加在线圆点，`check` 添加认证标记。

这些模板采用与 `<sf-avatar>` 相同的样式和尺寸。若只需显示一个头像，可以直接使用 `<sf-avatar>`。

## 行为

### 用一个属性传递数据

可逐项设置属性，也可传入 JSON。`fields` 接受同名字段的 camelCase 或 snake_case 写法（如 `imageUrl`、`label_text`、`avatars`），`property` 接受尺寸字段（`roundSize`、`labelSize`、`profileSize`）。显式属性优先于 JSON 字段。可选尺寸为 `1/4`、`1/3`、`1/2`、`2` 和 `3`。

```html
<sf-avatar-group template="group"
  avatars='[{"imageUrl": "/team/anna.jpg", "name": "林安"}, {"imageUrl": "/team/ivan.jpg", "name": "陈远"}]'
  avatars-more="5"></sf-avatar-group>
```

## 无障碍

- 所有模板中的图片都用于装饰（`alt=""`）。人物姓名通过可见文字传达：`user` 模板用 `name`，`label` 模板用 `label-text`。
- 每位成员的头像以图像呈现，无障碍名称取自姓名或姓名首字母。如果需要打开个人资料，请提供能标明成员身份的链接。
- 头像组的无障碍名称包含成员总数。如果 `avatars` 超过四项，点击“+N”按钮会在 `sf-popover` 中打开传入的成员列表。如果只通过 `avatars-more` 提供额外人数，“+N”仅显示为文本。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `fields` | 字符串 | 空 | — | 以 JSON 字符串传递下列属性同样支持的字段：imageUrl、avatarUrl、avatarSize、active、check、name、source、labelText、labelSecondText、avatars、avatarsMore。显式属性的优先级更高。 |
| `property` | 字符串 | 空 | — | 用 JSON 字符串传递尺寸，等同于设置 `round-size`、`label-size` 和 `profile-size`。 |
| `image-url` | 字符串 | 空 | — | default、user 和 profile 模板的图片。 |
| `avatar-url` | 字符串 | 空 | — | label 模板的图片。 |
| `avatar-size` | 字符串 | 空 | — | default 和 user 模板的头像尺寸档位（1/4 至 3）。旧值 tiny、small、big 和 extra_big 仍可读取。 |
| `check` | 是/否 | 否 | — | 在默认模板的头像上显示认证标记。 |
| `name` | 字符串 | 空 | — | user 模板中的人物姓名。 |
| `source` | 字符串 | 空 | — | user 模板中姓名下方的一行文字，带有链接图标，用于标识来源。 |
| `label-text` | 字符串 | 空 | — | label 模板的标题。 |
| `label-second-text` | 字符串 | 空 | — | label 模板中标题下方的一行文字。 |
| `avatars-more` | 字符串 | 空 | — | 头像列表之外的额外人数。该数字计入“+N”和头像组的无障碍名称“参与者：N”。没有可展开列表时，“+N”只是文本。也可传入简短文字并原样显示。 |
| `round-size` | 字符串 | 空 | — | `group` 模板的头像尺寸档位，也可在默认模板中指定。尺寸不超过 `1` 时重叠 4 px，尺寸为 `2` 和 `3` 时重叠 8 px。头像之间的间隙使用在线圆点的外环宽度；从 `1/2` 起为 2 px（C132）。 |
| `label-size` | 字符串 | 空 | — | label 模板的头像尺寸档位。 |
| `profile-size` | 字符串 | 空 | — | profile 模板的头像尺寸为 2 或 3，旧值 small 和 big 仍可读取。 |
| `active` | 是/否 | 否 | — | 在默认模板的头像上显示在线圆点。如果同时设置了 check，则认证标记优先。 |
| `avatars` | 列表 | `[]` | — | 头像组的成员（C152 (6)）。每位成员可设置图片（优先于首字母）、首字母（`text`）、姓名、在线状态（`online` 或 `away`）以及命名色相。姓名提供头像的无障碍名称，用于生成首字母和色相，也显示在提示中。最多显示四个头像。超过四人时，第五个位置显示“+N”按钮，点击可查看完整列表。此属性也接受 JSON 字符串。 |

#### 所有组件的通用属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

没有公开方法。

### 事件

没有组件专属事件。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-avatar-group>`，契约 `smart.avatar-group`，版本 `1.5.3` |
| 发行版本 | Framework 版本 `ui-da57c86bfa12` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已编写文档并通过专门的场景检查，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 没有占位元素。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 作为一个组呈现，组件自行设置无障碍名称。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/avatar-group` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-avatar-group` |

## 另请参阅

- [头像](/zh-hans/smart/content/avatar/)：具有姓名、状态与说明的单个头像。
- [头像的 CSS 类](/zh-hans/components/content/avatars/)：使用 CSS 类绘制头像。
