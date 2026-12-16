---
title: "أدوار الألوان"
description: "تبيّن أدوار الألوان الغرض من كل لون وتربطه بدرجة من اللوحة في كل سمة."
---

# أدوار الألوان

يحدّد دور اللون وظيفته ويختار له درجة من اللوحة في كل سمة. وهكذا تستخدم المكوّنات الدور نفسه في السمتين الفاتحة والداكنة.

## ما دور اللون؟

**دور اللون** رمز يحمل اسم وظيفته، مثل لون التمييز الرئيسي أو خلفية منطقة أو نص على خلفية خطأ أو حدّ.

تستخدم المكوّنات والأدوات أدوارًا لاختيار ألوانها. يطلب الزر `--sf-primary` وتحدّد السمة درجته.

للتحويم والتحديد والضغط أدوار خاصة، منها `-hover` و`-active` و`-state-*`. طبّقها باستخدام خاصية CSS قياسية أو أداة.

## الأدوار وألوان المحتوى والحاويات

لكل لون تمييز أو حالة **مجموعة أدوار**. ينطبق النمط نفسه على `primary` و`secondary` و`tertiary` و`success` و`warning` و`error` و`info`. يوضّح الجدول مجموعة `primary`.

| الدور | الغرض | السمة الفاتحة | السمة الداكنة |
|:---|:---|:---|:---|
| `--sf-primary` | تعبئة تمييز مصمتة ونص وأيقونات | الدرجة 40 | الدرجة 80 |
| `--sf-primary-hover` / `-active` | لون التمييز عند التحويم أو الضغط | 35 / 30 | 85 / 90 |
| `--sf-on-primary` | النص والأيقونات على `--sf-primary` | أبيض | الدرجة 20 |
| `--sf-primary-container` | خلفية تمييز خفيفة | الدرجة 50 بعتامة 12٪ | الدرجة 50 بعتامة 24٪ |
| `--sf-primary-container-hover` / `-active` | الحاوية عند التحويم أو الضغط | 16% / 20% | 28% / 32% |
| `--sf-on-primary-container` | النص والأيقونات على الحاوية | الدرجة 10 | الدرجة 90 |
| `--sf-on-primary-container-graphic` | الرسوم الكبيرة على الحاوية | الدرجة 50 | الدرجة 60 |
| `--sf-primary-state-hover` / `-select` / `-active` | طبقة حالة فوق أي سطح | الدرجة 50 بعتامة 4 أو 8 أو 12٪ | الدرجة 90 بعتامة 4 أو 8 أو 12٪ |
| `--sf-primary-container-strong` | طبقة تمييز أقوى | الدرجة 50 بعتامة 24٪ | الدرجة 90 بعتامة 24٪ |
| `--sf-primary-outline` | حدّ بلون التمييز | الدرجة 50 | الدرجة 60 |

استخدم مجموعات الأدوار كما يأتي:

- **قرِن الخلفية بلون محتواها.** استخدم `--sf-on-primary` على `--sf-primary`، و`--sf-on-primary-container` على `--sf-primary-container`. يحافظ كل زوج على التباين في السمتين. أما الزوج غير المتوافق، مثل `--sf-on-surface` على `--sf-primary`، فقد يحقق التباين المطلوب في سمة واحدة فقط.
- **اختر مقدار البروز.** استخدم تعبئة مصمتة بلون التمييز للإجراء الرئيسي في الشاشة. ولزر خفيف اللون أو شارة حالة أو صف محدّد، استخدم الحاوية.
- **الحاويات شبه شفافة.** تمتزج الدرجة 50 مع السطح تحتها، فتظل الحاوية واضحة على صفحة بيضاء أو خلفية رمادية أو لوحة مرتفعة. راجع [العتامة](/ar/guide/colour/transparency/).
- **للسمة الداكنة درجاتها الخاصة.** يصبح لون التمييز المصمت أفتح (الدرجة 80)، والنص فوقه أغمق (الدرجة 20)، فيبقى مقروءًا.

هكذا تستخدم الأزرار الأدوار:

| نمط الزر | الخلفية | النص والأيقونة |
|:---|:---|:---|
| ممتلئ (`default`) | `--sf-primary` | `--sf-on-primary` |
| خفيف اللون (`tonal`) | `--sf-primary-container` | `--sf-on-primary-container` |
| ذو إطار (`outline`)، `ghost` | شفافة | `--sf-primary` |
| ممتلئ أو خفيف اللون في حالة التعطيل | `--sf-surface-disabled` | `--sf-on-surface-disabled` |

