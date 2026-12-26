---
title: "لون المحيط الخارجي"
description: "اضبط لون المخطط التفصيلي مع دور السمة، بما في ذلك التمرير والتركيز والصحافة."
---

# لون المحيط الخارجي

تم تعيين فئات `outline-{color}` `outline-color`. يرسم المخطط خارج الحدود دون شغل مساحة تخطيط. زوج من لون مخطط مع فئات العرض والأناقة لتسليط الضوء على عنصر دون تحويل جيرانها.

## مثال

### الأدوار

تسرد كل عينة صنف الألوان الخاصة بها أدناه. تمكن فئات `outline outline-2` المخطط التفصيلي و `outline-offset-2` من تحريكها بعيدًا عن الحدود.

:::example {id="utilities/outline/outline-color" label="الأدوار اللونية للمحيط الخارجي"}
:::

### الحالات

البادئة تنطبق اللون فقط في حالة المطابقة. مرر فوق الزر الأول، واضغط على علامة التبويب لتركيز الثاني، واضغط مع الاستمرار على الثالث.

:::example {id="utilities/outline/outline-color-states" label="hover:, focus-visible:، وactive:"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `outline-transparent` | `outline-color: var(--sf-transparent)` | — |
| `outline-current` | `outline-color: var(--sf-current)` | — |
| `outline-outline` | `outline-color: var(--sf-outline)` | — |
| `outline-outline-variant` | `outline-color: var(--sf-outline-variant)` | — |
| `outline-primary` | `outline-color: var(--sf-primary-outline)` | — |
| `outline-secondary` | `outline-color: var(--sf-secondary-outline)` | — |
| `outline-tertiary` | `outline-color: var(--sf-tertiary-outline)` | — |
| `outline-error` | `outline-color: var(--sf-error-outline)` | — |
| `outline-warning` | `outline-color: var(--sf-warning-outline)` | — |
| `outline-success` | `outline-color: var(--sf-success-outline)` | — |
| `outline-info` | `outline-color: var(--sf-info-outline)` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ بادئات الحالات: `active:`، `focus-visible:`، `focus:`، `hover:`. مثال: `active:outline-transparent`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-primary-outline` | `light-dark(var(--sf-primary-50), var(--sf-primary-60))` |
| `--sf-secondary-outline` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-60))` |
| `--sf-tertiary-outline` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-60))` |
| `--sf-error-outline` | `light-dark(var(--sf-error-50), var(--sf-error-60))` |
| `--sf-warning-outline` | `light-dark(var(--sf-warning-50), var(--sf-warning-60))` |
| `--sf-success-outline` | `light-dark(var(--sf-success-50), var(--sf-success-60))` |
| `--sf-info-outline` | `light-dark(var(--sf-info-50), var(--sf-info-60))` |

## الاستخدام

| حالة الاستخدام | الصنف |
|:--- |:--- |
| مخطط خفي | `outline-outline-variant` |
| مخطط محايد بارز | `outline-outline` |
| تسليط الضوء أو الاختيار | `outline-primary` |
| الحالة | `outline-error`, `outline-warning`, `outline-success` |
| لون النصّ | `outline-current` |
| مخطط غير مرئي | `outline-transparent` |

نمط المخطط المبدئي للعنصر هو `none`. تتيح صنف `outline` الأساسية مخططًا صلبًا 1px `outline-variant`. استخدم صنف ألوان لتجاوز لونها وصنف [العرض](/ar/utilities/outline/outline-width/) لتغيير عرضها.

```html
<div class="outline outline-2 outline-offset-2 outline-primary radius-surface">البطاقة المحدّدة</div>
```

### التركيز

يوجه النواة تركيز لوحة المفاتيح (`:focus-visible`) مع مخطط يستند إلى رموز التصميم `--sf-focus--*`. استخدم `focus-visible:outline-*` لتغيير هذا اللون على عنصر واحد. تغيير رموز التصميم لتعديل على نطاق المشروع.

## القيود

- يستجيب `focus:` أيضًا لنقرات الماوس. استخدم `focus-visible:` لتركيز لوحة المفاتيح.
- هذه العائلة ليس لديها بادئات عرض عرض.
- في المتصفحات الحديثة، يتبع المخطط زوايا العنصر المستديرة. في المتصفحات القديمة يبقى مستطيلة.

## انظر أيضًا

- [عرض المحيط الخارجي](/ar/utilities/outline/outline-width/)
- [نمط المحيط الخارجي](/ar/utilities/outline/outline-style/)
- [إزاحة المحيط الخارجي](/ar/utilities/outline/outline-offset/)
- [التركيز](/ar/guide/size-and-type/focus/)
