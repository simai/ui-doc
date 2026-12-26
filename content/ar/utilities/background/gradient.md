---
title: "التدرّجات"
description: "ستة تدرجات لعناصر الصفحة، بما في ذلك التوهجات والصبغات واللافتات والأغطية وعلامات التسميات التوضيحية والحواف المتلاشي."
---

# التدرّجات

استخدم التدرجات لتسليط الضوء على أجزاء الصفحة مع الحفاظ على النص قابل للقراءة. أضف توهجًا خلف بطل أو صبغة خفية تحت رأس القسم أو لافتة تسعير ملونة أو غطاء عنصر نائب أو ساحبة خلف تعليق صورة أو حافة باهتة على نص طويل. كل معاملة تأخذ صنف واحدة `gradient-<type>`. تتكيف نغمات اللوحة وخطوات التعتيم مع السمات الفاتحة والظلام. يقع التدرج على الخلفية الصلبة للعنصر.

لمعرفة التدرجات ذات التوقفات المخصصة، انظر [نوع التدرّج](/ar/utilities/background/background-gradient-type/) و [نقاط توقّف التدرّج](/ar/utilities/background/background-gradient-stops/).

## مثال

### ستة أنواع

:::example {id="utilities/background/gradient" label="gradient-glow, -tint, -duo, -cover, -scrim, -fade"}
:::

### اللون والاتّجاه

اضبط اللون الرئيسي مع `gradient-color-<hue>`، واللون الثاني مع `gradient-to-<hue>`، والاتجاه مع `gradient-dir-<side>`. الألوان الافتراضية هي الألوان الأساسية والثالثية للموضوع.

:::example {id="utilities/background/gradient-colour" label="gradient-color-*, gradient-to-*, gradient-dir-*"}
:::

### الشدّة

تحتوي المعالجات الشفافة (`gradient-glow` و `gradient-tint`) على أربعة مستويات من التعتيم: 8 و 12 و 16 (الافتراضي) و 24. استخدم 8 أو 12 خلف النص.

:::example {id="utilities/background/gradient-strength" label="gradient-strength-*"}
:::

### تعليق فوق صورة

`gradient-scrim` يغمق تدريجيا الجزء السفلي من الصورة للحفاظ على التسمية التوضيحية البيضاء للقراءة. يوفر `gradient-scrim-plate` خلفية داكنة صلبة للحصول على تعليق قصير.

:::example {id="utilities/background/gradient-scrim" label="gradient-scrim وgradient-scrim-plate"}
:::

## الأصناف

| الصنف | السلوك |
|:---|:---|
| `gradient-glow` | بقعتان ناعمتان وشفافتان من اللون في الزوايا العليا للأبطال والحالات الفارغة |
| `gradient-glow-spot` | مع `gradient-glow`، يرسم بقعة مستديرة واحدة (`--sf-gradient--spot-x`، `--sf-gradient--spot-y`، `--sf-gradient--spot-size`) |
| `gradient-tint` | صبغة شفافة تبدأ من الحافة وتتلاشى على `--sf-gradient--tint-size` |
| `gradient-duo` | تدرج معتم بين نغمتين. النص والرموز والأزرار داخل تلقائيا استخدام الأبيض |
| `gradient-cover` | تدرج أحادي اللون مع نص بلون مطابق لأغطية العناصر النائبة. ضوء في موضوع الضوء والظلام في موضوع الظلام |
| `gradient-scrim` | يغمق المنطقة خلف تعليق أبيض على صورة |
| `gradient-scrim-plate` | مع `gradient-scrim`، يرسم لوحة مظلمة صلبة بدلاً من التدرج |
| `gradient-fade` | قناع يتلاشى حافة عنصر على `--sf-gradient--fade-size` |
| `gradient-text` | يملأ النص مع التدرج |
| `gradient-color-<hue>` | اللون الرئيسي: `primary`، `secondary`، `tertiary`، أو هوى لوحة (`red` من خلال `gray`). ما يعادل `sf-hue-<hue>` |
| `gradient-to-<hue>` | لون التدرج الثاني |
| `gradient-strength-8`, `-12`, `-16`, `-24` | قوة العلاجات الشفافة |
| `gradient-dir-t`, `-tr`, `-r`, `-br`, `-b`, `-bl`, `-l`, `-tl` | اتجاه التدرج |

## المتغيّرات

| المتغيّر | الضوابط. |
|:---|:---|
| `--sf-gradient--angle` | زاوية التدرج. فئات `gradient-dir-*` تغير هذه القيمة |
| `--sf-gradient--strength` | قوة العلاجات الشفافة، الافتراضي 16 |
| `--sf-gradient--tint-size` | المسافة التي يتلاشى `gradient-tint` فوقها |
| `--sf-gradient--fade-size` | عرض حافة التلاشي ل `gradient-fade` |
| `--sf-gradient--scrim-ramp` | ارتفاع الانتقال التدريجي في `gradient-scrim` |
| `--sf-gradient--spot-x`, `--sf-gradient--spot-y`, `--sf-gradient--spot-size` | موقف وحجم التصحيح `gradient-glow-spot` |

## الاستخدام

| حالة الاستخدام | الصنف |
|:---|:---|
| بطل أو حالة فارغة | `gradient-glow` |
| رأس القسم أو بطاقة الإعدادات | `gradient-tint` |
| التسعير الملونة أو لافتة دعوة إلى العمل | `gradient-duo` |
| غطاء بدون صورة أو عنصر نائب على الأقل 64 بكسل واسعة | `gradient-cover` |
| تعليق على صورة | `gradient-scrim` |
| تلميح أن النص المجزأ يستمر | `gradient-fade` |

```html
<section class="gradient-glow bg-surface-page p-6">…</section>
<div class="gradient-duo gradient-color-teal radius-2 p-4">…</div>
```

## القيود

- A التدرج يحدد `background-image`، ليحل محل أي صورة خلفية على نفس العنصر. ضع الصورة في عنصر منفصل أسفل `gradient-scrim`.
- تتفوق العلاجات الشفافة على خلفية العنصر. امنحه خلفية صلبة مثل `bg-surface-page` أو `bg-surface-container`.
- حافظ على الصورة الرمزية مسطحة. استخدم `gradient-cover` للعناصر النائبة 64 بكسل أو أكبر.

## انظر أيضًا

- [نوع التدرّج](/ar/utilities/background/background-gradient-type/)
- [نقاط توقّف التدرّج](/ar/utilities/background/background-gradient-stops/)
- [لون الخلفية](/ar/utilities/background/background-color/)
