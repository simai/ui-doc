---
title: "سياق التراصّ"
description: "يخلق سياق التراص بحيث الألوان داخل عنصر مزيج بشكل مستقل عن الخلفية خارجه."
---

# سياق التراصّ

`isolate` يحدد `isolation: isolate`، وخلق سياق التراص. يمزج السباع ويتم ترتيبها على طول محور `z` في هذا السياق. استخدمه مع [`mix-blend-*`](/ar/utilities/filters/mix-blend-mode/) لتقييد المزج إلى مجموعة أو الحفاظ على قيم سليل `z-index` مستقلة عن الطبقات الأخرى على الصفحة.

## مثال

كلا المثالين يضعان كتلة `mix-blend-multiply` داخل مجموعة على خلفية ملونة. تظهر التسميات الصنف المطبقة على كل مجموعة. بدون سياق التراص المنفصل، يمزج الكتلة مع الخلفية الخارجية. مع `isolate`، يبقى المزج داخل المجموعة.

:::example {id="utilities/layout/isolation" label="isolation-auto وisolate"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `isolate` | `isolation: isolate` | — |
| `isolation-auto` | `isolation: auto` | — |
| `auto` | `isolation: auto` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:isolate`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### حصر المزج داخل المجموعة

ضع `isolate` على أقرب أم مشتركة لطبقات المزج. تمتزج الطبقات مع بعضها البعض بينما تحافظ الخلفية خلف المجموعة على لونها الأصلي.

```html
<div class="bg-primary color-on-primary p-3">
  <div class="isolate">
    <div class="mix-blend-multiply bg-tertiary p-2">تُدمج الألوان داخل المجموعة فقط</div>
  </div>
</div>
```

### حصر تأثير z-index

داخل عنصر مع `isolate`، تتم مقارنة قيم [`z-index`](/ar/utilities/layout/z-index/) المنحدرة فقط مع بعضها البعض. تبقى الطبقة الموجودة داخل بطاقة معزولة أسفل رأس صفحة موضوع فوق البطاقة، حتى لو كانت الطبقة تحتوي على `z-index` أعلى.

### استعادة السلوك الافتراضي

`isolation-auto` يستعيد القيمة الافتراضية. على سبيل المثال، استخدمها عند نقاط التوقف المحددة:

```html
<div class="isolate md:isolation-auto"></div>
```

## القيود

- كما تقوم خصائص أخرى بإنشاء سياقات التراص، بما في ذلك `opacity` أدناه 1، و`transform`، و`filter`، و`position` جنبا إلى جنب مع `z-index`. على هذه العناصر، `isolation-auto` يترك سياق التراص في المكان.
- `auto` هو اسم مستعار لـ `isolation-auto`. يفضل `isolation-auto` لجعل العقار المتضرر واضحًا.
- هذه العائلة ليس لديها بادئات الدولة.

## انظر أيضًا

- [نمط المزج](/ar/utilities/filters/mix-blend-mode/)
- [الموضع على المحور Z](/ar/utilities/layout/z-index/)
