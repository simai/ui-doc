---
title: "分区"
description: "`layout.section` 将页面中主题相关的部分组织在一起，例如介绍、优势、目录结果或联系方式。"
---

# 分区

`layout.section` 将页面中相关的内容组织在一起，例如介绍、优势、目录结果或联系方式。当一组元素有自己的主题或用途时，可创建一个分区。以下示例包含标题并选择了显示变体：

```json
{
  "id": "intro",
  "type": "layout.section",
  "presentation": {"preset": "surface", "modifiers": ["contained"]},
  "slots": {"default": [
    {"id": "title", "type": "content.heading",
     "data": {"level": 1, "content": [{"type": "text", "value": "关于公司"}]}}
  ]}
}
```

`presentation` 仅接受类型清单中声明的变体。分区支持 `surface` 和 `contrast` 预设，以及 `contained` 和 `spacious` 修饰符。其他值在校验时会被拒绝。内置渲染器不会在标记中留下 `presentation` 的痕迹（参见[内置类型](/zh-hans/guide/layouts/introduction/levels/#内置类型)）。文档也不接受任意 CSS 类名。

不带参数的分区已有默认布局：上下留有间距，文字与页面边缘之间留有空白。渲染器根据类型默认值输出 SIMAI Framework 工具类，默认宽度为 `normal`，纵向内边距为 `padding_y: 8`。以上示例会生成如下标记：

```html
<section class="p-y-8" data-sf-composition-id="intro">
  <div class="container m-inline-auto" data-sf-composition-part="frame">
    <div class="gap-y-3" data-sf-composition-part="content">
      <h1 data-sf-composition-id="title">关于公司</h1>
    </div>
  </div>
</section>
```

- `frame` 是居中的页面容器，两侧留有外边距。
- `content` 容纳分区内容。默认采用 `flex flex-col` 纵向排列，使用 `gap-y-3` 均匀分隔区块，桌面端间距为 24 px，手机端为 16 px。提供 `gap` 时，各屏幕尺寸使用相应的值。提供 `columns` 时，内容变为网格，间距由网格的 `gap` 决定。
- 分区内的容器使用 `container-flush`，不会叠加侧边留白。因此在手机上，容器内的文本宽度与分区一致。

文档中指定的值会覆盖默认值。例如，设置 `"props": {"width": "full", "padding_y": 4}` 后，输出 `<section class="p-y-4" data-sf-composition-id="intro">`，其中不含 `frame` 和 `content` 部分。

分区保存子节点的顺序，不加载数据或执行项目操作。在[商品目录](/zh-hans/guide/layouts/examples/catalog/)示例中，标题、介绍和分栏均位于同一分区。修改 JSON 即可直接查看效果。
