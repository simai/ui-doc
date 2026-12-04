---
title: "عارض الشرائح"
description: "اعرض شريحة واحدة في كل مرة وتنقّل بالأسهم والمؤشّرات والصور المصغّرة."
profile: reference
---

# عارض الشرائح

:badge[sf-slider]{variant=outline scheme=on-surface size=1/2} :badge[2.2.0]{variant=outline scheme=on-surface size=1/2}

يعرض شريط تمرير المحتوى الصور أو البطاقات أو العناصر الأخرى ذات الأهمية المتساوية واحدة في كل مرة. يتنقل المستخدمون بالسهام والنقاط. استخدمه عندما يمكن للمستخدمين تصفح العناصر بشكل فردي. احتفظ بقائمة أو شبكة عندما يحتاج المستخدمون إلى رؤية العناصر معًا.

استخدم شريط التمرير المستند إلى الصنف لترميز ثابت وقوالب الخادم. [المنزلق الذكية](/ar/smart/content/slider/) (`<sf-slider>`) يجعل نفس الترميز ويضيف معرض الصور المصغرة. دائري، `sf-carousel`، هو [الاسم السابق](/ar/components/overlays-media/carousel/) المنزلق. استخدام [محرك انتقاد](/ar/components/tools/swiper/) مباشرة فقط لمسار مخصص لا يحتاج إلى سهام المنزلق ولا النقاط.

## مثال

