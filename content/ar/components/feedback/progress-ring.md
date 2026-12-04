---
title: "حلقة التقدّم"
description: "اعرض تقدّم المهمة بحلقة دائرية، مع تسمية وقيمة عند الحاجة."
profile: reference
---

# حلقة التقدّم

:badge[sf-progress-ring]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

تعرض حلقة التقدم قيمة من 0 إلى 100 ضمن بصمة عنصر تحكم في شريط الأدوات أو صف القائمة أو حول الصورة الرمزية. يستخدم المكوّن CSS وحده. اضبط القيمة مع متغير على الكتلة. بالنسبة إلى الحلقة التي تتغير مع تقدم العمل، استخدم [حلقة التقدم مكون الذكية](/ar/smart/feedback/progress-ring/). يولد نفس الترميز ويدير القيمة والدور والاسم. لمهمة طويلة الأمد في نص الصفحة، استخدم [شريط التقدم](/ar/components/feedback/progress-bar/).

## مثال

:::example {id="components/progress-ring/basic" label="حلقة تعرض النسبة المئوية"}
:::

## بنية HTML

```html
<div class="sf-progress-ring sf-progress-ring--size-2" style="--sf-progress-ring--value: 62">
  <span class="sf-progress-ring-indicator" role="progressbar" aria-label="جارٍ تحميل الملفات"
        aria-valuemin="0" aria-valuemax="100" aria-valuenow="62"></span>
  <span class="sf-progress-ring-content" aria-hidden="true">62&nbsp;%</span>
</div>
```

- `sf-progress-ring` يحدد إطار الحلقة. تعيين `--sf-progress-ring--value` إلى عدد من 0 إلى 100.
- `sf-progress-ring-indicator` يرسم المسار وملء. اعطه الدور والقيمة واسم متاح لقارئات الشاشة لقارئات الشاشة.
- `sf-progress-ring-content` يحمل نسبة مئوية أو صورة في المركز. إخفاء النسبة المئوية من قارئات الشاشة لأن الحلقة تعلن بالفعل قيمتها. ضع مساحة غير كسر قبل علامة النسبة المئوية، كما هو الحال في "62٪".
- تطبيق `sf-progress-ring-content--long` على قيمة من أربعة أحرف مثل "100٪" لتقليل حجم النص بخطوة واحدة.
- عند تغيير القيمة، قم بتحديث المتغير و`aria-valuenow` على الصفحة.

## الأشكال المتاحة

### الحجم

