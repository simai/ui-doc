---
title: "مقياس التقدّم"
description: "مثّل المستوى أو نسبة الاكتمال بمقياس مقسّم إلى مقاطع."
profile: reference
---

# مقياس التقدّم

:badge[sf-progress-scale]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

يقسم مقياس التقدم العملية إلى عشرة قطاعات، واحد لكل عشر نقاط مئوية. استخدمه عندما يكون شريط مستمر تجريديًا للغاية، مثل إكمال الملف الشخصي أو خطوات الإعداد. للحصول على قيمة متغيرة بسلاسة، استخدم [شريط التقدم](/ar/components/feedback/progress-bar/). مع `data-steps`، يعرض المقياس مستوى في 2  —  10 شرائح، مثل "4 of 5".

## مثال

:::example {id="components/progress-scale/basic" label="المقياس عند ٦٠٪"}
:::

## بنية HTML

ابدأ بكتلة واحدة فارغة من `sf-progress-scale` وسماتها. يبني البرنامج النصي `sf-progress-scale-container` مع عشرة قطاعات `sf-progress-scale-block` وعلامة `sf-progress-scale-text` تظهر النسبة المئوية.

- تعيين `data-value` من 0 إلى 100. العد المقطع شغل جولات أسفل: 31٪ يملأ ثلاثة قطاعات، وملء الرابع في 40٪.
- استخدم `data-meter="true"` لكمية محدودة (`role="meter"`) بدلاً من تقدم المهمة.
- ضبط الحجم مع `data-size` والحالة مع `data-tone`. يطبق البرنامج النصي فئات مطابقة `sf-progress-scale--size-*` و `sf-progress-scale--<status>` و `sf-progress-scale--<multiple-of-ten>` ويزيل الأصناف الأخرى. اترك هذه الأصناف إلى البرنامج النصي.
- تعيين `data-steps` من 2 إلى 10 لعرض العديد من الشرائح (انظر [المستوى](#المستوى)).
- `data-warning-at` و `data-error-at` تعيين عتبات النسبة المئوية. الأول ينطبق لون التحذير والثاني لون الخطأ ما لم يحدد `data-tone` حالة أكثر شدة.
- `data-show-text="false"` يخفي التسمية الرقمية.
- تعيين اسم المقياس مع `data-label` وتوفير صياغة بديلة لقراء الشاشة مع `data-value-text`.

## الأشكال المتاحة

### الحالة

الحالة تحدد لون التعبئة للأجزاء المكتملة. بدون سمة الحالة، يستخدمون لون السمة الأساسي. يقبل `data-tone` `neutral` (رمادي) و `info` و `success` و `warning` و `error`.

:::example {id="components/progress-scale/status" label="حالات مقياس التقدّم"}
:::

### المستوى

`sf-progress-scale--level` • [مرجع الفصل](#الأصناف)

تعيين `data-steps` بين 2 و 10 لإظهار مستوى بدلا من نسبة مئوية. مع `data-steps="5"` و `data-value="80"`، تضيء أربعة قطاعات، ويظهر التسمية "4 من 5"، ويعلن قارئ الشاشة 4 من 5. عدد الأجزاء يدور، كما تفعل النسب المئوية. استخدم `data-value-text` للحصول على قيمة وصفية مثل "جيد" لقوة كلمة المرور. ينطبق البرنامج النصي `sf-progress-scale--level` تلقائيًا.

:::example {id="components/progress-scale/level" label="مستوى بخمسة مقاطع"}
:::

### الحجم

الخطوات الخمس `data-size` (`1/3`، `1/2`، `1`، `2`، `3`) تغير ارتفاع القطعة وحجم خط التسمية. يبقى عدد الشرائح كما هو. الحجم الافتراضي هو `1`.

:::example {id="components/progress-scale/sizes" label="أحجام مقياس التقدّم"}
:::

### ضمن سطر النصّ

`sf-progress-scale--line-1/2`, `sf-progress-scale--line-1`, `sf-progress-scale--line-2` • [مرجع الفصل](#الأصناف)

`sf-progress-scale--line-1/2` و `sf-progress-scale--line-1` و `sf-progress-scale--line-2` تناسب المقياس في سطر من النص في خطوة الحجم المقابلة. تأخذ الكتلة ارتفاع الخط وتجلس التسمية على يمين الأجزاء، مع الحفاظ على ارتفاع صفوف الجدول أو القائمة.

:::example {id="components/progress-scale/line" label="مقياس التقدّم ضمن سطر النصّ"}
:::

## إمكانية الوصول

- يحدد البرنامج النصي `role="progressbar"` و `aria-valuemin="0"` و `aria-valuemax="100"` و `aria-valuenow` على الكتلة. يخفي حاوية القطعة مع `aria-hidden="true"`.
- قم بتعيين الاسم مع `data-label` أو ربط تسمية مرئية مع `aria-labelledby`. بدون اسم، تعلن قارئات الشاشة عن الرقم فقط.
- إذا كانت النسبة المئوية غير واضحة، استخدم `data-value-text` لقيمة مثل "3 من 10 خطوات". يصبح `aria-valuetext`.

## JavaScript

يجد البرنامج النصي كتل `.sf-progress-scale` على تحميل الصفحة وفي الترميز المدرج لاحقًا. قم بتحديث مقياس تم تقديمه باستخدام `SF.ProgressScale.setState(element, state)`. الحقول `value` و `size` و `status` و `showText` و `label` و `valueText` و `meter` و `steps` و `warningAt` و `errorAt` تتوافق مع السمات. `SF.ProgressScale.getState(element)` ترجع القيم الحالية.

:::example {id="components/progress-scale/update" label="تغيير القيمة برمجيًا"}
:::

```js
const scale = document.querySelector('#profile-progress');
SF.ProgressScale.setState(scale, {value: 80});
```

يسجل المكوّن صنف `ProgressScale`. يتوفر `SF.Loader` بحلول الوقت الذي تطلق فيه `sf-loader-init` النار على `window`. يمر `SF.Loader.ready('ProgressScale', callback)` الصنف إلى رد الاتصال بمجرد تسجيله.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ProgressScale', (ProgressScale) => {
  const scale = new ProgressScale({param: {value: 30, size: '1', label: 'اكتمال الملف الشخصي'}});
  document.querySelector('#profile').append(scale.render());
}));
```

المعلمات: `value`، `size`، `status`، `showText`، `label`، `valueText`، `meter`، `steps`، `warningAt`، و`errorAt`. المكوّن لا يرسل أي أحداث.

## الأصناف

| الدور | الأصناف |
|:---|:---|
| بلوك | `sf-progress-scale` |
| أجزاء | `sf-progress-scale-block`, `sf-progress-scale-container`, `sf-progress-scale-text` |
| المعدّلات | `sf-progress-scale--10`, `sf-progress-scale--100`, `sf-progress-scale--20`, `sf-progress-scale--30`, `sf-progress-scale--40`, `sf-progress-scale--50`, `sf-progress-scale--60`, `sf-progress-scale--70`, `sf-progress-scale--80`, `sf-progress-scale--90`, `sf-progress-scale--error`, `sf-progress-scale--info`, `sf-progress-scale--level`, `sf-progress-scale--line-1`, `sf-progress-scale--line-1/2`, `sf-progress-scale--line-2`, `sf-progress-scale--neutral`, `sf-progress-scale--success`, `sf-progress-scale--warning` |
| الأحجام والأحجام | `sf-progress-scale--size-1`, `sf-progress-scale--size-1/2`, `sf-progress-scale--size-1/3`, `sf-progress-scale--size-2`, `sf-progress-scale--size-3` |

هذه الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

استخدم هذه المتغيرات لتخصيص المكوّن. مثل السمات، تكون أسمائهم مستقرة. تتطلب إعادة تسمية أو إزالة واحدة إشعارًا مسبقًا في سجل التغيير. يترك Framework هذه المتغيرات غير محددة، بحيث يمكنك تعيينها على المكوّن نفسه (`.sf-progress-scale`) أو أي سلف. أنها نمط حالة الراحة. تحوم، والتركيز، والضغط، وتعطيل، وأنماط الخطأ الأسبقية بحيث تظل تلك الحالات مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:---|:---|:---|
| `--sf-progress-scale-fill-color` | املأ اللون للأجزاء المكتملة. عند إلغاء تعيين، يستخدمون لون السمة الأساسي أو لون الحالة الحالي. | `var(--sf-primary)` (يختلف حسب الحالة) |
| `--sf-progress-scale-track-color` | شرائح غير مملوءة. | `var(--sf-surface-container)` |
| `--sf-progress-scale-segment-gap` | الفجوة بين الأجزاء العشرة. | `var(--sf-a2)` |
| `--sf-progress-scale-radius` | زوايا كل قطعة. | `var(--sf-radius-1/3)` |
| `--sf-progress-scale-color` | نسبة مئوية مرئية. | `var(--sf-on-surface-variant)` |
| `--sf-progress-scale-gap` | الفجوة بين القطاعات والنسبة المئوية. | `var(--sf-space-1/4)` (يختلف حسب الحجم) |

```css
.sf-progress-scale {
  --sf-progress-scale-radius: 0;
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تضبطها والأجزاء المكوّنة تقرأها. قد تتغير أسماءها وتنفيذها في أي إصدار، لذلك تجنب تعيينها في أنماط المشروع. تأتي الإعدادات الافتراضية من قاعدة الكتلة الأساسية (`.sf-progress-scale`). حيث لا يتم سرد أي افتراضي، فقط المُعدِّلات تحدد المتغير.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:---|:---|:---|
| `--sf-progress-scale--fill-color` | `var(--sf-progress-scale-fill-color, var(--sf-primary))` | `background-color` |
| `--sf-progress-scale--font-size` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-progress-scale--size-1/3`: `var(--sf-text-size-1/4)` | `font-size` |
| `--sf-progress-scale--gap` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-progress-scale--size-1/3`: `var(--sf-progress-scale-gap, var(--sf-space-1/4))` | `gap` |
| `--sf-progress-scale--line-height` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-progress-scale--size-1/3`: `var(--sf-text-height-1/4)` | `line-height` |
| `--sf-progress-scale-container--height` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-progress-scale--size-1/3 .sf-progress-scale-container`: `var(--sf-a4)` | `height` |

## انظر أيضًا

- [شريط التقدّم](/ar/components/feedback/progress-bar/)
- [مقياس التقدم مكون ذكي](/ar/smart/feedback/progress-scale/)
