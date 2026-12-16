---
title: "表单对话框"
description: "在当前页面上的对话框中填写两三个字段并保存，直接在字段旁显示错误；关闭前询问是否放弃未保存的更改。"
---

# 表单对话框

通过简短的表单对话框，用户无需离开列表即可填写两三个字段并保存。错误显示在相应字段旁边。保存时，对话框等待服务器响应。如果误按 Escape，对话框会先询问是否放弃输入。

## 示例

点击“新建页面”，然后直接点击“创建页面”。“名称”字段会显示错误并获得焦点。如果在“地址”中输入包含空格的地址，就会出现第二个错误，字段上方会显示带链接的摘要。开始输入后按 Escape，对话框会询问是否放弃更改并关闭。打开“模拟服务器错误”可以查看保存失败时的状态。

:::example {id="recipes/dialog-form/overview" label="新建页面" preview=sandbox log="sf-modal-open sf-modal-close sf-modal-closed" log_console=true log_open=false}
:::

## 适用场景

| 场景 | 做法 |
|:---|:---|
| 在列表上创建或重命名记录，需要填写一至五个字段 | 使用本方案 |
| 超过五个字段，或需要选项卡、分区 | 使用[设置表单](/zh-hans/recipes/edit/settings-form/)那样的独立表单页面，或使用侧边[抽屉](/zh-hans/smart/overlays/drawer/) |
| 无需字段，只需回答是或否 | 使用询问对话框或[确认](/zh-hans/smart/actions/confirm/) |
| 修改列表行中的单个值 | 在[列表](/zh-hans/smart/content/list/)中直接行内编辑，无需对话框 |

## 状态

为方便比较，下面把各个状态的对话框并列放在页面中。实际产品是在页面上方的同一个对话框中切换状态。

:::example {id="recipes/dialog-form/states" label="对话框状态" preview=sandbox}
:::

对话框最多容纳五个字段。更多字段请使用独立页面。

## 手机端

将示例切换到手机宽度。底部两个操作按钮各占一半宽度，主按钮在前。只有一个字段的对话框悬浮于页面上方，四个字段的对话框则占满屏幕。

:::example {id="recipes/dialog-form/phone" label="手机上的对话框" preview=sandbox}
:::

## 信息密度

后台使用紧凑的对话框：宽度缩小一级，字段和按钮变矮，底部按钮间距也更小。整个应用只需统一设置一次密度。

:::example {id="recipes/dialog-form/density" label="标准密度与紧凑密度" preview=sandbox}
:::

## 文案

- 标题说明动作和对象，例如“新建页面”“重命名栏目”。
- 主按钮写明具体动作，例如“创建页面”或“保存”，避免笼统的“确定”。
- 在字段下方说明如何修正，例如“请输入页面名称”“仅可使用拉丁字母、数字和连字符”。
- 在摘要中给出数量，例如“请修正两个字段”，并提供指向对应字段的链接。
- 服务器出错时，告诉用户输入仍然保留，例如“服务器未响应。输入的内容仍在对话框中，请再次点击‘创建页面’。”
- 关闭时询问“放弃更改并关闭？”，提供“不保存”和“继续编辑”。
- 对话框无需额外显示“有未保存的更改”，关闭前的确认已能保护输入。

## 组成

| 部分 | 组件 | 设置 |
|:---|:---|:---|
| 对话框 | [模态对话框](/zh-hans/smart/overlays/modal/) | `heading` 描述操作，设置 `initial-focus="first"` 和 `close-on-overlay="false"`；点击遮罩不会关闭表单 |
| 错误摘要 | [提示消息](/zh-hans/smart/feedback/alert/) | 设置 `status="error"`，包含指向字段的链接。外层容器设置 `tabindex="-1"` 并接收焦点。两处及以上错误时显示 |
| 字段 | [文本输入框](/zh-hans/smart/forms/inputs/)、[下拉列表](/zh-hans/smart/navigation/dropdown/)、[复选框](/zh-hans/smart/forms/checkbox/) | 单列排列，标签位于字段上方。必填字段设置 `required` 和 `error-message` |
| 操作 | [按钮](/zh-hans/smart/actions/buttons/) | 主按钮在前，使用 `native-type="submit"` 和 `form`。“取消”在最后，使用 `appearance="ghost"` 和 `scheme="on-surface"`。间距为 `gap-1/3` |
| 保存 | [按钮](/zh-hans/smart/actions/buttons/) | 主按钮设置 `loading`，字段设置 `readonly`，禁用“取消”并阻止对话框关闭 |
| 放弃更改并关闭？ | [模态对话框](/zh-hans/smart/overlays/modal/) | 如有更改，在 `sf-modal-close` 上调用 `preventDefault()` 并打开第二个 `size="question"` 对话框。“不保存”在前，使用 `status="danger"`；低强调的“继续编辑”获得焦点 |

## 无障碍

键盘导航顺序如下。

