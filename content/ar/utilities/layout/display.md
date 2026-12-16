---
title: "عرض العنصر"
description: "ضبط كيف عنصر بوصة تخطيط كتلة أو مضمنة flex أو شبكة حاوية جدول جزء أو مخفي."
---

# عرض العنصر

اضبط فئات العرض `display` على كتلة أو عنصر مضمن أو حاوية مرنة أو شبكة أو جزء جدول أو عنصر مخفي. استخدمها لتغيير سلوك تخطيط علامة أو لإظهار العناصر وإخفاءها في عرض منفذ عرض مختلف.

## مثال

### العرض الكتلي والعرض السطري

يتم وضع نفس العنصر داخل فقرة ذات عرض وحشو محدد. يحدد الملصق الموجود فوق كل عينة فئتها.

:::example {id="utilities/layout/display" label="inline, inline-block، وblock"}
:::

### Flexbox والشبكة

`flex` و `grid` وضع العناصر الأبناء مباشرة. المتغيرات `inline-` تفعل الشيء نفسه في حين تشارك الحاوية نفسها في سطر من النص.

:::example {id="utilities/layout/display-flex-grid" label="حاويات Flexbox والشبكة"}
:::

### العناصر العائمة وحاوياتها

`flow-root` يحتوي على تعويم. `content` يزيل مربع المجمع حتى يشارك أطفاله في تخطيط العنصر الأب. تحدد الحدود الحمراء المجمع الذي سيبقى عنصرًا مرنًا واحدًا.

:::example {id="utilities/layout/display-flow" label="flow-root وcontent"}
:::

### الجدول

فئات عرض الجدول ترتيب كتل عادية في الصفوف والأعمدة. تحدد أوسع خلية عرض عمودها.

:::example {id="utilities/layout/display-table" label="تخطيط الجدول"}
:::

### الرؤية بحسب عرض النافذة

`hidden` يزيل العنصر من التخطيط. تنطبق بادئة منفذ العرض من العرض المحدد لأعلى. تغيير حجم منفذ العرض: من `md`، تظهر بعض العينات، وتختفي أخرى، والتغييرات الأخيرة إلى صف.

:::example {id="utilities/layout/display-responsive" label="hidden وبادئات عرض النافذة"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `block` | `display: block` | — |
| `inline-{value}` | `display: inline-{value}` | `block`, `flex`, `table`, `grid` |
| `inline` | `display: inline` | — |
| `flex` | `display: flex` | — |
| `table` | `display: table` | — |
| `display-table` | `display: table` | — |
| `table-{value}` | `display: table-{value}` | `caption`, `cell`, `column`, `row` |
| `table-{value}-group` | `display: table-{value}-group` | `column`, `footer`, `header`, `row` |
| `flow-root` | `display: flow-root` | — |
| `grid` | `display: grid` | — |
| `content` | `display: contents` | — |
| `list-item` | `display: list-item` | — |
| `hidden` | `display: none` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:block`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### العرض الكتلي والعرض السطري

يبدأ `block` سطرًا جديدًا ويملأ عرضه. يتدفق `inline` مع النص، ويتجاهل العرض الصريح، ولا يوسع تباعد الأسطر للحشو الرأسي. يتدفق `inline-block` مضمنًا مع قبول أبعاد الكتلة والتباعد. ينشئ `list-item` كتلة مع علامة قائمة.

```html
<span class="inline-block p-1">ضمن السطر مع حشو</span>
```

### Flexbox والشبكة

تقوم عائلات المرافق المنفصلة بتعيين الاتجاه واللف والمحاذاة والأعمدة. `flex` و `grid` تمكين تخطيطات كل منها.

```html
<div class="flex gap-1">
  <span class="flex-1">العنصر الأول</span>
  <span class="flex-1">العنصر الثاني</span>
</div>

<div class="grid grid-col-3 gap-1">
  <!-- عناصر الشبكة -->
</div>
```

### تخطيط الجدول

`table`، `table-row-group`، `table-row`، `table-cell`، والأصناف ذات الصلة ترتيب العناصر العادية مثل الجدول. `display-table` هو الاسم المستعار ل `table`. استخدام `<table>` للبيانات المجحالة لأن هذه الطبقات عرض تغيير المظهر دون إضافة دلالات الجدول.

```html
<div class="table w-full">
  <div class="table-row-group">
    <div class="table-row">
      <div class="table-cell">الخلية الأولى</div>
      <div class="table-cell">الخلية الثانية</div>
    </div>
  </div>
</div>
```

### عنصر حاوٍ بلا صندوق

`content` يحدد `display: contents`. لم يعد المجمع يولد صندوقه الخاص، ويشارك أطفاله مباشرة في تخطيط العنصر الأب.

```html
<div class="flex gap-1">
  <div class="flex-1">1</div>
  <div class="content">
    <div class="flex-1">2</div>
    <div class="flex-1">3</div>
  </div>
  <div class="flex-1">4</div>
</div>
```

### إظهار العنصر وإخفاؤه عند نقطة توقّف

اجمع بين صنف أساسية مع صنف سابقة لمنفذ العرض لتغيير الرؤية عند نقطة توقف.

```html
<nav class="hidden md:block">يظهر ابتداءً من md</nav>
<button type="button" class="md:hidden">يظهر قبل md</button>
```

## القيود

- العنصر مع `content` لا يحتوي على مربع، لذلك لا يتم رسم خلفيته وحدوده وحشوه. تجنب تطبيقه على العناصر الدلالية مثل الأزرار والقوائم ورؤوس الجداول لأن التكنولوجيا المساعدة قد تفقد أدوارها.
- يخفي `hidden` العنصر من قارئات الشاشة. لإخفاء النص المرئي فقط، استخدم [`sr-only`](/ar/utilities/interactivity/sr-only/).
- لا يوجد لدى هذه العائلة أي بادئات مثل `hover:hidden`.

## انظر أيضًا

- [فليكس التحجيم](/ar/utilities/flex/flexibility/)
- [أعمدة قالب الشبكة](/ar/utilities/grid/grid-template-columns/)
- [التفاف تعويم](/ar/utilities/layout/float/)
- [رؤية العنصر](/ar/utilities/layout/visibility/)
- [إخفاء المحتوى بصريًا](/ar/utilities/interactivity/sr-only/)