يحدّد إعداد `scheme` في المكوّن مجموعة الأدوار. مثلًا، يستخدم `scheme="primary"` المجموعة الرئيسية، بينما يستخدم `scheme="on-surface"` ألوان المحتوى المحايدة. راجع [إعدادات المكوّن](/ar/guide/components/settings/).

تعرض العيّنات أدناه متغيرات الإصدار الحالي. بدّل السمة من إعدادات الوثائق لترى خلفية كل عيّنة ولون نصها يتغيّران معًا.

:::example {label="أزواج الألوان"}
```html
<div class="sf-doc-color-role-grid">
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-primary); --sf-doc-role-color: var(--sf-on-primary)">
        <strong>رئيسي</strong>
        <code>--sf-primary / --sf-on-primary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-secondary); --sf-doc-role-color: var(--sf-on-secondary)">
        <strong>ثانوي</strong>
        <code>--sf-secondary / --sf-on-secondary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-tertiary); --sf-doc-role-color: var(--sf-on-tertiary)">
        <strong>ثالث</strong>
        <code>--sf-tertiary / --sf-on-tertiary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-info); --sf-doc-role-color: var(--sf-on-info)">
        <strong>معلومة</strong>
        <code>--sf-info / --sf-on-info</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-success); --sf-doc-role-color: var(--sf-on-success)">
        <strong>نجاح</strong>
        <code>--sf-success / --sf-on-success</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-warning); --sf-doc-role-color: var(--sf-on-warning)">
        <strong>تحذير</strong>
        <code>--sf-warning / --sf-on-warning</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-error); --sf-doc-role-color: var(--sf-on-error)">
        <strong>خطأ</strong>
        <code>--sf-error / --sf-on-error</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-page); --sf-doc-role-color: var(--sf-on-surface)">
        <strong>السطح 0</strong>
        <code>--sf-surface-page / --sf-on-surface</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-container); --sf-doc-role-color: var(--sf-on-surface)">
        <strong>حاوية السطح</strong>
        <code>--sf-surface-container / --sf-on-surface</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-inverse); --sf-doc-role-color: var(--sf-on-surface-inverse)">
        <strong>السطح المعكوس</strong>
        <code>--sf-surface-inverse / --sf-on-surface-inverse</code>
    </div>
</div>
```
```css
.sf-doc-color-role-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
  gap: 1rem;
}

.sf-doc-color-role {
  display: grid;
  gap: .5rem;
  padding: 1.25rem;
  border-radius: 1rem;
  color: var(--sf-doc-role-color);
  background: var(--sf-doc-role-background);
}

.sf-doc-color-role code {
  color: inherit;
  overflow-wrap: anywhere;
}
```
:::

## أدوار التمييز

- يمثّل **اللون الرئيسي** أهم إجراء أو حالة التحديد. اكتفِ بموضع أو موضعين في الشاشة كي يظل بارزًا.
- **اللون الثانوي** قريب من الرئيسي وأقل بروزًا منه. استخدمه للعناصر المتكررة مثل بنود القوائم وعلامات التبويب وأزرار القوائم.
- يتباين **اللون الثالث** مع الرئيسي. استخدمه لتمييز عنصر مع إبقاء الإجراء الرئيسي بارزًا. يُستخدم أيضًا للروابط التي سبقت زيارتها ولخلفيات الشيفرة.

تميّز الألوان الثلاثة بين الإجراء الرئيسي والإجراءات المتكررة والحالات الخاصة، على الترتيب.

يوضّح الرسم مواضع استخدام اللون الرئيسي ولون المحتوى فوقه، أي on-primary، في الواجهة.

![الزر الرئيسي وعلامة التبويب المحدّدة ورسالة المستخدم في المحادثة باللون الرئيسي](/ar/guide/colour/assets/role-primary-usage.png){ratio=auto fit=contain}

## أدوار الحالة

- يدل لون **المعلومات** على رسالة إخبارية.
- يدل لون **النجاح** على اكتمال العملية بنجاح.
- يلفت لون **التحذير** الانتباه إلى حالة تستدعي المراجعة.
- يدل لون **الخطأ** على إخفاق أو إجراء يزيل بيانات.

