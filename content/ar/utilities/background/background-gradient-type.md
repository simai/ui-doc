---
title: "نوع التدرّج"
description: "ارسم تدرج خلفية من اثنين أو ثلاثة: خطي بالاتجاه أو الزاوية، شعاعي، أو مخروطي."
---

# نوع التدرّج

`bg-gradient-to-*` و `gr-*` رسم التدرج الخلفية من الألوان المحددة مع `from-*`، `via-*`، `to-*` أو `gr1-*`، `gr2-*`، `gr3-*`. استخدام `bg-gradient-to-*` لانحدار خطي اتجاهي. استخدام `gr-*` لزاوية خطية، شعاعي، أو مخروطية التدرج. `bg-none` يزيل صورة الخلفية.

## مثال

### الاتّجاه

تدرج خطي من `from-primary` إلى `to-tertiary` في ثمانية اتجاهات.

:::example {id="utilities/background/background-gradient-type" label="bg-gradient-to-*"}
:::

### نوع التدرّج وعدد نقاط التوقّف

تستخدم هذه العينات `gr1-primary gr2-tertiary gr3-warning`. تستخدم الأصناف المنتهية في `-2` أول محطتين، وتستخدم `-3` الثلاثة.

:::example {id="utilities/background/background-gradient-type-kinds" label="gr-line, gr-radial، وgr-conic"}
:::

### الزاوية

يستخدم `gr-line-*` الزاوية في `--sf-gradient--angle`، افتراضيًا إلى `90deg` من اليسار إلى اليمين.

:::example {id="utilities/background/background-gradient-type-angle" label="--sf-gradient--angle"}
:::

### عرض النافذة

تطبق فئات نقاط التوقف عند عرضها وما فوقها. قم بتغيير حجم منفذ العرض لرؤية مفتاح التدرج من خطي إلى شعاعي في `md` وإلى المخروط عند `xl`.

:::example {id="utilities/background/background-gradient-type-responsive" label="نوع التدرّج بحسب عرض النافذة"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `bg-none` | `background-image: none` | — |
| `bg-gradient-to-t` | `background-image: linear-gradient(to top in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-tr` | `background-image: linear-gradient(to top right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-r` | `background-image: linear-gradient(to right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-br` | `background-image: linear-gradient(to bottom right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-b` | `background-image: linear-gradient(to bottom in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-bl` | `background-image: linear-gradient(to bottom left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-l` | `background-image: linear-gradient(to left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-tl` | `background-image: linear-gradient(to top left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:gr-line-2`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-gradient--color-1` | تحدّدها السمة |
| `--sf-gradient--color-2` | تحدّدها السمة |
| `--sf-gradient--color-3` | تحدّدها السمة |
| `--sf-gradient--angle` | `90deg` |

## الاستخدام

### اختيار الأداة المساعدة

| الأصناف | التدرج |
|:--- |:--- |
| `bg-gradient-to-t`, `-tr`, `-r`, `-br`, `-b`, `-bl`, `-l`, `-tl` | خطي نحو جانب أو زاوية |
| `gr-line-2`, `gr-line-3` | الخطي في زاوية التي وضعتها `--sf-gradient--angle` |
| `gr-radial-2`, `gr-radial-3` | من المركز نحو الحواف |
| `gr-conic-2`, `gr-conic-3` | حول المركز |
| `bg-none` | احذف الخلفية صورة |

`bg-gradient-to-*` يملأ نقاط التوقف المفقودة ويعمل بلونين أو ثلاثة ألوان. بالنسبة إلى `gr-*`، يعطي الرقم الموجود في اسم الصنف عدد التوقف.

```html
<div class="bg-gradient-to-br from-primary via-tertiary to-warning h-f0"></div>
<div class="gr-radial-2 gr1-primary-container gr2-surface-page h-f0"></div>
```

### زاوية مخصّصة

اضبط زاوية `gr-line-*` بمتغير في المشروع CSS:

```css
.hero {
  --sf-gradient--angle: 135deg;
}
```

## القيود

- يتطلب التدرج لون بداية (`from-*` أو `gr1-*`).
- تتوفر بادئات نقاط التوقف لـ `gr-*` فقط. لا يوجد أي منها في فئتي `bg-gradient-to-*` و`bg-none`.
- تعيين فئات التدرج `background-image`، لتحل محل أي صورة خلفية على نفس العنصر.

## انظر أيضًا

- [نقاط توقّف التدرّج](/ar/utilities/background/background-gradient-stops/)
- [تدرّج الخلفية](/ar/utilities/background/background-gradient-background/)
- [منطقة اقتصاص الخلفية](/ar/utilities/background/background-clip/)
