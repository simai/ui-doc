---
title: "قائمة المسؤول"
description: "التنقّل في لوحة الإدارة بناءً على استجابة التطبيق: شريط الأقسام وعمود القسم والبحث والمفضّلة والإشعارات والملف الشخصي."
---

# قائمة المسؤول

:badge[sf-admin-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.17.2]{variant=outline scheme=on-surface size=1/2}

يعرض `<sf-admin-menu>` التنقّل في لوحة الإدارة بناءً على استجابة التطبيق. يتضمّن شريط الأقسام وعمود القسم المفتوح والبحث والمفضّلة والإشعارات والملف الشخصي. يحدّد التطبيق المحتوى والصلاحيات عبر منفذ `simai.admin-navigation-port`، فتطلب القائمة البيانات وتعرضها. يعرض [رأس الصفحة](/ar/smart/composite/page-header/) عنوانها وعدد سجلاتها وإجراءاتها.

**مكوّن من مجموعة `admin`.** يأتي ضمن [مجموعة الإدارة](/ar/sets/admin/) من مستودع `simai/ui-admin` بترخيص [Pro](/ar/sets/licence/). تجد التوثيق الكامل للمجموعة، بما فيه إطار اللوحة والإشعارات، في [موقع المجموعة (بالروسية)](https://admin.simai.io/ru/components/admin-menu/).

## مثال

اختر قسمًا من الشريط. افتح البحث بأيقونة العدسة أو عبر `Cmd+K` أو `Ctrl+K`، وأضف صفًا إلى المفضّلة، أو بدّل الخادم من المربّع في الأعلى، أو افتح الملف الشخصي في الأسفل. يعرض السجل أسفل المثال طلبات القائمة إلى التطبيق.

:::example {id="smart-components/admin-menu/overview" label="قائمة متصلة بمنفذ التنقّل" log="sf-admin-menu-navigate sf-admin-menu-query sf-admin-menu-toggle sf-admin-menu-open sf-admin-menu-save sf-admin-menu-read sf-admin-menu-sign-out sf-admin-menu-column-change"}
:::

يحاكي المضيف الاستجابات في ذاكرة الصفحة. في التطبيق الفعلي تأتي الاستجابات من خادمه.

## الاستخدام

### تحميل المجموعة

يحمّل البرنامج النصي للنواة المكوّن عندما تعلن الصفحة مجموعة `admin`.

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="admin"></script>
```

لتثبيت إصدار، أضف رقمه إلى الاسم مثل `data-sf-sets="admin@1.2.2"`. عيّن عنوان الحزمة المخصّص في `SF_BOOT_CONFIG.packages.admin` قبل تحميل البرنامج النصي للنواة. راجع [توصيل مجموعة](/ar/sets/connect/).

### منفذ التنقّل

المنفذ كائن بالحقول `port` و`version` و`capabilities` والأسلوب `raise(intent, payload)` الذي يعيد استجابة التطبيق. تقبل القائمة `simai.admin-navigation-port` بالإصدارات من `1.0.0` إلى `1.2.0` عبر `connectPort(port)`، وترفض المنفذ الآخر. تعرض هيكل التنقّل المؤقت قبل توصيل المنفذ.

تسرد `capabilities` إمكانات التطبيق. تعرض القائمة عناصر التحكّم التي يدعمها المضيف.

| الإمكانية | ما يظهر | الإجراءات |
|:---|:---|:---|
| — | القائمة والتنقّل بين صفوفها | `navigation.load` و`item.open` |
| `site-switch` | اختيار الموقع عند وجود أكثر من موقع | `site.switch` و`sites.search` |
| `search` | نافذة [`sf-search`](/ar/smart/composite/search/) عبر `Cmd+K` أو `Ctrl+K`. تشمل الأقسام والسجلات والأوامر ومجموعات التطبيق بوصفها مرشّحات والاستعلامات الأخيرة. تُعرض المفاتيح عبر [`sf-kbd`](/ar/components/content/kbd/). | `search.query` و`search.choose` |
| `favourites` | نجمة بجوار الصفوف وقسم المفضّلة | `favourite.toggle` |
| `menu-profiles` | ملفات تعريف القائمة ووضع التخصيص | `view.profile` و`view.create` و`view.rename` و`view.delete` و`view.save` و`view.reset` |
| `notifications` | جرس الإشعارات مع عدد غير المقروء | `notifications.load` و`notifications.read` |
| `preferences` | السمة واللغة في تفضيلات المستخدم. تظهر السمة في صف [`sf-settings`](/ar/smart/navigation/settings/) في قائمة الملف الشخصي. | `preference.theme` و`preference.language` |
| `sign-out` | تسجيل الخروج في قائمة الملف الشخصي | `session.sign-out` |

تتضمّن الاستجابة `answer` بقيمة `applied` أو `refused` أو `unavailable`. إذا ألقى `raise` استثناءً، تفسّره القائمة على أنه `unavailable`. تشمل استجابة `applied` للإجراء `navigation.load` بيانات القائمة: `revision` و`current` و`items` و`favourites` و`profiles` و`rights` و`person`، و`context` لقائمة الكائن المفتوح. صيغة الصف في `items` هي `{key, kind, level, label, icon, href, children}`. القيم المتاحة لـ `kind` هي `root` و`section` و`page` و`divider` و`heading` و`link`. يميّز `level="install"` الصفوف المشتركة لجميع المواقع. تعرض عدّادات الصفوف غير المقروء وما ينتظر إجراءً. ويعرض [رأس الصفحة](/ar/smart/composite/page-header/) عدد السجلات.

يرسل اختيار صفّ `item.open`. بعد `applied` تصدر القائمة `sf-admin-menu-navigate` مع `{key, href}` ويتولّى موجّه التطبيق التنقّل. يمكن للصفحة استدعاء `preventDefault` عند وجود تغييرات غير محفوظة، فيبقى الصف الحالي والشاشة والتركيز في مواضعها. يصدر كل طلب أيضًا حدثًا بحسب فعله، مثل `sf-admin-menu-open` أو `-toggle` أو `-save` أو `-query`. يتيح الحدث للصفحة معرفة الطلب، ويجيب عنه المنفذ.

استدعِ `refresh()` عند تغيّر المفضّلة أو الأقسام خارج القائمة، مثل الضغط على نجمة في رأس الصفحة. تطلب القائمة `navigation.load` مجددًا.

```js
const menu = document.querySelector('sf-admin-menu');
await customElements.whenDefined('sf-admin-menu');
menu.connectPort({
  port: 'simai.admin-navigation-port',
  version: '1.0.0',
  capabilities: ['search', 'favourites', 'preferences'],
  raise: (intent, payload) => api.adminNavigation(intent, payload),
});

document.addEventListener('sf-admin-menu-navigate', (event) => {
  if (event.detail.href) router.push(event.detail.href);
});
```

### قائمة الكائن

عند فتح كائن مثل خادم أو موقع، يعيد التطبيق قائمته في `context`. تظهر قائمة الكائن في العمود الثاني بدل قائمة القسم.

:::example {id="smart-components/admin-menu/object" label="قائمة الخادم المفتوح"}
:::

### تضمين الاستجابة الأولى في الصفحة

يستطيع الخادم تضمين أول استجابة لـ `navigation.load` في كتلة JSON ‏`data-sf-settings` باستخدام `first-answer`. تُعرض الأقسام فورًا دون هيكل مؤقت، ثم يجيب المنفذ. يعمل المثال التالي بالاستجابة المضمّنة وحدها.

:::example {id="smart-components/admin-menu/first-answer" label="قائمة من الاستجابة الأولى"}
:::

في انتظار الاستجابة وعلى الشاشة الواسعة، يشغل الهيكل المؤقت عدد الأعمدة في `expected-columns`. استخدم `1` لصفحة بلا قسم مفتوح و`2` لصفحة فيها قسم مفتوح. يمنع اختيار العدد الصحيح تغيّر عرض القائمة بعد الاستجابة.

### عمود القسم

يمكن إظهار عمود القسم أو إخفاؤه، بما في ذلك باستخدام `Ctrl/Cmd+B`. يُحفَظ الاختيار في [تفضيلات العرض الشخصية](/ar/guide/smart-components/view-preferences/) تحت `sf-admin-menu/main`. يمكن للصفحة استدعاء `showColumn()` أو `hideColumn()` أو `toggleColumn()`. يبلّغ `sf-admin-menu-column-change` مع `{open}` عن فتح العمود أو إغلاقه.

على الشاشة الضيّقة تبقى القائمة مطويّة حتى تضبط الصفحة `open`، مثلًا عند الضغط على زرّ القائمة في الصفحة.

## إمكانية الوصول

- دور القائمة هو `navigation`. اضبط `aria-label` بلغة الصفحة، مثل «أقسام الإدارة»، لأن القيمة الافتراضية إنجليزية.
- تظهر الروابط والأزرار بترتيب Tab المعتاد. يفتح `Enter` أو `Space` الصفّ أو القسم.
- تضع القائمة السياقية التركيز على أول عنصر متاح. يعيد `Escape` التركيز إلى زرّ فتحها.
- يفتح `Cmd+K` أو `Ctrl+K` البحث فوق الصفحة (`search-shortcut`). يغلق `Escape` البحث أو اختيار الموقع أو قائمة الملف الشخصي بحسب المفتوح.
- يغلق «تم» أو `Escape` أو «إنهاء التخصيص» وضع التخصيص ويعيد التركيز إلى زرّ فتحه.

## مرجع API

يُنشأ هذا القسم من بيان المكوّن في حزمة `admin`، الإصدار `admin-dfdf718c8ae4` المبني على Framework ‏`ui-da57c86bfa12`. يُحدّث القسم مع الإصدار. لتصحيح وصف، عدّل البيان.

لكل سمة خاصية مناظرة بالاسم نفسه بصيغة camelCase. تقابل `search-placeholder` الخاصية `searchPlaceholder`. تقابل السمة `template` الخاصية `templateName`.

| | |
|:---|:---|
| الوسم | `<sf-admin-menu>` |
| الوظيفة | التنقّل في لوحة الإدارة عبر منفذ التطبيق، مع شريط الأيقونات وعمود الأقسام والبحث والمفضّلة والإشعارات والتخصيص. |
| العقد | `smart.admin-menu`، الإصدار `1.17.2` |
| التوزيع | حزمة `admin` (`SF_BOOT_CONFIG.packages.admin`) |
| [دورة الحياة](/ar/guide/smart-components/quality/#استعداد-العنصر) | تجريبي. قد تتغيّر واجهة API بين الإصدارات. |
| [الجاهزية](/ar/guide/smart-components/quality/#استعداد-العنصر) | `host-required` |
| العرض المؤقت قبل تحميل الكود | يكتب الخادم `data-sf-skeleton="menu"`. لا يرسم المكوّن هيكلًا خاصًّا به أثناء تحميل البيانات. راجع [المساحة المحجوزة قبل تحميل الكود](/ar/guide/smart-components/first-paint/#المساحة-المحجوزة-قبل-تحميل-الكود). |

### السمات

- `template` من النوع `string`. القيمة الافتراضية والمتاحة `default`، وهي اسم القالب المضمّن.
- `root-class` من النوع `string` وفارغة افتراضيًا. تضيف أصناف CSS إلى العنصر المعروض.
- `root-style` من النوع `string` وفارغة افتراضيًا. تضيف أنماطًا مثل `max-width: 20rem`.
- `search-shortcut` من النوع `string`. القيمة الافتراضية `mod+k`. يفتح البحث من أي موضع في الصفحة. تعطّله القيمة الفارغة.
- `current` من النوع `string` وفارغة افتراضيًا. مفتاح صفّ الصفحة المفتوحة. عند إغفاله يُستخدم صفّ العنوان الحالي.
- `expected-columns` من النوع `integer`. القيمة الافتراضية `2`، والخيارات 1 و2. تحدّد أعمدة الهيكل المؤقت على الشاشة الواسعة، عمودًا في صفحة بلا قسم مفتوح أو عمودين عند فتح قسم. تحافظ القيمة الصحيحة على العرض بعد الاستجابة. لا تضع حدًّا للأعمدة.
- `open` من النوع `boolean`. القيمة الافتراضية `false`. تضبطه الصفحة التي تعرض زرّ فتح القائمة. على الشاشة الضيّقة تُطوى القائمة مع `false` (`data-open`). إذا لم تضبطه الصفحة فلا يتغيّر السلوك.
- `aria-label` من النوع `string`. القيمة الافتراضية `Admin menu`، ويجب ألا يقلّ الطول عن حرف واحد.
- `first-answer` من النوع `object`. استجابة `navigation.load` الأولى التي يضمّنها الخادم في JSON داخل `data-sf-settings`. تُعرض القائمة منها فورًا ثم يجيب المنفذ.

### خصائص مستند التخطيط

تقبل العقدة `smart.admin-menu` في [مستند التخطيط](/ar/guide/layouts/building/smart-component/) من نوع `simai.composition.document.v1` ما يلي:

- الخصائص `template` و`search-shortcut` و`current` و`expected-columns` و`open` و`aria-label`.

تتّبع القيم أنواع السمات التي تحمل الأسماء نفسها. اكتب النص كسلسلة، مثل `"size": "1"`. قد يُرفض الرقم `1` بالتشخيص `schema_enum` أو `schema_type`. اكتب القيمة المنطقية `true` أو `false`.

### الأساليب

- `refresh()` يعيد `object`. يطلب بيانات التنقّل مجددًا بعد تغييرها خارج القائمة، مثل الضغط على النجمة في رأس الصفحة. ينتظر توصيل المنفذ.
- `toggle(args: object)` يعيد `object`. يبدّل المفضّلة عبر `favourite.toggle`. يرفض الطلب عند غياب المنفذ.
- `showColumn()` يعيد `object`. يظهر عمود قائمة الكائن أو القسم الحالي إذا كان له محتوى. يستدعيه زرّ الصفحة «إظهار العمود».
- `hideColumn()` يعيد `object`. يخفي عمود الأقسام مع إبقاء شريط الأيقونات دون فراغ.
- `toggleColumn()` يعيد `object`. يبدّل ظهور العمود كما يفعل Ctrl/Cmd+B.
- `setHostPort(host: object)` يعيد `object`. يوصّل التطبيق عبر `simai.admin-navigation-port` لتعرض القائمة استجابته بدل الهيكل المؤقت.
- `connectPort(port: object)` يعيد `object`. يمرّر المنفذ كما في الإجراء الأساسي `connect-port {port}` ويخزّنه في `sfPort`. يعيد `refused other-port` لمنفذ مختلف أو `port-unsupported` لإصدار غير مدعوم. يعادله `setHostPort`.

### الأحداث

تصدر الأحداث من العنصر نفسه وتصعد عبر DOM. يوضّح [مسرد الأسماء والمصطلحات المشتركة](/ar/guide/smart-components/names/) دلالة الأفعال. راجع [نموذج المكوّن، الواجهة الأساسية](/ar/guide/smart-components/model/#واجهة-قاعدة) للأحداث المشتركة.

- `sf-admin-menu-query` يحمل `{ kind: "site" | "search", query: string, requestId?: string, intent?: string, payload?: object }`. استعلام بنوع `site` أو `search`.
- `sf-admin-menu-reset` يحمل `{ kind: any, id?: any, intent?: string, payload?: object }` بنوع `view`.
- `sf-admin-menu-navigate` يحمل `{ id: any, key: string, href: string|null, region?: boolean }` بعد تطبيق `item.open`. يتولّى التطبيق التنقّل عبر موجّهه. عند استدعاء `preventDefault` تبقى الشاشة والصف والتركيز على حالها ولا يُفتح رابط قائمة الكائن. إذا وافق التطبيق لاحقًا ينفّذ التنقّل ويضبط `current`. دون إلغاء يصبح الصفّ هو الحالي.
- `sf-admin-menu-refresh` يحمل `{ kind: string, intent: string, payload: object, reason?: string|null, site?: any }` عند طلب `navigation.load` أو `notifications.load`.
- `sf-admin-menu-open` يحمل `{ kind: string, intent: string, payload: object, id: any, href?: string|null, group?: string|null }` عند طلب `item.open` أو `site.switch` أو `view.profile` أو `search.choose`.
- `sf-admin-menu-toggle` يحمل `{ kind: string, intent: string, payload: object, id: any, on: boolean }` عند طلب `favourite.toggle`.
- `sf-admin-menu-save` يحمل `{ kind: string, intent: string, payload: object, values?: object, id?: any, revision?: number|null }` عند طلب حفظ تفضيل أو `view.save`.
- `sf-admin-menu-create` يحمل `{ kind: string, intent: string, payload: object }` عند طلب `view.create`.
- `sf-admin-menu-rename` يحمل `{ kind: string, intent: string, payload: object, id: any, title: string }` عند طلب `view.rename`.
- `sf-admin-menu-delete` يحمل `{ kind: string, intent: string, payload: object, ids: array }` عند طلب `view.delete`.
- `sf-admin-menu-read` يحمل `{ kind: string, intent: string, payload: object, ids: array }` عند طلب `notifications.read`. تحتوي `ids` على مفاتيح المقروءة، أو تبقى فارغة للجميع. صيغة `payload` للمنفذ هي `{keys, all}`.
- `sf-admin-menu-sign-out` يحمل `{ kind: string, intent: string, payload: object }` عند طلب `session.sign-out`.
- `sf-admin-menu-column-change` يحمل `{ open: boolean }` عند إظهار عمود الأقسام أو إخفائه بواسطة المستخدم أو الصفحة. تُحفَظ الحالة في `SF.Preferences` تحت `sf-admin-menu/main` و`second`.
- `sf-host-port-request` يحمل `{ component: object, context: object }` لطلب منفذ التطبيق من الصفحة عند التوصيل. إذا أعادت `simai.admin-navigation-port` تظهر القائمة. إذا لم تُجب يبقى الهيكل المؤقت حتى التوصيل. تستطيع الصفحة أيضًا تمرير المنفذ عبر `connectPort({port})`. يُرسَل هذا الحدث حتى 2026-12-01.

### إمكانية الوصول

- الدور هو تنقّل (`navigation`).
- الاسم الميسّر مطلوب.
- المفاتيح هي `Tab` و`Enter` و`Space` و`Escape`.
- تنقل القوائم السياقية التركيز إلى أول عنصر متاح بعد العرض. يعيد Escape التركيز إلى زرّ الفتح. يغلق Tab وShift+Tab القائمة ويتابعان من ذلك الزرّ. لا يتغيّر التركيز خارج القائمة. يغلق «تم» أو Escape أو «إنهاء التخصيص» وضع التخصيص ويعيد التركيز إلى زرّ فتحه.

### الترميز الأدنى

```html
<sf-admin-menu aria-label="قائمة الإدارة" expected-columns="2"></sf-admin-menu>
```

### المصدر

- `simai/ui-admin@dfdf718c8ae48bb95fbfb9483422225d7bedd0b1:package/src/smart/admin-menu`
- `simai/ui-admin@dfdf718c8ae48bb95fbfb9483422225d7bedd0b1:package/src/smart/admin-menu/rule.js#name=cl-admin-menu`

## انظر أيضًا

- [رأس الصفحة](/ar/smart/composite/page-header/) للعنوان والإجراءات بجوار القائمة.
- [بطاقة السجلّ](/ar/sets/view/properties/) لبطاقة السجلّ من مجموعة `view`.
- [لوحة الإدارة](/ar/sets/admin/) لمكوّنات مجموعة `admin` وإصداراتها وتوصيلها.
- [توثيق مجموعة `admin`](https://admin.simai.io/) لإطار لوحة الإدارة والإشعارات والقائمة.
- [قائمة الإدارة](/ar/components/internal/admin-menu/) لأصناف SIMAI Framework التي تستند إليها القائمة.