`sf-progress-ring--size-1/4` … `sf-progress-ring--size-3` • [مرجع الفصل](#الأصناف)

تتبع خطوات الحجم مقياس الصورة الرمزية. في كل خطوة، تحتل الحلقة نفس الإطار مثل الصورة الرمزية المقابلة وتتماشى مع رمز أو رمز رمز رمز في صف واحد. يعرض المركز النسبة المئوية بحجم `2` وأكبر. في أحجام أصغر يبقى فارغًا وينقل اسم الخاتم الذي يمكن الوصول إليه القيمة.

:::example {id="components/progress-ring/sizes" label="ستة أحجام متدرجة"}
:::

### الحالة

`sf-progress-ring--neutral`, `--info`, `--success`, `--warning`, `--error` • [مرجع الفصل](#الأصناف)

الحالة ألوان التعبئة باستخدام لوحة الحالة المشتركة. بدون حالة، يستخدم التعبئة لون السمة الأساسي. تعيين عتبات مثل "التحذير عند 80٪" على الصفحة. لا يستنتج الخاتم الحالة من القيمة.

:::example {id="components/progress-ring/status" label="اللون الافتراضي وخمس حالات"}
:::

## الحالات

### قيمة غير معروفة

`sf-progress-ring--indeterminate` • [مرجع الفصل](#الأصناف)

بينما الجزء الكامل غير معروف، يتحرك قوس الدوار حول المسار. احذف `aria-valuenow` والنسبة المئوية في المركز. مع تمكين الحركة المخفضة، يتوقف القوس ويظهر الخاتم مسارًا ثابتًا ملونًا.

:::example {id="components/progress-ring/indeterminate" label="جارٍ تجهيز تقرير"}
:::

## الاستخدام

### صورة رمزية في الوسط

يمكن أن تشير الحلقة حول الصورة الرمزية إلى استخدام الحصة أو إكمال الملف الشخصي دون تحريك الصورة. اختر صورة رمزية بحجم أصغر من الحلقة (`sf-avatar--size-1` داخل حلقة `2` بحجم) لملء المركز بفجوة 2 بكسل على الخط. بالنسبة لكمية محدودة مثل التخزين المستخدم، قم بتعيين الدور على `meter`. استخدم `progressbar` للتقدم في المهمة.

:::example {id="components/progress-ring/avatar" label="صورة رمزية مع نسبة استخدام التخزين"}
:::

## إمكانية الوصول

- إعطاء `sf-progress-ring-indicator` دور `progressbar` للتقدم مهمة أو `meter` لكمية محدودة. تعيين `aria-valuemin="0"`، `aria-valuemax="100"`، و`aria-valuenow` الحالي. احذف `aria-valuenow` في حين أن القيمة غير معروفة.
- قدم اسمًا باستخدام `aria-label` (على سبيل المثال، "تحميل الملفات") أو مرجعًا لتسمية مرئية مع `aria-labelledby`. استخدم `aria-valuetext` للحصول على قيمة منطوقة مثل "3 من 5 ملفات".
- إخفاء النسبة المئوية في المركز مع `aria-hidden="true"` حتى قارئات الشاشة تعلن عن القيمة مرة واحدة فقط.
- أعلن عن إكمال أو أخطاء بشكل منفصل مع النص في منطقة `role="status"`. لا تعلن قارئات الشاشة عن كل تغيير في القيمة.

## الأصناف

| الدور | الأصناف |
|:---|:---|
| بلوك | `sf-progress-ring` |
| أجزاء | `sf-progress-ring-content`, `sf-progress-ring-content--long`, `sf-progress-ring-indicator` |
| المعدّلات | `sf-progress-ring--error`, `sf-progress-ring--indeterminate`, `sf-progress-ring--info`, `sf-progress-ring--neutral`, `sf-progress-ring--success`, `sf-progress-ring--warning` |
| الأحجام والأحجام | `sf-progress-ring--size-1`, `sf-progress-ring--size-1/2`, `sf-progress-ring--size-1/3`, `sf-progress-ring--size-1/4`, `sf-progress-ring--size-2`, `sf-progress-ring--size-3` |

هذه الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

استخدم هذه المتغيرات لتخصيص المكوّن. مثل السمات، تكون أسمائهم مستقرة. تتطلب إعادة تسمية أو إزالة واحدة إشعارًا مسبقًا في سجل التغيير. يترك Framework هذه المتغيرات غير محددة، بحيث يمكنك تعيينها على المكوّن نفسه (`.sf-progress-ring`) أو أي سلف. أنها نمط حالة الراحة. تحوم، والتركيز، والضغط، وتعطيل، وأنماط الخطأ الأسبقية بحيث تظل تلك الحالات مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:---|:---|:---|
| `--sf-progress-ring-size` | أبعاد الحلقة. عندما يتم فكها، يطابق الخاتم ارتفاع التحكم لحجمه. | `var(--sf-ui-1--control-height)` (يختلف حسب الحجم) |
| `--sf-progress-ring-line-width` | سمك الخط. يقبل صفر بلا وحدة. | `var(--sf-a2)` |
| `--sf-progress-ring-gap` | الفجوة بين الخط ومحتوى المركز. يقبل صفر بلا وحدة. | `var(--sf-a2)` |
| `--sf-progress-ring-fill-color` | ملء اللون. عندما يتم إلغاء تعيين، توفر الحالة لونها الخاص. | `var(--sf-primary)` (يختلف حسب الحالة) |
| `--sf-progress-ring-track-color` | المسار تحت ملء. | `var(--sf-surface-container)` |
| `--sf-progress-ring-color` | النسبة المئوية في المركز. | `var(--sf-on-surface)` |

```css
.sf-progress-ring {
  --sf-progress-ring-size: var(--sf-ui-1--control-height);
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تضبطها والأجزاء المكوّنة تقرأها. قد تتغير أسماءها وتنفيذها في أي إصدار، لذلك تجنب تعيينها في أنماط المشروع. تأتي الإعدادات الافتراضية من قاعدة الكتلة الأساسية (`.sf-progress-ring`). حيث لا يتم سرد أي افتراضي، فقط المُعدِّلات تحدد المتغير.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:---|:---|:---|
| `--sf-progress-ring--content-size` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-progress-ring .sf-progress-ring-content`: `calc(var(--sf-progress-ring--size) - 2 * (var(--sf-progress-ring--line-width) + var(--sf-progress-ring--gap)))` | `width`, `inline-size`, `height`, `block-size`, `font-size`, `line-height`, `max-width`, `max-inline-size` |
| `--sf-progress-ring--fill` | `var(--sf-progress-ring-fill-color, var(--sf-primary))` | `background` |
| `--sf-progress-ring--font-size` | `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-progress-ring--gap` | `var(--sf-progress-ring-gap, var(--sf-a2))` | `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--line-width` | `var(--sf-progress-ring-line-width, var(--sf-progress-ring--step-line-width))` | `mask`, `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--point-inset` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-progress-ring .sf-progress-ring-content > sf-avatar .sf-online-indicator`: `calc(
      (var(--sf-progress-ring--size) / 2 - var(--sf-progress-ring--line-width) - var(--sf-progress-ring--gap))
      - (var(--sf-progress-ring--size) / 2 - var(--sf-progress-ring--line-width) / 2) * sin(45deg)
      - var(--sf-online-indicator--width) / 2
    )` | `bottom`, `inset-block-end`, `inset-inline-end` |
| `--sf-progress-ring--size` | `var(--sf-progress-ring-size, var(--sf-progress-ring--step-size))` | `width`, `inline-size`, `height`, `block-size`, `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--step-line-width` | `var(--sf-a2)` | `--sf-progress-ring--line-width` |
| `--sf-progress-ring--step-size` | `var(--sf-ui-1--control-height)` | `--sf-progress-ring--size` |
| `--sf-progress-ring--track` | `var(--sf-progress-ring-track-color, var(--sf-surface-container))` | `background` |
| `--sf-progress-ring--value` | `var(--sf-progress-ring-value, 0)` | `background` |

## انظر أيضًا

- [حلقة التقدم مكون الذكية](/ar/smart/feedback/progress-ring/)
- [شريط التقدّم](/ar/components/feedback/progress-bar/)
- [مؤشّر الانتظار الدوّار](/ar/components/feedback/spinner/)
- [الصور الرمزية](/ar/components/content/avatars/)
