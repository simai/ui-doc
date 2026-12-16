---
title: "تنزيل ملف"
description: "نزّل ملفًا واعرض اسمه وحجمه بجوار إجراء التنزيل."
profile: reference
---

# تنزيل ملف

:badge[sf-download-file]{variant=outline scheme=on-surface size=1/2} :badge[1.7.3]{variant=outline scheme=on-surface size=1/2}

قدم رابط ملف كإجراء واحد مع رمز التنزيل والاسم والحجم. استخدمه للمرفقات والتقارير والمستندات التي يحفظها القراء على أجهزتهم.

## مثال

:::example {id="components/download-file/overview" label="رابط ملف"}
:::

## بنية HTML

المثال يعشش `sf-download-file__body` داخل `a.sf-download-file`، ثم `sf-download-file__main` داخل الجسم. تحتوي المنطقة الرئيسية على رمز `sf-download-file__icon` و `sf-download-file__text`. يتضمن النص اسم ملف `sf-download-file__name` وخط `sf-download-file__meta` مع `sf-download-file__type` و `sf-download-file__size`.

- نوع الملف وحجمه في `sf-download-file__meta` مرئيان ولكن مخفيان عن قارئات الشاشة (`aria-hidden="true"`). بالنسبة لقارئات الشاشة، يوضح `sf-download-file__said` داخل الاسم، كما هو الحال في "، PDF، 2.4 ميغابايت".
- رابط إلى ملف جاهز مع `<a>` عنصر و صالح `href`. ال `download` السمة sets الاسم من ملفّ.
- إذا كان يجب على التطبيق إعداد الملف ولم يكن هناك URL بعد، فاستخدم `<button type="button">`. ينبعث البرنامج النصي من حدث، ويبدأ التطبيق في إعداد الملف (انظر JavaScript أدناه). استخدم رابطًا بمجرد توفر URL.
- قدم حجم الملف مقدمًا. إذا كان `sf-download-file__size` فارغًا، يرسل البرنامج النصي طلب `HEAD` إلى `href` ويقرأ `content-length`. بالنسبة إلى نطاق خارجي، يعتمد ذلك على إعدادات CORS الخاصة به.
- علامة رمز الزخرفية مع `aria-hidden="true"`.
- تقوم صنف `DownloadFile` (انظر JavaScript أدناه) ببناء الصف بأكمله، بما في ذلك النص لقارئات الشاشة.

## الأشكال المتاحة

### الحجم

الأحجام `1/3` و `1/2` و `1` و `2` و `3` الحشوة والنصوص والثغرات والأيقونة معاً. يتطابق كل صف مع ارتفاع زر من نفس الحجم: 28 أو 32 أو 40 أو 48 أو 56 بكسل على شاشة عريضة. الافتراضي هو حجم `1`. تطابق النص المحيط. استخدم `1/2` لقائمة مرفقات مدمجة و `1` أو `2` للحصول على بطاقة مستند.

:::example {id="components/download-file/sizes" label="أحجام صفّ التنزيل"}
:::

### العرض

الصف يناسب النص الخاص به حتى عرض الحاوية. إضافة `sf-download-file--full-width` لملء الحاوية. ملف اسم يلتف في الفراغات دون اقتطاع. نوع وحجم التحرك تحت الاسم عند نفاد المساحة. على الهواتف, أنها تظهر دائماً أسفله.

:::example {id="components/download-file/width" label="عرض الصفّ"}
:::

يعرض [مكون ذكي](/ar/smart/actions/download-file/) إعداد الملف مع حلقة تقدم، وخطأ في زر إعادة المحاولة، وملف جاهز بجوار الزر.

## الحالات

الخلفية والحدود تغيير اللون تلقائيا على تحوم والصحافة.

### معطّل

على زر, استخدام السمة `disabled` الأصلي. على وصلة, إزالة `href` وإضافة الصنف `disabled` و`aria-disabled="true"`. الصف يظهر الرمادي ولا يفعل شيئا عند تفعيلها. تعيين هذه الحالة في الترميز بحيث يعمل قبل تحميل البرنامج النصي. أبدا ترك العمل `href` على رابط معطل.

:::example {id="components/download-file/disabled" label="معطّل"}
:::

### التركيز

يظهر علامة التبويب إلى الصف حلقة `:focus-visible`. يستخدم المثال صنف `focus-visible`، التي تتعامل معها CSS بنفس طريقة `:focus-visible`.

:::example {id="components/download-file/state-focus" label="صفّ التنزيل عند التركيز عليه"}
:::

## إمكانية الوصول

