---
title: "نسبة العرض إلى الارتفاع"
description: "الحفاظ على نسبة العرض إلى الارتفاع الثابتة، مثل مربع أو 16: 9."
---

# نسبة العرض إلى الارتفاع

`aspect-{width}x{height}` فئات تعيين `aspect-ratio` حتى يحسب المتصفح بعدا واحدا من الآخر. استخدامها للصور, أشرطة الفيديو, بطاقات, والعناصر النائبة التي ينبغي أن تحتفظ شكلها في أي عرض المتاحة.

## مثال

### النسب المربّعة والأفقية

جميع العينات لها نفس العرض. فقط الطبقة تحدد الارتفاع. التسمية فوق كل عينة تحدد فئتها.

:::example {id="utilities/layout/aspect-ratio" label="نسب العرض إلى الارتفاع"}
:::

### نسبة العرض إلى الارتفاع بحسب عرض النافذة

تنطبق بادئة منفذ العرض عند العرض المحدد وما فوق. تغيير حجم منفذ العرض: المنطقة مربعة تحت `sm` و 16: 9 من `sm` لأعلى.

:::example {id="utilities/layout/aspect-ratio-responsive" label="aspect-1x1 وsm:aspect-16x9"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `aspect-1x1` | `aspect-ratio: 1 / 1` | — |
| `aspect-4x3` | `aspect-ratio: 4 / 3` | — |
| `aspect-3x2` | `aspect-ratio: 3 / 2` | — |
| `aspect-16x9` | `aspect-ratio: 16 / 9` | — |
| `aspect-21x9` | `aspect-ratio: 21 / 9` | — |
| `aspect-3x4` | `aspect-ratio: 3 / 4` | — |
| `aspect-auto` | `aspect-ratio: auto` | — |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:aspect-1x1`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### تحديد أحد البعدين وحساب الآخر

اضبط العرض، على سبيل المثال مع `w-full`، واترك الارتفاع تلقائيًا حتى يتمكن المتصفح من حسابه. للصور ومقاطع الفيديو، أضف [`object-cover`](/ar/utilities/objects/object-fit/) لملء المنطقة دون تشويه.

```html
<img class="w-full aspect-1x1 object-cover" src="avatar.jpg" alt="صورة المستخدم">
<video class="w-full aspect-16x9" controls></video>
```

### اختيار نسبة الأبعاد

- `aspect-1x1` للأفاتار والرموز وبلاط الكتالوج.
- `aspect-4x3` و `aspect-3x2` لصور المناظر الطبيعية.
- `aspect-16x9` لمقاطع الفيديو والأغطية.
- `aspect-21x9` لافتات واسعة وشرائط.
- `aspect-3x4` للصور وأغلفة الكتب.
- `aspect-auto` لمسح نسبة، على سبيل المثال على شاشة ضيقة.

النسب تطابق تلك للصور. يعمل Legacy `aspect-1x2` و `aspect-2x1` و `aspect-2x3` و `aspect-3x1` و `aspect-4x1` و `aspect-9x16` حتى 2027-01-01.

### نسب أبعاد تختلف باختلاف عرض النافذة

```html
<div class="w-full aspect-1x1 sm:aspect-16x9"></div>
```

## القيود

- إذا تم تعيين كل من العرض والارتفاع، فإن النسبة ليس لها أي تأثير. `aspect-ratio` يحسب البعد التلقائي فقط.
- يمدّ العنصر بمحتوى أطول من الارتفاع المحسوب. للحفاظ على النسبة، أضف [`overflow-hidden`](/ar/utilities/layout/overflow/) أو [`min-h-0`](/ar/utilities/sizes/min-height/).
- تقدم المرافق مجموعة ثابتة من النسب. تعيين `aspect-ratio` في المشروع CSS لنسبة أخرى.

## انظر أيضًا

- [ملاءمة الكائن](/ar/utilities/objects/object-fit/)
- [العرض](/ar/utilities/sizes/width/)
- [الارتفاع](/ar/utilities/sizes/height/)
