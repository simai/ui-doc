---
title: "قائمة السياق"
description: "اعرض الإجراءات المناسبة للعنصر الحالي في قائمة سياقية."
profile: reference
---

# قائمة السياق

:badge[sf-context-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.19.1]{variant=outline scheme=on-surface size=1/2}

تعرض قائمة السياق قائمة قصيرة بالإجراءات لصف جدول أو ملف أو بطاقة محددة في لوحة مرتفعة. يتم ضبط عرضها لتناسب العنصر الأطول. لتحديد قيمة نموذج، استخدم [القائمة المنسدلة](/ar/components/navigation/dropdown/).

## مثال

:::example {id="components/context-menu/overview" label="قائمة الإجراءات"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى للعلامات. قم بعش لوحة `sf-context-menu-content` داخل غلاف `relative` ضمن `sf-context-menu`.

- جذر `sf-context-menu` يمد الظل.
- تضمين المجمع الوسيط مع الأداة المساعدة `relative`. يستخدم CSS لتقييد حجم اللوحة.
- تطبيق `flex flex-col` إلى `sf-context-menu-content`. توفر اللوحة الخلفية ونصف قطر الزاوية والتمرير عندما تتجاوز العناصر الارتفاع المتاح.
- ضع صفوف `sf-context-menu-item` (أزرار أو روابط) مباشرة داخل `sf-context-menu-content`. راجع [الصفوف](#الصفوف) لترميزها. تضع القائمة أيضًا أطفال `sf-button` المباشرين كصفوف، كما هو الحال في المثال أعلاه. تبقى علامات العنصر على سطر واحد.
- يوفر هذا المكوّن التصميم. يفتح رمز الاتصال أو المكوّن الذكي `<sf-menu-context>` ويضع القائمة بجانب الكائن، ويعالج Escape، ويعيد التركيز.

## الأشكال المتاحة

### الصفوف

`sf-context-menu-item`, `sf-context-menu-heading`, `sf-context-menu-separator` • [المرجع](#الأصناف)

كل `sf-context-menu-item` يبدأ مع `sf-context-menu-item-lead` عمود لـ `sf-context-menu-item-icon`. ضع ال `sf-context-menu-item-label` داخل `sf-context-menu-item-text`. إنهاء الصف مع قيمة (`sf-context-menu-item-value`اختصار لوحة المفاتيح (Keyboard Shortcut)[مفاتيح لوحة المفاتيح](/ar/components/content/kbd/), `sf-context-menu-item-shortcut`). الاستخدام `sf-context-menu-heading` لعناوين المجموعة, `sf-context-menu-separator` بين المجموعات، و `sf-context-menu-item--danger` لعمل مدمر. الأيقونات والنص الجلوس 16 بكسل من حافة اللوحة (12 بكسل في كثافة المدمجة وعلى الهواتف). يبدأ تسليط الضوء على الصف 4 بكسل من الحافة. ال `<sf-menu-context>` يقوم المكوّن الذكي بإنشاء نفس الترميز.

:::example {id="components/context-menu/rows" label="بنود قائمة مع مجموعة واختصارات لوحة المفاتيح"}
:::

### الكثافة

صفوف القائمة تطابق ارتفاع التحكم لحجمها: 32 بكسل عند الكثافة العادية و 28 بكسل عند الكثافة المدمجة (`data-sf-density="compact"` على منطقة أو `<html>`). كل هدف اللمس هو 44 بكسل على الأقل.

:::example {id="components/context-menu/density" label="كثافة عادية ومصغّرة"}
:::

### حجم العنصر

ضبط حجم بوصة أزرار `sf-button--size-1/2` `sf-button--size-1` أو `sf-button--size-2` القائمة محاذاة مع نص بوصة حقل من نفس الحجم عند الموضع أسفل الإيطالية استخدام نفس الحجم لـ الكل عناصر بوصة قائمة.

:::example {id="components/context-menu/sizes" label="عناصر بثلاثة أحجام"}
:::

### البحث

`sf-context-menu-content--search` • [المرجع](#الأصناف)

للحصول على قائمة قابلة للبحث، أضف `sf-context-menu-content--search` إلى لوحة. وضع `sf-context-menu-search` مع لها `sf-context-menu-search-input` في الأعلى، تليها `sf-context-menu-list` للعناصر ورسالة "لا توجد نتائج". فقط قائمة التمرير، مع شريط التمرير الخاص به أسفل حقل البحث الثابت. يستخدم كل من أحجام القوائم 8 بكسل (`--sf-space-1/3`) من التباعد حول الميدان، مطابقة لوحة الحشو. تحافظ القائمة على جانب اللوحة والحشو السفلي بحيث تتوافق العناصر مع العناصر الموجودة في قائمة بدون بحث. المثال يستخدم `h-f6` المجمع لضبط الارتفاع. يتم تقييد القائمة المرفقة بزر بواسطة ارتفاع منفذ العرض.

:::example {id="components/context-menu/search" label="قائمة بحث عن المدن"}
:::

## الحالات

### الصفّ المحدّد

`sf-context-menu-item--chosen` • [المرجع](#الأصناف)

في قائمة واحدة مختارة، `sf-context-menu-item--chosen` علامات الصف المحدد مع لينة `--sf-primary-container` ملء (المستوى 12 في موضوع الضوء، 24 في موضوع الظلام). تستخدم الحالات المحددة والحالية نفس الدور. تحوم يستخدم المستوى التالي. لا يتم حجز مساحة علامة اختيار زائدة، لذلك `sf-context-menu-item-value` يمتد إلى الحشو الأيمن لللوحة. في قائمة متعددة التحديد، ضع `sf-context-menu-item-check` على اليسار في `sf-context-menu-item-lead`. قم بتضمين هذا العمود في كل صف لمحاذاة التسميات.

:::example {id="components/context-menu/chosen" label="الصفّ المحدّد"}
:::

## إمكانية الوصول

- ترميز ثابت `sf-context-menu` لا يعين أي أدوار. تطبيق `role="menu"` فقط إذا قمت بتنفيذ نموذج التفاعل لوحة المفاتيح القائمة كاملة.
- للحصول على قائمة إجراءات مسطحة، استخدم `<sf-menu-context>` مع `aria-label`. يقوم بتعيين `menuitem` لتوجيه الأزرار والروابط، ويحتفظ ببند واحد في ترتيب علامة التبويب، وينقل التركيز مع أعلى وأسفل ومنزل ونهاية.
- زر الزناد يبلغ عن حالة القائمة مع `aria-expanded`. عودة التركيز عليه عند إغلاق القائمة.
- يوفر ملء `sf-context-menu-item--chosen` إشارة مرئية فقط. يحتاج الصف المحدد إلى `aria-checked="true"` ودور `menuitemradio`. استخدم `menuitemcheckbox` لصف مربع الاختيار. يوفر `<sf-menu-context>` هذه الأدوار وعناصر التحكم في لوحة المفاتيح.
- إبقاء الإجراء الأساسي متاحًا خارج قائمة السياق.

## الأصناف

| العنصر | الأصناف |
|:---|:---|
| بلوك | `sf-context-menu` |
| أجزاء | `sf-context-menu-back`, `sf-context-menu-body`, `sf-context-menu-body--scrollbar`, `sf-context-menu-choice`, `sf-context-menu-choice--band`, `sf-context-menu-choice--icons`, `sf-context-menu-choice-option`, `sf-context-menu-close`, `sf-context-menu-content`, `sf-context-menu-content--scrollbar`, `sf-context-menu-content--search`, `sf-context-menu-drill-head`, `sf-context-menu-footer`, `sf-context-menu-frame`, `sf-context-menu-group`, `sf-context-menu-head`, `sf-context-menu-header`, `sf-context-menu-header-avatar`, `sf-context-menu-header-caption`, `sf-context-menu-header-name`, `sf-context-menu-header-text`, `sf-context-menu-heading`, `sf-context-menu-item`, `sf-context-menu-item--chosen`, `sf-context-menu-item--current`, `sf-context-menu-item--danger`, `sf-context-menu-item--disabled`, `sf-context-menu-item--switch`, `sf-context-menu-item-avatar`, `sf-context-menu-item-caption`, `sf-context-menu-item-check`, `sf-context-menu-item-chevron`, `sf-context-menu-item-icon`, `sf-context-menu-item-label`, `sf-context-menu-item-lead`, `sf-context-menu-item-swatch`, `sf-context-menu-item-switch`, `sf-context-menu-item-switch-thumb`, `sf-context-menu-item-text`, `sf-context-menu-item-under`, `sf-context-menu-item-value`, `sf-context-menu-level-title`, `sf-context-menu-list`, `sf-context-menu-list--scrollbar`, `sf-context-menu-meter`, `sf-context-menu-meter-head`, `sf-context-menu-meter-name`, `sf-context-menu-meter-value`, `sf-context-menu-note`, `sf-context-menu-point`, `sf-context-menu-range`, `sf-context-menu-range-input`, `sf-context-menu-range-value`, `sf-context-menu-row`, `sf-context-menu-row-text`, `sf-context-menu-search`, `sf-context-menu-search-icon`, `sf-context-menu-search-input`, `sf-context-menu-separator`, `sf-context-menu-tabs`, `sf-context-menu-tile`, `sf-context-menu-tile--on`, `sf-context-menu-tile-icon`, `sf-context-menu-tile-name`, `sf-context-menu-tile-value`, `sf-context-menu-tiles`, `sf-context-menu-tiles--1`, `sf-context-menu-tiles--2`, `sf-context-menu-tooltip`, `sf-context-menu-top`, `sf-context-menu-value-row` |
| المعدّلات | `sf-context-menu--drill`, `sf-context-menu--entries`, `sf-context-menu--open`, `sf-context-menu--panel` |
| الأحجام والأحجام | `sf-context-menu--size-1` |

تأتي قوائم الأصناف والمتغيرات من ورقة أنماط الإصدار ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

هذه المتغيرات العامة لها أسماء مستقرة. تتطلب إعادة تسمية أو إزالة واحدة إشعارًا مسبقًا في سجل التغيير، تمامًا كما هو الحال بالنسبة للسمة. يتركها Framework غير محدد، حتى تتمكن من تعيينها على المكوّن (`.sf-context-menu`) أو أي سلف. يتحكمون في مظهر الراحة. تحوم، والتركيز، والضغط، والمعاقين، وأنماط الخطأ الأسبقية بحيث تظل تلك الحالات مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:---|:---|:---|
| `--sf-context-menu-background-color` | ملء القائمة، بما في ذلك تذييل ثابت. | `var(--sf-surface-popup)` |
| `--sf-context-menu-color` | يستريح لون التسمية الصف. الصفوف الحالية والمدمرة والمعطلة لها ألوانها الخاصة. | `var(--sf-on-surface)` |
| `--sf-context-menu-border-color` | لون الحدود القائمة رقيقة. | `var(--sf-outline-variant)` |
| `--sf-context-menu-border-width` | عرض الحدود القائمة. | `var(--sf-px)` |
| `--sf-context-menu-radius` | نصف قطر الزاوية من القائمة وظلها. | `var(--sf-radius--surface)` |
| `--sf-context-menu-padding-inline` | الفجوة بين الحواف الجانبية وتسليط الضوء على الصف. أيضا محاذاة النص رأس البحث وتعيين الثغرات على جانبي الإبهام التمرير. | `var(--sf-space-1/4)` |
| `--sf-context-menu-padding-block` | الفجوة فوق تسليط الضوء على الصف الأول وأسفل الأخير. يضيف رأس البحث هذا الحشو فوق وتحت حقل ارتفاع الصف. | `var(--sf-space-1/4)` |
| `--sf-context-menu-row-radius` | نصف قطر الزاوية من تحوم، المحدد، أو يسلط الضوء الصف الحالي. الافتراضيات إلى دائرة نصف قطرها السيطرة. | `var(--sf-radius--ui)` |
| `--sf-context-menu-gap` | الفضاء بين الصفوف. | `var(--sf-px)` |
| `--sf-context-menu-inline-size` | عرض اللوحة الثابتة في القوائم المُنبطحة (`submenu="drill"`)، بما في ذلك لوحات الإعدادات. الكلمات والقيم الطويلة لا توسع اللوحة. الافتراضيات إلى `--sf-popup-menu-max-width`، الحد الأقصى لعرض القائمة للكثافة الحالية. | `var(--sf-popup-menu-max-width)` |

```css
.sf-context-menu {
  --sf-context-menu-radius: 0;
}
```

### التنفيذ

المتغيرات المتبقية داخلية. المُعدِّلات تحددها والأجزاء المكوّنة تقرأها. تجنب تعيينها في أنماط المشروع لأن أسماءها وسلوكها يمكن أن تتغير في أي إصدار. الافتراضات تأتي من القاعدة الأساسية (`.sf-context-menu`). فقط المُعدِّلات تحدد المتغيرات دون التخلف.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:---|:---|:---|
| `--sf-context-menu--block-space` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `var(--sf-space-1/3)` | `padding-bottom`, `padding-block-end`, `padding` |
| `--sf-context-menu--box-shadow` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu[data-sf-sheet]`: `var(--sf-shadow-modal)` | `box-shadow` |
| `--sf-context-menu--field-space-x` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/2--space-x)` | — |
| `--sf-context-menu--inner-height` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/3--control-height)` | `--sf-context-menu-choice--option-height` |
| `--sf-context-menu--inner-line` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `var(--sf-text-height-1/3)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-context-menu--inner-space-x` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/3--space-x)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-context-menu--inner-text-size` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-context-menu--inset-end` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `padding-right`, `padding-left`, `padding-inline`, `padding`, `margin-right`, `margin-left`, `margin-inline` |
| `--sf-context-menu--inset-start` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `padding-left`, `padding-right`, `padding-inline`, `padding`, `margin-left`, `margin-right`, `margin-inline` |
| `--sf-context-menu--item-inset-end-1` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-end` |
| `--sf-context-menu--item-inset-end-2` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-end` |
| `--sf-context-menu--item-inset-start-1` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-start` |
| `--sf-context-menu--item-inset-start-2` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-start` |
| `--sf-context-menu--label-inset-1` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `calc(var(--sf-context-menu--item-inset-start-1) + var(--sf-ui-1--text-space-x))` | — |
| `--sf-context-menu--label-inset-2` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `calc(var(--sf-context-menu--item-inset-start-2) + var(--sf-ui-2--text-space-x))` | — |
| `--sf-context-menu--line` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `var(--sf-text-height-1/2)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height`, `padding-top`, `padding-bottom`, `padding-block`, `width`, `inline-size`, `--sf-avatar--width`, `--sf-avatar--height`, `height`, `block-size`, `margin-inline-start`, `--sf-context-menu-switch--track`, `min-width`, `min-inline-size` |
| `--sf-context-menu--row-height` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/2--control-height)` | `min-height`, `min-block-size`, `padding-top`, `padding-bottom`, `padding-block`, `--sf-context-menu-choice--option-height`, `--sf-scroll--thumb-min`, `--sf-context-menu--row-step` |
| `--sf-context-menu--row-padding` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `var(--sf-space-1/2)` | `--sf-context-menu--inset-start`, `--sf-context-menu--inset-end`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-context-menu--row-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-row-radius, var(--sf-radius--ui))` | `border-radius` |
| `--sf-context-menu--row-step` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `max(var(--sf-context-menu--row-height), var(--sf-d1))` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-context-menu--screen-inline-size` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content:is([data-sf-width=list], [data-sf-width=panel], [data-sf-width=form], [data-sf-width=form-wide])`: `var(--sf-context-menu-available-inline-size, calc(100vi - var(--sf-space-1)))` | `min-width`, `min-inline-size`, `max-width`, `max-inline-size` |
| `--sf-context-menu--space-y` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/2--space-y)` | `padding`, `min-width`, `min-inline-size` |
| `--sf-context-menu--text-size` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-context-menu--thumb` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `var(--sf-scroll-thumb-width)` | `--sf-context-menu--track` |
| `--sf-context-menu--track` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu--panel .sf-context-menu-body`: `calc(2 * var(--sf-space-1/4) + var(--sf-context-menu--thumb))` | `--sf-scroll-bg-width` |
| `--sf-context-menu-choice--option-height` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu-choice-option.sf-context-menu-item`: `min(var(--sf-context-menu--inner-height), calc(var(--sf-context-menu--row-height) - 2 * var(--sf-a2)))` | `min-height`, `min-block-size`, `width`, `inline-size` |
| `--sf-context-menu-content--background-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-background-color, var(--sf-surface-popup))` | `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground`, `background-color` |
| `--sf-context-menu-content--border-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-radius, var(--sf-radius--surface))` | `border-radius` |
| `--sf-context-menu-content--edge-inline-end` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `calc(var(--sf-context-menu-content--padding-inline-end) - var(--sf-context-menu-border-width, var(--sf-px)))` | `padding-inline-end`, `padding-inline`, `margin-inline` |
| `--sf-context-menu-content--edge-inline-start` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `calc(var(--sf-context-menu-content--padding-inline-start) - var(--sf-context-menu-border-width, var(--sf-px)))` | `padding-inline-start`, `padding-inline`, `margin-inline` |
| `--sf-context-menu-content--padding-bottom` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-padding-block, var(--sf-space-1/4))` | `padding-bottom`, `min-height`, `min-block-size`, `padding-block`, `bottom`, `inset-block-end`, `margin-bottom`, `margin-block-end`, `padding-block-end` |
| `--sf-context-menu-content--padding-inline-end` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-padding-inline, var(--sf-space-1/4))` | `--sf-context-menu-content--edge-inline-end`, `--sf-context-menu--track`, `--sf-scroll--gap-content`, `--sf-scroll--gap-edge` |
| `--sf-context-menu-content--padding-inline-start` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-padding-inline, var(--sf-space-1/4))` | `--sf-context-menu-content--edge-inline-start` |
| `--sf-context-menu-content--padding-top` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-padding-block, var(--sf-space-1/4))` | `padding-top`, `min-height`, `min-block-size`, `padding-block`, `margin-top`, `margin-block-start` |
| `--sf-context-menu-drill--inline-size` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu.sf-context-menu--drill .sf-context-menu-content`: `var(--sf-context-menu-inline-size, var(--sf-popup-menu-max-width))` | `width`, `inline-size`, `max-width`, `max-inline-size` |
| `--sf-context-menu-item--icon` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu-item:not(:disabled):not(.sf-context-menu-item--disabled):is(:hover, :active, [aria-expanded=true])`: `currentColor` | `--sf-icon--color` |
| `--sf-context-menu-panel--inline-size` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu.sf-context-menu--panel .sf-context-menu-content`: `max(var(--sf-context-menu-trigger-inline-size, var(--sf-a0)), var(--sf-popup-panel-width))` | `width`, `inline-size` |
| `--sf-context-menu-switch--direction` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu-item-switch:dir(rtl)`: `-1` | `transform` |
| `--sf-context-menu-switch--seat` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu-item-switch`: `var(--sf-a2)` | `--sf-context-menu-switch--thumb`, `padding` |
| `--sf-context-menu-switch--thumb` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu-item-switch`: `calc(var(--sf-context-menu-switch--track) - 2 * var(--sf-context-menu-switch--seat))` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-context-menu-switch--track` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-context-menu-item-switch`: `var(--sf-context-menu--line)` | `--sf-context-menu-switch--thumb`, `width`, `inline-size`, `height`, `block-size`, `transform` |
| `--sf-context-menu-tail-corner-offset` | `0px` | — |
| `--sf-context-menu-tail-half` | `0px` | — |
| `--sf-context-menu-tail-size` | `0px` | — |
| `--sf-context-menu-viewport-space` | `var(--sf-space-1/2)` | — |

## انظر أيضًا

- [القائمة المنسدلة](/ar/components/navigation/dropdown/)
- [الأزرار](/ar/components/actions/buttons/)
- [قائمة السياق المكوّن الذكي](/ar/smart/navigation/context-menu/)