- اسم الملف المرئي يوفر الاسم الذي يمكن الوصول إليه. إذا كانت هناك حاجة إلى مزيد من التفاصيل، فاستخدم `aria-label` لتضمين الاسم والشكل، كما هو الحال في "تنزيل التقرير، PDF، 2.4 ميغابايت".
- إبقاء الروابط والأزرار الأصلية. أدخل ينشط وصلة. أدخل أو الفضاء ينشط زر.
- يوجد رابط بدون `href` خارج ترتيب علامة التبويب. أضف نصًا توضيحيًا بجانبه إذا كان المستخدمون بحاجة إلى معرفة سبب عدم توفر الملف.
- إذا كان الطلب يقوم بإعداد الملف عند الطلب، فأعلن عن التقدم والانتهاء في منطقة الحالة (`role="status"`).
- تتبع محاذاة النص اتجاه الكتابة.

## JavaScript

عند تحميل الصفحة، يربط البرنامج النصي عناصر `.sf-download-file` الموجودة. اربط العناصر التي يتم إدخالها لاحقًا مع `SF.DownloadFile.bind(element)`. استخدم `SF.DownloadFile.unbind(element)` لفصل صف واحد أو `SF.DownloadFile.initAll(root)` لربط جميع الصفوف داخل `root` (الافتراضات إلى المستند بأكمله). عند التنشيط، يصدر الصف حدثًا `sf-download-file:click` بفقاعة مع حقول `detail` هذه.

| الحقل | القيمة |
|:---|:---|
| `href` | ملف URL أو سلسلة فارغة |
| `fileName` | أول قيمة متاحة من السمة `download` أو `data-file-name` أو نص اسم الملف |
| `download` | ما إذا كان `download` موجودًا أو تم تعيين `data-download="true"` |

لا يزال الرابط يتبع URL بعد الحدث. بالنسبة إلى زر يحتوي على URL في `href`، يبدأ البرنامج النصي التنزيل. يقوم الزر بدون URL بإصدار الحدث فقط، تاركًا إعداد الملف للتطبيق. لا يصدر الصف المعطل أي حدث.

:::example {id="components/download-file/action" label="زرّ يطلب من التطبيق تجهيز الملف"}
:::

```js
document.addEventListener('sf-download-file:click', (event) => {
  console.log('طُلب الملف', event.detail.fileName);
});
```

العنصر يسجل ال `DownloadFile` الطبقة، الذي يبني صف من `fileName`, `fileSize`, `fileType` (نوع الملف المرئي والمنطوق، مثل `PDF`), `href`, `download`, `disabled`, `size`, `icon`, `target`—  و `fullWidth` (ملء عرض الحاوية). فإنه يخلق وصلة عندما تعطى URL وزر عند تعطيل أو عندما لا URL متاح. `SF.Loader` متاح عندما `window` حرائق `sf-loader-init`. بمجرد تسجيل الصف، `SF.Loader.ready('DownloadFile', callback)` يمررها إلى الاستدعاء.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('DownloadFile', (DownloadFile) => {
  const file = new DownloadFile({
    param: {fileName: 'Q3_report.pdf', fileType: 'PDF', fileSize: '2.4 MB', href: '/files/report-q3.pdf', download: true},
  });
  document.querySelector('#attachments').append(file.render());
}));
```

## الأصناف

| الصنف | الأصناف |
|:---|:---|
| بلوك | `sf-download-file` |
| أجزاء | `sf-download-file__body`, `sf-download-file__end`, `sf-download-file__icon`, `sf-download-file__line`, `sf-download-file__live`, `sf-download-file__main`, `sf-download-file__meta`, `sf-download-file__name`, `sf-download-file__reason`, `sf-download-file__ring`, `sf-download-file__said`, `sf-download-file__size`, `sf-download-file__spinner`, `sf-download-file__stack`, `sf-download-file__stack--full-width`, `sf-download-file__status`, `sf-download-file__tab`, `sf-download-file__tab-words`, `sf-download-file__text`, `sf-download-file__tip`, `sf-download-file__type` |
| المعدّلات | `sf-download-file--error`, `sf-download-file--full-width`, `sf-download-file--narrow`, `sf-download-file--offer`, `sf-download-file--preparing`, `sf-download-file--ready`, `sf-download-file--retry-icon` |
| الأحجام والأحجام | `sf-download-file--size-1/2`, `sf-download-file--size-1/3`, `sf-download-file--size-2`, `sf-download-file--size-3` |

الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

تدير [مكون ذكي](/ar/smart/actions/download-file/) حالات الإعداد والخطأ الخاصة بها، بما في ذلك `--preparing` و `--offer` و `--ready` و `--error` و `--retry-icon` و `--narrow` وأجزاء `__ring` و `__spinner` و `__stack` و `__status` و `__reason` و `__tip` و `__live` و `__end`. اترك هذه للمكون.

## المتغيّرات

### التخصيص

هذه المتغيرات العامة لها أسماء مستقرة. إعادة تسمية أو إزالة واحدة يتبع نفس مجلة التغيير وعملية إشعار مسبق كسمة. Framework يتركها غير محددة، حتى تتمكن من تعيينها على المكوّن (`.sf-download-file`) أو سلف. أنها تتحكم في مظهر الراحة. تحوم، والتركيز، والضغط، وتعطيل، وأنماط الخطأ الأسبقية بحيث تبقى كل حالة مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:---|:---|:---|
| `--sf-file-download-background-color` | ملء بطاقة الراحة. تحوم، الضغط، وحالات المعوقين استخدام التعبئة الخاصة بهم. | `transparent` |
| `--sf-file-download-border-color` | الحدود بطاقة يستريح. تحوم والدول المعوقين استخدام الألوان الخاصة بهم. | `var(--sf-outline-variant)` |
| `--sf-file-download-radius` | نصف قطر الزاوية للبطاقة. | `var(--sf-radius--ui)` |
| `--sf-file-download-padding` | المسافة بين المحتوى والحدود بطاقة. طرح الحدود من الخطوة حجم الرأسي والحشو الجانب زر يبقي البطاقة طويل القامة مثل زر من نفس الحجم. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)) calc(var(--sf-ui-1--space-x) - var(--sf-px))`، يختلف حسب الحجم |
| `--sf-file-download-gap` | الفجوة بين الرمز والاسم وبين الاسم والحجم. يطابق حشو التسمية على زر من نفس الحجم. | `var(--sf-ui-1--text-space-x)`، يختلف حسب الحجم |
| `--sf-file-download-icon-size` | تحميل حجم الرمز. يطابق الرمز على زر من نفس الحجم (ارتفاع النص). | `var(--sf-text-height-1)`، يختلف حسب الحجم |
| `--sf-file-download-icon-color` | تحميل رمز اللون. الدولة المعوقين يستخدم لونه الخاص. | `var(--sf-primary)` |

