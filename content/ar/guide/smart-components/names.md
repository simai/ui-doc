---
title: "الأسماء والمصطلحات المشتركة"
description: "Smart أسماء علامات المكوّنات والعائلات وسجل الأسماء. تحدد مفردات simai.smart-vocabulary أدوار شاشة السجل والمفاتيح والأفعال والتسميات ومصطلحات البيانات وأنماط تسمية الأحداث وأسماء مستعارة مؤرخة."
---

# الأسماء والمصطلحات المشتركة

تتبع المكوّنات والأحداث قواعد التسمية المشتركة. تأتي الأفعال والمفاتيح ومصطلحات البيانات من `simai.smart-vocabulary` 1.1.5. نفس الإجراء له نفس الاسم عبر المكوّنات، لذلك يمكن أن يستخدم Studio ومنافذ المضيف نفس المفردات.

## ما اسم العلامة يخبرك

- العلامة تذهب من عام إلى محدد: `sf-[set]-<family>[-<variant>]`. **ضع العائلة قبل المتغير**، كما هو الحال في `sf-button-icon` و `sf-input-date` و `sf-menu-context` و `sf-header-page` و `sf-view-table`.
- يحدد **عائلة** نوع الجزء، مثل `button` أو `input` أو `menu` أو `header` أو `view` أو `slider`. يأخذ العضو الرئيسي اسم العائلة بمفرده، كما هو الحال في `sf-button` و `sf-input` و `sf-menu` و `sf-view`. يضيف الأعضاء الآخرون متغيرًا. على سبيل المثال، تتضمن عائلة الزر `sf-button` و `sf-button-icon` و `sf-button-copy` و `sf-button-close`.
- أضف **مجموعة** قبل العائلة فقط عندما يكون المكوّن ينتمي حصريًا إلى تلك المجموعة، كما هو الحال في `sf-admin-menu` و `sf-chat-threads` و `sf-chat-composer`. الأجزاء المشتركة تحذف اسم المجموعة.
- يمكن أن يشكل جزء مستقل عائلة من كلمة واحدة خاصة بها، مثل `sf-modal` أو `sf-tabs`. يمكن أن تنتمي الأجزاء ذات الدور المماثل، مثل فتات الخبز والخطوات والترقيم، إلى عائلات مختلفة.
- استخدم الإعدادات لتغيير مظهر جزء. لا يزال الجدول ذو المظهر المختلف `sf-view-table`.
- استخدم على الأكثر ثلاث كلمات بعد البادئة.

## ما يجب تركه من اسم العلامة

| أوميت | السبب | استخدم بدلاً من ذلك |
|:---|:---|:---|
| المظهر أو تخطيط المصطلحات مثل المدمجة، الأفقي، الظلام، أو كبيرة | تتحكم الإعدادات والقوالب في هذه الميزات. | استخدم `sf-admin-menu` مع `compact` بدلاً من `sf-admin-menu-compact`. |
| أسماء المواقع أو المنتجات مثل `larena` أو `bitrix` أو `simai` أو أسماء الشاشة | يمكن أن ينتقل المكوّن بين الشاشات والمنتجات. | تسمية العنصر لغرضه. |
| `--` أو `__` أو `.` | يستخدم الترميز المستند إلى الصنف هذه النماذج للمعدّلات والعناصر، كما هو الحال في `.sf-menu--compact`. | كلمات منفصلة مع الواصلات واحدة. |
| أرقام الإصدار | سجل البيان النسخة. | استخدم حقل `version`. |

## الأسر والبادئات والسجل

- أسماء قائمة المكوّنات هي عائلة المكوّن، على سبيل المثال `"family": "menu"`. الكتالوج والوثائق ومكوّنات مجموعة الاستوديو حسب العائلة بحيث تظهر جميع القوائم معًا بغض النظر عن أسماء علاماتها.
- **SIMAI Framework وجميع SIMAI [مجموعات مكوّن](/ar/sets/) حصة البادئة `sf-`.**
- **لكل عائلة مالك واحد.مجموعة** A تعلن عن عائلاتها، مثل `admin` أو `chat` أو `mail` أو `view`، في واصف المجموعة. يرفض السجل المشترك المطالبات العائلية المكررة والأسماء التي تم اتخاذها بالفعل. انظر [أسماء في مجموعات المكوّنات](/ar/sets/names/).
- تنتمي الأجزاء المشتركة في **إلى SIMAI Framework.** ينتقل الجزء الذي تحتاجه أكثر من مجموعة واحدة إلى Framework كمكوّن ذكي مشترك. يمكن للمجموعات بعد ذلك استخدامه لبناء شاشاتها.
- يمكن للمكوّن الذي تم تطويره لأول مرة لمنتج ما الانتقال إلى مجموعة أو SIMAI Framework تحت اسم `sf-`، مع الاحتفاظ باسمه القديم كاسم مستعار مؤرخ. على سبيل المثال، نشأت `sf-chat-composer` في UI Chat وانتقلت إلى مجموعة `chat`.
- A [شريك أو حزمة مشروع](/ar/guide/smart-components/packages/) يستخدم البادئة الخاصة به. البادئة `sf-` محجوزة.
- يستخدم فحص الاسم `naming-words.json`، الموزع مع المعيار، لتحديد المنتج المحظور والموقع وشروط المظهر.
- داخل التجميع، يتم تحديد الأجزاء بواسطة **الأدوار**، مثل `search` و `list` و `source`. أسماء الأدوار محلية في التجميع ومستقلة عن أسماء العلامات.

## الأدوار على شاشة سجل

يمكن أن تكون شاشة السجل قسمًا إداريًا في Larena أو نافذة دردشة أو صندوق بريد. يستخدم كل منتج الأدوار التي يحتاجها.

| الدور | المسؤولية | أمثلة حالية |
|:---|:---|:---|
| `source` | يطلب استضافة البيانات من خلال منفذ باستخدام `collection` و `query` و `filters` و `sort` و `page`. ينطبق فقط على أحدث استجابة (`concurrency: latest`)، ويحسب حالة البيانات، ويصدر الأحداث للتحديثات والجداول غير المرغوب فيها. | عرض البيانات، وعرض الممتلكات، ومنافذ الدردشة |
| `search` | يوفر الاستعلام النص. | الجدول والبحث القائمة المشرف |
| `filter` | يضع شروطاً على السجلات | مرشحات الجدول |
| `list` | يعرض السجلات، ويفتح سجلا واحدا، ويحدد سجلات متعددة. | `sf-view-table`, `sf-view`, `sf-chat-threads` |
| `pagination` | يوفر الصفحة وحجم الصفحة وشريط العمل بالجملة. | `sf-pagination` |
| `feed` | يعرض عناصر جديدة في الأسفل ويقوم بتحميل العناصر السابقة عند الطلب. | `sf-list-feed` |
| `record` | يعرض ويحرر سجل واحد. | `sf-view-properties` |
| `actions` | يوفر أوامر للعناصر المحددة أو سجل فردي. | شريط الأدوات وإجراءات الصف |
| `composer` | إنشاء سجل جديد. | إدخال الدردشة واجهة المستخدم |
| `confirm` | يطلب تأكيد قبل التغيير ويستجيب مع ملخص. | `sf-confirm-change` |
| `navigation` | يعرض الموقع الحالي ويتيح للمستخدم تبديل الأقسام. | `sf-admin-menu` |

