---
title: "الأكورديون"
description: "اعرض محتوى في أقسام يمكن توسيعها وطيّها باستخدام الفأرة أو لوحة المفاتيح."
profile: reference
---

# الأكورديون

:badge[sf-accordion]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

الأكورديون يوسع ويسقط الأقسام تحت عناوينها. استخدمه لتقصير صفحة طويلة من الأقسام المستقلة، مثل الأسئلة الشائعة أو التفاصيل أو الإعدادات، مع الحفاظ على التسلسل الهرمي للعنوان. حافظ على الرسائل المهمة والخطوة التالية الوحيدة المتاحة مرئية.

## مثال

:::example {id="components/accordion/overview" label="أكورديون من قسمين"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى من الترميز. ضع عنوان `sf-accordion-heading` داخل `article.sf-accordion`. داخل العنوان، أضف زر `sf-accordion-trigger` مع تسمية `sf-accordion-title` وأيقونة `sf-icon`. اتبع العنوان باستخدام لوحة `sf-accordion-content`.

- استخدم عنوانًا أصليًا من `<h2>` إلى `<h6>` بالمستوى المناسب للصفحة. يعيد CSS تعيين هوامشه وتصميم الخط.
- استخدم `<button type="button">` الأصلي مع `aria-expanded`. يربط البرنامج النصي الزر بلوحة `id` و `aria-controls` ويضيف `aria-labelledby` إلى اللوحات مع `role="region"`.
- لوحة منهار لديه كل من السمة `hidden` وصنف `hidden`. لوحة موسعة لا يوجد لديه أي. الترميز يحدد الحالة الأولية والبرنامج النصي يعالج التغييرات اللاحقة.
- يملأ البرنامج النصي رمز `sf-icon` مع `chevron_right`، أو مع `add` و `remove` للمتغير زائد / ناقص.
- يقوم البرنامج النصي بتهيئة الأكورديونات عند تحميل الصفحة وعند إدراج الأكورديونات الجديدة.

## الأشكال المتاحة

### السطح

`sf-accordion--outline`, `sf-accordion--flush` • [المرجع](#الأصناف)

افتراضيا، الأكورديون هو بطاقة مستقلة مليئة. استخدم `sf-accordion--outline` للحصول على الأكورديون على سطح موجود. يضيف مخططًا ويترك الخلفية شفافة. استخدم `sf-accordion--flush` للقوائم الكثيفة في حاوية مشتركة. يزيل نصف قطر الخلفية والزاوية، تاركا فقط مقسمًا سفليًا.

:::example {id="components/accordion/appearance" label="أسطح الأكورديون"}
:::

### الحجم

`sf-accordion--size-1/3`, `sf-accordion--size-1/2`, `sf-accordion--size-1` • [المرجع](#الأصناف)

بدون صنف حجم، تحتوي العناوين على حشوة سخية مناسبة للصفحات النصية. في واجهة كثيفة مثل لوحة الخصائص أو الشريط الجانبي، أضف `sf-accordion--size-1/3` أو `sf-accordion--size-1/2` أو `sf-accordion--size-1` أو `sf-accordion--size-2` أو `sf-accordion--size-3` إلى كل `.sf-accordion` لمواءمتها مع مقياس حجم التحكم.

- يتطابق الرأس مع ارتفاع حقل أو زر من نفس الحجم. ينمو فقط إذا كان العنوان الطويل ملفوفًا.
- يستخدم العنوان حجم الخط وارتفاع الخط لحجمه. شيفرون هو سطر واحد عالية.
- تتطابق حشوة الرأس الأفقية مع حشو الحجم، ويتوافق محتوى اللوحة مع نص العنوان.

الحجم محلي لكل أكورديون. الأكورديون المتداخلة دون صنف حجم يحتفظ بحجمه الافتراضي. مجموعات صنف الحجم الحشو، لذلك تطبيق أي تجاوز متغير الحشو بعد ذلك.

:::example {id="components/accordion/sizes" label="أحجام الأكورديون"}
:::

### الأيقونة

`sf-accordion--plus-minus` • [المرجع](#الأصناف)

شيفرون هو الرمز الأخير في الرأس. يشير إلى أسفل عندما انهار وأعلى عند توسيعها. الأشجار استخدام شيفرون اليمين مشيرا. علامة رمز قبل العنوان مع `sf-accordion-lead` لمنعه من الدوران. استخدام `sf-accordion-summary` قبل شيفرون لملخص قصير في لون النص تلميح، مثل "2 المحدد" أو "ساعي". شيفرون تعمل بشكل جيد للقوائم، التسلسلات الهرمية، والخطوات المتسلسلة. استخدام `sf-accordion--plus-minus` للأسئلة والتفاصيل: زائد يدل على أنه يمكن توسيع النص، وناقص أنه يمكن أن تنهار.

:::example {id="components/accordion/icon" label="السهم وأيقونتا الجمع والطرح"}
:::

### قسم موسَّع واحد

افتراضيا، يفتح كل قسم بشكل مستقل. حاوية `.sf-accordion-group` مع `data-mode="single"` تبقي قسم واحد مفتوح في وقت واحد. فتح آخر يغلق القسم السابق. ضع كل أكورديون مباشرة داخل الحاوية.

:::example {id="components/accordion/single" label="قسم موسَّع واحد"}
:::

### أكورديون متداخل

يستخدم الأكورديون داخل القسم دائمًا فواصل، بغض النظر عن مظهره المعلن. لا يوجد لديه تعبئة أو حدود أو حشو جانبي، لذلك تتوافق عناوينه ونصه مع نص القسم الخارجي. عش مستوى واحد فقط. استخدم [شجرة](/ar/components/navigation/tree/) للتسلسل الهرمي الأعمق. تحتوي الأقسام الخارجية في المثال على رمز قبل العنوان وملخص في نهاية الرأس.

:::example {id="components/accordion/nested" label="قسم يحتوي على أكورديون متداخل وأيقونة وملخّص"}
:::

### قسم واحد

`sf-accordion--static` • [المرجع](#الأصناف)

`.sf-accordion` وحيد في `.sf-accordion-group`، أو قسم مع `sf-accordion--single`، لا يزال توسيع ويعرض عنوان عادي. عنصر `span.sf-accordion-trigger` مع `data-sf-accordion-static` يحل محل الزر، والجذر يتلقى `sf-accordion--static`. رأس يحافظ على ارتفاعه والمقسم السفلي، مع عدم وجود السهم، تحوم تأثير، أو `Tab` توقف. إضافة قسم ثان يعيد زر ويترك القسم الأول مفتوحا. إزالة الأقسام الأخرى يعيد عنوان عادي. إضافة `data-single-section="toggle"` سيكون القسم القابل للغلق.

:::example {id="components/accordion/single-section" label="قسم واحد"}
:::

## الحالات

رأس يعالج تحوم والضغط على الدول تلقائيا.

### موسَّع

عندما يتم توسيع قسم، الزر لديه `aria-expanded="true"` واللوحة ليس لديها `hidden`. البرنامج النصي يضيف `active` إلى الأكورديون، ويدور شيفرون، ويوجه مقسم بين الرأس واللوحة.

:::example {id="components/accordion/state-open" label="أقسام مطويّة وموسّعة"}
:::

### التركيز

عندما يقوم المستخدمون بعلامة التبويب إلى الرأس، تقع حلقة التركيز داخلها وتظل مرئية حيث يلتقي الرأس باللوحة. يتم تمييز الرأس فقط. يستخدم المثال `focus-visible`، الذي يتعامل معه CSS مثل `:focus-visible`.

:::example {id="components/accordion/state-focus" label="عنوان الأكورديون عند التركيز عليه"}
:::

## إمكانية الوصول

- يوفر الزر الموجود داخل العنوان دور القسم واسمه وحالة `aria-expanded`. اضغط Enter أو Space لتبديله.
- استخدم عنوانًا قصيرًا يصف محتوى القسم.
- تطبيق `role="region"` على لوحات فقط عندما يكون هناك عدد قليل من الأقسام. كل لوحة تصبح معلما الصفحة.
- كل رأس هو علامة تبويب منفصلة. مفاتيح الأسهم لا تبديل الأقسام.
- تنعكس شيفرون في تخطيطات من اليمين إلى اليسار. دورانها فوري عند تمكين الحركة المخفضة. في وضع التباين العالي، تستخدم حلقة التركيز لون النص.

## الأصناف

| البند | الأصناف |
|:---|:---|
| بلوك | `sf-accordion` |
| أجزاء | `sf-accordion-content`, `sf-accordion-group`, `sf-accordion-heading`, `sf-accordion-lead`, `sf-accordion-summary`, `sf-accordion-title`, `sf-accordion-trigger` |
| المعدّلات | `sf-accordion--flush`, `sf-accordion--legacy`, `sf-accordion--outline`, `sf-accordion--plus-minus`, `sf-accordion--single`, `sf-accordion--static` |
| الأحجام والأحجام | `sf-accordion--size-1`, `sf-accordion--size-1/2`, `sf-accordion--size-1/3`, `sf-accordion--size-2`, `sf-accordion--size-3` |

هذه الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

هذه المتغيرات هي واجهة التصميم العامة للمكون. تتطلب إعادة التسمية والإزالة إشعارًا مسبقًا في سجل التغيير، تمامًا مثل تغييرات السمة. يتركها Framework غير محددة، حتى تتمكن من تحديدها على المكوّن (`.sf-accordion`) أو أي سلف. أنها نمط حالة الراحة. تحوم، والتركيز، والضغط، والمعاقين، وأنماط الخطأ الأسبقية للحفاظ على تلك الحالات مرئية.

| المتغيّر | الوصف | افتراضي |
|:---|:---|:---|
| `--sf-accordion-background-color` | ملء القسم في بقية. المخطط ومتغيرات تدفق ليس لديها ملء يستريح. تحوم والضغط على الدول الاحتفاظ يملأ الخاصة بهم. | `var(--sf-surface-container)`، اعتمادا على البديل |
| `--sf-accordion-border-color` | لون الحدود لمتغير المخطط ولون المقسم السفلي لمتغير التدفق. | `var(--sf-outline-variant)`، اعتمادا على البديل |
| `--sf-accordion-border-width` | عرض تلك الحدود أو المفرق والمقسم أسفل رأس موسع. | `var(--sf-px)`، اعتمادا على البديل |
| `--sf-accordion-radius` | دائرة نصف قطرها قسم الزاوية أقسام تدفق الاحتفاظ زوايا مربعة. | `var(--sf-radius--surface)`، اعتمادا على البديل |
| `--sf-accordion-title-color` | لون عنوان القسم في الرأس. | `var(--sf-on-surface)` |
| `--sf-accordion-content-color` | لون نص القسم. | `var(--sf-on-surface)` |
| `--sf-accordion-icon-color` | لون المؤشر (شيفرون أو زائد / ناقص) والرمز قبل العنوان. تستخدم المقاطع المعطلة لونها الخاص. | `var(--sf-on-surface-icon)` |
| `--sf-accordion-divider-color` | لون المقسم أسفل رأس موسع أو رأس قسم واحد. | `var(--sf-outline-variant)` |

```css
.sf-accordion {
  --sf-accordion-radius: 0;
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تحددها والأجزاء المكوّنة تقرأها. قد تتغير أسماءها وتنفيذها مع أي إصدار، لذا اتركها غير محددة في رمز المشروع. تأتي الإعدادات الافتراضية من قاعدة الكتلة الأساسية (`.sf-accordion`). فقط المُعدِّلات تحدد المتغيرات التي ليس لها افتراضي.

| المتغيّر | افتراضي | الضوابط. |
|:---|:---|:---|
| `--sf-accordion--background-color` | `var(--sf-accordion-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-accordion--border-color` | `var(--sf-accordion-border-color, var(--sf-outline-variant))` | `border`, `border-bottom`, `border-block-end` |
| `--sf-accordion--border-width` | `var(--sf-accordion-border-width, var(--sf-px))` | `--sf-accordion--frame-block`, `border`, `border-bottom`, `border-block-end`, `height` |
| `--sf-accordion--content-padding` | `var(--sf-accordion--trigger-padding-inline)` | `padding`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-accordion--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition` |
| `--sf-accordion--easing` | `var(--sf-ease-move)` | `transition` |
| `--sf-accordion--frame-block` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-accordion.sf-accordion--outline`: `calc(var(--sf-accordion--border-width) * 2)` | `min-height`, `min-block-size`, `padding` |
| `--sf-accordion--icon-size` | `var(--sf-text-height-1)` | `font-size`, `height`, `width` |
| `--sf-accordion--radius` | `var(--sf-accordion-radius, var(--sf-radius--surface))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-accordion--text-height` | `var(--sf-text--height)` | `--sf-accordion--trigger-padding-block`, `line-height` |
| `--sf-accordion--text-size` | `var(--sf-text--size)` | `font-size` |
| `--sf-accordion--trigger-min-block-size` | `var(--sf-ui-3--control-height)` | `min-height`, `min-block-size` |
| `--sf-accordion--trigger-padding-block` | `max(calc(var(--sf-px) * 0), calc((var(--sf-ui-3--control-height) - var(--sf-accordion--text-height)) / 2))` | `padding` |
| `--sf-accordion--trigger-padding-inline` | `var(--sf-space-3)` | `--sf-accordion--content-padding`, `padding` |

## انظر أيضًا

- [مقسم المحتوى](/ar/components/content/content-divider/)
