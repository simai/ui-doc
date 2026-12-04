---
title: "القائمة المنسدلة"
description: "اختر قيمة من قائمة منسدلة، مع البحث والتجميع عند الحاجة."
profile: reference
---

# القائمة المنسدلة

:badge[sf-dropdown]{variant=outline scheme=on-surface size=1/2} :badge[1.18.4]{variant=outline scheme=on-surface size=1/2}

توفر القائمة المنسدلة مساحة عن طريق الحفاظ على الخيارات المنهارة حتى يختار المستخدم قيمة. كل خيار له تسمية مرئية وقيمة منفصلة قابلة للقراءة آليا. بالنسبة لمجموعة صغيرة تناسب الشاشة، استخدم [أزرار الراديو](/ar/components/forms/radio/) أو [خانات الاختيار](/ar/components/forms/checkbox/).

## مثال

:::example {id="components/dropdown/overview" label="اختيار مدينة"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى للعلامات. يحتوي جذر `sf-dropdown` على `sf-dropdown-label` و `sf-dropdown-field` و `sf-list`.

- امنح `sf-dropdown` حجمًا (`sf-dropdown--size-{size}`)، ومتغير الحقل (`sf-dropdown--outlined` أو `sf-dropdown--filled`)، وعرض التحديد (`sf-dropdown--text` أو `sf-dropdown--tag`)، و`flex flex-col`. تحدد السمة `value` التحديد الأولي كقيم آلة مفصولة بفواصل.
- ضع نص التسمية في `sf-dropdown-text` داخل `sf-dropdown-label`.
- قم بتطبيق `cursor-pointer items-cross-center transition flex relative` إلى `sf-dropdown-field`. قم بتضمين `input` من النوع `hidden` مع `sf-dropdown-hidden-input` و `name` لإرسال التحديد، ونص `input` مع `placeholder`، وتبديل `sf-icon-button … absolute` مع رمز `keyboard_arrow_down`.
- عش `sf-list-container-wrap`، `sf-list-container`، و`sf-list-item` داخل `sf-list` في هذا الترتيب. كل خيار لديه قيمة الجهاز في `data-value` وتسمية داخل `sf-list-item-container`.
- يربط البرنامج النصي الزر بالقائمة، ويحدد الأدوار والدول، ويعرض التحديد في الحقل، ويرسل الأحداث تلقائيًا.

## الأشكال المتاحة

### مظهر الحقل

`sf-dropdown--outlined`, `sf-dropdown--filled` • [المرجع](#الأصناف)

استخدم `sf-dropdown--outlined` لحقل حدودي أو `sf-dropdown--filled` لملء نغمي. يستخدم الحقل نصف قطر التحكم (`--sf-radius--ui`) وتستخدم اللوحة نصف قطر السطح الكبير (`--sf-radius--surface`). يأخذ الحقل المملوء المظهر المحدد أثناء الفتح أو التركيز. تطابق الحقول الأخرى في النموذج.

:::example {id="components/dropdown/variants" label="حقول بحدود وأخرى بتعبئة"}
:::

### عرض الاختيار

`sf-dropdown--text`, `sf-dropdown--tag` • [المرجع](#الأصناف)

يعرض `sf-dropdown--text` التسميات المحددة كنص. يعرض `sf-dropdown--tag` علامات منفصلة. تتيح السمة `multiple` الاختيار من متعدد وتكون قيد التشغيل افتراضيًا لـ `sf-dropdown--tag`. يقدم الحقل المخفي القيم كسلسلة مفصولة بفواصل.

إزالة علامة مع زر إغلاق أو عن طريق تحديد الخيار مرة أخرى. تسميات طويلة اقتطاع مع ellipsis. العلامات التفاف دون تغطية زر التبديل.

:::example {id="components/dropdown/tags" label="تسميات نصّية ووسوم"}
:::

### الحجم

`sf-dropdown--size-1/2`, `sf-dropdown--size-1`, `sf-dropdown--size-2` • [المرجع](#الأصناف)

تتوافق الأحجام الثلاثة مع حقول النموذج: `sf-dropdown--size-1/2` و `sf-dropdown--size-1` و `sf-dropdown--size-2`. يغير الحجم الارتفاع والحشو والنصوص وخيارات القائمة والتبديل معًا. إعطاء عناصر القائمة صنف `sf-list-item--size-…` المطابقة. يعامل الإصدار `1/3` و `3` كـ `1/2` و `2` ويسجل تحذير وحدة التحكم.

:::example {id="components/dropdown/sizes" label="المقاسات 1/2 و1 و2"}
:::

### العرض

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [المرجع](#الأصناف)

اختر عرض الحقل للقيمة المتوقعة. على مقياس العرض القائم على الحرف، `short` هو 20 حرفا (التاريخ والرقم والرمز)، `medium` 28 (الاسم، الهاتف)، و `long` 44 (المسار، البريد الإلكتروني، العنوان). تطبيق الصنف إلى `.sf-dropdown` للحد من الحقل إلى هذا العرض أو عرض الحاوية، أيهما أضيق. في حجم خط 16 بكسل، تكون العروض 160 و 224 و 352 بكسل. في الكثافة المدمجة وعلى الهواتف هم 140 و 196 و 308 بكسل. بدون صنف عرض يملأ الحقل الحاوية الخاصة به. ال `sf-dropdown` عنصر الذكية تنبعث من نفس الصنف مع `width="short | medium | long"`لذلك، فإن العرض يتطابق من الطلاء الأول.

:::example {id="components/dropdown/width" label="عرض القائمة المنسدلة"}
:::

### الكثافة

عند الكثافة المدمجة (`data-sf-density="compact"` على منطقة أو `<html>`)، يتقلص الحقل و صفوف القائمة و النص بحجم واحد. يصبح حقل 1 بحجم 32 بكسل طويل القامة بدلاً من 40 بكسل.

:::example {id="components/dropdown/density" label="كثافة عادية ومصغّرة"}
:::

### خيارات القائمة

يمكن أن يحتوي الخيار على نص (`sf-list-item--text`) أو رمز (`sf-list-item--icon`) أو مربع اختيار (`sf-list-item--checkbox`) أو صورة شخصية (`sf-list-item--avatar`) أو لوحة ألوان (`sf-list-item--color`). تعامل مع الرسومات المتداخلة كزخرفية. يتلقى الخيار بأكمله التركيز والاختيار. توفر القائمة المنسدلة دور الخيار وتفاعل لوحة المفاتيح و `aria-selected`.

:::example {id="components/dropdown/options" label="أنواع الخيارات"}
:::

### الأعلام ضمن الخيارات

ضع [علم](/ar/components/content/flag/) في موضع رمز `sf-list-item--icon`. استخدم `sf-flag sf-flag--rect` مع رمز البلد في `data-country` و `aria-hidden="true"`. يظهر العلم المحدد أيضًا في الحقل. اكتب اسم اللغة بهذه اللغة وحدد `lang` على الخيار. تحدد الأعلام البلدان، لذلك حدد المتغير الإقليمي في التسمية عند الحاجة، مثل "الإنجليزية (المملكة المتحدة)".

:::example {id="components/dropdown/language" label="اختيار اللغة"}
:::

بالنسبة إلى مبدل لغة الموقع الجاهز، استخدم المكوّن الذكي [محدد اللغة](/ar/smart/navigation/language/) (`sf-language`). يعرض اللغات بأسمائها الأصلية، وروابط إلى URL لكل لغة، ويغير لغة الصفحة. لا يستخدم أي أعلام.

### البحث

رأس `sf-list-search` بلا حدود ينسق رمزه ونص البحث مع الرموز والتسميات في الصفوف. يعمل مقسم كامل العرض أسفل الرأس. يبقى الرأس في مكانه أثناء تمرير الصفوف. ابحث عن المرشحات حسب التسمية المرئية ويحافظ على قيم الماكينة. تضمين البحث عن القوائم مع عشرة صفوف أو أكثر. لا تحتاج القوائم القصيرة إليها. ينطبق نفس التوجيه على `<sf-dropdown>`.

```html
<div class="sf-list sf-list--size-1 flex flex-col">
  <label class="sf-list-search">
    <i class="sf-icon sf-list-search-icon" aria-hidden="true">search</i>
    <input class="sf-list-search-input" type="text" aria-label="بحث في القائمة" placeholder="بحث">
  </label>
  <div class="sf-list-container-wrap">…</div>
</div>
```

:::example {id="components/dropdown/search" label="قائمة قابلة للبحث"}
:::

### المجموعات

ابدأ مجموعة تحتوي على نص `sf-list-heading` في `sf-list-heading-container`. تتم قراءة العناصر الموجودة أسفلها معًا دون تكرار اسم المجموعة لكل خيار. لا يمكن تحديد العنوان أو تركيزه.

:::example {id="components/dropdown/groups" label="خيارات موزّعة على مجموعات"}
:::

### عنصر تشغيل مخصّص

استخدم عنصر تحكم آخر لفتح القائمة، مثل زر أيقونة في عنوان مجموعة أو زر زائد في شريط الأدوات. ضعه في `sf-dropdown-trigger` بدلاً من `sf-dropdown-field`. يعالج المكوّن التنشيط ويترك المظهر على الزناد. يتيح `sf-list--free-width` للقائمة عرضًا مستقلًا عن الزناد.

يستخدم المثال أيضًا شبكة. `sf-list-container--grid` يضع ستة عناصر في كل صف افتراضيًا. اضبط عدد الأعمدة مع `--sf-list-container--columns` وارتفاع الشبكة القابل للتمرير مع `--sf-dropdown--grid-height`. يعرض كل عنصر شبكة صورة ويحتفظ بعلامته كاسم بحث وتلميح أدوات `title`.

:::example {id="components/dropdown/trigger" label="عنصر تشغيل مخصّص"}
:::

### موضع القائمة

تستخدم القائمة المفتوحة الطبقة العليا لـ Popover الأصلية، لذلك لا تعيقها حاويات القطع ومربعات الحوار النموذجية. يفتح أسفل الحقل، ويقلب فوق عندما تكون المساحة محدودة، ويتحول إلى الداخل عند حواف منفذ العرض، ويحد من ارتفاعه إلى المساحة المتاحة. اضبط `portal="false"` لإبقائه في تدفق الصفحة.

:::example {id="components/dropdown/portal" label="موضع القائمة"}
:::

## الحالات

### التحديد والتعطيل والإلزام

يعين البرنامج النصي `selected` و `aria-selected="true"` للخيارات بناءً على السمة `value` أو اختيار المستخدم. قم بتعيين `disabled` على الجذر (السمة أو الصنف) لتعطيل القائمة المنسدلة بالكامل، أو استخدم صنف `disabled` على خيار واحد. تعيين `required` لحقل مطلوب وأسلوب العلامة النجمية التسمية مع `sf-dropdown-required`. إعادة تعيين النموذج يعيد التحديد المحدد عند التهيئة.

:::example {id="components/dropdown/states" label="حقل إلزامي"}
:::

### خطأ

تطبيق `error` على الجذر لنفس تصميم الخطأ مثل [حقل نص](/ar/components/forms/inputs/). تأخذ الحدود والتسمية لون الخطأ. ضع `sf-dropdown-message` أسفل الحقل، حجم نص واحد أصغر، بدون رمز. اربط الرسالة مع `aria-describedby` وحدد `aria-invalid="true"` على الحقل. يظل الخطأ مرئيًا عند التمرير والتركيز وأثناء الفتح.

:::example {id="components/dropdown/error" label="خطأ في الاختيار"}
:::

## إمكانية الوصول

- يقوم `sf-dropdown-label` المرئي بتسمية الحقل. يربط البرنامج النصي الزر والقائمة به. استخدم `placeholder` فقط كموجه.
- يتلقى التبديل `aria-haspopup="listbox"` و `aria-expanded` و `aria-controls`. تتلقى القائمة `role="listbox"` و `aria-multiselectable`. تتلقى الخيارات `role="option"` و `aria-selected` و `aria-disabled`.
- Tab يركز على التبديل. أسفل, أعلى, أدخل, أو الفضاء يفتح القائمة. ضمن القائمة, مفاتيح الأسهم الانتقال بين الخيارات, الصفحة الرئيسية والنهاية الانتقال إلى الأول والأخير, ودخول والفضاء حدد. الهروب يغلق القائمة. علامة التبويب يغلق عليه ويستمر من خلال الصفحة.
- إخفاء الرموز والأعلام و مربعات الاختيار داخل الخيارات مع `aria-hidden="true"`.

## JavaScript

يتم تحميل البرنامج النصي تلقائيًا لكل `.sf-dropdown`، بما في ذلك الحالات المضافة لاحقًا. إنه يتخطى الجذور التي يقدمها المكوّن الذكي `<sf-dropdown>`.

عند الاختيار، يقوم الجذر بإرسال حدث `change`. يتضمن `detail` الخاص به `value` و `label` للخيار المحدد، وكلها مختارة `values` و `item` و `root` و `multiple`. إزالة علامة مع زر الإغلاق يرسل نفس الحدث مع `value` و `label` و `item: null` فارغة.

:::example {id="components/dropdown/change" label="المدينة وموعد التوصيل" preview=sandbox log="change" log_open=true}
:::

## الأصناف

| العنصر | الأصناف |
|:---|:---|
| بلوك | `sf-dropdown` |
| أجزاء | `sf-dropdown-field`, `sf-dropdown-field-visual`, `sf-dropdown-label`, `sf-dropdown-message`, `sf-dropdown-option-dot`, `sf-dropdown-option-ink--error`, `sf-dropdown-placeholder`, `sf-dropdown-required`, `sf-dropdown-tag-container`, `sf-dropdown-text`, `sf-dropdown-trigger`, `sf-dropdown-value` |
| المعدّلات | `sf-dropdown--band`, `sf-dropdown--filled`, `sf-dropdown--outlined`, `sf-dropdown--tag`, `sf-dropdown--text` |
| الأحجام والأحجام | `sf-dropdown--size-1`, `sf-dropdown--size-1/2`, `sf-dropdown--size-1/3`, `sf-dropdown--size-2`, `sf-dropdown--size-3` |

تأتي قوائم الأصناف والمتغيرات من ورقة أنماط الإصدار ويتم تحديثها مع كل إصدار.

## المتغيّرات

يقرأ المكوّن هذه المتغيرات الداخلية، وتحدد المعدلات قيمها. يمكن تغيير أسمائهم وسلوكهم. استخدم الرموز المشتركة لنمط مشروع والقالب لتخصيص مكون ذكي في العمق (انظر [متغيرات المكوّن](/ar/guide/components/what-is/#متغيرات-المكوّن)). الافتراضيات تأتي من القاعدة الأساسية (`.sf-dropdown`). فقط المعدلات تحدد المتغيرات دون افتراضيات.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:---|:---|:---|
| `--sf-dropdown--band-edge` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--band`: `var(--sf-dropdown-band-edge, calc(var(--sf-px) * 0))` | `--sf-dropdown--band-inset`, `margin-left`, `margin-right`, `margin-inline` |
| `--sf-dropdown--band-end` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--band`: `var(--sf-dropdown-band-end, calc(var(--sf-px) * 0))` | `--sf-dropdown-field--padding-inline-end` |
| `--sf-dropdown--band-inset` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--band`: `calc(var(--sf-space-1/4) + var(--sf-space-1/2) + var(--sf-dropdown--band-edge))` | `--sf-dropdown-field--padding-inline-start`, `--sf-dropdown-field--padding-inline-end` |
| `--sf-dropdown--band-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--band`: `var(--sf-dropdown-band-radius, calc(var(--sf-px) * 0))` | `--sf-dropdown-field--border-start-start-radius`, `--sf-dropdown-field--border-start-end-radius` |
| `--sf-dropdown--band-row` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--band`: `var(--sf-ui-1--control-height)` | `min-height`, `min-block-size` |
| `--sf-dropdown--inset` | `var(--sf-space-1)` | `--sf-field-action--inset`, `--sf-dropdown--value-inset`, `--sf-dropdown-field--padding-inline-end`, `--sf-dropdown-field--padding-inline-start`, `--sf-list-item--padding-inline-start`, `--sf-dropdown--search-padding` |
| `--sf-dropdown--line-radius` | `min(var(--sf-dropdown-radius, var(--sf-dropdown--radius, var(--sf-radius--ui))), var(--sf-ui-1--control-height) / 2)` | `--sf-dropdown--value-inset`, `--sf-dropdown--tag-radius`, `--sf-list-item--padding-inline-start`, `--sf-dropdown--search-padding` |
| `--sf-dropdown--search-padding` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown .sf-list > .sf-list-search`: `calc(var(--sf-dropdown--inset, var(--sf-space-1)) - var(--sf-space-1/4) + max(calc(var(--sf-px) * 0), var(--sf-dropdown--line-radius, var(--sf-radius-1/2)) - var(--sf-radius-1/2)) / 2)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-dropdown--tag-picture` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--tag .sf-dropdown-tag-container .sf-tag.sf-tag--inline.sf-tag--inline > .sf-avatar`: `max(var(--sf-b6), calc(var(--sf-dropdown-tag-line--box) - 2 * var(--sf-space-1/4)))` | `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--line-height` |
| `--sf-dropdown--tag-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown .sf-dropdown-tag-container`: `var(--sf-tag-radius, max(var(--sf-radius-1/2), var(--sf-dropdown--line-radius) - var(--sf-space-1/4)))` | `--sf-tag--border-top-left-radius`, `--sf-tag--border-top-right-radius`, `--sf-tag--border-bottom-left-radius`, `--sf-tag--border-bottom-right-radius` |
| `--sf-dropdown--value-inset` | `calc(var(--sf-dropdown--inset) + max(calc(var(--sf-px) * 0), var(--sf-dropdown--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-dropdown-field--padding-inline-start` |
| `--sf-dropdown-field--background-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field`: `var(--sf-dropdown-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-dropdown-field--border` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown .sf-dropdown-field`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--border-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field`: `var(--sf-dropdown-border-color, var(--sf-outline))` | `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--border-end-end-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`: `0` | `border-end-end-radius` |
| `--sf-dropdown-field--border-end-start-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`: `0` | `border-end-start-radius` |
| `--sf-dropdown-field--border-start-end-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`: `var(--sf-dropdown--band-radius)` | `border-start-end-radius` |
| `--sf-dropdown-field--border-start-start-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`: `var(--sf-dropdown--band-radius)` | `border-start-start-radius` |
| `--sf-dropdown-field--gap` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `var(--sf-space-1/4)` | `gap` |
| `--sf-dropdown-field--line-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--filled.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field`: `var(--sf-dropdown-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--padding-bottom` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `calc(var(--sf-ui-1/2--space-y-tightness-default) - var(--sf-px))` | `padding-bottom` |
| `--sf-dropdown-field--padding-inline-end` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `var(--sf-ui-1/2--space-x)` | `padding-inline-end`, `inset-inline-end` |
| `--sf-dropdown-field--padding-inline-start` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `var(--sf-ui-1/2--space-x)` | `padding-inline-start` |
| `--sf-dropdown-field--padding-top` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `calc(var(--sf-ui-1/2--space-y-tightness-default) - var(--sf-px))` | `padding-top` |
| `--sf-dropdown-input--color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-on-surface)` | `color` |
| `--sf-dropdown-input--font-family` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-input--font-size` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-text-size-1)` | `font-size`, `--sf-dropdown-placeholder--font-size` |
| `--sf-dropdown-input--font-weight` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-dropdown-input--line-height` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-text-height-1)` | `line-height`, `--sf-dropdown-placeholder--line-height` |
| `--sf-dropdown-input--padding-inline-end` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input`: `var(--sf-text-size-4)` | `padding-inline-end` |
| `--sf-dropdown-input--padding-inline-start` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input`: `var(--sf-ui-1--text-space-x)` | `padding-inline-start` |
| `--sf-dropdown-label--background-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown .sf-dropdown-label`: `transparent` | `background-color` |
| `--sf-dropdown-label--gap` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown .sf-dropdown-label`: `var(--sf-space-1/4)` | `gap` |
| `--sf-dropdown-message--color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.error .sf-dropdown-message`: `var(--sf-error)` | `color` |
| `--sf-dropdown-message--font-size` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-message`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-dropdown-message--line-height` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-message`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-dropdown-placeholder--color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown .sf-dropdown-field input::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-dropdown-placeholder--font-family` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-placeholder--font-size` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-dropdown-placeholder--line-height` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-dropdown-required--color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown .sf-dropdown-required`: `var(--sf-on-surface)` | `color` |
| `--sf-dropdown-required--font-family` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown .sf-dropdown-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-required--font-size` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-required`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-dropdown-required--font-weight` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown .sf-dropdown-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-dropdown-required--line-height` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-required`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-dropdown-tag-container--gap` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--tag .sf-dropdown-tag-container`: `var(--sf-gap--tags)` | `gap` |
| `--sf-dropdown-tag-line--box` | `var(--sf-dropdown-tag-line--height)` | `--sf-tag--line`, `--sf-dropdown--tag-picture`, `height`, `block-size`, `width`, `inline-size`, `margin-top`, `margin-bottom`, `margin-block`, `max-height`, `max-block-size`, `--sf-flag--size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height`, `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width` |
| `--sf-dropdown-tag-line--height` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--size-1/2`: `var(--sf-text-height-1/2)` | `--sf-dropdown-tag-line--box` |
| `--sf-dropdown-text--color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown .sf-dropdown-text`: `var(--sf-on-surface)` | `color` |
| `--sf-dropdown-text--font-family` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown .sf-dropdown-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-text--font-size` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-dropdown-text--font-weight` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown .sf-dropdown-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-dropdown-text--line-height` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-text`: `var(--sf-text-height-1/2)` | `line-height` |

## انظر أيضًا

- [قائمة السياق](/ar/components/navigation/context-menu/)
- [مكون الذكية المنسدلة](/ar/smart/navigation/dropdown/)
- [اللغة محدد مكون الذكية](/ar/smart/navigation/language/)