تتبع أدوار الحالة [بنية مجموعات ألوان التمييز](#الأدوار-وألوان-المحتوى-والحاويات) نفسها. وتقابل قيم `status` وهي `info` و`success` و`warning` و`error` في [إعدادات المكوّن](/ar/guide/components/settings/). وتستخدم حالة `neutral` الأدوار `--sf-neutral` و`--sf-on-neutral` و`--sf-neutral-container`.

يغيّر [لون العلامة التجارية](/ar/smart/forms/color/#لون-العلامة-التجارية) لوحات التمييز واللوحات المحايدة، بينما تحتفظ لوحات الحالة بألوانها الثابتة. مثلًا، يستخدم `info` اللون الأزرق (`--sf-blue-50`)، فتبقى رسائل المعلومات زرقاء مهما كان لون العلامة التجارية.

يحمل لون الحالة معنى. طبّق دور الخطأ على الحدّ والنص والأيقونة لتظهر كلّها بالأحمر. يتحقّق عقد الإطار من عدم استخدام الرمادي المحايد لأيقونة خطأ.

توضّح الرسوم التالية لون الحالة المصمت وخلفية حاويتها وحدودها في واجهات فعلية.

![رسالة خطأ وزر حذف وشريط تنبيه بخطأ](/ar/guide/colour/assets/role-error-usage.png){ratio=auto fit=contain}

![شارة خصم وشريط تحذير ومؤشّر البطارية](/ar/guide/colour/assets/role-warning-usage.png){ratio=auto fit=contain}

![مؤشّر الاتصال وتأكيد الدفع وإشعار النجاح](/ar/guide/colour/assets/role-success-usage.png){ratio=auto fit=contain}

## الأسطح ومحتواها

**السطح** خلفية محايدة للصفحة أو المنطقة أو اللوحة. راجع [الأسطح](/ar/guide/colour/surfaces/) لاختيار الخلفية المناسبة.

| الدور | الغرض |
|:---|:---|
| `--sf-surface-page`, `--sf-surface-area` | الصفحة والمنطقة المجاورة. تكون الصفحة بيضاء في السمة الفاتحة وتستخدم أغمق درجة في الداكنة. |
| `--sf-surface-card`, `--sf-surface-raised`, `--sf-surface-popup`, `--sf-surface-popup-nested` | البطاقة والسطح المرتفع والنافذة المنبثقة والنافذة المنبثقة المتداخلة. تماثل الصفحة في السمة الفاتحة وتزداد سطوعًا تدريجيًا في الداكنة. |
| `--sf-surface-2` … `--sf-surface-5` | درجات محايدة تُبنى منها أسطح السمة الداكنة. تستخدم المكوّنات الأسطح بأسمائها الوظيفية. |
| `--sf-surface-container` (وكذلك `-hover` و`-active`) | خلفية محايدة شبه شفافة لحقل ممتلئ أو زر محايد خفيف اللون |
| `--sf-surface-inverse` | سطح معكوس للتلميحات والإشعارات العابرة؛ داكن في السمة الفاتحة وفاتح في الداكنة. |
| `--sf-surface-veil` | طبقة خفيفة من الأسود أو الأبيض بعتامة 8٪. استخدم `--sf-scrim-color` خلف مربع حوار أو لوحة منبثقة. |
| `--sf-on-surface` | النص والأيقونات الرئيسية |
| `--sf-on-surface-hover` / `-active` | النص الرئيسي عند التحويم أو الضغط |
| `--sf-on-surface-variant` | النص الثانوي وأيقونات الأدوات |
| `--sf-on-surface-container-variant` | النص الثانوي على `--sf-surface-container`. تطبّقه المكوّنات ذات هذه الخلفية تلقائيًا. |
| `--sf-on-surface-muted` | أقل درجات البروز، للعناصر المعطّلة أو الزخرفية فقط |
| `--sf-on-surface-inverse` | النص على السطح المعكوس |

تحتفظ الأدوار التي تنتهي بـ `-fixed`، ومنها `--sf-on-surface-fixed` و`--sf-surface-inverse-fixed` و`--sf-on-surface-inverse-fixed`، بالقيمة نفسها في السمتين. استخدمها حين تقصد تثبيت مظهر العنصر.

**لمستويات الأسطح غرضان.**

تحدَّد *منطقة الشاشة* عند بناء التخطيط. **كلما كانت المنطقة أقرب إلى المحتوى الرئيسي، وجب أن تكون خلفيتها أقرب إلى سطح الصفحة.**

| المنطقة | السطح |
|:---|:---|
| مساحة العمل | `--sf-surface-page` |
| لوحة مساندة، مثل قائمة أو شريط جانبي | `--sf-surface-area` |
| إطار التطبيق، مثل شريط الأيقونات أو شريط التنقل الجانبي | `--sf-surface-area` مع فاصل `--sf-outline-variant` |

داخل المنطقة، استخدم للبطاقة خلفية `--sf-surface-card` وحدًّا بلون `--sf-outline-variant`. اكتفِ بحدّ للبطاقة المتداخلة ليبقى تباين النص الثانوي كافيًا مهما بلغ عمق التداخل.

يعرض المثال ثلاث مناطق وبطاقات على الصفحة وقائمة فوقها.

:::example {id="guide/fundamentals/surfaces" label="الأسطح في التخطيط"}
:::

تأخذ الصفحة أغمق درجة في السمة الداكنة. والمنطقة المجاورة أفتح بدرجة واحدة، وتزداد الأسطح فوق الصفحة سطوعًا مع ارتفاعها.

يتغيّر *الارتفاع* بحسب الحالة، مثل فتح قائمة أو حوار. يقرن كل مستوى [سطحًا بظلّ](/ar/guide/colour/elevation/). وتستخدم السمة الداكنة من `--sf-surface-2` إلى `--sf-surface-5` لبناء هذه الأسطح. أسند أسطحًا مسمّاة إلى مناطق الشاشة.

![خلفية الصفحة وبطاقة المنتج ولوحة المفاتيح وقائمة النتائج توضّح أدوار الأسطح](/ar/guide/colour/assets/role-surface-usage.png){ratio=auto fit=contain}

**ثلاث درجات لبروز النص.** استخدم `on-surface` للمحتوى الرئيسي و`variant` للمعلومات المساندة و`muted` للمحتوى المعطّل أو الزخرفي فقط. تباين `muted` يقارب 3.2:1 في السمة الفاتحة و2.9:1 في الداكنة، ولا يكفي لنص أو رسم يحمل معنى. يتحقّق العقد من تجنّبه في التسميات والتلميحات والنصوص النائبة والأيقونات. أداتا لون النص هما `color-on-surface` و`color-on-surface-variant`. راجع [لون النصّ](/ar/utilities/text-formatting/text-color/).

**النص الثانوي على حاوية.** في السمة الداكنة تكون `--sf-surface-container` شبه الشفافة أفتح من السطح تحتها، فيهبط تباين النص الثانوي العادي عن 4.5:1. استخدم `--sf-on-surface-container-variant`. تضبط الوسوم والصور الرمزية بالأحرف والإشعارات والأكورديونات والحقول ورموز المفاتيح والإشعارات العابرة وغيرها من المكوّنات ذات هذه الخلفية الدور تلقائيًا، فيأخذ `var(--sf-on-surface-variant)` داخلها القيمة المناسبة. تضبط الأداة `bg-surface-container` الدور كما تفعل `bg-surface-card` و`bg-surface-popup`. وفي CSS المخصّص أعد تعريف الدور كما تفعل على سطح مرتفع:

```css
.project-chip {
  background: var(--sf-surface-container);
  --sf-on-surface-variant: var(--sf-on-surface-container-variant);
}
```

### الورقة والتجويف

استخدم هذه الأدوار لعرض مستند داخل الواجهة، كرسالة بريد أو صفحة أو تخطيط للطباعة.

| الدور | السمة الفاتحة | السمة الداكنة | الغرض |
|:---|:---|:---|:---|
| `--sf-paper` | أبيض | أبيض | الورقة التي يظهر عليها المستند |
| `--sf-on-paper` | `neutral-10` | `neutral-10` | نص على الورقة لا ينتمي إلى محتوى المستند |
| `--sf-surface-well` | `neutral-95` | `neutral-5` | المساحة الغائرة حول اللوحة أو الورقة |
| `--sf-paper-primary` | `primary-40` | `primary-40` | حدّ التحديد وتعليقات المحرّر الأخرى على الورقة |
| `--sf-paper-outline` | `neutral-50` | `neutral-50` | حدّ العنصر عند التحويم على الورقة |
| `--sf-paper-hover` | `primary-50` بعتامة 4٪ | `primary-50` بعتامة 4٪ | تظليل الكتلة تحت المؤشّر |
| `--sf-paper-select` | `primary-50` بعتامة 8٪ | `primary-50` بعتامة 8٪ | تظليل الكتلة المحدّدة |

**تحتفظ الورقة بلونها في السمتين.** تُصمَّم ألوان المستند للورق الأبيض، لذا تبقى الورقة بيضاء والنص داكنًا. يحقق الزوج `--sf-on-paper` و`--sf-paper` تباينًا مقداره 17.2:1 في السمتين. ضع أدوات الواجهة على أسطح الواجهة واستخدم `--sf-on-surface` لنصوصها.

**يبدو التجويف غائرًا.** في السمة الفاتحة يقع أسفل `--sf-surface-area` بمستوى واحد، ويفصل `--sf-shadow-raised` الورقة البيضاء عنه. وفي الداكنة يأخذ أغمق درجة فتبرز الورقة وحدها. ويستخدم نصه، مثل تسمية عرض المعاينة، `--sf-on-surface` و`--sf-on-surface-variant`.

```html
<div style="background: var(--sf-surface-well); padding: var(--sf-space-3)">
  <iframe title="معاينة رسالة بريد إلكتروني" style="background: var(--sf-paper); box-shadow: var(--sf-shadow-raised)"></iframe>
</div>
```

**تستخدم تعليقات المحرّر فوق الورقة ألوان السمة الفاتحة.** يجب أن تبقى حدود التحديد والتحويم والتظليل واضحة على الورقة البيضاء حتى في المحرّر الداكن. تحتفظ أدوار التعليق الأربعة `--sf-paper-*` بقيم السمة الفاتحة. يحقق `--sf-paper-primary` على الورقة 6.5:1 ويتجاوز `--sf-paper-outline` نسبة 3:1. تعمل هذه الأدوار في أي موضع، بما فيه طبقة من الصفحة المضيفة فوق `iframe`. وداخل الورقة يضبط `class="theme-light"` جميع الأدوار، بما فيها أدوار عناصر التحكم، على قيم السمة الفاتحة.

```js
// تظلّل طبقة الصفحة المضيفة الكتلة المحدّدة على اللوحة.
mark.style.outline = '2px solid var(--sf-paper-primary)';
mark.style.background = 'var(--sf-paper-select)';
```

## الأدوار التفاعلية

اختر دور الحالة بحسب وجود تعبئة خاصة بالعنصر.

**للعنصر ذي التعبئة**، انقل درجة التعبئة من `--sf-primary` إلى `--sf-primary-hover` عند التحويم، وإلى `--sf-primary-active` عند الضغط. وللحاوية استخدم `--sf-primary-container` و`--sf-primary-container-hover` و`--sf-primary-container-active`.

**للعنصر بلا تعبئة**، مثل بند قائمة أو صف جدول أو زر بإطار، ضع طبقة حالة شبه شفافة فوق سطحه.

| الدور | الحالة |
|:---|:---|
| `--sf-{role}-state-hover` | التحويم |
| `--sf-{role}-state-select` | عنصر معلَّم ضمن مجموعة، مثل صف اختير بخانة اختيار أو عنصر يجري سحبه |
| `--sf-{role}-state-active` | الضغط |

تعمل الطبقة شبه الشفافة على أي سطح تحتها. استخدم `--sf-surface-state-*` للعناصر المحايدة. وتستخدم البنود الحالية والمحدّدة، مثل بنود القوائم والتبويبات الكبسولية والشرائح، `--sf-primary-container` مع النص `--sf-on-primary-container` في مختلف المكوّنات. راجع [العناصر المحدّدة والحالية](/ar/guide/colour/surfaces/#العناصر-المحدّدة-والحالية).

## الحدود

للحدود المحايدة **دوران منفصلان**.

- يحدّد **`--sf-outline`** عنصر تحكم يحتاج المستخدم إلى **معرفة موضعه**، كحقل نص أو مساحة نص أو قائمة اختيار أو خانة اختيار أو زر اختيار أو مفتاح تبديل أو زر بإطار. يجب أن يحقق تباينًا قدره **3:1** مع سطحه. راجع [التباين](/ar/guide/colour/contrast/).
- يرسم **`--sf-outline-variant`** حدّ **منطقة** أو يفصل بين محتوياتها، كما في اللوحات والبطاقات والجداول والصفوف. ويكفي تباينه الخفيف (نحو 1.3:1 و1.9:1) لتقسيم المساحة، لكنه لا يكفي لتحديد عنصر تحكم.

تبيّن حدود عناصر التحكم حالتها باللون. عند التحويم يستخدم العنصر `--sf-primary`، وعند التركيز حلقة `--sf-focus`، وعند الخطأ `--sf-error`، وعند التعطيل `--sf-outline-disabled`. راجع [التركيز](/ar/guide/size-and-type/focus/). يوضّح المثال قواعد حقل الإدخال:

```css
--sf-input-field--border-color: var(--sf-outline);          /* الحالة العادية */
--sf-input-field--border-color: var(--sf-primary);          /* التحويم */
--sf-input-field--border-color: var(--sf-error);            /* الخطأ */
--sf-input-field--border-color: var(--sf-outline-disabled);  /* التعطيل */
```

تتبع الحدود الملوّنة مثل `--sf-primary-outline` و`--sf-error-outline` نمط `--sf-{role}-outline`. وتستخدم الدرجة 50 في السمة الفاتحة و60 في الداكنة.

يُعرَف عنصر التحكم الممتلئ، مثل الزر خفيف اللون أو حقل الإدخال الممتلئ، بتعبئته وتسميته الدائمة وحالته. ولا حدّ له.

تحقق حدود عناصر التحكم الحد الأدنى 3:1؛ إذ يبلغ تباينها 3.1:1 في السمة الفاتحة و4.1:1 في الداكنة. لزيادة تباين جميع العناصر، أعد تعريف الدور المشترك في CSS المشروع:

```css
@layer project {
  .theme-light,
  .theme-dark {
    --sf-outline: light-dark(var(--sf-neutral-50), var(--sf-neutral-60));
  }
}
```

## حالة التعطيل

| الدور | الغرض |
|:---|:---|
| `--sf-surface-disabled` | تعبئة العنصر المعطّل |
| `--sf-on-surface-disabled` | نص العنصر المعطّل وأيقونته |
| `--sf-outline-disabled` | حدّ العنصر المعطّل |

عند تعطيل عنصر التحكم استبدل بأي تعبئة (`primary` أو `primary-container`) الدور `surface-disabled`، وبأي لون محتوى (`on-primary` أو `on-primary-container`) الدور `on-surface-disabled`، وبأي حدّ الدور `outline-disabled`.

طبّق القواعد الآتية:

1. **تتقدّم حالة التعطيل على الاختيار أو التشغيل.** عادةً ما تأخذ خانة الاختيار المحدّدة أو زر الاختيار المحدّد أو المفتاح المشغّل اللون الرئيسي. وعندما يتعذّر على المستخدم تغيير القيمة، طبّق ألوان التعطيل حتى يميّز العنصر المقفل من التفاعلي.
2. **استخدم `--sf-surface-disabled` للتعبئة.** عتامة 12٪ كافية للخلفية ولكنها منخفضة للنص. استخدم `--sf-on-surface-disabled` للتسمية والرمز.
3. **اترك حدّ العنصر المعطّل مرئيًا.** خفّف بروزه مع الحفاظ على شكل العنصر.

![زر غير متاح في الكتالوج وصفّ معطّل في سلة التسوق وزر نموذج غير نشط](/ar/guide/colour/assets/role-disable-usage.png){ratio=auto fit=contain}

تستثني WCAG عناصر التحكم المعطّلة من اشتراطات التباين. يحافظ الإطار على مقروئية تسمياتها بتباين يقارب 3.1:1 في السمة الفاتحة و4.1:1 في الداكنة. وبذلك تبقى علامة الاختيار ظاهرة في الخانة المقفلة ويستطيع المستخدم قراءة قيمتها.

## أدوار الألوان الوظيفية

- تستخدم **الروابط** `--sf-link` مع حالات `-hover` و`-active` و`-visited`. تأخذ الروابط درجات اللون الرئيسي والروابط التي سبقت زيارتها درجات اللون الثالث.
- يستخدم **التركيز** `--sf-focus` للحلقة. تتبع الحلقة اللوحة الرئيسية فتأخذ `--sf-primary-50` في السمة الفاتحة و`--sf-primary-90` في الداكنة. وتستعمل لونًا مصمتًا لبلوغ التباين المطلوب 3:1. لعرض الحلقة وإزاحتها وقواعد رسمها راجع [التركيز](/ar/guide/size-and-type/focus/).
- يستخدم **تمييز النص** `--sf-mark` لإبراز مقطع، مثل تطابق بحث أو تعليق توضيحي. ولخلفيته لون أصفر بعتامة 24٪، بالدرجة 50 في السمة الفاتحة و90 في الداكنة.
- تستخدم **الشيفرة** `--sf-code`، وهي درجة شبه شفافة من اللون الثالث، خلفيةً للمقاطع البرمجية.

![حلقة التركيز حول حقل نموذج وتطابقات البحث مميّزة داخل النص وفي النتائج](/ar/guide/colour/assets/role-focus-mark-usage.png){ratio=auto fit=contain}

## ثلاثة أدوار لألوان الأيقونات

تُقرأ الأيقونة والنص المجاور معًا. وازن بروز الأيقونة مع النص باختيار أحد هذه الأدوار:

| الدور | متى تستخدم هذا المرجع؟ |
|:---|:---|
| `--sf-on-surface` | تنقل الأيقونة معنى إلى جانب النص في عنوان أو بند قائمة أو زر إجراء. |
| `--sf-on-surface-variant` | تدل الأيقونة على إجراء مساعد، كالسحب أو الإغلاق أو فتح الإعدادات أو إظهار تلميح أو فرز عمود. |
| `--sf-on-surface-disabled` | العنصر معطّل. |

داخل عنصر تحكم ملوّن، أعطِ الأيقونة لون النص، مثل `--sf-on-primary` في زر ممتلئ أو `--sf-error` في حقل به خطأ. ولأيقونة تمييز أو حالة خارج عنصر التحكم، استخدم دور اللون المصمت مثل `--sf-primary` أو `--sf-error`.

تجنّب الأدوار التالية في الأيقونات التي تنقل معنى:

- لا يوفّر `--sf-on-surface-muted` التباين الكافي للرسوم ذات المعنى.
- تعرّف `--sf-outline` و`--sf-outline-variant` و`--sf-outline-disabled` الحدود. لو استُخدمت للأيقونات لتغيّر لونها كلما عُدّلت حدود السمة.

ترث الأيقونة افتراضيًا `currentColor`، أي لون النص المحيط. طبّق أداة لون على الأيقونة أو أحد أسلافها في ترميز المشروع:

```html
<div class="my-card-actions color-on-surface-variant">…</div>
```

تقع قاعدة الأيقونة في `sf.base`، لذا تستطيع أدوات `color-*` تجاوزها عند تطبيقها مباشرة على الأيقونة. تمرّر المكوّنات لون الأيقونة من خلال المتغير الداخلي `--sf-icon--color`. استخدم الأدوات العامة في أنماط المشروع.

### شعارات العلامات التجارية وSVG المضمَّن

لشعار أحادي اللون في الترويسة، طبّق أداتي `fill-*` و`stroke-*` مباشرة على `<svg>` أو أجزائه. مثلًا، استخدم `fill-primary` للتمييز أو `fill-on-surface` للون المحايد، فيتبع الشعار السمة. راجع [لون التعبئة](/ar/utilities/svg/svg-fill-color/).

```html
<a href="/" aria-label="الرئيسية">
  <svg class="svg-3 fill-primary" viewBox="0 0 24 24" aria-hidden="true">…</svg>
</a>
```

أو اضبط `fill="currentColor"` أو `stroke="currentColor"` في SVG وطبّق أداة `color-*` على الشعار أو الرابط المحيط به. عندئذ يرث الشعار لون النص.

احتفظ بألوان الشعار المتعدد الألوان وتحقّق من تباينه مع السطح في السمتين. استخدم [أدوات تعبئة شعارات العلامات التجارية](/ar/utilities/svg/svg-fill-brand/) لشعارات شبكات التواصل.

## راجع أيضًا

- يعرض [العتامة](/ar/guide/colour/transparency/) درجات عتامة الأدوار.
- يعرض [جميع المتغيرات](/ar/guide/colour/all-tokens/) قيم الأدوار في السمتين.
- يوضح [التباين](/ar/guide/colour/contrast/) تباين الأدوار.
- يشرح [التركيز](/ar/guide/size-and-type/focus/) حلقة التركيز.
- يوثّق [إعدادات المكوّن](/ar/guide/components/settings/) كلًا من `scheme` و`status`.