1. 用 Tab 移到“新建页面”，按 Enter 打开对话框。“名称”字段获得焦点，焦点保持在对话框内。
2. 按 Tab 依次经过字段、“创建页面”、“取消”和关闭按钮。
3. 在单行字段中按 Enter 可提交表单。一处错误时焦点移到字段；两处及以上时移到摘要，可通过其中的链接进入对应字段。
4. 没有更改时，Escape 直接关闭对话框。有更改时，会先询问是否放弃，并将焦点放在“继续编辑”上。对话框关闭后，焦点返回打开它的按钮。

| 元素 | 屏幕阅读器播报 | 来源 |
|:---|:---|:---|
| 对话框 | “新建页面，对话框” | `heading` |
| 关闭按钮 | “关闭” | 对话框，根据页面语言显示 |
| 有错误的字段 | “名称，必填，值无效，请输入页面名称” | `required`、`invalid`、`error-message` |
| 保存 | “创建页面，忙碌” | `loading` |
| 结果 | “页面‘庭院水泵’已创建” | 页面上带 `role="status"` 的状态行 |

## 使用建议

:::example {id="recipes/dialog-form/do-dont" label="使用建议" preview=sandbox}
:::

- **允许用户点击主按钮进行校验。** 即使有错误，点击后也要说明问题并定位到字段。禁用按钮会让用户不知道下一步该做什么。
- **点击遮罩时保留表单。** 避免用户在对话框外误点而丢失输入。
- **在字段旁显示错误。** 只有两处及以上错误时才在上方显示摘要，并为每项提供字段链接。

## 供 AI 复制的示例

```html
<!-- SIMAI Framework 方案“表单对话框”，版本 ui-1ed6b6c9a040。
使用规则：
1. 使用 sf-modal，heading 说明操作，设置 initial-focus="first" 和 close-on-overlay="false"。最多五个字段，单列排列，标签位于上方。
2. 表单使用 <form slot="content" novalidate>，底部主按钮使用 sf-button native-type="submit" form="<表单 ID>"。在单行字段中按 Enter 也可提交。
3. 底部先放主按钮，最后放“取消”（appearance="ghost" scheme="on-surface"），间距 gap-1/3。单独的记录操作（如“删除商品”）放在另一端。
4. 错误字段设置 invalid 和 error-message。一处错误时聚焦字段，两处及以上时在字段上方显示带链接的 sf-alert status="error"，聚焦 tabindex="-1" 的外层容器。保持主按钮可点击。
5. 保存期间给主按钮设置 loading，字段设为 readonly，“取消”设为 disabled，阻止 sf-modal-close。服务器失败时，在对话框内显示 sf-alert status="error" 并保留输入。
6. 有更改时给对话框设置 unsaved，在 sf-modal-close 上调用 preventDefault()，打开第二个 size="question" 对话框。“不保存”在前，设置 status="danger"；低强调的“继续编辑”获得焦点（data-sf-safe、initial-focus="safe"）。
7. 对话框不再额外显示“有未保存的更改”。 -->
<sf-modal id="new-page" heading="新建页面" initial-focus="first" close-on-overlay="false">
  <form slot="content" id="new-page-form" class="flex flex-col gap-1" novalidate>
    <sf-input name="title" label="名称" required error-message="请输入页面名称"></sf-input>
    <sf-input name="slug" label="地址" hint="生成的地址：shop.example.com/catalog/page-name"></sf-input>
    <sf-dropdown name="parent" label="栏目" options='[{"text":"目录","value":"catalog","selected":true}]'></sf-dropdown>
    <sf-checkbox name="menu" value="1" label="在网站菜单中显示"></sf-checkbox>
  </form>
  <div slot="footer" class="flex flex-wrap items-cross-center gap-1/3 w-full">
    <sf-button text="创建页面" native-type="submit" form="new-page-form"></sf-button>
    <sf-button text="取消" appearance="ghost" scheme="on-surface"></sf-button>
  </div>
</sf-modal>
<sf-modal id="new-page-question" heading="放弃更改并关闭？" size="question" initial-focus="safe">
  <p slot="content" class="m-0">新页面的名称和地址将丢失。</p>
  <div slot="footer" class="flex flex-wrap items-cross-center gap-1/3 w-full">
    <sf-button text="不保存" status="danger"></sf-button>
    <sf-button text="继续编辑" appearance="ghost" scheme="on-surface" data-sf-safe></sf-button>
  </div>
</sf-modal>
```

## 应用场景

| 产品 | 页面 |
|:---|:---|
| Larena 后台 | 创建页面或目录栏目、重命名 |
| SIMAI Pro | 创建文件夹、编辑记录属性 |
| simai.io 门户 | 创建网站、邀请用户加入项目 |

## 注意事项

表单由字段组成；“放弃更改并关闭？”询问和手机端布局由页面逻辑实现，见上面的示例。

## 另请参阅

- [模态对话框](/zh-hans/smart/overlays/modal/)：对话框的所有设置
- [设置表单](/zh-hans/recipes/edit/settings-form/)：超过五个字段的表单
- [删除](/zh-hans/recipes/remove/delete/)：高风险操作的确认对话框
