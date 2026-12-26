---
title: "استعلامات الحاوية"
description: "يجعل عنصر حاوية استعلام حتى يتمكن أحفاده من التكيف مع عرضه."
---

# استعلامات الحاوية

`query-container` يجعل عنصر حاوية الاستعلام. تستجيب البادئات `cq-sm:` من خلال `cq-xl:` على أحفاد لعرضها بشكل مستقل عن منفذ العرض. استخدمه للبطاقات والحاجيات والألواح التي يمكن أن تظهر في أعمدة واسعة وضيقة.

## مثال

### الحاويات الضيّقة والعريضة

تستخدم كلتا الوعاءين نفس ترميز `grid grid-col-1 cq-sm:grid-col-2`. في الحاوية الضيقة (`max-w-g4`)، مكدس البطاقات. في الحاوية العريضة، يشكلون عمودين. على شاشة ضيقة، تكون كلتا الوعاءين ضيقتين.

:::example {id="utilities/layout/query-container" label="حاوية query-container ضيّقة وأخرى عريضة"}
:::

### حاوية مُسمّاة

الكتلة الخارجية هي `query-container/sidebar` واسعة تضم `query-container` ضيقة. البادئة `cq-sm:` يتحقق أقرب حاوية، وضيقة واحدة، وبالتالي فإن العناصر تبقى مكدسة. البادئة `cq-sm/sidebar:` يتحقق الحاوية اسمه `sidebar` ويرتب العناصر في صف واحد.

:::example {id="utilities/layout/query-container-named" label="query-container/sidebar وcq-sm/sidebar:"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `query-container` | `container-type: inline-size` | — |
| `query-container/sidebar` | `container-type: inline-size; container-name: sidebar` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### الحاوية وبادئاتها

ضع `query-container` على الغلاف وفصول `cq-*` السابقة على أحفادها. انظر [التخطيط باستعلامات الحاوية](/ar/utilities/layout/query-layout/) للحصول على الطبقات المدعومة وعتبات العرض.

```html
<section class="query-container">
  <div class="grid grid-col-1 cq-sm:grid-col-2 gap-2">
    <article>…</article>
    <article>…</article>
  </div>
</section>
```

### حاوية مُسمّاة

`query-container/sidebar` أسماء الحاوية `sidebar`. البادئة `cq-sm/sidebar:` ومتغيراتها `md` و `lg` و `xl` تجد أقرب حاوية بهذا الاسم، متخطية أي حاويات غير مسماة متداخلة. تستخدم بادئة غير مسماة مثل `cq-sm:` أقرب حاوية، بما في ذلك واحدة تسمى `sidebar`.

```html
<aside class="query-container/sidebar">
  <div class="query-container">
    <div class="flex flex-col cq-sm/sidebar:flex-row gap-2">…</div>
  </div>
</aside>
```

### عرض الحاوية أو عرض النافذة

تستجيب البادئات `sm:` إلى `xxl:` لعرض منفذ العرض، بينما تستجيب `cq-*` لعرض الحاوية. استخدم نقاط توقف منفذ العرض لتخطيط الصفحة العام واستعلامات الحاوية لكتلة تظهر في أعمدة ذات عرض مختلف.

## القيود

- يجب أن يكون عرض الحاوية مستقلاً عن محتواه لأن `query-container` يحدد `container-type: inline-size`. بدون عرض صريح، ينهار عنصر مضمن أو عائم أو متمركز تمامًا. اضبط عرض الحاوية أو طبق الصنف على كتلة تمتد لتناسب الأصل.
- لا يمكن لعنصر أن يستعلم عن عرضه. تستجيب صنف سابقة `cq-*` على الحاوية نفسها إلى حاوية خارجية.
- يدعم هذا الإصدار اسم حاوية واحد، `sidebar`.
- هذه الأصناف ليس لها نقطة توقف لمنفذ الرؤية أو تنويعات الحالة.

## انظر أيضًا

- [التخطيط باستعلامات الحاوية](/ar/utilities/layout/query-layout/)
- [الحاوية](/ar/utilities/layout/container/)
- [الشروط](/ar/guide/utilities/conditions/)
