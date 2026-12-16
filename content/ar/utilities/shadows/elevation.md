---
title: "الارتفاع البصري"
description: "يتم تقاعد فئات الارتفاع في 2027-01-01. استبدال كل مع خلفية سطح وظله."
---

# الارتفاع البصري

يتوقّف SIMAI Framework تدريجيًا عن دعم أصناف `elevation-{n}` (C187 (5)). تحتفظ بسلوكها الحالي حتى 2027-01-01، ويسجّل Loader أول استخدام لها في كل صفحة ضمن `elevation-3`. تجنّب استخدامها في الترميز الجديد.

يصف الارتفاع مكان وجود عنصر: مسطح على الصفحة أو مرتفع أو تراكب أو مشروط. يحدد سطح المستوى أيضًا لون النص الثانوي. استخدم زوجًا من السطح والظل للألواح والقوائم والنماذج والطبقات الأخرى فوق المحتوى.

## مثال

### الأسطح

كل لوحة تسرد زوج فئتها أسفلها. بدّل سمة الموقع: يشير الظل إلى الارتفاع في سمة الضوء، وتشير الأسطح الأخف تدريجياً إلى ذلك في السمة المظلمة.

:::example {id="utilities/shadows/elevation" label="أربعة أدوار للأسطح"}
:::

### ظلّ من دون سطح

قارن `shadow-overlay` على سطح الصفحة مع `bg-surface-popup shadow-overlay`. تبدو اللوحات متشابهة في المظهر الفاتح. في السمة المظلمة، تمتزج اللوحة ذات الظل فقط في الخلفية.

:::example {id="utilities/shadows/elevation-compare" label="ظلّ منفرد وظلّ مع سطح"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `elevation-1` | `background-color: var(--sf-surface-card); box-shadow: var(--sf-shadow-raised); --sf-on-surface-variant: var(--sf-on-surface-card-variant)` | — |
| `elevation-2` | `background-color: var(--sf-surface-popup); box-shadow: var(--sf-shadow-overlay); --sf-on-surface-variant: var(--sf-on-surface-popup-variant)` | — |
| `elevation-3` | `background-color: var(--sf-surface-popup); box-shadow: var(--sf-shadow-overlay); --sf-on-surface-variant: var(--sf-on-surface-popup-variant)` | — |
| `elevation-4` | `background-color: var(--sf-surface-popup-nested); box-shadow: var(--sf-shadow-modal); --sf-on-surface-variant: var(--sf-on-surface-popup-nested-variant)` | — |
| `elevation-5` | `background-color: var(--sf-surface-popup-nested); box-shadow: var(--sf-shadow-modal); --sf-on-surface-variant: var(--sf-on-surface-popup-nested-variant)` | — |
| `elevation-0` | `background-color: var(--sf-surface-page); box-shadow: var(--sf-shadow-flat)` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-surface-card` | `light-dark(var(--sf-surface-page), var(--sf-surface-2))` |
| `--sf-shadow-raised` | `0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color), 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-card-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-surface-popup` | `light-dark(var(--sf-surface-page), var(--sf-surface-4))` |
| `--sf-shadow-overlay` | `0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color), 0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-popup-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-80))` |
| `--sf-surface-popup-nested` | `light-dark(var(--sf-surface-page), var(--sf-surface-4))` |
| `--sf-shadow-modal` | `0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color), 0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-popup-nested-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-80))` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-shadow-flat` | `none` |

## الاستخدام

### اختيار الأداة المساعدة

| الرتبة | الأصناف | سطح | الظل | الاستخدام |
|:--- |:--- |:--- |:--- |:--- |
| شقة مسطحة | `bg-surface-page shadow-flat` | `--sf-surface-page` | `--sf-shadow-flat` | إرجاع عنصر إلى مستوى الصفحة |
| رفعت | `bg-surface-card shadow-raised` | `--sf-surface-card` | `--sf-shadow-raised` | عنصر أثار في التدفق |
| تراكب | `bg-surface-popup shadow-overlay` | `--sf-surface-popup` | `--sf-shadow-overlay` | القائمة، القائمة المنسدلة، بوبوفر، أو تلميح الأدوات |
| مودال | `bg-surface-popup-nested shadow-modal` | `--sf-surface-popup-nested` | `--sf-shadow-modal` | حوار أو درج فوق سكريم |

يقوم السطح بتعيين `--sf-on-surface-variant` للحفاظ على النص الثانوي قابلاً للقراءة على لوحة مرتفعة. داخل كتلة ملونة، يستعيد `bg-surface-*` أدوار السمات للعناصر الموجودة على هذا السطح. لم تقم الصنف `elevation-{n}` القديمة باستعادتها. لمستوى كل مكون، انظر [الأسطح والظلال](/ar/guide/colour/elevation/#توزيع-المكوّنات-على-المستويات).

```html
<!-- قبل -->
<div class="elevation-2 radius-surface p-2">القائمة</div>
<!-- بعد -->
<div class="bg-surface-popup shadow-overlay radius-surface p-2">القائمة</div>
```

الأسماء القديمة تعمل حتى 2027-01-01. فئات `elevation-{n}` تجعل هذه الأزواج: `0` يستخدم `bg-surface-page shadow-flat`، `1` يستخدم `bg-surface-card shadow-raised`، `2` و `3` استخدام `bg-surface-popup shadow-overlay`، و `4` و `5` استخدام `bg-surface-popup-nested shadow-modal`. استخدام الزوج في الترميز الجديد. انظر جدول الترحيل في [كيفية تحديث مشروع](/ar/guide/connection/updating/#أسماء-الظلال-الجديدة). إدخال سجل التغيير هو `utility-c20-elevation-former`.

### الارتفاع البصري في CSS مخصّص

استخدم السطح والظل معًا لكل مستوى. الظل وحده لا يظهر الارتفاع في السمة المظلمة.

```css
.project-panel {
  background: var(--sf-surface-popup);
  --sf-on-surface-variant: var(--sf-on-surface-popup-variant);
  box-shadow: var(--sf-shadow-overlay);
}
```

### تخصيص السمة

تخصيص متغيرات المستوى أو لوني الظل دون تغيير المكونات. على سبيل المثال، قم بإزالة الظل التراكبي في السمة المظلمة، حيث يشير السطح بالفعل إلى المستوى:

```css
@layer project {
  .theme-dark {
    --sf-shadow-overlay: none;
  }
}
```

## القيود

- يتم تقاعد فئات `elevation-{n}` بعد 2027-01-01 (`utility-c20-elevation-former`). تحددها أداة `sf-upgrade` وتقترح الزوج. استبدلها يدويًا لأن كل استبدال يأخذ فئتين.
- الزوج يحدد `background-color` و `box-shadow`. لون الخلفية الأخرى أو الظل فئات على نفس العنصر تتنافس مع تلك الإعلانات.

## انظر أيضًا

- [ظلّ الصندوق](/ar/utilities/shadows/element-shadow/)
- [الأسطح والظلال](/ar/guide/colour/elevation/)
- [لون الخلفية](/ar/utilities/background/background-color/)
- [الحدود](/ar/guide/size-and-type/borders-and-radii/#الحدود)