```css
.sf-download-file {
  --sf-file-download-radius: 0;
}
```

### الأجزاء الداخلية

تحدد المُعدِّلات المتغيرات الداخلية المتبقية وتقرأها أجزاء المكوّن. يمكن أن تتغير أسماءها وتنفيذها في أي إصدار. تجنب تعيينها في مشروعك. تأتي الإعدادات الافتراضية من القواعد الأساسية (`.sf-download-file`). حيث لا يتم عرض أي افتراضي، فقط المُعدِّلات تحدد القيمة.

| المتغيّر | افتراضي | الضوابط. |
|:---|:---|:---|
| `--sf-download-file--accent` | `var(--sf-primary)` | `color` |
| `--sf-download-file--background-color` | `var(--sf-file-download-background-color, var(--sf-download-file-background-color, transparent))` | `background-color` |
| `--sf-download-file--border-color` | `var(--sf-file-download-border-color, var(--sf-download-file-border-color, var(--sf-outline-variant)))` | `border-color` |
| `--sf-download-file--border-width` | `var(--sf-px)` | `padding` |
| `--sf-download-file--end-inset` | `var(--sf-ui-1--space-y-tightness-low)` | `margin-top`, `margin-bottom`, `margin-block`, `margin-inline-start` |
| `--sf-download-file--error-gap` | `var(--sf-space-1/2)` | `grid-column-gap`, `-moz-column-gap`, `column-gap` |
| `--sf-download-file--error-padding` | `var(--sf-space-1/2)` | `padding` |
| `--sf-download-file--gap` | `var(--sf-ui-1--text-space-x)` | `gap`, `margin-inline-start` |
| `--sf-download-file--icon-size` | `var(--sf-text-height-1)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size`, `--sf-progress-ring--step-size`, `font-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `margin-inline-start` |
| `--sf-download-file--note-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-download-file--note-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-download-file--padding-block` | `var(--sf-ui-1--space-y-tightness-default)` | `padding`, `margin-inline-start` |
| `--sf-download-file--padding-inline` | `var(--sf-ui-1--space-x)` | `padding`, `margin-inline-start` |
| `--sf-download-file--text-height` | `var(--sf-text-height-1)` | `line-height`, `--sf-download-file--icon-size` |
| `--sf-download-file--text-size` | `var(--sf-text-size-1)` | `font-size` |

## انظر أيضًا

- [معاينة الملف](/ar/components/content/file-preview/)
- [تنزيل الملف مكون ذكي](/ar/smart/actions/download-file/)
