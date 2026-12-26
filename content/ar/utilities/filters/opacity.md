---
title: "العتامة"
description: "جعل عنصر كامل شفاف، بما في ذلك محتوياته."
---

# العتامة

تعيين فئات `opacity-*` التعتيم للعنصر بأكمله: الخلفية والنص والحدود والأحفاد. استخدمها لكتم عنصر أو الكشف عنه عند التمرير.

## مثال

### المقياس

تمثل كل خطوة رقمية عشر نقاط مئوية من التعتيم. `opacity-3` يعطي 30٪ التعتيم و `opacity-full` يعطي 100٪.

:::example {id="utilities/filters/opacity" label="درجات العتامة"}
:::

### عند التحويم

مرر فوق الزر لجعله غير شفاف.

:::example {id="utilities/filters/opacity-hover" label="hover:opacity-full"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `opacity-1` | `opacity: var(--sf-opacity-10, 0.1)` | — |
| `opacity-2` | `opacity: var(--sf-opacity-20, 0.2)` | — |
| `opacity-3` | `opacity: var(--sf-opacity-30, 0.3)` | — |
| `opacity-4` | `opacity: var(--sf-opacity-40, 0.4)` | — |
| `opacity-5` | `opacity: var(--sf-opacity-50, 0.5)` | — |
| `opacity-6` | `opacity: var(--sf-opacity-60, 0.6)` | — |
| `opacity-7` | `opacity: var(--sf-opacity-70, 0.7)` | — |
| `opacity-8` | `opacity: var(--sf-opacity-80, 0.8)` | — |
| `opacity-9` | `opacity: var(--sf-opacity-90, 0.9)` | — |
| `opacity-full` | `opacity: 1` | — |
| `opacity-0` | `opacity: 0` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ بادئات الحالات: `hover:`. مثال: `hover:opacity-1`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-opacity-10` | `10%` |
| `--sf-opacity-20` | `20%` |
| `--sf-opacity-30` | `30%` |
| `--sf-opacity-40` | `40%` |
| `--sf-opacity-50` | `50%` |
| `--sf-opacity-60` | `60%` |
| `--sf-opacity-70` | `70%` |
| `--sf-opacity-80` | `80%` |
| `--sf-opacity-90` | `90%` |

## الاستخدام

### المقياس

| الصنف | رمز التصميم | مستوى التعتيم |
|:--- |:--- | ---: |
| `opacity-0` | — | 0 |
| `opacity-1` … `opacity-9` | `--sf-opacity-10` … `--sf-opacity-90` | 10% … 90% |
| `opacity-full` | — | 1 |

### عتامة العنصر وعتامة اللون

يجعل `opacity-*` كل المحتوى شفافًا، بما في ذلك النص. للحصول على خلفية شفافة مع نص مبهم عالي التباين، استخدم دور خلفية شفاف (`bg-*-state-*` أو `bg-*-container`).

```html
<button class="opacity-6 hover:opacity-full transition" type="button">مزيد من المعلومات</button>
```

## القيود

- حتى في `opacity-0`، يشغل العنصر مساحة، ويستجيب للنقرات، ويمكنه تلقي التركيز، ويمكن الوصول إليه لقارئات الشاشة. أضف [`pointer-events-none`](/ar/utilities/forms/pointer-events/) لتجاهل إدخال المؤشر. لإخفاء العنصر تمامًا، قم بإزالته من التخطيط وشجرة إمكانية الوصول.
- النص يفقد التباين على عنصر شفاف. تحقق من ذلك في كل من السمات الفاتحة والظلام.
- قيمة أقل من `1` تخلق سياق التراص.

## انظر أيضًا

- [عتامة العنصر](/ar/utilities/filters/filter-opacity/)
- [العتامة](/ar/guide/colour/transparency/)
- [نمط المزج](/ar/utilities/filters/mix-blend-mode/)