:::example {id="components/slider/overview" label="عارض شرائح بأسهم"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى من الترميز. عش `sf-slider`  —  `sf-slider-main swiper`  —  `swiper-wrapper`  —  `swiper-slide`  —  `sf-slider-slide`. بجانب المسار الرئيسي، ضع `sf-slider-controls` مع `sf-slider-arrows` و `sf-slider-dots`.

- يقوم البرنامج النصي للمكون بالعثور على كل `.sf-slider` وتهيئةها باستخدام [محرك انتقاد](/ar/components/tools/swiper/) من مكون `swiper`. يتطلب المحرك فئات `swiper` و `swiper-wrapper` و `swiper-slide`.
- الأسهم هي أزرار أيقونة (`sf-icon-button`) مع فئتين `sf-slider-button-prev` و `sf-slider-button-next`. أعط كل منها `aria-label` الخاص بها.
- أضف حاوية `sf-slider-dots ... sf-slider-pagination` فارغة. البرنامج النصي يدرج زر `sf-slider-dots-dot` واحد لكل شريحة.
- اسحب بالماوس أو الإصبع أو القلم. بعد السحب أكثر من 15٪ من عرض الشريحة، أو التمرير بسرعة، يتقدم إلى الشريحة المجاورة. خلاف ذلك، المسار يستقر مرة أخرى. الحركة العمودية تمرر الصفحة. لا يؤدي إطلاق السحب إلى تنشيط رابط أسفل المؤشر، وتحتفظ الحقول الموجودة داخل الشريحة بعناصر التحكم في لوحة المفاتيح الخاصة بها. اضبط `data-swiper-allow-touch-move="false"` لتعطيل السحب أو `data-swiper-simulate-touch="false"` لتعطيل سحب الماوس فقط.
- يقوم البرنامج النصي بإنشاء شرائح مخفية `inert`، لذلك لا يمكن أن تتلقى الروابط والأزرار التركيز.
- كل `sf-slider-thumbnail` في شريط `sf-slider-thumbnails` هو زر اسمه من نص الصورة `alt`. الصورة المصغرة الحالية لديها `aria-current`. يحتوي الشريط على توقف علامة تبويب واحدة. مفاتيح الأسهم، المنزل، والشرائح التبديل نهاية. يمكن لـ [المنزلق الذكية](/ar/smart/content/slider/) تقديم معرض صور مصغرة كامل.
- استخدم `data-ratio` (`16/9` أو `4/3` أو `3/2` أو `1/1` أو `21/9`) للحفاظ على مسار الصورة بنسبة عرض إلى ارتفاع ثابتة.
- مع `data-autoplay`، تتقدم الشرائح تلقائيًا فقط في حالة وجود زر إيقاف مؤقت مرئي `sf-slider-rotation`. يتوقف التشغيل التلقائي أثناء وجود التركيز داخل شريط التمرير ويبقى مغلقًا عندما يفضل المستخدم حركة مخفضة. اضبط تسميات الزر مع `data-pause-label` و `data-play-label`.

## الأشكال المتاحة

### موضع عناصر التنقّل

`sf-slider--content` • [مرجع الصف](#الأصناف)

افتراضيا، تراكب الأسهم والنقاط الشرائح، والتي تعمل بشكل جيد للصور والوسائط الأخرى. استخدم `sf-slider--content` للبطاقات التي تحتوي على نص وإجراءات. يضع عناصر التحكم في صف أسفل الشرائح ويحافظ على ارتفاعها الطبيعي. جزء من البطاقة التالية يبقى مرئيا. الافتراضي هو 1.15 بطاقة لكل عرض، وزيادة إلى 2.2 عند نقطة توقف `sm` ما لم يحدد `data-slides-per-view` العد.

:::example {id="components/slider/content" label="موضع عناصر التنقّل"}
:::

### الأسهم

`sf-slider-arrows`, `sf-slider-arrows--plate`, `sf-slider-arrows--light`, `sf-slider-arrows--dark` • [مرجع الصف](#الأصناف)

`sf-slider-arrows` عادي يعطي بطاقات على خلفية الصفحة السهام خفية دون سطح دعم. `sf-slider-arrows--plate` يضع كل سهم على سطح منبثق مرتفع مع ظل بحيث يبقى مرئيا فوق صورة. يستخدم `sf-slider-arrows--light` الدوائر الخفيفة مع الأسهم الداكنة في كلا السمتين. تظهر تحوم وحالات الضغط على سطح الضوء. يستخدم `sf-slider-arrows--dark` الدوائر المظلمة.

:::example {id="components/slider/arrows" label="الأسهم"}
:::

### مؤشّرات الموضع والعدّاد

`sf-slider-dots--plate`, `sf-slider-dots--bare` • [مرجع الصف](#الأصناف)

النقاط هي 8 بكسل في كل حجم. تمتد النقطة النشطة إلى شريط 24  —  8 بكسل في اللون الأساسي. استخدم `sf-slider-dots--plate` للنقاط على لوحة فوق صورة أو `sf-slider-dots--bare` للنقاط في بداية صف أسفل البطاقات. النقاط تشترك في توقف علامة تبويب واحدة. استخدم مفاتيح الأسهم، الصفحة الرئيسية، والنهاية للتنقل بين الشرائح. مع ثمانية شرائح أو أكثر، استبدل عدادًا مثل "2 / 12" (`sf-slider-dots--count`)

:::example {id="components/slider/dots" label="مؤشّرات الموضع على خلفية وأسفل البطاقات"}
:::

### الموضع داخل الصورة

`data-indicator="inside"` • [عارض الشرائح](/ar/smart/content/slider/)

على الصور و منزلقات البطل، تعيين `data-indicator="inside"` على كتلة لوضع النقاط (`sf-slider-dots--bare`) وزر وقفة على الجزء السفلي من الصورة. المسافة بينهما من الحافة السفلية هي `--sf-slider-dots-offset-block` (الافتراضي `--sf-space-2`). أنها تشترك في خط دون لوحة أو سكريم. عداد مثل "2/12" يجلس في الزاوية نهاية. بدون هذه السمة، المؤشر يجلس تحت الصورة. مزلق بطاقة (`sf-slider--content`) والمتزلجون دائما مع صورة مصغرة.

يختار شريط التمرير لون النقطة تلقائيًا. في كل تغيير الشريحة، أو تحميل الصورة، أو تغيير الحجم، فإنه يختبر شريط الصورة خلف النقاط ويختار أي لون أكثر وضوحًا: الضوء `--sf-on-surface-media` أو الظلام `--sf-surface-media-active`. إذا لم تتمكن من أخذ عينة من الصورة (على سبيل المثال، الصور المتقاطعة الأصل بدون CORS أو مقاطع الفيديو أو صور الخلفية)، أو كان الشريط يحتوي على الكثير من التباين، فإنه يستخدم نقاطًا خفيفة مع حلقة مظلمة 1 بكسل. تعيين `data-indicator-ink="light"`, `"dark"`أو، أو `"outline"` لتخطي أخذ العينات. المتغير `--sf-slider-indicator-ink` يتفوق على كل هذه الإعدادات.

يستخدم [شريط تمرير المحتوى الذكي](/ar/smart/content/slider/) `indicator="inside"` و `indicator-ink` لنفس الإعدادات، كما هو موضح في المثال.

:::example {id="components/slider/inside" label="مؤشّرات الموضع فوق الصورة"}
:::

### التكرار المستمر

افتراضياً، يتوقف شريط التمرير عند الشرائح الأولى والأخيرة. اضبط `data-loop="true"` للالتفاف عندما لا يكون للتسلسل بداية أو نهاية ذات معنى.

:::example {id="components/slider/loop" label="عارض يتوقّف عند الحدود وآخر يعيد العرض"}
:::

### التشغيل التلقائي ونسبة العرض إلى الارتفاع والعدّاد

يتقدم شريط التمرير مع `data-autoplay` تلقائيًا فقط باستخدام زر إيقاف مؤقت `sf-slider-rotation` داخل `sf-slider-rotation-place`. على الصورة، يجلس الزر على لوحة في الزاوية العلوية. مع `data-ratio="16/9"`، تملأ كل شريحة إطار 16: 9. في ثمانية شرائح أو أكثر، يحل عداد مثل "2 / 12" محل النقاط.

:::example {id="components/slider/autoplay" label="ثماني شرائح بنسبة 16:9 مع زرّ للإيقاف المؤقّت"}
:::

## الحالات

يحدد البرنامج النصي حالات السهم والنقطة بناءً على موضع المسار. يطبق المكوّن أنماط تحوم تلقائيًا.

### عند حدود النطاق

في الشريحة الأولى، يتلقى السهم السابق `swiper-button-disabled` ويظهر صامتا. وينطبق الشيء نفسه على السهم التالي في الشريحة الأخيرة. مع `data-loop="true"`، المسار ليس له حدود. تتلقى نقطة الشريحة الحالية صنف `active`.

:::example {id="components/slider/state-boundary" label="العارض عند الشريحة الأولى"}
:::

### التركيز

يعرض التبويب إلى سهم أو نقطة حلقة `:focus-visible`. يستخدم المثال صنف `focus-visible` لإظهار هذه الحالة.

:::example {id="components/slider/state-focus" label="السهم ونقطة الموضع عند التركيز عليهما"}
:::

## إمكانية الوصول

- امنح الأسهم قيم `aria-label` واضحة مثل "الشرائح السابقة" و "الشرائح التالية". تتلقى النقاط أسماء مثل "اذهب إلى الشريحة 1" في لغة الصفحة. تحتوي النقطة الحالية على `aria-current="true"`.
- شريط التمرير هو منطقة مسماة (`role="region"`) مع وصف الدور "carousel". قم بتوريد `aria-label` أو `aria-labelledby` في ترميز الصفحة. وإلا يستخدم شريط التمرير `data-label`، ويعود إلى "الشرائح".
- كل شريحة عبارة عن مجموعة مع وصف الدور "شريحة" واسم الموضعية مثل "2 من 5". تخصيص هذه مع `data-slide-label` (`{n}`، `{count}`) و`data-slide-roledescription`.
- ترتيب الشرائح في الترميز يحدد ترتيب القراءة. حافظ على المعلومات الأساسية المتاحة خارج شريط التمرير كذلك.
- تظل الشرائح المرئية في ترتيب علامة التبويب. يتم تخطي الشرائح المخفية.
- مع `prefers-reduced-motion`، يتم تعطيل التبديل الشرائح دون الرسوم المتحركة والتشغيل التلقائي.
- تمكين التشغيل التلقائي (`data-autoplay="true"`) فقط مع زر وقفة مرئية. البرنامج النصي توقف التشغيل التلقائي أثناء التركيز داخل شريط التمرير أو علامة التبويب المتصفح مخفية. الزر تبديل رمزه واسم متاح لقارئات الشاشةا بين "إيقاف التشغيل التلقائي" و "بدء التشغيل التلقائي".

## JavaScript

اضبط سمات `data-*` التالية على `sf-slider` أو `sf-slider-main`.

| السمة | الضوابط. |
|:---|:---|
| `data-loop` | التفاف حولها في نهايات المسار |
| `data-slides-per-view` | عدد الشرائح المرئية في وقت واحد (الافتراضي 1) |
| `data-speed` | مدة الانتقال في ميلي ثانية. الافتراضيات إلى `--sf-slider--duration`. |
| `data-autoplay`, `data-autoplay-delay` | التشغيل التلقائي والتأخير بين الشرائح (افتراضي 3000 ميلي ثانية) |
| `data-swiper-keyboard="true"` | استخدم مفاتيح الأسهم لتبديل الشرائح أثناء التركيز داخل المسار |
| `data-swiper-initial-slide` | مؤشر الصفر القائم على الشريحة الأولية |
| `data-swiper-options` | خيارات المحرك ككائن JSON، مثل `breakpoints` |

استخدم `SF.Slider` للتحكم في شريط التمرير من الكود. هنا `root` هو عنصر `sf-slider`.

| وظيفة | السلوك |
|:---|:---|
| `SF.Slider.bind(root)` | اربط شريط التمرير وأعد مثيل Swiper |
| `SF.Slider.refresh(root)` | أعد حساب شريط التمرير بعد تغيير الشرائح |
| `SF.Slider.unbind(root)` | فك شريط التمرير |

ترجع `bind` `null` أثناء تحميل محرك Swiper. يربط البرنامج النصي شريط التمرير تلقائيًا بمجرد أن يكون المحرك جاهزًا. تنبعث المثيلات `slideChange` و `transitionEnd` و `autoplayStart` و `autoplayStop` وتوفر الطرق `slideTo(index)` و `slideNext()` و `slidePrev()`. في المثال، تنتظر الصفحة المثيل وتسمي الشريحة الحالية على `slideChange`.

:::example {id="components/slider/slide-change" label="رقم الشريحة" preview=sandbox}
:::

## الأصناف

| العنصر | الأصناف |
|:---|:---|
| بلوك | `sf-slider` |
| أجزاء | `sf-slider-arrows`, `sf-slider-arrows--dark`, `sf-slider-arrows--light`, `sf-slider-arrows--plate`, `sf-slider-button-next`, `sf-slider-button-prev`, `sf-slider-controls`, `sf-slider-dots`, `sf-slider-dots--bare`, `sf-slider-dots--clear`, `sf-slider-dots--count`, `sf-slider-dots--dark`, `sf-slider-dots--framed`, `sf-slider-dots--light`, `sf-slider-dots--plate`, `sf-slider-dots--primary`, `sf-slider-dots--size-1`, `sf-slider-dots--size-2`, `sf-slider-dots--timed`, `sf-slider-dots-current`, `sf-slider-dots-dot`, `sf-slider-dots-total`, `sf-slider-main`, `sf-slider-pagination`, `sf-slider-rotation-place`, `sf-slider-slide`, `sf-slider-thumbnail`, `sf-slider-thumbnails` |
| المعدّلات | `sf-slider--content` |

تأتي قوائم الأصناف والمتغيرات من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

هذه المتغيرات تخصيص المكوّن. إعادة تسمية أو إزالة واحد يتطلب إشعار مسبق في سجل التغيير, تماما مثل تغيير السمة. و Framework يترك لهم غير محدد, حتى تتمكن من تعريفها على المكوّن (`.sf-slider`) أو أي سلف. أنها نمط حالة الراحة. تحوم, التركيز, الضغط, تعطيل, وأنماط الخطأ لا تزال سارية المفعول.

| المتغيّر | الضوابط. | افتراضي |
|:---|:---|:---|
| `--sf-slider-gap` | الفجوة بين الشرائح وأزرار التنقل والصور المصغرة. | `var(--sf-space-1)` |
| `--sf-slider-arrow-offset-inline` | مجموعة من الأسهم من حواف الصورة المضمنة (`--sf-space-2` اعتبارا من component.slider 2.0.0). | `var(--sf-space-2)` |
| `--sf-slider-dots-offset-block` | المسافة من الحافة السفلية للصورة إلى المؤشر وزر الإيقاف المؤقت عند وضعها داخلها (`data-indicator="inside"`، component.slider 2.2.0). أسفل الصورة، تأتي الفجوة من `--sf-slider-gap`. | `var(--sf-space-2)` |
| `--sf-slider-thumbnail-size` | طول الجانب المصغر. | `var(--sf-d2)` |
| `--sf-slider-thumbnail-radius` | قطر الزاوية المصغرة. | `var(--sf-radius--ui)` |
| `--sf-slider-indicator-ink` | تجاوز لون المؤشر داخل صورة (`data-indicator="inside"`). إذا تم إلغاء تعيين، يقوم شريط التمرير بأخذ عينات من الصورة ويختار `--sf-on-surface-media` أو `--sf-surface-media-active` (component.slider 2.1.0). | `var(--sf-on-surface-media)`، اعتمادا على الحبر المؤشر والصورة المأخوذة |

```css
.sf-slider {
  --sf-slider-thumbnail-radius: 0;
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تحددها، وأجزاء المكوّن تقرأها. قد تتغير أسماءها وهيكلها في أي إصدار. تجنب تعيينها في مشروع. تأتي الإعدادات الافتراضية من قاعدة الكتلة الأساسية (`.sf-slider`). فقط المُعدِّلات تحدد المتغيرات التي ليس لها افتراضي.

| المتغيّر | افتراضي | الضوابط. |
|:---|:---|:---|
| `--sf-slider--duration` | `var(--sf-duration-normal)` | — |
| `--sf-slider--ratio` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider[data-ratio="16/9"]`: `16 / 9` | `aspect-ratio` |
| `--sf-slider--space-between` | `var(--sf-space-1/2)` | — |
| `--sf-slider-arrows--backdrop-filter` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider-arrows--light`: `var(--sf-ui-blur-medium)` | `backdrop-filter` |
| `--sf-slider-arrows--box-shadow` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider-arrows--light`: `var(--sf-shadow-raised)` | `box-shadow` |
| `--sf-slider-dots--backdrop-filter` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--clear.sf-slider-dots--framed.sf-slider-dots--dark`: `var(--sf-ui-blur-medium)` | `backdrop-filter` |
| `--sf-slider-dots--background-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-primary)` | `background-color` |
| `--sf-slider-dots--border-end-end-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider-dots--framed`: `var(--sf-radius-3)` | `border-end-end-radius` |
| `--sf-slider-dots--border-end-start-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider-dots--framed`: `var(--sf-radius-3)` | `border-end-start-radius` |
| `--sf-slider-dots--border-start-end-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider-dots--framed`: `var(--sf-radius-3)` | `border-start-end-radius` |
| `--sf-slider-dots--border-start-start-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider-dots--framed`: `var(--sf-radius-3)` | `border-start-start-radius` |
| `--sf-slider-dots--box-shadow` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--clear.sf-slider-dots--framed.sf-slider-dots--dark`: `var(--sf-shadow-raised)` | `box-shadow` |
| `--sf-slider-dots--fill-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails)) .sf-slider-dots--timed.sf-slider-dots--bare`: `var(--sf-slider-indicator-ink, var(--sf-slider-indicator--ink))` | `background-color` |
| `--sf-slider-dots--gap` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider-dots`: `var(--sf-space-1/3)` | `gap`, `width`, `outline` |
| `--sf-slider-dots--padding-bottom` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-ui-1--space-y)` | `padding-bottom` |
| `--sf-slider-dots--padding-inline-end` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-ui-1--space-y)` | `padding-inline-end` |
| `--sf-slider-dots--padding-inline-start` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-ui-1--space-y)` | `padding-inline-start` |
| `--sf-slider-dots--padding-top` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-ui-1--space-y)` | `padding-top` |
| `--sf-slider-dots-dot--active-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider-dots:is(.sf-slider-dots--plate, .sf-slider-dots--bare)`: `var(--sf-primary)` | `--sf-slider-dots-dot--background-color`, `--sf-slider-dots--fill-color`, `color` |
| `--sf-slider-dots-dot--active-width` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider-dots`: `var(--sf-c2)` | `width` |
| `--sf-slider-dots-dot--background-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider-dots .sf-slider-dots-dot`: `transparent` | `background-color` |
| `--sf-slider-dots-dot--border-end-end-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider-dots .sf-slider-dots-dot`: `var(--sf-radius-circle)` | `border-end-end-radius` |
| `--sf-slider-dots-dot--border-end-start-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider-dots .sf-slider-dots-dot`: `var(--sf-radius-circle)` | `border-end-start-radius` |
| `--sf-slider-dots-dot--border-start-end-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider-dots .sf-slider-dots-dot`: `var(--sf-radius-circle)` | `border-start-end-radius` |
| `--sf-slider-dots-dot--border-start-start-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider-dots .sf-slider-dots-dot`: `var(--sf-radius-circle)` | `border-start-start-radius` |
| `--sf-slider-dots-dot--color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider-dots`: `var(--sf-on-surface)` | `--sf-slider-dots-dot--background-color`, `--sf-slider-dots--fill-color`, `--sf-slider-dots-dot--active-color`, `color` |
| `--sf-slider-dots-dot--height` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider-dots`: `var(--sf-a8)` | `padding-top`, `padding-bottom`, `height`, `inline-size` |
| `--sf-slider-dots-dot--target-size` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider-dots`: `var(--sf-ui-1/3--control-height)` | `padding-inline-start`, `padding-top`, `padding-inline-end`, `padding-bottom`, `height`, `margin-bottom`, `margin-block-end`, `min-height`, `min-block-size` |
| `--sf-slider-dots-dot--width` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider-dots`: `var(--sf-a8)` | `padding-inline-start`, `padding-inline-end`, `width` |
| `--sf-slider-indicator--dot-opacity` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-opacity-80)` | `opacity` |
| `--sf-slider-indicator--ink` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-slider-indicator--ink-light)` | `--sf-slider-dots-dot--color`, `--sf-slider-dots-dot--active-color`, `--sf-slider-dots--fill-color`, `--sf-slider-indicator--ring`, `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ink-dark` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-surface-media-active)` | `--sf-slider-indicator--ring`, `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ink-light` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-on-surface-media)` | `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ring` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-slider-indicator--ink-dark)` | `box-shadow`, `text-shadow` |
| `--sf-slider-thumbnails--space-between` | `var(--sf-space-1/2)` | — |

## انظر أيضًا

- [محرّك التنقّل بين الشرائح](/ar/components/tools/swiper/)
- [Smart المنزلق](/ar/smart/content/slider/)