## مفاتيح بيانات الشاشة

| مفتاح | النوع | التسمية | المالك المعتاد |
|:---|:---|:---|:---|
| `query` | سلسلة نص | نص البحث | بحث |
| `filters` | كائن | فلتر | فلتر |
| `sort` | `[{key, direction}]`. الاتجاه هو `asc` أو `desc`، مع العمود الأساسي أولاً. | ترتيب الفرز | قائمة. تغيير المستخدم هو طلب. المضيف يكتب الطلب. |
| `sort-hint` | كائن | تلميح الفرز | المصدر |
| `page` | العدد، ابتداء من 1 | الصفحة | ترقيم الصفحات. يحفظ استعلام جديد الصفحة ما لم تقم قاعدة في `data.query` بإعادة تعيينها إلى الصفحة الأولى. يقرأ التنقل المستند إلى المؤشر مفتاح السجل `cursor`. |
| `page-size` | الرقم | السجلات لكل صفحة | ترقيم الصفحات |
| `items` | قائمة | السجلات | المصدر |
| `total` | عدد أو لا شيء | عدد السجلات | المصدر |
| `total-exact` | بوليان | العد الدقيق | المصدر |
| `has-more` | بوليان | المزيد متاح | المصدر |
| `state` | الحالاتة | الحالاتة | المصدر |
| `capabilities` | قائمة | القدرات والإمكانيات | المصدر. تظهر السيطرة فقط عندما يعلن المضيف القدرة. |
| `selected` | سلسلة نص | معرف السجل | قائمة |
| `selection` | قائمة السلاسل | معرفات السجل | قائمة |
| `record` | كائن | سجل | المصدر |
| `address` | سلسلة نص | العنوان | المصدر |
| `saved-view` | `{id, layer, target}` | اعرض محفوظ | قائمة. الطبقات هي `package` و `shared` و `personal`. يحتفظ المعيار باسم `view`. |
| `settings` | `{layer, …}` | الإعدادات | قائمة |
| `draft` | كائن | مشروع | ملحن أو سجل |
| `unread` | الرقم | غير مقروء | المصدر |
| `caption` | سلسلة نص | العنوان: | المصدر |
| `message` | سلسلة نص | رسالة الخادم | المصدر |
| `reason` | سلسلة نص | السبب | المصدر |

للحصول على مفاتيح في سجل فردي، انظر [الإدخالات: الصفوف والعقد](/ar/guide/smart-components/entries/).

## أسماء الأحداث

- تستخدم الطلبات `<tag>-<verb>`. الأحداث التي تبلغ عن استخدام الإجراء المكتمل `<tag>-<verb>ed`. قم بتضمين علامة **وسم المكوّن**، كما هو الحال في `sf-view-properties-close` و `sf-view-table-apply` و `sf-chat-threads-open` و `sf-view-properties-saved`. عند تغيير العلامة، تتم إعادة تسمية أحداثها بها. يقوم المكوّن أيضًا بإرسال الأسماء القديمة بعد الأسماء الجديدة حتى تاريخ انتهاء صلاحية العلامة القديمة. تستخدم مكوّنات الشريك علاماتها الخاصة، كما هو الحال في `acme-map-pick`.
- أعلن الفعل في البيان، على سبيل المثال `close` أو `saved`. يستمد البناء اسم DOM.
- تحتفظ أحداث الدفق بأسمائها. على سبيل المثال، يبلغ `chunk` عن شيء حدث على الرغم من أن الفعل ليس في المضارع الماضي (`sf-message-log-chunk`).
- أسماء الأدوار مثل `list` و `record` محلية في البيان والاستوديو. تستخدم أسماء الأحداث DOM علامات حتى يتمكن المطور المضيف من العثور على المكوّن عن طريق البحث في الكود.
- احذف قولون ولاحقة `-intent`.
- الأحداث التي توفرها سمة مشتركة تأخذ اسم السمة، كما هو الحال في `sf-field-reset` مع `tag` في `detail`.
- تتلقى المكوّنات التي تستخدم منفذ مضيف النتائج في استجابة المضيف. أرسل حدثًا إضافيًا يبلغ عن النتيجة فقط عندما يحتاج برنامج نصي للصفحة إليه.

## أسماء الأفعال

يستخدم الطلب فعلًا مثل "حذف". يبلغ الحدث المكتمل عن شيء حدث بالفعل. تحدد المفردات المشتركة الأسماء التالية:

| الفعل ( Verb) | الحمولة الزائدة | التسمية | نية المنفذ |
|:---|:---|:---|:---|
| `open` | `{id}` | افتح | `record.open`, `conversation.open`, `view.open` |
| `open-full` | `{id}` | افتح كامل الرؤية | `list.open`؛ بدون منفذ - باستخدام `address` |
| `close` | `{reason, unsaved}`، قابل للإلغاء | أغلق | — |
| `cancel` | — أو `{id}` لتيار | إلغاء | — . في لوحة، استخدم `close {reason: cancelled}`؛ للحصول على تيار، اطلب من المضيف التوقف عن الكتابة (`reply-cancel` على منفذ الدردشة) |
| `toggle` | `{id?}` | بدّل | — |
| `expand` | `{id}` | توسيع | `tree.expand` |
| `select` | `{ids}` | اختر | — |
| `refresh` | — | تحديث | `query.change` |
| `count` | — | العد | `query.count` |
| `load-more` | `{direction: after or before, parent?}` | عرض المزيد | `query.change`, `tree.expand {cursor}`, `history.older` |
| `save` | `{id?, values, revision}` | حفظ | `record.mutate {action_id: edit}`، `group.save`، `record.save` وغيرها |
| `delete` | `{ids, revisions}` | احذف | `record.mutate {action_id: delete}`، `record.delete` وغيرها |
| `targets` | `{id}` | الحصول على أهداف التحرك | `node.targets` |
| `create` | `{kind?, parent?}` | إنشاء | `view.create_record`, `record.create`, `conversation.create` |
| `rename` | `{id, title}` | إعادة تسمية | `conversation.rename` |
| `archive` | `{ids}` | أرشيف | `conversation.archive` |
| `restore` | `{ids}` | استعادة | `conversation.archive` (إيقاف) |
| `move` | `{ids, parent, before, revisions}` | تحرك | `tree.move_targets` |
| `apply` | `{action, scope: entry, selection or filter, ids?, revisions?}` | تطبيق | `bulk.apply_selected`, `bulk.apply_under_filter` |
| `reset` | — | إعادة تعيين | — |
| `query` | `{query}` — الاستعلام بأكمله: المرشحات والبحث وترتيب الفرز والصفحة | تغيير الاستعلام | `query.change` |
| `navigate` | `{id, href}` | نافيجيت | الملاحة عبر `admin-navigation-port` |
| `download` | `{id}` | تحميل | تحميل الملف |
| `rejected` (حدث مكتمل) | `{files, reason}` | مرفوضة | — . رفض المكوّن الملف قبل كتابته. |
| `submit` | `{values, client-key}` | إرسال | `message.send` |
| `retry` | `{key}` | أعد المحاولة | `message.retry`, `file.retry` |
| `read` | `{id}` | مارك كما يلي | `message.read` |
| `rate` | `{id, value, reason?}` | المعدل | `message.rate` |
| `attach` | `{files}` | أرفق | تحميل الملف |
| `detach` | `{id or key}` | افصل | إزالة الملف |
| `answer` | `{accepted, digest?}` | الإجابة | `proposal.decide` |
| `settle` | `{id, answer, record?}` | سجل التسوية | — . استجابة المضيف لتغيير سجل. |
| `minimize` | — | تصغير | — |
| `reset` على حقل | `{tag, value, inherited-value, name}`، الحدث `sf-field-reset`، قابل للإلغاء | إعادة تعيين القيمة الموروثة | — |

