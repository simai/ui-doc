---
title: "الرابط المرجعي"
description: "اربط نصًا بمرجع، مع معلومات تساعد القارئ على معرفة وجهة الرابط."
profile: reference
---

# الرابط المرجعي

:badge[sf-reference-link]{variant=outline scheme=on-surface size=1/2} :badge[1.4.3]{variant=outline scheme=on-surface size=1/2}

يجمع الرابط المرجعي بين رابط وشرح قصير، مثل مسار أو مصدر أو معرف سجل. البطاقة بأكملها قابلة للنقر. استخدم [رابط](/ar/components/navigation/link/) عادي للنص المضمن دون شرح.

## مثال

:::example {id="components/reference-link/overview" label="رابط مرجعي مع مسار"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى من الترميز: داخل `sf-reference-link`، ضع `sf-reference-link__main` يحتوي على رمز `sf-reference-link__icon` ورابط `sf-reference-link__link`، يليه المسار أو رقم السجل في `sf-reference-link__meta`. أسماء جزء القديمة `sf-reference-link-left` و `sf-reference-link-text` تعمل أيضا.

- استخدم `<a href>` الأصلي. يمتد هدف النقر عبر البطاقة بأكملها.
- الرمز والتفسير اختياريان. ضع علامة على أيقونة زخرفية مع `aria-hidden="true"`.
- لا يحتوي المكوّن على JavaScript من تلقاء نفسه.

## الأشكال المتاحة

### الحجم

`sf-reference-link--size-1/2` • [المرجع](#الأصناف)

بدون صنف حجم، تناسب البطاقة عمودًا. محاذاة المسار أو رقم السجل تحت الاسم في سطر واحد من حجم صامتة 1/2 النص. الأسماء الطويلة التفاف على سطرين وتنتهي في الإلصاق. استخدم `sf-reference-link--size-1/2` أو `--size-1` أو `--size-2` لوضع الرابط والتفسير على سطر واحد مع حقول مطابقة الحشو والطباعة بهذا الحجم.

:::example {id="components/reference-link/sizes" label="أحجام الرابط المرجعي"}
:::

### المحاذاة مع سطر النصّ

`sf-reference-link--line-1/2` • [المرجع](#الأصناف)

استخدم `sf-reference-link--line-1/2` أو `--line-1` أو `--line-2` لإزالة الحشو والحفاظ على الرابط على سطر واحد عند ارتفاع سطر النص المقابل، على سبيل المثال في النص أو القائمة.

:::example {id="components/reference-link/line" label="المحاذاة مع سطر النصّ"}
:::

### بلا حدود

`sf-reference-link--plain` • [المرجع](#الأصناف)

`sf-reference-link--plain` يزيل الحدود والخلفية والحشو ويناسب الرابط إلى نصه. استخدمه داخل حقل سجل أو خلية جدول تحتوي بالفعل على إطار. قد تبدو الحدود الثانية وكأنها عنصر تحكم منفصل. احذف رمز السهم في هذا السياق.

:::example {id="components/reference-link/plain" label="روابط مؤطّرة وأخرى بلا إطار"}
:::

### ضمن النصّ المتصل

`sf-reference-link--inline` • [المرجع](#الأصناف)

تطبيق `sf-reference-link--inline` إلى الــدورة `<span>` لوضع الجذر الرابط داخل الجملة. يتدفق ويلتف مع النص المحيط، ويستخدم نفس الحجم، وليس له حدود أو حشو. ضع الرمز والكلمة الأولى للاسم معًا في `sf-reference-link__start` بدون مسافة بينهما بحيث لا يجلس الرمز بمفرده في نهاية السطر. الاسم المضمن `sf-reference-link__label` دائماً ما يتم التأكيد على الرقم، والرقم `sf-reference-link__number` يستخدم النص الصامت دون التفاف. في بطاقة أو صف يظهر تسطير فقط على تحوم أو لوحة المفاتيح التركيز. رابط مضمن يستخدم لونه زار فقط داخل `data-sf-visited="on"`.

:::example {id="components/reference-link/inline" label="رابط مرجعي ضمن السطر"}
:::

## الحالات

مقابض البطاقة تحوم والضغط على الدول عن طريق تغيير الخلفية والألوان الحدود.

### الحذف أو رفض الوصول

`sf-reference-link--gone` • [المرجع](#الأصناف)

إذا تم حذف السجل أو كان المستخدم يفتقر إلى الوصول، فقم بحذف الرابط. تطبيق `sf-reference-link--gone` على الجذر، استخدم `link_off` للرمز، واذكر السبب في `sf-reference-link__reason` بعد الاسم، مثل "حذف" أو "رفض الوصول". استخدم لونًا صامتًا للنص والرمز.

:::example {id="components/reference-link/gone" label="سجلّات محذوفة وأخرى يتعذّر الوصول إليها"}
:::

### معطّل

استخدم `disabled` أو `aria-disabled="true"` لكتم البطاقة. استبدل `<a>` بعنصر غير تفاعلي بدون `href`. الصنف وحدها لا تمنع التنقل.

:::example {id="components/reference-link/state-disabled" label="معطّل"}
:::

### التركيز

عندما يقوم المستخدمون بعلامة التبويب إلى الرابط، تحيط حلقة التركيز بالبطاقة بأكملها. ينطبق المثال على `focus-visible` على الرابط، الذي يتعامل معه CSS مثل `:focus-visible`.

:::example {id="components/reference-link/state-focus" label="الرابط المرجعي عند التركيز عليه"}
:::

## إمكانية الوصول

- اكتب نص الرابط الذي يصف الوجهة. لا يمكن أن يحل المسار في التفسير محل اسم متاح لقارئات الشاشة.
- للحصول على رابط علامة تبويب جديد، أضف `rel="noopener"`، ضع `<i class="sf-reference-link__tab sf-icon" aria-hidden="true">arrow_outward</i>` بعد النص، وأضف نص `sf-reference-link__tab-words` المخفي بصريًا ("يفتح في علامة تبويب جديدة") لقارئات الشاشة. يضيف المكوّن الذكي هذا تلقائيًا.
- احذف `href` من رابط معطل بحيث لا يتلقى أي تركيز.
- في وضع التباين العالي، تستخدم حلقة التركيز لون تمييز النظام.

## الأصناف

| البند | الأصناف |
|:---|:---|
| بلوك | `sf-reference-link` |
| أجزاء | `sf-reference-link-left`, `sf-reference-link-text`, `sf-reference-link__copy`, `sf-reference-link__icon`, `sf-reference-link__label`, `sf-reference-link__link`, `sf-reference-link__main`, `sf-reference-link__meta`, `sf-reference-link__number`, `sf-reference-link__reason`, `sf-reference-link__start`, `sf-reference-link__tab`, `sf-reference-link__tab-words` |
| المعدّلات | `sf-reference-link--copy`, `sf-reference-link--gone`, `sf-reference-link--inline`, `sf-reference-link--line-1`, `sf-reference-link--line-1/2`, `sf-reference-link--line-2`, `sf-reference-link--plain` |
| الأحجام والأحجام | `sf-reference-link--size-1`, `sf-reference-link--size-1/2`, `sf-reference-link--size-2` |

هذه الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

هذه المتغيرات هي واجهة التصميم العامة للمكون. تتطلب إعادة التسمية والإزالة إشعارًا مسبقًا في سجل التغيير، تمامًا مثل تغييرات السمة. يتركها Framework غير محددة، حتى تتمكن من تحديدها على المكوّن (`.sf-reference-link`) أو أي سلف. أنها نمط حالة الراحة. تحوم، والتركيز، والضغط، والمعاقين، وأنماط الخطأ الأسبقية للحفاظ على تلك الحالات مرئية.

| المتغيّر | الوصف | افتراضي |
|:---|:---|:---|
| `--sf-reference-link-background-color` | ملء بطاقة الراحة. تحوم، الضغط، والدول المعوقين لديهم ملء الخاصة بهم. | `transparent` |
| `--sf-reference-link-border-color` | الحدود بطاقة يستريح. تحوم والدول المعوقين لها حدودها الخاصة. | `var(--sf-outline-variant)` |
| `--sf-reference-link-radius` | دائرة نصف قطرها بطاقة الزاوية. | `var(--sf-radius--ui)` |
| `--sf-reference-link-link-color` | لون الرابط. | `var(--sf-link)` |
| `--sf-reference-link-padding-inline` | الحشو في بداية ونهاية البطاقة. أُلغيت `plain`. | `var(--sf-space-1)`، اعتمادا على الحجم، وضع الخط، والمظهر |
| `--sf-reference-link-padding-block` | الحشو فوق وتحت محتوى البطاقة. أُلغيت `plain`. | `var(--sf-space-1)`، اعتمادا على الحجم، وضع الخط، والمظهر |
| `--sf-reference-link-gap` | الفجوة بين الرابط والنص التالي. | `var(--sf-space-1)`، اعتمادا على حجم ووضع الخط |

```css
.sf-reference-link {
  --sf-reference-link-radius: 0;
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تحددها والأجزاء المكوّنة تقرأها. قد تتغير أسماءها وتنفيذها مع أي إصدار، لذا اتركها غير محددة في رمز المشروع. تأتي الإعدادات الافتراضية من قاعدة الكتلة الأساسية (`.sf-reference-link`). فقط المُعدِّلات تحدد المتغيرات التي ليس لها افتراضي.

| المتغيّر | افتراضي | الضوابط. |
|:---|:---|:---|
| `--sf-reference-link--accent` | `var(--sf-primary)` | `color` |
| `--sf-reference-link--background-color` | `var(--sf-reference-link-background-color, transparent)` | `background-color` |
| `--sf-reference-link--border-color` | `var(--sf-reference-link-border-color, var(--sf-outline-variant))` | `border-color` |
| `--sf-reference-link--font-size` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-reference-link.sf-reference-link--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-reference-link--gap` | `var(--sf-space-1)` | `gap`, `padding-inline-end` |
| `--sf-reference-link--line-height` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-reference-link.sf-reference-link--size-1/2`: `var(--sf-text-height-1/2)` | `line-height`, `height`, `block-size`, `width`, `inline-size`, `font-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `padding-inline-start` |
| `--sf-reference-link--link` | `var(--sf-link)` | `color` |
| `--sf-reference-link--main-gap` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-reference-link.sf-reference-link--line-1/2`: `var(--sf-space-1/4)` | `gap`, `padding-inline-start` |
| `--sf-reference-link--padding-block` | `calc((var(--sf-ui-3--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-px))` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-reference-link--padding-inline` | `var(--sf-space-1)` | `padding-inline`, `padding-inline-end`, `inset-inline-end` |

## انظر أيضًا

- [الرابط](/ar/components/navigation/link/)
- [رابط مرجعي مكون ذكي](/ar/smart/content/reference-link/)
