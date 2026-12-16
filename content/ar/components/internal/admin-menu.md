---
title: "أساس قائمة الإدارة"
description: "ابنِ تنقّل التطبيق الإداري بالألواح والبنود والبحث والوضع المصغّر."
profile: reference
---

# أساس قائمة الإدارة

:badge[sf-admin-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

يتيح التنقل الجانبي في تطبيق المشرف للمستخدمين تصفح الأقسام حسب الأيقونة، وفتح اللوحات المتداخلة، والعثور على عنصر بالاسم، وانهيار القائمة إلى شريط ضيق، وكشف العناصر التي لا تناسب الشاشة. للحصول على قائمة كاملة مع البحث والإعدادات، استخدم [قائمة المشرف مكون ذكي](/ar/sets/admin/admin-menu/). للتنقل في الموقع، استخدم [القائمة](/ar/components/navigation/menu/).

## مثال

:::example {id="components/admin-menu/overview" label="قائمة الإدارة"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى للعلامات. الجذر، `<aside class="sf-admin-menu">`، يحتوي على `sf-admin-menu-panel`. داخل اللوحة هي رأس `sf-admin-menu-head`، منطقة البحث `sf-admin-menu-search`، قسم التنقل `sf-admin-menu-section sf-admin-menu-main`، وتذييل `sf-admin-menu-bottom`.

- امنح جذر `sf-admin-menu` الأداة المساعدة `flex` و `aria-label`. قم بتطبيق `flex flex-col` على اللوحة. يحدد المكوّن عرض اللوحة.
- داخل رأس `sf-admin-menu-head`، ضع الرمز والعنوان في `sf-admin-menu-head-container`.
- استخدم `<nav>` مع `aria-label` لكل قسم. ضع العناصر في قائمة `<ul class="p-0 m-0">`، كل داخل `<li class="sf-admin-menu-item-wrap flex flex-col">`.
- استخدم رابطًا أو زرًا مع `sf-admin-menu-item flex items-cross-center` لكل عنصر. داخل `sf-admin-menu-item-container`، ضع `sf-icon` وعلامة في `<span>`. لإظهار العد، أضف [شارة](/ar/components/feedback/badges/) بعد الحاوية.
- استخدم `sf-admin-menu-bottom` للحفاظ على عناصر مثل الإعدادات في أسفل اللوحة.

## الأشكال المتاحة

### لوحة متداخلة

بالنسبة إلى اللوحة المتداخلة، أضف `sf-admin-menu-panel` ثانية مع صنف `sf-admin-menu-panel-sub` وقسم `sf-admin-menu-main-sub` و`sf-admin-menu-back-button` في الرأس. تقع اللوحة المغلقة خلف حافة القائمة. يضيف التطبيق صنف `open` لإظهارها ويزيل الطبقة لإخفائها. يفتح `button[data-menu="name"]` `section[data-panel="name"]` المطابقة. عند تنشيطه، يقوم البرنامج النصي بتبديل اللوحة بين `inline-end-full` و`inline-end-0`.

:::example {id="components/admin-menu/submenu" label="لوحة قسم متداخلة"}
:::

### الوضع المصغّر

تضيق صنف `small` اللوحة إلى عمود من الرموز، وتخفي تسميات العنصر، وتركز الرأس. زر مع وضع تبديل السمة `data-admin-menu-toggle` المضغوط. امنح كل عنصر `aria-label` بحيث يكون له اسم متاح لقارئات الشاشة عندما تكون التسمية المرئية مخفية.

:::example {id="components/admin-menu/compact" label="لوحة عادية وأخرى مصغّرة"}
:::

### ارتفاع محدود

إذا قيدت القشرة ارتفاع القائمة، فقم بتطبيق `h-full` على كل من الجذر واللوحة. يحتفظ البرنامج النصي بالعناصر التي تناسب ويضع الباقي وراء عنصر تحكم "توسيع". يعرض تنشيطه جميع العناصر في لوحة قابلة للتمرير ويغير التسمية إلى "انهيار". في الحاوية التي تنمو مع محتواها، تكون جميع العناصر مرئية.

:::example {id="components/admin-menu/overflow" label="قائمة ذات ارتفاع محدود"}
:::

## الحالات

يسلط المكوّن الضوء على العناصر الموجودة في التمرير واضغط. يؤدي تطبيق الصنف أو السمة `disabled` إلى إزالة تمييز التمرير ولكن لا يعتم العنصر. يفضل إخفاء العناصر غير المتوفرة.

### القسم الحالي

تسلط صنف `active` الضوء على القسم الحالي بلون الخلفية. أضف `aria-current="page"` إلى رابطه.

:::example {id="components/admin-menu/state-current" label="القسم الحالي"}
:::

## إمكانية الوصول

- استخدم `<aside>` مع `aria-label` للجذر و `<nav>` مع `aria-label` لكل قسم.
- أضف كل من `aria-current="page"` وصنف `active` إلى العنصر الحالي.
- إخفاء الرموز من التقنيات المساعدة مع `aria-hidden="true"`. في الوضع المضغوط، أعط كل عنصر اسمًا يمكن الوصول إليه باستخدام `aria-label`.
- اسم زر فتح لوحة متداخلة بعد القسم الذي يفتحه. اسم الزر الخلفي بعد وجهتها.
- استخدم الروابط والأزرار الأصلية للعناصر. يتحرك اللسان بينهما، وينشطهما Enter.

## JavaScript

يعالج البرنامج النصي تلقائيًا كل `.sf-admin-menu`، بما في ذلك القوائم المضافة لاحقًا. إنه يتخطى الجذور داخل المكوّن الذكي `<sf-admin-menu>`. يربط عناصر القائمة بالألواح المتداخلة، ويبدل الوضع المضغوط، ويعيد حساب العناصر التي تناسبها عند تغير الارتفاع. لا يصدر البرنامج النصي أي أحداث.

`SF.AdminMenu.init(scope)` يبدأ القوائم داخل `scope`. المكوّن يسجل صنف `AdminMenu`. `SF.Loader` متاح بحلول الوقت الذي يتلقى `window` `sf-loader-init`. اتصل بـ `SF.Loader.ready('AdminMenu', callback)` لتشغيل `callback` بمجرد تحميل البرنامج النصي.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('AdminMenu', () => {
  SF.AdminMenu.init(document.querySelector('#app-shell'));
}));
```

## الأصناف

| الجزء | الأصناف |
|:---|:---|
| بلوك | `sf-admin-menu` |
| أجزاء | `sf-admin-menu-back`, `sf-admin-menu-back-button`, `sf-admin-menu-bottom`, `sf-admin-menu-divider`, `sf-admin-menu-head`, `sf-admin-menu-head-container`, `sf-admin-menu-item`, `sf-admin-menu-item-container`, `sf-admin-menu-item-icon`, `sf-admin-menu-item-placeholder`, `sf-admin-menu-item-segment`, `sf-admin-menu-item-settings`, `sf-admin-menu-item-wrap`, `sf-admin-menu-main`, `sf-admin-menu-main-sub`, `sf-admin-menu-panel`, `sf-admin-menu-panel-search`, `sf-admin-menu-panel-sub`, `sf-admin-menu-search`, `sf-admin-menu-search-field`, `sf-admin-menu-search-group-head`, `sf-admin-menu-search-keys`, `sf-admin-menu-search-mark`, `sf-admin-menu-search-results`, `sf-admin-menu-search-results-area`, `sf-admin-menu-search-row`, `sf-admin-menu-search-skeleton`, `sf-admin-menu-search-toggle`, `sf-admin-menu-section` |

الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

يقرأ المكوّن هذه المتغيرات، وتحدد المُعدِّلات قيمها. يوضح الجدول كيف تؤثر على مظهره. الأسماء والتعاريف المتغيرة داخلية ويمكن أن تتغير. استخدم الرموز المشتركة لتخصيص مظهر المشروع. لتغيير عرض مكون ذكي على نطاق أوسع، قم بتخصيص قالبه. انظر [متغيرات المكوّن](/ar/guide/components/what-is/#متغيرات-المكوّن). يسرد الجدول الإعدادات الافتراضية من القاعدة الأساسية (`.sf-admin-menu`). حيث لا توجد قيمة أساسية، فقط المُعدِّلات تحدد المتغير.

| المتغيّر | افتراضي | الضوابط. |
|:---|:---|:---|
| `--sf-admin-menu-item--background-color` | مجموعة من قبل المعدلات فقط، على سبيل المثال `.sf-admin-menu-item:not(:disabled):not(.disabled):hover`: `var(--sf-secondary-container-hover)` | `background-color`, `--sf-surface-place-fill` |
| `--sf-admin-menu-item--border-color` | مجموعة من قبل المعدلات فقط، على سبيل المثال `.sf-admin-menu-item-segment:not(.disabled):hover .sf-admin-menu-item`: `var(--sf-transparent)` | `border-color` |
| `--sf-admin-menu-item--border-end-end-radius` | مجموعة من قبل المعدلات فقط، على سبيل المثال `.sf-admin-menu-item.segment-start`: `0` | `border-end-end-radius` |
| `--sf-admin-menu-item--border-end-start-radius` | مجموعة من قبل المعدلات فقط، على سبيل المثال `.sf-admin-menu-item.segment-middle`: `0` | `border-end-start-radius` |
| `--sf-admin-menu-item--border-start-end-radius` | مجموعة من قبل المعدلات فقط، على سبيل المثال `.sf-admin-menu-item.segment-start`: `0` | `border-start-end-radius` |
| `--sf-admin-menu-item--border-start-start-radius` | مجموعة من قبل المعدلات فقط، على سبيل المثال `.sf-admin-menu-item.segment-middle`: `0` | `border-start-start-radius` |
| `--sf-admin-menu-item--mask-size` | مجموعة من قبل المعدلات فقط، على سبيل المثال `.sf-admin-menu-item-wrap.settings-on:hover .sf-admin-menu-item.settings-active`: `calc(var(--sf-space-7) * 2)` | `mask-image` |
| `--sf-admin-menu-item-container--color` | مجموعة من قبل المعدلات فقط، على سبيل المثال `.sf-admin-menu-item:not(:disabled):not(.disabled):hover .sf-admin-menu-item-container`: `var(--sf-on-secondary-container)` | `color` |
| `--sf-admin-menu-item-segment--background-color` | مجموعة من قبل المعدلات فقط، على سبيل المثال `.sf-admin-menu-item-segment:not(.disabled):hover`: `var(
                    --sf-secondary-container-hover
    )` | `background-color`, `--sf-surface-place-fill` |
| `--sf-admin-menu-main--padding-inline-end` | مجموعة من قبل المعدلات فقط، على سبيل المثال `.sf-admin-menu-main.open`: `0` | `margin-inline-end`, `padding-inline-end` |

## انظر أيضًا

- [القائمة](/ar/components/navigation/menu/)
- [قائمة المشرف مكون ذكي](/ar/sets/admin/admin-menu/)
