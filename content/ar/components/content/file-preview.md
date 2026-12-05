---
title: "معاينة الملف"
description: "اعرض معاينة للملف بحسب نوعه قبل فتحه."
profile: reference
---

# معاينة الملف

:badge[sf-file-preview]{variant=outline scheme=on-surface size=1/2} :badge[1.5.0]{variant=outline scheme=on-surface size=1/2}

تعرض معاينة الملف ملفًا محددًا أو مرفقًا في صف واحد باستخدام رمزه أو صورته المصغرة واسمه وحجمه وإجراءاته. استخدمه في قوائم المرفقات أو قبل إرسال النموذج. استخدم [رفع الملفات](/ar/components/forms/file-upload/) لترقية التحميل وإعادة الإرسال.

## مثال

:::example {id="components/file-preview/overview" label="معاينة الملف"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى من الترميز. قم بترتيب أجزاء `sf-file-preview` في صف واحد: حاوية `sf-file-preview-holder` مع رمز `sf-icon`، وقسم `sf-file-preview-main` مع اسم `sf-file-preview-name` وحجم `sf-file-preview-size`، ثم `sf-file-preview-actions` للإجراءات.

- عرض اسم الملف كنص. يلف الترميز المستند إلى الصنف اسمًا طويلًا إلى سطرين ويقتطع النهاية بحذف. يقوم المكوّن الذكي باقتطاع الوسط للحفاظ على الامتداد مرئيًا.
- اختر رمزًا لنوع الملف، مثل `picture_as_pdf` لـ PDF أو `table_chart` لجدول بيانات أو `image` لصورة. أسفل الاسم، افصل النوع والحجم والتاريخ باستخدام " — ".
- لملف تم تحديده قبل إرسال النموذج، استخدم X المسمى "إزالة". لملف محفوظ، استخدم زر "حذف" واطلب التأكيد.
- استخدم [أزرار أيقونة](/ar/components/actions/icon-buttons/) الأصلي للإجراءات وقم بتضمين اسم الملف في اسم كل زر يمكن الوصول إليه.
- كتلة الإجراءات اختيارية. بدونها، تعرض المعاينة حاوية الأيقونة واسمها.
- المكوّن ليس لديه JavaScript من تلقاء نفسه. يعالج التطبيق الحذف والتنزيلات.
- يكتشف Loader ترميز `sf-file-preview` ويقوم بتحميل أنماط المكوّنات.

## الأشكال المتاحة

### المظهر

`sf-file-preview--chip`, `sf-file-preview--tile` • [المرجع](#الأصناف)

افتراضيا المعاينة هو صف في قائمة الملفات. استخدام `sf-file-preview--chip` لمرفق رسالة: رقاقة 48 بكسل عالية (44 على الهواتف) وتصل إلى 18rem واسعة، مع حاوية رمز 32 بكسل، اسم سطر واحد، نوع وحجم أدناه، وحجم 1/2 زر إزالة. استخدام `sf-file-preview--tile` لبلاط مكتبة الوسائط: صورة 4:3 فوق اسم سطر واحد وصف مع نوع وحجم أزرار 1/2.

:::example {id="components/file-preview/looks" label="مرفق وبلاطة"}
:::

### الصورة المصغّرة

استخدم رمز نوع الملف أو، للصور، صورة مصغرة `<img class="sf-file-preview-thumbnail">` تملأ الحاوية والمحاصيل عند الحواف.

:::example {id="components/file-preview/thumbnail" label="أيقونة النوع والصورة المصغّرة"}
:::

### السطح

`sf-file-preview--surface` • [المرجع](#الأصناف)

الصف الافتراضي شفاف بحيث يمكن وضعه داخل قائمة أو حقل. استخدم `sf-file-preview--surface` لإضافة تعبئة وحشوة لملف مستقل على الصفحة.

:::example {id="components/file-preview/surface" label="السطح"}
:::

### العرض المصغّر

`sf-file-preview--compact` • [المرجع](#الأصناف)

تظهر طريقة العرض المدمجة فقط حاوية نوع الملف `sf-file-preview-extension`، وهي مناسبة لشبكة مرفقات كثيفة أو حقل إدخال. الاسم مخفي بصريًا، لذا قم بإعطاء الحاوية `role="img"` وتعيين `aria-label` على اسم الملف.

:::example {id="components/file-preview/compact" label="معاينات مصغّرة لثلاثة ملفات"}
:::

## الحالات

### معطّل

استخدم `disabled` أو `aria-disabled="true"` لكتم الصف بأكمله. أضف أيضًا السمة الأصلية `disabled` إلى كل زر إجراء. تترك صنف الصف وحدها الأزرار نشطة.

:::example {id="components/file-preview/disabled" label="ملف معطّل"}
:::

### جارٍ الرفع

أثناء التحميل، ضع [مؤشر التقدم المحرز](/ar/components/feedback/progress-bar/) (`sf-file-preview-progress`) مع النسبة المئوية أسفل الاسم. أضف `aria-busy="true"` إلى الصف واترك إجراء الإلغاء متاحًا فقط.

:::example {id="components/file-preview/uploading" label="رفع ملف قيد التنفيذ"}
:::

### خطأ

`sf-file-preview--error` • [المرجع](#الأصناف)

إذا فشل التحميل، أعط الصف `sf-file-preview--error`شرح السبب في `sf-file-preview-error` تحت اسم، وتقديم إعادة المحاولة (`sf-file-preview-retry`وحذف. استخدام الكلمات لشرح الخطأ جنبا إلى جنب مع اللون.

:::example {id="components/file-preview/error" label="فشل رفع الملف"}
:::

## إمكانية الوصول

- قم بتضمين الإجراء واسم الملف في اسم كل زر يمكن الوصول إليه، على سبيل المثال "حذف Report.pdf".
- إخفاء رمز النوع (`aria-hidden="true"`) وإعطاء صورة مصغرة بجوار اسم مرئي `alt=""`.
- قم بوضع علامة على قائمة الملفات التي تحتوي على عناصر `<ul>` و `<li>`.
- بعد إزالة ملف، انقل التركيز إلى ملف مجاور أو زر منتقي الملفات. أعلن عن النتيجة في منطقة الحالة.
- في وضع التباين العالي، يكون لحاوية الأيقونة والسطح حدودًا بلون النص.

## الأصناف

| البند | الأصناف |
|:---|:---|
| بلوك | `sf-file-preview` |
| أجزاء | `sf-file-preview-actions`, `sf-file-preview-badge`, `sf-file-preview-error`, `sf-file-preview-extension`, `sf-file-preview-fit`, `sf-file-preview-full`, `sf-file-preview-holder`, `sf-file-preview-holder--picture`, `sf-file-preview-list`, `sf-file-preview-list-add`, `sf-file-preview-list-hint`, `sf-file-preview-list-input`, `sf-file-preview-list-message`, `sf-file-preview-main`, `sf-file-preview-name`, `sf-file-preview-play`, `sf-file-preview-progress`, `sf-file-preview-question`, `sf-file-preview-retry`, `sf-file-preview-retry-icon`, `sf-file-preview-said`, `sf-file-preview-size`, `sf-file-preview-thumbnail` |
| المعدّلات | `sf-file-preview--chip`, `sf-file-preview--compact`, `sf-file-preview--error`, `sf-file-preview--surface`, `sf-file-preview--tile` |

هذه الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

هذه المتغيرات هي واجهة التصميم العامة للمكون. تتطلب إعادة التسمية والإزالة إشعارًا مسبقًا في سجل التغيير، تمامًا مثل تغييرات السمة. يتركها Framework غير محددة، حتى تتمكن من تحديدها على المكوّن (`.sf-file-preview`) أو أي سلف. أنها نمط حالة الراحة. تحوم، والتركيز، والضغط، والمعاقين، وأنماط الخطأ الأسبقية للحفاظ على تلك الحالات مرئية.

| المتغيّر | الوصف | افتراضي |
|:---|:---|:---|
| `--sf-file-preview-background-color` | ملء الصف. شفاف في بقية، أو لون الحاوية مع `surface`. | `transparent`، اعتمادا على متغير السطح |
| `--sf-file-preview-padding` | حشوة الصف. لا شيء في الراحة، أو خطوة واحدة للتباعد مع `surface`. | `var(--sf-space-0)`، اعتمادا على متغير السطح |
| `--sf-file-preview-radius` | نصف قطر زاوية الصف | `var(--sf-radius--ui)` |
| `--sf-file-preview-gap` | الفجوة بين الصورة المصغرة والاسم والإجراءات. | `var(--sf-space-1/2)` |
| `--sf-file-preview-holder-size` | حجم مربع المصغر. | `var(--sf-ui-2--control-height)` |
| `--sf-file-preview-holder-background-color` | ملء الأظافر خلف الرمز. | `var(--sf-surface-container)` |
| `--sf-file-preview-holder-color` | أيقونة الملف في الصورة المصغرة. | `var(--sf-on-surface-variant)` |

```css
.sf-file-preview {
  --sf-file-preview-radius: 0;
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تحددها والأجزاء المكوّنة تقرأها. قد تتغير أسماءها وتنفيذها مع أي إصدار، لذا اتركها غير محددة في رمز المشروع. تأتي الإعدادات الافتراضية من قاعدة الكتلة الأساسية (`.sf-file-preview`). فقط المُعدِّلات تحدد المتغيرات التي ليس لها افتراضي.

| المتغيّر | افتراضي | الضوابط. |
|:---|:---|:---|
| `--sf-file-preview--background-color` | `var(--sf-file-preview-background-color, transparent)` | `background-color` |
| `--sf-file-preview--gap` | `var(--sf-file-preview-gap, var(--sf-space-1/2))` | `grid-gap`, `gap` |
| `--sf-file-preview--inset` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-file-preview.sf-file-preview--chip`: `calc((var(--sf-ui-2--control-height) - var(--sf-ui-1/2--control-height)) / 2)` | `--sf-file-preview--gap`, `--sf-file-preview--padding` |
| `--sf-file-preview--padding` | `var(--sf-file-preview-padding, var(--sf-space-0))` | `--sf-file-preview--padding-block`, `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `padding-inline-start`, `padding-inline-end` |
| `--sf-file-preview--padding-block` | `var(--sf-file-preview--padding)` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end` |
| `--sf-file-preview--radius` | `var(--sf-file-preview-radius, var(--sf-radius--ui))` | `border-start-start-radius`, `border-start-end-radius`, `border-end-start-radius`, `border-end-end-radius` |
| `--sf-file-preview-holder--background-color` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-file-preview .sf-file-preview-holder`: `var(--sf-file-preview-holder-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-file-preview-holder--color` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-file-preview .sf-file-preview-holder`: `var(--sf-file-preview-holder-color, var(--sf-on-surface-variant))` | `color` |
| `--sf-file-preview-holder--radius` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-file-preview .sf-file-preview-holder`: `var(--sf-radius--ui)` | `border-radius` |
| `--sf-file-preview-holder--size` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-file-preview .sf-file-preview-holder`: `var(--sf-file-preview-holder-size, var(--sf-ui-2--control-height))` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-file-preview-list--inset` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-file-preview-list`: `calc((var(--sf-file-preview-list--rung) - var(--sf-file-preview-list--tile)) / 2)` | `--sf-file-preview--gap`, `--sf-file-preview--padding`, `gap`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-file-preview-list--rung` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-file-preview-list`: `var(--sf-ui-3--control-height)` | `--sf-file-preview-list--inset`, `height`, `block-size`, `min-height`, `min-block-size` |
| `--sf-file-preview-list--tile` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-file-preview-list`: `var(--sf-ui-1--control-height)` | `--sf-file-preview-list--inset`, `--sf-file-preview-holder--size`, `margin-inline-start` |
| `--sf-file-preview-name--color` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-file-preview .sf-file-preview-name`: `var(--sf-on-surface)` | `color` |
| `--sf-file-preview-name--font-family` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-file-preview .sf-file-preview-name`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-preview-name--font-size` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-file-preview .sf-file-preview-name`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-preview-name--font-weight` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-file-preview .sf-file-preview-name`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-preview-name--line-height` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-file-preview .sf-file-preview-name`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-file-preview-size--color` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-file-preview .sf-file-preview-size`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-file-preview-size--font-family` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-file-preview .sf-file-preview-size`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-preview-size--font-size` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-file-preview .sf-file-preview-size`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-file-preview-size--font-weight` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-file-preview .sf-file-preview-size`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-preview-size--line-height` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-file-preview .sf-file-preview-size`: `var(--sf-text-height-1/2)` | `line-height` |

## انظر أيضًا

- [تنزيل ملف](/ar/components/actions/download-file/)
- [رفع الملفات](/ar/components/forms/file-upload/)
- [معاينة الملف المكوّن الذكي](/ar/smart/content/file-preview/)