`refresh` يعيد قراءة البيانات. `retry` يكرر تغيير واحد بنفس المفتاح. راجع [التغييرات والصراعات](/ar/guide/smart-components/data/#التغييرات-والصراعات) للأفعال التي تغير بيانات المضيف والحمولة التي يحملها كل تغيير.

تشارك استجابات الذكاء الاصطناعي وتحميل الملفات والمهام طويلة الأمد أحداث البث `begun` و`chunk` و`completed` و`failed` و`cancelled`. راجع [تيارات](/ar/guide/smart-components/data/#تيارات) لطلبهم.

## الأفعال الخاصة بالمكوّنات

يمكن للمكوّن أن يعلن فعل الحدث الخاص به عندما تفتقر المفردات المشتركة إلى المعنى المطلوب. أعلن الفعل في البيان وزود علامته. التحقق من الصحة يرفض مرادفات الأفعال الموجودة. استخدم المضارع (`-ed`) للأحداث المكتملة والفعل الأساسي للطلبات. تقديم إشعارات دورة الحياة مثل `ready` و `update` خارج واجهة المكوّن.

| الاسم السابق | الاسم الجديد |
|:---|:---|
| `sf-table-query-intent` | `sf-view-table-query` |
| `sf-table-tree-toggle`, `sf-table-tree-more` | `sf-view-table-expand`, `sf-view-table-load-more` |
| `sf-table-tree-intent` | `sf-view-tree` |
| `sf-table:column-settings-change` | `sf-view-table-save {kind: columns}` |
| `sf-sortable-intent` | `sf-sortable-move` |
| `sf-tree:activate`, `sf-tree:selection-change` | `sf-tree-open`, `sf-tree-select` |
| `sf-menu:navigate` | `sf-menu-navigate` |
| `sf-download-file:click` | `sf-file-download-download` |
| `sf-file-upload:select`, `:remove`, `:reject` | `sf-file-upload-attach`, `-detach`, `-rejected` |
| `sf-file-upload:file-complete`, `:file-error`, `:complete` | `sf-file-upload-completed {id}` (نهاية التيار)، `-failed {id, reason}`، `-finished` |
| `sf-image-field:reject`, `:remove` | `sf-input-image-rejected`, `-detach` |
| `sf-code-input:complete` | `sf-input-code-completed` |
| `sf-hide-show:change`, `sf-theme-change` | `change` |
| `drawer:snap` | `sf-drawer-snapped {point}` |
| `drawer:ready`, `drawer:update` | إزالة دون استبدال |
| `sf-admin-menu-intent` | `sf-admin-menu-<verb>` على أساس `detail.intent` |
| `sf-chat-send`, `sf-chat-stop` | `sf-chat-composer-submit`، `sf-chat-composer-stop` — سميت بعد علامة الملحن |

يستخدم Chat الأفعال الإضافية `check` و `stop`، وحقل التسجيل `wait`. هذه تتبع `simai.chat-port` 1.0.0. الطلب `stop {conversation, id?}` يعني "التوقف عن الانتظار". القيم المسموح بها في `wait` هي `delayed` و `stopped` و `network` و `none`.

## شروط البيانات

تستخدم حقول حمولة الحدث ومعلمات العمل مصطلحات مسرد مشتركة كعلامات. يستخدم Studio هذه المصطلحات لمطابقة الحقول بالمعلمات:

النص، نص البحث، الرقم، عدد السجلات، العدد الدقيق، نعم / لا، التاريخ، القيمة، معرف السجل، معرفات السجل، السجل، السجل، السجلات، الحالة، الصفحة، ترتيب الفرز، تلميح الفرز، التصفية، العرض، الإعدادات، القدرات، العنوان، الرسالة، الرسائل، رسالة الخادم، السبب، المحادثة، المحادثات، الملف، الملفات، المستخدم، المسودة، مفتاح السجل، الإصدار، التقديم، المحذوف، غير المقروء، التسمية التوضيحية، الأصل، الموضع، لديه أطفال، تغيير المصدر، المزيد من البيانات المتاحة

## أسماء مستعارة للأسماء السابقة

**الوسوم.** يسرد [دليل التحديث](/ar/guide/connection/updating/) إعادة تسمية العلامات في نوفمبر 2026، بما في ذلك `sf-table` إلى `sf-view-table` و `sf-datepicker` إلى `sf-input-date`. تعمل العلامة السابقة حتى **2027-01-01-01** وتسجل استبدالها في وحدة التحكم.

**مفاتيح اللغة.** استخدم المفاتيح الواصلة مثل `pages-label` و `show-more-text` في ملفات اللغة وفي `SF.language.register()`. حتى **2026-12-01**، يقبل `sf-pagination` أيضًا مفاتيح camelCase السابقة مثل `pagesLabel`. على المكوّنات الأخرى، لا يؤثر المفتاح السابق على النص.

**الظلال.** تصف أسماء الظل الارتفاع، كما هو الحال في `shadow-raised` و `--sf-shadow-overlay`. تعمل الأسماء المرقمة السابقة حتى **2027-01-01-01**. انظر [أسماء الظل الجديدة](/ar/guide/connection/updating/#أسماء-الظلال-الجديدة) لرسم الخرائط.

**أحداث ومفاتيح في الهجرة الأولى (أكتوبر 2026).** عندما تتبنى عائلة مكوّن الأسماء الجديدة، ترسل طبقة التوافق الحدث الجديد أولاً، متبوعة بأسماء مستعارة مؤرخة. يشتركون في كائن واحد `detail` وإلغاء واحد. كل اسم مستعار له تاريخ `since` و `remove_after`. بعد التاريخ الأخير، يعتبر الاسم البديل `expired`.

| البند | التفاصيل |
|:---|:---|
| مجموع الأسماء المعاد تسميتها | 72: 52 تم حلها، 10 بالفعل في SIMAI Framework، 8 خارج الخطط الأصلية وحلها من خلال المفردات، و 2 تمت إزالتها دون استبدال |
| نفس `detail` | 61 الاحتفاظ الحمولة. آخر 8 إضافة الحقول، و 3 تقسيم اسم واحد سابق في أحداث متعددة. |
| قابل للإلغاء | 12. إلغاء أي اسم يلغي كليهما. |
| `since` | 2026-10-26 |
| `remove_after` | 2026-12-01. السماح 30 يوما على الأقل وإزالة الأسماء المستعارة في اليوم الأول من الشهر. |

يُسمع مضيفو ui-admin و bx-simai.main و bx-simai.property و Larena 16 اسمًا سابقًا في المجموع. أبلغ المضيفين قبل انتهاء صلاحية الأسماء المستعارة. يبقى `populated` اسمًا مستعارًا لـ `ready`.

المفاتيح و أحداث البث أيضاً لها أسماء مستعارة مؤرخة (`since` 2026-10-27, `remove_after` 2026-12-01). المصدر و الجدول يقرأان أي من النموذجين. استخدم النموذج الجديد في البيانات.

| الاستمارة السابقة | شكل جديد |
|:---|:---|
| مفتاح `view` | `saved-view` |
| إدخال الفرز `{field, dir}` | `{key, direction}` |
| `page` كائن `{number, size}` | عددي `page` و `page-size` |
| `page` كائن `{cursor}` | مفتاح التسجيل `cursor` |
| حدث ستريم `started` | `begun` |

تتضمن الأسماء خارج مفردات شاشة السجل `sf-updated` و `sf-after-render` و `sf-region-load` و `sf-props-change` و `sf-notification`. مؤشرات الطباعة والحضور وإيصالات القراءة وردود الفعل محفوظة. تقدم تقارير المهمة طويلة الأمد من خلال تيارها كما `chunk {id, done, total}`. لا يوجد حدث `progress`.

**أبعاد سبينر في بكسل.** حتى 2026-12-01 `<sf-spinner>` فيما يلي نصها: `width`, `height`, `stroke-width` — و `dot-radius`. يقرأ الدوار القائم على الطبقة `data-width`, `data-height`, `data-stroke-width` — و `data-dot-radius`. المعلمات البنائية المقابلة هي `width`, `height`, `strokeWidth` — و `dotRadius`. الدوار باستخدام أي من هذه يجعل في بكسل ويظهر في `SF.deprecations.list()`. استخدم خطوة الحجم مع `size` أو الطبقة `sf-loader--size-…`.

**الأسماء خارج ملفات البيان.** في `<sf-admin-menu>`، `setHostPort` هو اسم مستعار لـ `connectPort`. الحدث `sf-host-port-request` السابق، الذي استجابت له الصفحة بمنفذ، ويظل حقل `base_revision` لـ `baseRevision` في إعدادات القائمة متاحًا حتى 2026-12-01. حتى نفس التاريخ، تتم قراءة `data-sf-drawer-container` على أنه `data-sf-overlay-container` (تغيير سجل الدخول `attribute-overlay-container`).

**عنصر التقاعد.** `<sf-theme-generator>` يعمل حتى **2027-01-01**. استخدم ال [إدخال اللون](/ar/smart/forms/color/#لون-العلامة-التجارية) مع `<sf-input-color variant="brand">` على شاشة المظهر أو `variant="theme"` في رأس الموقع. لها `change` الحدث يحمل نفس الشيء `theme`, `variables` — و `css` كما أحداث المولد. على المولد نفسه، `sf-theme-generator-change` و `sf-theme-change` أسماء سابقة ل `change`. الأسماء `sf-theme-generator-apply` و `sf-theme-apply` تحديد الهوية `sf-theme-generator-committed`. هذه الأسماء المستعارة الحدث تبقى متاحة حتى 2026-12-01.

### تغذية الرسالة: `sf-message-log`

الـ `pro` حزمة ’ s `<sf-message-log>` هو الاسم السابق لل [تغذية](/ar/smart/content/list-feed/), `<sf-list-feed>`. الأسماء المستعارة التالية تعمل حتى 2027-01-01 ويتم تسجيلها في `SF.deprecations`. وحدة التحكم تقارير الأول `<sf-message-log>` على الصفحة مرة واحدة.

| الاسم السابق | اسم التلقيم |
|:---|:---|
| `<sf-message-log>` | `<sf-list-feed>` |
| `messages` | `items` |
| `setMessages(messages, {hasMore})` | `setItems(items, {hasMore})` |
| `prependMessages(messages, {hasMore})` | `prependItems(items, {hasMore})` |
| `renderMessage(message, context)` | `renderItem(entry, context)`; في `context`, استخدام `feed` بدلا من `log` |
| `announceMessage(message, context)` | `announceItem(entry, context)` |
| `sf-message-log-load-more`, `-begun`, `-chunk`, `-completed`, `-failed`, `-cancelled` | `sf-list-feed-load-more`, `-begun`, `-chunk`, `-completed`, `-failed`, `-cancelled` |
| `setHasMore(value)` | إعداد `has-more` (`hasMore`) |
| `isNearBottom()` | `isAtLatest()` |
| `cl-message-log` | `cl-list-feed` |
| `--sf-message-log-column-width`, `-inset`, `-run-gap`, `-turn-gap`, `-fade-size` | `--sf-list-feed-column-width`, `-inset`, `-run-gap`, `-turn-gap`, `-fade-size` |

كما يرسل الخلاصة كل حدث تحت اسمه السابق بنفس الاسم. `detail`. مكالمة واحدة ل `preventDefault()` يلغي كلاهما. الأسماء المستعارة السابقة تبقى متاحة حتى 2026-12-01: `sf-message-log-load-earlier` خرائط إلى `-load-more`، حقول الرسائل `pending` و `author_name` خريطة إلى `growing` و `author-name` — و `remove(id)` خرائط إلى `detach(id)`. تحديث أنماط الصفحة استهداف `.sf-message-log`, `.sf-message-log__*` — و `--sf-message-log--*` لاستخدامه `.sf-list-feed`, `.sf-list-feed__*` — و `--sf-list-feed--*`.

### الأسماء السابقة حسب العنصر

الجداول أدناه تأتي من بيانات الإصدار `ui-22467e65a6a9` وحزمها ويتم تحديثها مع تلك البيانات. العمود الأخير يعطي تاريخ قطع للاسم السابق، حيثما تم تحديده. يصف عمود الحالة التوافق والإبلاغ عن الاستنكار. استخدم العمود الأول في الترميز الجديد.

#### `<sf-accordion>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| الحدث `sf-accordion-toggle` | `sf-accordion:toggle` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-admin-menu>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| الحدث `sf-admin-menu-refresh` | `sf-admin-menu-intent` | مدعمة كاسم مستعار | — |

#### `<sf-alert>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `appearance` | `variant` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status` | `type` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="neutral"` | `status="clear"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `sf-alert--error` | `sf-alert--danger` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `sf-alert--neutral` | `sf-alert--clear` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| طريقة `dismiss()` | `close()` | مدعمة كاسم مستعار | — |

#### `<sf-alert-bar>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `items.level="error"` | `items.level="danger"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `sf-alert-bar--error` | `sf-alert-bar--danger` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `--sf-alert-bar-error-background-color` | `--sf-alert-bar-danger-background` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |

#### `<sf-avatar>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `hue` | `tone` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `tone="pink"` | `tone="rose"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `hue="pink"` | `hue="rose"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `tone="purple"` | `tone="violet"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `--sf-avatar-offline-background-color="var(--sf-on-surface-variant)"` | `--sf-avatar-offline-background-color="var(--sf-surface-place)"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `--sf-avatar-offline-overlay="none"` | `--sf-avatar-offline-overlay="linear-gradient(var(--sf-on-surface-disabled) 0 0)"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `heading` | `title` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-avatar-group>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `sf-avatar-group--size-1/4` | `sf-avatar-group--size-xs` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `sf-avatar-group--size-1/3` | `sf-avatar-group--size-sm` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `sf-avatar-group--size-1/2` | `sf-avatar-group--size-md` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `fields` | `data` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-badge>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `appearance` | `type` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status` | `scheme` — فقط القيم `info`، `success`، `warning`، `error` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `icon-start` | `icon-left` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `icon-end` | `icon-right` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `sf-badge--error` | `sf-badge--danger` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `icon-only` | `compact` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `sf-badge--icon-only` | `sf-badge--compact` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `appearance="tonal" (or no appearance: tonal is the default)` | `appearance="main" (with a colour other than error)` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |

#### `<sf-breadcrumbs>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| الحدث `sf-breadcrumbs-press` | `sf-breadcrumb-click` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-button>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `appearance` | `type` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `icon-start` | `icon-left` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `icon-end` | `icon-right` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `spacing` | `tightness` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `spacing="compact"` | `tightness="low"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `spacing="comfortable"` | `tightness="high"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `spacing="spacious"` | `tightness="highest"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `sf-button--link` | `sf-button--ghost` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `appearance="link"` | `appearance="ghost"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="danger"` | `status="error"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `status="danger"` | `status="critical"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `appearance="ghost"` | `appearance="link"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `height` | `spacing` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `scheme="on-surface"` | `scheme="on-surface-variant"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `sf-button--danger` | `sf-button--error` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `sf-button--ghost` | `sf-button--link` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `scheme="on-surface"` | `scheme="secondary"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `appearance="tonal"` | `appearance="surface"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="tonal"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `sf-button--on-surface` | `sf-button--secondary` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `sf-button--tonal sf-button--on-surface` | `sf-button--surface` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |

#### `<sf-button-copy>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `appearance="ghost"` | `appearance="link"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| الحدث `sf-button-copy-copied` | `sf-copy` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-button-copy-copy-failed` | `sf-copy-error` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-button-copy-copied` | `sf-copy-button-copied` | مدعمة كاسم مستعار | — |
| الحدث `sf-button-copy-copy-failed` | `sf-copy-button-copy-failed` | مدعمة كاسم مستعار | — |

#### `<sf-button-icon>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `appearance` | `type` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `kind` | `variant` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `spacing` | `tightness` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `spacing="compact"` | `tightness="low"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `spacing="comfortable"` | `tightness="high"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `spacing="spacious"` | `tightness="highest"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="danger"` | `status="error"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `appearance="ghost"` | `appearance="link"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `appearance="tonal"` | `appearance="surface"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `scheme="on-surface-variant"` | `scheme="secondary"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="tonal"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |

#### `<sf-chat-composer>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| الحدث `sf-chat-composer-submit` | `sf-chat-send` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-chat-composer-stop` | `sf-chat-stop` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-chat-composer-attach` | `sf-chat-files` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-chat-composer-detach` | `sf-chat-action` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-chat-interlocutor>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| الحدث `sf-chat-interlocutor-select` | `sf-chat-interlocutor` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-chat-message>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| الحدث `sf-chat-message-retry` | `sf-chat-action` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `display` | `view` | مدعمة كاسم مستعار | 2026-12-01 |

#### `<sf-chat-threads>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-chat-threads-open` | `sf-thread-list-select` | مدعمة كاسم مستعار | — |
| الحدث `sf-chat-threads-restore` | `sf-thread-list-unarchive` | مدعمة كاسم مستعار | — |
| الحدث `sf-chat-threads-apply` | `sf-thread-list-action` | مدعمة كاسم مستعار | — |
| الحدث `sf-chat-threads-toggle` | `sf-thread-list-view` | مدعمة كاسم مستعار | — |
| الحدث `sf-chat-threads-create` | `sf-thread-list-create` | مدعمة كاسم مستعار | — |
| الحدث `sf-chat-threads-open` | `sf-thread-list-open` | مدعمة كاسم مستعار | — |
| الحدث `sf-chat-threads-rename` | `sf-thread-list-rename` | مدعمة كاسم مستعار | — |
| الحدث `sf-chat-threads-archive` | `sf-thread-list-archive` | مدعمة كاسم مستعار | — |
| الحدث `sf-chat-threads-restore` | `sf-thread-list-restore` | مدعمة كاسم مستعار | — |
| الحدث `sf-chat-threads-apply` | `sf-thread-list-apply` | مدعمة كاسم مستعار | — |
| الحدث `sf-chat-threads-load-more` | `sf-thread-list-load-more` | مدعمة كاسم مستعار | — |
| الحدث `sf-chat-threads-toggle` | `sf-thread-list-toggle` | مدعمة كاسم مستعار | — |

#### `<sf-chat-window>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| الحدث `sf-chat-window-open` | `chat-port:open` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-chat-window-load-more` | `chat-port:older` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-chat-window-submit` | `chat-port:send` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-chat-window-retry` | `chat-port:retry` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-chat-window-save` | `chat-port:edit` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-chat-window-delete` | `chat-port:delete` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-chat-window-read` | `chat-port:read` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-chat-window-rate` | `chat-port:rate` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-chat-window-retry` | `chat-port:file-retry` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-chat-window-answer` | `chat-port:decide` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-chat-window-check` | `chat-port:check` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-chat-window-stop` | `chat-port:stop` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-chat-window-create` | `chat-port:create` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-chat-window-rename` | `chat-port:rename` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-chat-window-archive` | `chat-port:archive` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-chat-window-select` | `chat-port:interlocutor` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-chat-window-open` | `chat-window:view` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-chat-window-load-more` | `chat-window:more` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-chat-window-query` | `chat-window:search` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-chat-window-pin` | `chat-window:pin` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-chat-window-attach` | `chat-window:attach` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-chat-window-detach` | `chat-window:detach` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-chat-window-open` | `chat-window:files` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-chat-window-delete` | `chat-window:file-remove` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-checkbox>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `invalid` | `error` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-confirm>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status` | `destructive` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| إضافة `state="waiting"` والسمة `waiting-text` | الحالات القائمة: `open`, `pending`, `accepted`, `declined`, `expired` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |

#### `<sf-confirm-change>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| إضافة `state="waiting"` والسمة `waiting-text` | الحالات القائمة: `open`, `pending`, `accepted`, `declined`, `expired` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| الحدث `sf-confirm-change-answer` | `sf-change-confirm-accept` | مدعمة كاسم مستعار | — |
| الحدث `sf-confirm-change-answer` | `sf-change-confirm-decline` | مدعمة كاسم مستعار | — |
| الحدث `sf-confirm-change-expired` | `sf-change-confirm-expire` | مدعمة كاسم مستعار | — |
| الحدث `sf-confirm-change-answer` | `sf-change-confirm-answer` | مدعمة كاسم مستعار | — |
| الحدث `sf-confirm-change-expired` | `sf-change-confirm-expired` | مدعمة كاسم مستعار | — |

#### `<sf-contents>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `layout="sheet"` | `layout="compact"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |

#### `<sf-drawer>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `size="1/2"` | `size="small"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `size="1"` | `size="medium"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `size="2"` | `size="large"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `placement="inline-start"` | `placement="left"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `placement="inline-end"` | `placement="right"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-drawer-open` | `drawer:before-open` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-drawer-opened` | `drawer:after-open` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-drawer-close` | `drawer:before-close` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-drawer-closed` | `drawer:after-close` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-drawer-snapped` | `drawer:snap` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-dropdown>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `appearance` | `type` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `size="1/2"` | `size="1/3"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `size="2"` | `size="3"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `appearance="bordered"` | `appearance="outlined"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `appearance=band fill="--sf-surface-container-low (8)"` | `appearance=band fill="--sf-surface-container (12)"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| الحدث `change` | `sf-dropdown:change` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-field-reset` | `sf-field:reset` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-editor-inline>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| الحدث `sf-editor-inline-input` | `sf-inline-edit-input` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-editor-inline-change` | `sf-inline-edit-commit` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-editor-inline-cancel` | `sf-inline-edit-cancel` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-editor-inline-input` | `sf-inline-editor-input` | مدعمة كاسم مستعار | — |
| الحدث `sf-editor-inline-change` | `sf-inline-editor-change` | مدعمة كاسم مستعار | — |
| الحدث `sf-editor-inline-cancel` | `sf-inline-editor-cancel` | مدعمة كاسم مستعار | — |

#### `<sf-editor-overlay>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| الحدث `sf-editor-overlay-apply` | `sf-composition-overlay-action` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-editor-overlay-change` | `sf-composition-overlay-edit` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-editor-overlay-select` | `sf-composition-overlay-select` | مدعمة كاسم مستعار | — |
| الحدث `sf-editor-overlay-apply` | `sf-composition-overlay-apply` | مدعمة كاسم مستعار | — |
| الحدث `sf-editor-overlay-insert` | `sf-composition-overlay-insert` | مدعمة كاسم مستعار | — |
| الحدث `sf-editor-overlay-move` | `sf-composition-overlay-move` | مدعمة كاسم مستعار | — |
| الحدث `sf-editor-overlay-change` | `sf-composition-overlay-change` | مدعمة كاسم مستعار | — |
| الحدث `sf-editor-overlay-open` | `sf-composition-overlay-open` | مدعمة كاسم مستعار | — |

#### `<sf-empty-state>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `heading` | `title` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-file-download>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `file-type` | `icon` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| الحدث `sf-file-download-request` | `sf-download-file:click` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-file-download-request` | `sf-download-file-download` | مدعمة كاسم مستعار | — |
| الحدث `sf-file-download-retry` | `sf-download-file-retry` | مدعمة كاسم مستعار | — |
| الحدث `sf-file-download-request` | `sf-file-download-download` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| الحدث `sf-file-download-request` | `sf-download-file-request` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| الحدث `sf-file-download-cancel` | `sf-download-file-cancel` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |

#### `<sf-file-preview>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `kind` | `type` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `file-size` | `size` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `kind="auto"` | `kind="default"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `target=""" (default, same tab)"` | `target="_blank (default)"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| الحدث `sf-file-preview-download` | `sf-file-preview:download` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-file-preview-detach` | `sf-file-preview:remove` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `file-name` | `name` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-file-upload>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `size="1/2"` | `size="1/3"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `size="2"` | `size="3"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-file-upload-finished` | `sf-file-upload:complete` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-file-upload-attached` | `sf-file-upload:file-add` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-file-upload-completed` | `sf-file-upload:file-complete` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-file-upload-failed` | `sf-file-upload:file-error` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-file-upload-rejected` | `sf-file-upload:reject` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-file-upload-detach` | `sf-file-upload:remove` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-file-upload-retry` | `sf-file-upload:retry` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-file-upload-attach` | `sf-file-upload:select` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-form>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `fields[].width="short"` | `fields[].width="s"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `fields[].width="medium"` | `fields[].width="m"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |

#### `<sf-gallery>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `lightbox-class` | `root-class` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `dots-type="primary-container"` | `dots-type="primary-dark"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `dots-type="primary"` | `dots-type="primary-light"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="light"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="clear"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-inverse"` | `dots-type="dark"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| الحدث `change` | `sf-change` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-gallery-closed` | `sf-close` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-gallery-opened` | `sf-open` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `backdrop-blur` | `blur` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| — | `modal-id` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `text` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `arrows` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `dots` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `thumbs` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `space-between` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `speed` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `button-type` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `button-size` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `dots-type` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `dots-size` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `thumbs-class` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `thumb-class` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `slide-class` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `inline-class` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `overlay` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `show-header` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `show-close` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `close-on-esc` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `close-on-overlay` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `preserve-scroll-gap` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `position` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `fullscreen` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `width` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `height` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `blur-type` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `overlay-class` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `close-class` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `surface-class` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `surface-padding` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `panel-class` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `header-class` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `body-class` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `content-class` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `footer-class` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |
| — | `getModal()` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2026-12-01 |
| — | `getInlineSlider()` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2026-12-01 |
| — | `getLightboxSlider()` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2026-12-01 |

#### `<sf-header-page>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| الحدث `sf-header-page-toggle` | `sf-page-header-star` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-header-page-toggle` | `sf-page-header-toggle` | مدعمة كاسم مستعار | — |

#### `<sf-header-site>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `collapse <step> fit: from the step up the bar fits its row in the C372 order` | `collapse <step>: the nav's sf-menu moves sections into “More” by itself, the tools stay whole` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| الحدث `sf-header-site-open` | `sf-site-header-open` | مدعمة كاسم مستعار | — |
| الحدث `sf-header-site-opened` | `sf-site-header-opened` | مدعمة كاسم مستعار | — |
| الحدث `sf-header-site-close` | `sf-site-header-close` | مدعمة كاسم مستعار | — |
| الحدث `sf-header-site-closed` | `sf-site-header-closed` | مدعمة كاسم مستعار | — |

#### `<sf-help-mark>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| الحدث `sf-help-mark-opened` | `sf-help-mark-open` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-help-mark-closed` | `sf-help-mark-close` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-icon>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `type="outlined"` | `type="rounded"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `type="outlined"` | `type="sharp"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `type="outlined"` | `type="shape"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/3""` | `size="1"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/2""` | `size="2"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1""` | `size="3"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/3" (14 has no ladder step; 16 is the smallest)"` | `size="1/2"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/3" (12 has no ladder step; 16 is the smallest)"` | `size="1/3"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/4" (12, kept)"` | `size="1/4"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |

#### `<sf-input>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `appearance` | `type` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `size="1/2"` | `size="1/3"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `size="2"` | `size="3"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-field-reset` | `sf-field:reset` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `invalid` | `error` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `icon-start` | `left-icon` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `text-end` | `right-text` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-input-code>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| الحدث `sf-input-code-completed` | `sf-code-input:complete` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-input-code-completed` | `sf-code-input-completed` | مدعمة كاسم مستعار | — |
| `invalid` | `error` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-input-color>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| الحدث `sf-field-reset` | `sf-field:reset` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-input-country>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `fixed-country` | `multi-country="false"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `fixed-mask` | `use-country-masks="false"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `hide-code` | `show-code="false"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `eager-flags` | `lazy-flags="false"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |

#### `<sf-input-date>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `icon-start` | `left-icon` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `size` | `input-size` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `appearance` | `input-type` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| الحدث `change` | `sf-datepicker-change` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `change` | `sf-change` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-input-image>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| الحدث `sf-input-image-attach` | `sf-image-field:select` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-input-image-detach` | `sf-image-field:remove` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-input-image-rejected` | `sf-image-field:reject` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-input-image-attach` | `sf-image-field-attach` | مدعمة كاسم مستعار | — |
| الحدث `sf-input-image-detach` | `sf-image-field-detach` | مدعمة كاسم مستعار | — |
| الحدث `sf-input-image-library` | `sf-image-field-library` | مدعمة كاسم مستعار | — |
| الحدث `sf-input-image-rejected` | `sf-image-field-rejected` | مدعمة كاسم مستعار | — |
| `invalid` | `error` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-input-lookup>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| الحدث `sf-input-lookup-create` | `sf-lookup-create` | مدعمة كاسم مستعار | — |

#### `<sf-input-quantity>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| الحدث `sf-field-reset` | `sf-field:reset` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-input-quantity-remove` | `sf-quantity-remove` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `invalid` | `error` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-input-textarea>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `appearance` | `type` | مقبولة للتوافق | — |
| الحدث `sf-field-reset` | `sf-field:reset` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `spell-check` | `spellcheck` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `invalid` | `error` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-language>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `labels="code"` | `compact` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `shrink="code": code and arrow while data-shrunk` | `the code trigger never shrinks` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |

#### `<sf-list>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `sf-pagination appearance="more"` | `has-more` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| — | `requestMore()` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| — | `moreFailed()` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| — | `sf-list-load-more` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |

#### `<sf-list-attention>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `data-sf-density` | `size` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |

#### `<sf-list-description>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `.sf-list-description-empty in --sf-on-surface-not-set` | `.sf-list-description-empty in the label's colour` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |

#### `<sf-list-item>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `kind` | `type` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-list-item-open` | `sf-list-item-activate` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-list-timeline>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `data-sf-density` | `density` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |

#### `<sf-mail-library>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |

#### `<sf-menu>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `appearance="rail"` | `appearance="compact"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `sf-menu--rail` | `sf-menu--compact` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `first-level="rail"` | `appearance="rail"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| الحدث `sf-menu-navigate` | `sf-menu:navigate` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-menu-toggle` | `sf-menu:toggle` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-menu-context>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `entries.status="danger"` | `entries.status="error"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| الحدث `sf-menu-context-select` | `sf-context-menu-select` | مدعمة كاسم مستعار | — |
| الحدث `sf-menu-context-change` | `sf-context-menu-change` | مدعمة كاسم مستعار | — |
| الحدث `sf-menu-context-changed` | `sf-context-menu-changed` | مدعمة كاسم مستعار | — |
| الحدث `sf-menu-context-reset` | `sf-context-menu-reset` | مدعمة كاسم مستعار | — |
| الحدث `sf-menu-context-open` | `sf-context-menu-open` | مدعمة كاسم مستعار | — |
| الحدث `sf-menu-context-opened` | `sf-context-menu-opened` | مدعمة كاسم مستعار | — |
| الحدث `sf-menu-context-close` | `sf-context-menu-close` | مدعمة كاسم مستعار | — |
| الحدث `sf-menu-context-closed` | `sf-context-menu-closed` | مدعمة كاسم مستعار | — |
| الحدث `sf-menu-context-search` | `sf-context-menu-search` | مدعمة كاسم مستعار | — |
| الحدث `sf-menu-context-tab` | `sf-context-menu-tab` | مدعمة كاسم مستعار | — |
| — | `position` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | — |
| — | `tooltip` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | — |
| — | `tabs` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |

#### `<sf-modal>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `sf-modal--position-center` | `sf-modal--positon-center` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-left` | `sf-modal--positon-left` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-right` | `sf-modal--positon-right` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-inline-start` | `sf-modal--positon-inline-start` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-inline-end` | `sf-modal--positon-inline-end` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-top` | `sf-modal--positon-top` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-bottom` | `sf-modal--positon-bottom` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-modal-closed` | `modal:after-close` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-modal-minimized` | `modal:after-hide` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-modal-opened` | `modal:after-open` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-modal-expanded` | `modal:after-show` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-modal-close` | `modal:before-close` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-modal-minimize` | `modal:before-hide` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-modal-open` | `modal:before-open` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-modal-expand` | `modal:before-show` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-modal-content-upload` | `modal:before-content-upload` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-modal-content-uploaded` | `modal:after-content-upload` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `backdrop-blur` | `blur` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `minimizable` | `hide` | مدعمة كاسم مستعار | 2026-12-01 |
| `dismissible` | `unclose` | مدعمة كاسم مستعار | 2026-12-01 |

#### `<sf-pager>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `appearance="sf-wizard"` | `appearance="steps"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |

#### `<sf-pagination>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `appearance="field"` | `appearance="(none)"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `appearance="more"` | `top` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| الحدث `sf-pagination-apply` | `sf-action-apply` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-pagination-action-change` | `sf-action-change` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-pagination-action-for-all-change` | `sf-action-for-all-change` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-pagination-count` | `sf-count-request` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-pagination-change` | `sf-page-change` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-pagination-size-change` | `sf-page-size-change` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-pagination-selection-clear` | `sf-selection-clear` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-pagination-load-more` | `sf-show-more` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| — | `bottom` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| — | `top-class` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| — | `bottom-class` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| — | `pages-label` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| — | `total-label` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| — | `selected-label` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| — | `selected-count` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| — | `page-sizes` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| — | `show-page-size` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| — | `show-actions` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| — | `actions` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| — | `action` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| — | `action-apply-text` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| — | `show-action-for-all` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| — | `action-for-all` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| — | `action-for-all-label` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| — | `actions-label` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| — | `action-choose-label` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| — | `actions-region-label` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| — | `clear-selection-label` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-size-change` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-selection-clear` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-action-change` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-action-for-all-change` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-apply` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |

#### `<sf-popover>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `surface-role` | `role` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-profile-picker>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| الحدث `sf-profile-picker-select` | `sf-profile-select` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-profile-picker-create` | `sf-profile-create` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-profile-picker-rename` | `sf-profile-rename` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-profile-picker-delete` | `sf-profile-delete` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-profile-picker-reset` | `sf-profile-reset` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-progress-bar>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `status` | `tone` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="neutral"` | `status="primary"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `text-position="top"` | `text-position="bottom"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `text-position="inline-end"` | `text-position="right"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |

#### `<sf-progress-ring>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="(no status)"` | `status="primary"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |

#### `<sf-progress-run>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `look="row"` | `look="compact"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |

#### `<sf-progress-scale>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `status` | `tone` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="neutral"` | `status="primary"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-radio>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `invalid` | `error` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-resizer>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| الحدث `sf-resizer-resize` | `sf-resize` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-segmented>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `appearance="track"` | `appearance="segmented"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `appearance="buttons"` | `appearance="default"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `height` | `spacing` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| الحدث `change` | `sf-button-group-change` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `spacing` | `tightness` | مدعمة كاسم مستعار | — |

#### `<sf-settings>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `head = search (48 / 40 / 40), close in the checks' column` | `head 45 / 41 / 37, close 8 px past the checks` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |

#### `<sf-skeleton>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `kind` | `variant` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-slider>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `dots-type="primary-container"` | `dots-type="primary-dark"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `dots-type="primary"` | `dots-type="primary-light"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="light"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="clear"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-inverse"` | `dots-type="dark"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| الحدث `change` | `sf-slide-change` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-slider-range>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `value-display` | `label="none\|text\|tooltip"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `precision` | `decimals` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| الحدث `change` | `sf-range-slider-change` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `change` | `onSliderChange` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `prefix-text` | `prefix` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| — | `text-position` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | — |

#### `<sf-sortable>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| الحدث `sf-sortable-move` | `sf-sortable-intent` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-spinner>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `kind` | `variant` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `size` | `width` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `size` | `height` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `size` | `stroke-width` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `size` | `dot-radius` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `kind="arc"` | `kind="breathing"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `kind="arc"` | `kind="comet"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `kind="arc"` | `kind="dots"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |

#### `<sf-steps>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `items.state="done"` | `items.state="completed"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `items.state="ahead"` | `items.state="default"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `items="items as JSON [{label, state}]"` | `items="label::flag\|label"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `items[i].state = "error"` | `error-step` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| الحدث `sf-steps-change` | `sf-step-change` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| — | `separator-icon` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | — |

#### `<sf-switch>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| الحدث `sf-field-reset` | `sf-field:reset` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-tabs>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `type="underline"` | `type="full"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `scheme="(none)"` | `scheme="outline"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `scheme="(none)"` | `scheme="link"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| الحدث `sf-tabs-change` | `sf-tab-change` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| — | `scheme` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | 2027-01-01 |

#### `<sf-tag>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `kind` | `type` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status` | `type` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `kind="default"` | `kind="quantity"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `height` | `spacing` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `sf-tag--appearance-outline` | `sf-tag--appearance-surface` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| `kind="checkbox"` | `kind="(none) as a toggle"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| الحدث `sf-tag-close` | `close` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-tile-metric>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-toast>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `status` | `type` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="neutral"` | `status="default"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `status="info"` | `status="primary"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `sf-toast--neutral` | `sf-toast--default` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `sf-toast--info` | `sf-toast--primary` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-tooltip>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `appearance` | `type` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-tree>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `selection="one"` | `selection="single"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `selection="many"` | `selection="multiple"` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-tree-select` | `sf-tree-selection-change` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-tree-move` | `sf-tree-records-drop` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-tree-attach` | `sf-tree-files-drop` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-tree-open` | `sf-tree-item-click` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-tree-toggle` | `sf-tree-item-toggle` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-tree-item>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `kind` | `type` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| الحدث `sf-tree-item-open` | `sf-tree-item-click` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |
| `label` | `text` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2026-12-01 |

#### `<sf-view>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| `columns[].list` | `list-roles` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| الحدث `sf-view-tree` | `sf-table-tree-intent` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-open` | `sf-data-view-open` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-deleted` | `sf-data-view-deleted` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-answer` | `sf-data-view-answer` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-state` | `sf-data-view-state` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-tree` | `sf-data-view-tree` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-files-drop` | `sf-data-view-files-drop` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-save` | `sf-data-view-saved-view-intent` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| الحدث `sf-view-save` | `sf-view-saved-view-intent` | مدعوم ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |
| الحدث `sf-view-list-open` | `sf-data-view-list-open` | مدعمة كاسم مستعار | — |

#### `<sf-view-properties>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| الحدث `sf-view-properties-delete` | `sf-property-view-delete-record` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-properties-open` | `sf-property-view-open-record` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-properties-close` | `sf-property-view-close` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-properties-open-full` | `sf-property-view-open-full` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-properties-saved` | `sf-property-view-saved` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-properties-failed` | `sf-property-view-failed` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-properties-open` | `sf-property-view-open` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-properties-delete` | `sf-property-view-delete` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-properties-created` | `sf-property-view-created` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-properties-cancel` | `sf-property-view-cancel` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-properties-state` | `sf-property-view-state` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-properties-address-copy` | `sf-property-view-address-copy` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-properties-favourite` | `sf-property-view-favourite` | مدعمة كاسم مستعار | — |
| — | `unplaced-hint-text` | متقاعد: ليس له أي تأثير، تم تسجيله في `SF.deprecations` | — |
| — | `panel-width` | اسم قديم يُقرأ لأغراض التوافق ويُسجَّل استخدامه في `SF.deprecations` | 2027-01-01 |

#### `<sf-view-table>`

| الاسم | الاسم السابق | الحالة | احذف بعد |
|:---|:---|:---|:---|
| الحدث `sf-view-table-select` | `sf-port-output` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-apply` | `sf-table-action-intent` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-save` | `sf-table-column-settings-change` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-create` | `sf-table-create-intent` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-query` | `sf-table-query-intent` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-refresh` | `sf-table-retry` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-expand` | `sf-table-tree-toggle` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-load-more` | `sf-table-tree-more` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-move` | `sf-table-rows-reorder` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-save` | `sf-table:column-settings-change` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-save` | `onColumnSettingsChange` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-search-change` | `onSearchEnd` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-template-save` | `onTemplateSave` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-filter-change` | `onFilterUpdate` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-select` | `sf-table-select` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-apply` | `sf-table-apply` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-save` | `sf-table-save` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-column-settings-reset` | `sf-table-column-settings-reset` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-create` | `sf-table-create` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-filter-change` | `sf-table-filter-change` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-query` | `sf-table-query` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-refresh` | `sf-table-refresh` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-search-change` | `sf-table-search-change` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-sort-change` | `sf-table-sort-change` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-template-delete` | `sf-table-template-delete` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-template-save` | `sf-table-template-save` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-template-select` | `sf-table-template-select` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-toolbar-action` | `sf-table-toolbar-action` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-reference-open` | `sf-table-reference-open` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-expand` | `sf-table-expand` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-load-more` | `sf-table-load-more` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-rows-drag` | `sf-table-rows-drag` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-move` | `sf-table-move` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-cell-set` | `sf-table-cell-set` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-view-change` | `sf-table-view-change` | مدعمة كاسم مستعار | — |
| الحدث `sf-view-table-window` | `sf-table-window` | مدعمة كاسم مستعار | — |

## انظر أيضًا

- [استخدام المكوّن في الصفحة](/ar/guide/smart-components/page/) يشرح كيفية الاستماع للأحداث على العنصر.
- يصف [بيانات الخادم](/ar/guide/smart-components/data/) استجابات المضيف وحالات البيانات.
- [الفحوص](/ar/guide/smart-components/quality/) يغطي التحقق من صحة الاسم.
