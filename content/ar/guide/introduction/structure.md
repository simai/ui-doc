---
title: "بنية الإطار"
description: "تعرّف على كيفية تحويل الشيفرة المصدرية للإطار إلى توزيعة يستطيع المشروع تثبيتها وتحميلها."
---

# بنية الإطار

يتكوّن الإطار من مستودعات مصدرية وتوزيعات جاهزة وإصدارات وحزم مكوّنات للمنتجات ومحمّل وتوثيق. توضّح هذه الصفحة محتويات كل جزء وعلاقته بالأجزاء الأخرى.

## المصادر والتوزيعات

يجري تطوير الإطار في مستودع المصدر. وتستخدم المشاريع توزيعات جاهزة للبناء عليها.

| المستودع | الغرض | أين تجري التعديلات؟ |
|:---|:---|:---|
| [`simai/ui-source`](https://github.com/simai/ui-source) | مصدر Core والمحمّل والأدوات والمكوّنات والمكوّنات الذكية ومنافذ المضيف والعقود والاختبارات | عدّل الإطار هنا |
| [`simai/ui-builder`](https://github.com/simai/ui-builder) | بناء توزيعات وحزم قابلة لإعادة الإنتاج من المصدر باستخدام [`sf-build`](#بناء-حزمة-باستخدام-sf-build) | عدّل أداة البناء هنا |
| [`simai/ui`](https://github.com/simai/ui) | توزيعة الإطار في `distr/` وتشمل Core والمحمّل والأدوات والمكوّنات والمكوّنات الذكية وقواعد التحميل | تتولّد من المصدر |
| [`@simai-studio/ui`](https://www.npmjs.com/package/@simai-studio/ui) (npm) | الإصدار نفسه ضمن حزمة للتوزيع عبر CDN مع Core كاملة ووحدات مصغّرة. راجع [حزمة npm](/ar/guide/connection/delivery/#حزمة-npm) | تُنشَر من `ui` |
| [`simai/ui-doc`](https://github.com/simai/ui-doc) | التوثيق العام | عدّل الوثائق هنا |

تحتوي توزيعة `ui` على كل ما تحتاج إليه الصفحة. تشمل **Core** (`distr/core`) الأنماط الأساسية ورموز التصميم والسمات والمحمّل والأساس المشترك للمكوّنات الذكية (`core/js/smart-base.js`). تستخدم كل المكوّنات الذكية في الصفحة أساسًا واحدًا. تضمّ المجلدات الأخرى الأدوات (`distr/utility`) والمكوّنات (`distr/component`) وقواعد التحميل (`distr/rule`) والمكوّنات الذكية (`distr/smart`). وتتطلّب المكوّنات الذكية وجود Core.

ابنِ `ui` من المصدر، لأن عملية البناء التالية تستبدل أي تعديلات يدوية أجريتها في التوزيعة.

يتاح كل إصدار من `ui` أيضًا في حزمة npm المسماة `@simai-studio/ui`. يُشتق رقم نسخة الحزمة من وقت إيداع الإصدار، ويحدّد الإصدار ذلك الإيداع. راجع [حزمة npm](/ar/guide/connection/delivery/#حزمة-npm).

يتولّى كل منتج صيانة مكوّناته الذكية المتخصّصة وتوزيعها. راجع [حزم مكوّنات المنتجات](#حزم-مكوّنات-المنتجات).

## الإصدار

**الإصدار** بناء من `ui` جرى فيه التحقّق من عمل Core والأدوات والمكوّنات والمكوّنات الذكية معًا. معرّفه على الصورة `ui-<revision>`، حيث تتكوّن المراجعة من أوّل ١٢ محرفًا من معرّف إيداع البناء في `ui`. يُحفظ سجلّه في `contracts/releases/ui-<revision>.lock.json`. يختلف معرّف الإصدار عن وسم Git. استخدم معرّف الإيداع الكامل من السجلّ في الروابط وعند تثبيت الإصدار في المشروع. راجع [الإصدار وسجلّه](/ar/guide/connection/delivery/#الإصدار-وسجلّه).

ثبّت الإصدار بأكمله. قد يتغيّر الفرع `main` والاسم `latest` في أي وقت. راجع [التوزيع](/ar/guide/connection/delivery/) و[تثبيت إصدار محدّد](/ar/guide/connection/versions/) و[تحديث مشروع](/ar/guide/connection/updating/#تحديث-المشروع).

## حزم مكوّنات المنتجات

**يتبع كل مكوّن المشروع الذي يتولّى صيانته.** يضمّ الإطار المكوّنات العامة، ويضمّ المستودع العام `simai/ui-pro` ‏(SIMAI Pro) المكوّنات الذكية المتقدّمة التي تشترك فيها عدّة منتجات من SIMAI، ومنها مكوّنات الإدارة والمحادثة. تصل إلى المنتجات في **حزمة منتج** جاهزة. تضمّ حزمة `pro` مكوّنات الإدارة `sf-table` و`sf-data-view` و`sf-property-view` و`sf-admin-menu`، ومكوّنات المحادثة `sf-chat-window` و`sf-thread-list` و`sf-message-log` و`sf-chat-message` و`sf-chat-composer` و`sf-chat-interlocutor`، ومكوّنات محرّر البريد `sf-mail-*`، والمكوّن `sf-content-editor`. تجد التفاصيل في مرجع المكوّنات الذكية. ويوفّر الإطار نفسه المكوّن `sf-confirm-change` لتأكيد التغييرات.

تجد مصدر الحزمة في المجلد `components` من المستودع `simai/ui-pro`. يمكنك اختيار ترخيص PolyForm Small Business 1.0.0 أو PolyForm Noncommercial 1.0.0 أو طلب ترخيص تجاري من SIMAI. وداخل Larena تخضع الحزمة لترخيص Larena. تتبع الحزمة [معيار `simai.component-package`](/ar/guide/standards/map/#حزمة-مكوّنات-simai-component-package) وتستخدم نقاط التوسعة الموثّقة فقط (راجع [المبادئ](/ar/guide/introduction/principles/)، المبدأ الثامن). يثبّت الإصدار 1.1.1 من المعيار مخطط ملف التعريف 2.5.0، وكان الإصدار الأسبق 1.0.0 يثبّت المخطط 2.2.0. المتطلبات نفسها في الحالتين.

كان اسم الحزمة سابقًا `larena`. وحتى 1 يناير 2027، يقبل المحمّل `SF_BOOT_CONFIG.packages.larena` تصريحًا عن `pro` بالمسار الأساسي والقواعد نفسها، ويسجّل كل تصريح في `SF.deprecations`. تتاح البُنى نفسها بالاسم القديم في إصدارات `larena-<12>` من `simai/larena-ui`.

تتكوّن حزمة المنتج كما يلي:

- **موضع المصدر.** يمكن وضع الحزمة في جذر مستودع واجهة المنتج أو في مجلد فرعي منه. يتبع تنظيمها بنية مصدر الإطار. لكل مكوّن مجلد `src/smart/<folder>/` خاص به يحتوي على نقطة الدخول `index.js` وقاعدة التحميل `rule.js` وملف التعريف `smart.manifest.json` والقوالب والأنماط. راجع [مجلد المكوّن](/ar/guide/smart-components/folder/#دليل-المكوّنات). توضع الاختبارات في `tests/`. وتأخذ أداة البناء من مجلد الحزمة `src/` و`tests/` و`docs/` فقط. هكذا تبدو حزمة كاملة بمكوّن واحد:

  ```text
  acme-ui/
    framework.lock.json              مراجعة الإطار التي تستخدمها الحزمة
    sf-build.config.json             إعدادات البناء
    src/smart/acme-counter/
      index.js                       فئة المكوّن
      rule.js                        قاعدة التحميل
      smart.manifest.json            ملف التعريف
      js/templates/default.js        القالب المدمج
      js/templates/default.css       أنماط القالب
    tests/acme-counter.test.mjs      اختبارات الحزمة
  ```

  يسرد [دليل مجلد المكوّن](/ar/guide/smart-components/folder/#دليل-المكوّنات) ملفات كل مجلد. ولمتطلبات ملف التعريف راجع [مجلد المكوّن وملف تعريفه](/ar/guide/smart-components/folder/).
- **الاستيراد والأنماط.** استخدم مسارات نسبية عند استيراد وحدات الإطار كما تفعل المكوّنات المدمجة. الفئة الأساسية هي التصدير الافتراضي للوحدة `smart-base`. استخدم الاستيراد المسمّى للتصديرات الأخرى:

  ```js
  import SfBaseElement from '../../core/js/smart-base';
  import {pageText} from '../../core/js/page-language';
  import {html} from 'lit';
  ```

  قد يكتمل البناء عند استخدام استيراد مسمّى مثل `import {SfBaseElement} from '../../core/js/smart-base'`، لكن الفئة ستبقى غير معرّفة ولن يُسجّل العنصر. تجمع أداة البناء مصدر الحزمة ومصدر الإطار في شجرة واحدة لتعمل المسارات النسبية. يحصل المكوّن وقت التشغيل على `lit` وتوجيهاته و`smart-base` و`page-language` و`position` و`control-spacing` من [الأساس المشترك للمكوّنات الذكية](/ar/guide/connection/loader/#الأساس-المشترك-للمكوّنات-الذكية). وتضمّن أداة البناء الاستيرادات الأخرى في ملف المكوّن.

  ضع أنماط المكوّن بجوار القالب في `js/templates/default.css`، واستوردها من القالب باستخدام `import './default.css'`، وصرّح بـ `css: true` في قاعدة التحميل. تكتب الأداة الأنماط في `<folder>/css/<folder>.css`. استخدم [طبقات التتالي](/ar/guide/colour/cascade-layers/) في الإطار: ضع المظهر في `@layer sf.components` والحالات في `@layer sf.states`.
- **مراجعة الإطار.** يثبّت ملف `framework.lock.json` في جذر الحزمة المراجعة الدقيقة لمصدر الإطار التي توفّر الفئة الأساسية والوحدات المساعدة وعارضات الحقول. يمكن للحزمة إضافة ملفات إلى جوار ملفات الإطار، ولا يمكنها استبدالها.

  ```json
  {
    "schema": "simai.framework.product-package-source-lock.v1",
    "package": "shop",
    "source": {
      "repository": "simai/ui-source",
      "revision": "a3c7589a8d328ec67a2e7293aa83067c07e32c4a"
    }
  }
  ```

  استخدم قيمة `schema` المبينة أعلاه حرفيًا. اضبط `source.repository` على `simai/ui-source`، واضبط `source.revision` على معرّف الإيداع الكامل للمصدر الذي بُني منه إصدار الإطار. تجد المعرّف في `build_inputs.source.commit` في [سجلّ الإصدار](/ar/guide/connection/delivery/#الإصدار-وسجلّه). يستخدم المثال مراجعة المصدر للإصدار `ui-da57c86bfa12`. وإذا أدرجت الحقل الاختياري `package` فيجب أن يطابق اسم الحزمة في البناء. لا تقرأ الأداة حقولًا أخرى.
- **قاعدة المكوّن.** عرّف قاعدة واحدة فقط باسم `cl-<folder>` في `src/smart/<folder>/rule.js`. استخدم بيانات عادية من دون تعبيرات نمطية أو دوال أو حقل `package`:

  ```js
  SF.RuleLoader['cl-catalog'] = {
    tags: ['shop-catalog'],
    type: 'smart',
    mode: 'smart',
    js: true,
    css: true,
    relation: [{name: 'cl-icons'}, {name: 'cl-pagination'}],
  };
  ```

  اسرد في `relation` قواعد كل عناصر الإطار التي يعرضها المكوّن. أدرج المكوّنات الذكية (`cl-icons` من أجل `<sf-icon>`) وكذلك المكوّنات التي يستخدم القالب أصنافها (`buttons` من أجل `sf-button` و`icons` لأصناف `sf-icon`). خذ قيمة `name` لكل قاعدة من ملف `distr/rule/rule.json` في الإصدار. إذا أغفلت تبعية فلن تُحمَّل أنماط ذلك المكوّن إلا إذا طلبها عنصر آخر في الصفحة. ولذلك قد تظهر أزرار الحزمة بلا أنماط في صفحة فارغة.

  ينبّه كل من `sf-build package` و`sf-build verify package` إلى التبعيات المفقودة ويذكر القواعد الواجب إضافتها. يشمل الفحص وسوم القوالب والعناصر المنشأة باستخدام `createElement` أو `SF.create` والتصريحات مثل `component: {type: …}`. ولا يظهر تنبيه للعناصر المحمّلة صراحةً باستخدام `SF.Loader.ensureSmartElementLoaded`. يمكن متابعة البناء عند ظهور هذه التنبيهات.

  تدمج أداة البناء القواعد الفردية في [ملف قواعد واحد للحزمة](/ar/guide/connection/loader/#حزم-المكوّنات).
- **أسماء العناصر.** ابدأ أسماء الوسوم الجديدة ببادئة مالك الحزمة كما في `shop-catalog`. يتعرّف المحمّل على أي وسم مسجّل في قاعدة للحزمة. وقواعد الحزم وحدها يمكنها تخصيص وسوم خارج نطاق الأسماء `sf-`. تحتفظ المكوّنات المنقولة من الإطار إلى حزمة بأسمائها الأصلية وفق [معيار حزم المكوّنات](/ar/guide/standards/map/#حزمة-مكوّنات-simai-component-package). من أمثلتها في `pro` المكوّنات `sf-table` و`sf-data-view` و`sf-property-view` و`sf-admin-menu`. سمّ المجلد باسم الوسم كاملًا مع بادئة المالك (مثل `acme-counter`). بذلك يختلف اسم القاعدة الناتج (`cl-acme-counter`) عن قواعد الإطار.
- **الاختبارات.** يشغّل مالك الحزمة اختباراتها وفحوص المتصفّح باستخدام المراجعة المثبّتة والحزمة المبنية قبل استخدامها. لا يشغّل `sf-build` هذه الاختبارات. احتفظ بمساحة عمل البناء باستخدام `--workspace` و`--keep-workspace` (راجع [بناء حزمة باستخدام sf-build](#بناء-حزمة-باستخدام-sf-build)). يحتوي مجلد `wave-1/overlay` فيها على مصدر الإطار مع مجلدات الحزمة `src/` و`tests/` و`docs/`. تستخدم الاختبارات المسارات نفسها التي تستخدمها اختبارات الإطار. اكتب ملفات `tests/*.test.mjs` لمشغّل الاختبارات المدمج في Node.js. يشترك الاختباران في `tests/`، فحدّد اختبارات الحزمة بالبادئة، مثل `node --test tests/acme-*.test.mjs`. شغّل `node scripts/sf-contract.mjs build` في المجلد نفسه للتحقّق من مطابقة ملفات التعريف للمخطط. يعني رمز الخروج 0 نجاح الفحص. تكون التبعيات اللازمة لهذه الأوامر مثبّتة بالفعل بعد البناء. يتحقّق الاختبار الأدنى للحزمة من ملف تعريفها:

  ```js
  // tests/acme-counter.test.mjs
  import test from 'node:test';
  import assert from 'node:assert/strict';
  import {readFileSync} from 'node:fs';

  test('يصرّح acme-counter بوسمه', () => {
    const manifest = JSON.parse(readFileSync('src/smart/acme-counter/smart.manifest.json', 'utf8'));
    assert.equal(manifest.custom_element, 'acme-counter');
  });
  ```

- **البناء.** تضع [أداة sf-build](#بناء-حزمة-باستخدام-sf-build) في `ui-builder` الحزمة فوق مصدر الإطار المثبّت ثم تبنيها مرتين. يجب أن تتطابق النتيجتان بايتًا ببايت. يحتوي مجلد `smart/` الناتج على `rule.js` ومجلد لكل مكوّن يضمّ `<folder>/js/<folder>.js`، ومعه `<folder>/css/<folder>.css` إذا كانت للمكوّن أنماط. يستخدم المحمّل افتراضيًا الملفين المصغّرين `.min.js` و`.min.css`. عدّل المصدر ثم أعد توليد الناتج.
- **التوزيع.** يوزّع المنتج مجلد `smart/` المبني مع إصدار الإطار الذي استُخدم لبنائه. توزّع النواتج خارج Git من دون مستودع بناء منفصل. للحصول على `pro`، استخدم توزيعة Larena أو [إصدار حزمة جاهزًا](#حزمة-pro-الجاهزة) من مستودع المصدر `simai/ui-pro`. يحدّد إيصال البناء إصدار الإطار المطلوب. صرّح بالحزمة في الصفحة باستخدام `SF_BOOT_CONFIG.packages.<name> = {base: '<path>/smart'}`. يجلب المحمّل [ملف القواعد](/ar/guide/connection/loader/#حزم-المكوّنات) من `<base>/rule.js`. عند النشر ضع `smart/` في مسار يتضمّن قيمة `package_source.revision` من الإيصال، واكتب هذا المسار في إعدادات الصفحة أو في القالب الذي يولّد `SF_BOOT_CONFIG`. بذلك يتوافق المسار الأساسي مع الإيصال.
- **إيصال الحزمة.** يرافق كل بناء إيصال تستخدمه المشاريع لتثبيت الحزمة، كما سيأتي.
- **الترخيص.** تخضع مكوّنات الحزمة لترخيص المنتج. ويخضع الإطار (`ui`) لترخيص Apache 2.0. راجع [المبادئ](/ar/guide/introduction/principles/).

يحدّد **إيصال الحزمة**، `package-receipt.json`، صيغة الإيصال `simai.framework.product-package-receipt` في الحقل `schema_id` ويخزّن رقم الإصدار الرئيسي في `schema_version`. وهو يسجّل المدخلات والأدوات ونواتج البناء.

| الحقل | المحتوى |
|:---|:---|
| `package` | اسم الحزمة |
| `loader` | إعداد الصفحة: `SF_BOOT_CONFIG.packages.<name>.base` ومجلد `smart` وملف القواعد `smart/rule.js` |
| `package_source` | المستودع والمراجعة ومسار مجلد الحزمة وشجرة Git الخاصة بذلك المجلد |
| `licence` | كائن `{ref}` مشتق من `package.json` في مجلد الحزمة عند مراجعة البناء. يتضمّن الحقل `license` معرّف SPDX أو معرّف `LicenseRef-…` أو تعبير SPDX. في حزمة `pro` تكون قيمة الكائن `{"ref": "PolyForm-Small-Business-1.0.0 OR PolyForm-Noncommercial-1.0.0 OR LicenseRef-SIMAI-Commercial"}`. لا يُولَّد الإيصال في حال غياب `package.json` أو `license` أو وجود القيمة `UNLICENSED`. |
| `framework` | مراجعة مصدر الإطار وإصداره الموافق `ui-<revision>`، أو `null` إذا لم يوجد مثل هذا الإصدار |
| `builder` | مراجعة أداة البناء وما إذا كانت شجرة العمل خالية من التعديلات |
| `node` | نسخة Node.js المستخدمة للبناء |
| `output` | عدد الملفات وبصمة قائمة الملفات (`manifest_sha256`) واسم الأرشيف وبصمته (`archive_sha256`) للملف `package-<name>.tar` |
| `required_files` | بصمة SHA-256 وحجم كل ملف مطلوب: ملف القواعد والبرنامج النصي لكل مكوّن وأي ملف أنماط تصرّح به قاعدته |
| `inventory` | عدد المكوّنات والقواعد، ولكل وسم قاعدته ومجلده وتوافر JS وCSS وتبعياته |
| `package_reference` | مقارنة بمرجع الحزمة في إصدار الإطار: `{path, release, status}`. الحالات المحتملة `agrees` و`absent` و`no-release` و`not-checked`. إذا لم يتضمّن الإصدار مرجعًا لحزمة جديدة فعادةً ما تظهر `absent` مع تنبيه. |
| `files` | بصمة SHA-256 والحجم لكل ملف في الحزمة |
| `claims` | `production_ready: false`. لا يشهد الإيصال بالجاهزية للاستخدام في الإنتاج. |

يبني الأمر [`sf-build package`](#بناء-حزمة-باستخدام-sf-build) الحزمة مرتين ويصدر الإيصال. يشمل الناتج `smart/` و`package-receipt.json` وأرشيف `package-<name>.tar` يمكن إعادة إنتاجه بصورة مطابقة.

عند استخدام الإيصال، راعِ ما يلي:

- لا يصدر الإيصال إلا بعد التحقّق من البناءين وتطابقهما بايتًا ببايت.
- مع `--ui`، تتحقّق الأداة كذلك من وجود قاعدة لكل تبعية في الحزمة أو الإصدار، ومن عدم تعارض وسوم الحزمة والإطار، ومن مطابقة مرجع الإصدار، إن وُجد في `distr/core/contracts/packages/<name>.package.json`، لقواعد الحزمة. ويصدر تنبيه إذا غاب المرجع.
- [ثبّت إصدار الإطار والحزمة معًا](/ar/guide/connection/versions/). احفظ `package` و`package_source.revision` و`framework.release` و`output.manifest_sha256` (أو `output.archive_sha256`) والبصمات من `required_files`. قارن بها الملفات التي يقدّمها مشروعك.
- للتحديث ابدأ بإصدار منشور للإطار، وثبّت مراجعة مصدره في ملف `framework.lock.json` الخاص بالحزمة، ثم شغّل اختبارات الحزمة وأعد بناءها واحصل على إيصال جديد.

تظلّ منافذ المضيف واختباراتها وعارضات الحقول وأجزاء محرّر التركيب ضمن الإطار. تصل مكوّنات المنتج إلى بيانات التطبيق عبر [منفذ عام في الإطار](/ar/guide/smart-components/data/#منفذ). وينفّذ التطبيق المضيف ويتحقّق من مطابقته لـ[عقد المنفذ واختباراته](/ar/guide/standards/ports/).

### بناء حزمة باستخدام `sf-build`

تبني أداة **`sf-build`** الإطار وحزم المكوّنات. يوفّر مستودع `ui-builder` واجهة سطر أوامر (`bin/sf-build.js`) وواجهة Node.js برمجية (`libs/api.js`). تحلّل واجهة سطر الأوامر الوسائط ثم تستدعي الواجهة البرمجية، لذلك تعطي الواجهتان النتيجة نفسها.

**الوصول.** يتاح مستودعا `ui-builder` و`ui-source` وتوزيعة `ui` بترخيص Apache 2.0. يتطلّب بناء الحزمة نسختي عمل من المستودعين (انظر المتطلبات أدناه). تتوافر المراجعات العامة للمصدر في `simai/ui-source` بدءًا من الإصدار `ui-82fc0ba882ba`. للبناء على إصدار أسبق، يلزم الوصول إلى الأرشيف الخاص بتاريخ المصدر عن طريق فريق الإطار.

يتحقّق `sf-build` من بنية الحزمة وقواعدها وقابلية إعادة إنتاج البناء والإيصال. ويجب على اختبارات الحزمة التحقّق من مطابقة ملفات تعريف المكوّنات للمخطط 2.5.0، امتثالًا للمتطلّب `manifest-conforms` في [معيار حزم المكوّنات](/ar/guide/standards/map/#حزمة-مكوّنات-simai-component-package).

**الأوامر**

| الأمر | الإجراء | الناتج في `--out` |
|:---|:---|:---|
| `sf-build package` | ينفّذ بناءين بالمراجعة المثبّتة في `framework.lock.json`، ثم يقارنهما ويصدر الإيصال | `smart/…` و`package-receipt.json` و`package-<name>.tar` |
| `sf-build framework` | يبني Core والمكوّنات والأدوات والمكوّنات الذكية مرتين من نسخة العمل `ui-source` ويقارن النتيجتين | `core/` و`component/` و`utility/` و`smart/` و`build-report.json` |
| `sf-build verify package` و`sf-build verify framework` | ينفّذ بناءين ويقارن نتيجتيهما | لا شيء. استخدم `--workspace` للاحتفاظ بالبناءين. |
| `sf-build receipt --report <report.json>` | يصدر إيصالًا من تقرير بناء حزمة جرى التحقّق منه | عند تمرير `--out`، يعطي ناتج `sf-build package` نفسه |

شغّل `sf-build --help` لعرض كل الخيارات، ومنها `--config` و`--name` و`--package-root` و`--package-revision` و`--package-repository` و`--ui-source` و`--ui` و`--out` و`--replace-out` و`--workspace` و`--keep-workspace` و`--json`.

**ملف الإعداد: `sf-build.config.json`**

ضع `sf-build.config.json` بجانب مجلد الحزمة أو في جذر المستودع. يستخدم صيغة `simai.sf-build.config`، ومخططها `schemas/sf-build.config.v1.schema.json` في `ui-builder`. يبني المثال التالي حزمة `acme` من `resources/ui`:

```json
{
  "schema": "simai.sf-build.config.v1",
  "package": { "name": "acme", "kind": "components", "path": "resources/ui" },
  "framework": { "source": "../ui-source" },
  "out": "public/vendor/acme-ui"
}
```

| الحقل | مطلوب؟ | الغرض |
|:---|:---|:---|
| `schema` | نعم | اسم الصيغة `simai.sf-build.config` مع إصدارها كما سبق. راجع [الأسماء والإصدارات](/ar/guide/standards/map/#الأسماء-والإصدارات). |
| `package.name` | نعم | المفتاح في `SF_BOOT_CONFIG.packages` والاسم الذي يسجّله ملف القواعد. ابدأ بحرف لاتيني صغير واستخدم أحرف ASCII الصغيرة والأرقام والشرطات. |
| `package.kind` | نعم | نوع الحزمة. لحزمة مكوّنات استخدم `components`. |
| `package.path` | لا | المجلد الذي يضمّ `framework.lock.json` و`src/smart/<folder>/`. الافتراضي هو مجلد ملف الإعداد. |
| `package.revision` | لا | إيداع مستودع الحزمة المراد بناؤه، والقيمة الافتراضية `HEAD`. تقرأ الأداة الملفات المحفوظة في إيداعات Git فقط. |
| `package.repository` | لا | معرّف المستودع في الإيصال، مثل `simai/acme`. الافتراضي هو مستودع GitHub المشار إليه بالعنوان البعيد `origin`. |
| `framework.source` | لا | نسخة عمل من `ui-source` تتضمّن المراجعة المثبّتة في `framework.lock.json` الخاص بالحزمة. |
| `framework.ui` | لا | نسخة عمل من `ui`. تعثر الأداة على الإصدار الموافق لمراجعة المصدر المثبّتة وتقارن الحزمة به. استخدم نسخة تحتوي على [سجلّ الإصدار](/ar/guide/connection/delivery/#الإصدار-وسجلّه)، مثل الفرع `main` الحالي. |
| `out` | لا | مجلد الناتج. |
| `workspace` | لا | مجلد جديد لكل تشغيل، خارج `ui-builder` ومستودع الحزمة و`ui-source`. افتراضيًا تستخدم الأداة مجلدًا مؤقّتًا. |

قواعد الإعداد:

- يرفض المخطط الحقول غير المعروفة.
- تُحسب المسارات النسبية انطلاقًا من المجلد الذي يتضمّن ملف الإعداد.
- تتقدّم وسائط سطر الأوامر والواجهة البرمجية على متغيّرات البيئة (`SF_BUILD_UI_SOURCE` و`SF_BUILD_UI`)، وتتقدّم متغيّرات البيئة على إعدادات الملف. يمكن لخادم البناء تحديد نسخ العمل التي يستخدمها من دون تعديل الملف.
- في غياب `--config`، يستخدم الأمران `package` و`verify package` ملف `sf-build.config.json` في المجلد الحالي إن وُجد.

**مجلد الناتج: `--out`**

يحدّد الخيار `--out` (أو حقل الإعداد `out`) مجلد الناتج. وعند بناء حزمة يحتوي المجلد على:

- `smart/`: ملفات المكوّنات مثل `smart/<folder>/js/<folder>.js` و`smart/<folder>/css/<folder>.css` بالإضافة إلى ملف القواعد `smart/rule.js`. اضبط [`SF_BOOT_CONFIG.packages.<name>.base`](/ar/guide/connection/loader/#حزم-المكوّنات) على مسار هذا المجلد.
- `package-receipt.json`: [إيصال الحزمة](#حزم-مكوّنات-المنتجات).
- `package-<name>.tar`: أرشيف للبناء نفسه يمكن إعادة إنتاجه بصورة مطابقة.

قواعد مجلد الناتج:

- تُعِدّ الأداة الناتج في مجلد مؤقّت مجاور، وتتحقّق من ملفاته بالمقارنة مع الإيصال قبل نقله إلى `--out`.
- لاستبدال مجلد `--out` غير فارغ يلزم تمرير `--replace-out` ووجود ملف أنشأته `sf-build` (`package-receipt.json` أو `build-report.json`). تحافظ الأداة على المجلدات التي لم تُنشئها.
- لا يجوز أن يحتوي مجلد الناتج على أداة البناء أو مجلد الحزمة أو نسخة العمل `ui-source`. ولا يجوز وضعه داخل مساحة عمل البناء.
- يجب أن يكون مجلد `--workspace` جديدًا وخارج `ui-builder` ومستودع الحزمة بأكمله و`ui-source`. إذا اخترت مسارًا داخل مستودع الحزمة، مثل مجلد `build/` بجوار المصدر، تحصل على رمز الخروج `2` (`USAGE`) والرسالة `workspace root must be outside the builder, the package repository and ui-source`.
- يتطلّب `sf-build package` تمرير `--out` أو `--workspace`. إذا لم تمرّر `--out` بقي البناء والإيصال في مساحة العمل.
- بعد نجاح التشغيل مع `--out` تحذف الأداة مساحة العمل المؤقّتة. وإذا فشل، تحتفظ بها لتشخيص المشكلة.

**الناتج بصيغة JSON**

عند تمرير `--json` تكتب واجهة سطر الأوامر مستند JSON واحدًا من النوع `simai.sf-build.result` في المخرج القياسي، وتعيد واجهة Node.js الكائن نفسه. من دون `--json` تُكتب معلومات التقدّم في مخرج الأخطاء القياسي ويظهر ملخّص قصير في النهاية.

| الحقل | ماذا يعني للجهة المستدعية؟ |
|:---|:---|
| `status` | `PASS` أو `FAIL`. استخدمه لتحديد نجاح العملية. |
| `exit_code` | رمز الخروج (انظر أدناه). |
| `error` | `null` عند النجاح، وإلا فيحتوي `{code, message}` يصف الإخفاق. |
| `out.runtime` | مسار `<out>/smart`. قدّمه بوصفه `SF_BOOT_CONFIG.packages.<name>.base`. |
| `out.receipt` | مسار `<out>/package-receipt.json` الذي يثبّته المنتج. |
| `out.archive` | مسار `package-<name>.tar`. |
| `output.manifest_sha256` و`output.archive_sha256` | بصمتا قائمة الملفات والأرشيف كما في الإيصال. |
| `framework.release` | إصدار الإطار المبني من المراجعة المثبّتة، أو `null` إذا تعذّر تحديده. |
| `package_reference` | نتيجة المقارنة مع [مرجع الحزمة](/ar/guide/connection/loader/#حزم-المكوّنات) في إصدار الإطار. |
| `warnings` | تنبيهات لا تمنع اكتمال البناء. |

**رموز الخروج**

| الرمز | النتيجة | `error.code` |
|:---|:---|:---|
| `0` | تطابق البناءان، وأصدرت الأداة الإيصال وكتبت الناتج. | — |
| `1` | فشل البناء أو اختلفت نتيجتا البناءين. | `BUILD_FAILED` و`NOT_REPRODUCIBLE` و`OUTPUT_MISMATCH` |
| `2` | خلل في الوسائط أو الإعداد أو مجلد الناتج. | `USAGE` و`CONFIG_INVALID` و`KIND_NOT_SUPPORTED` و`OUT_CONFLICT` و`WORKSPACE_CONFLICT` |
| `3` | رُفض إصدار الإيصال لاختلاف الحزمة عن إصدار الإطار. | `RECEIPT_REFUSED` |
| `4` | بيئة غير مدعومة. | `UNSUPPORTED_NODE` و`TOOL_MISSING` و`BUILDER_NOT_A_CHECKOUT` |

**واجهة Node.js البرمجية**

تصدّر الوحدة `<ui-builder>/libs/api.js` الدوال `buildPackage` و`verifyPackage` و`buildFramework` و`verifyFramework` و`writeReceipt` و`loadConfig` و`validateConfig` و`EXIT_CODES` و`RESULT_SCHEMA` و`SfBuildError`. تستخدم خيارات سطر الأوامر في الواجهة البرمجية صيغة camelCase: `packageRoot` و`packageRevision` و`packageRepository` و`uiSource` و`ui` و`out` و`replaceOut` و`workspace` و`keepWorkspace`. ومن الخيارات الإضافية `config` و`cwd` (قاعدة المسارات النسبية) و`env` و`onProgress(message)`. يبني المثال التالي حزمة من برنامج بناء المنتج في Node.js (`build-ui.mjs`، وهو وحدة ES):

```js
import sfBuild from '/path/to/ui-builder/libs/api.js';

const result = await sfBuild.buildPackage({
  config: 'sf-build.config.json',
  out: 'public/vendor/acme-ui',
  replaceOut: true,
  onProgress: (message) => console.error(message),
});

if (result.status !== 'PASS') {
  throw new Error(`${result.error.code}: ${result.error.message}`);
}
```

عند الإخفاق المتوقّع، مثل خطأ البناء أو رفض الإيصال أو وسيط غير صالح، تعيد الدالة كائنًا يتضمّن `status: "FAIL"` بدلًا من إطلاق استثناء. تحقّق من `status` في برنامج الاستدعاء.

**استدعاء sf-build من عملية بناء المنتج**

استخدم أيًّا من الواجهتين:

- في برنامج البناء شغّل `node <ui-builder>/bin/sf-build.js package --replace-out --json` من مجلد `sf-build.config.json`، واقرأ نتيجة JSON من المخرج القياسي.
- في Node.js استدعِ `buildPackage` كما في المثال السابق.

عند النجاح قدّم `out.runtime` بوصفه `SF_BOOT_CONFIG.packages.<name>.base` إلى جانب إصدار الإطار المحدّد في الإيصال. ثبّت `out.receipt` مع ذلك الإصدار. راجع [تثبيت إصدار محدّد](/ar/guide/connection/versions/).

**متطلبات البناء**

- شغّل `sf-build` من نسخة Git لمستودع `ui-builder` بعد تثبيت التبعيات بواسطة `yarn install --frozen-lockfile`. تسجّل الأداة إيداعها في كل تقرير. وتفشل النسخة التي لا تحتوي على `.git` بالخطأ `BUILDER_NOT_A_CHECKOUT`.
- ثبّت مراجعة الأداة. يحدّد سجلّ إصدار الإطار مراجعة أداة البناء في `build_inputs.builder.commit`. استخدم ذلك الإيداع أو إيداعًا أحدث لبناء حزم ذلك الإصدار. ويسجّل إيصال الحزمة الإيداع في `builder`. راجع [الإصدار وسجلّه](/ar/guide/connection/delivery/#الإصدار-وسجلّه).
- ثبّت Node.js 20.19.0 أو أحدث و`git`.
- يحتاج الأمران `package` و`receipt` إلى `python3` لكتابة الإيصال.
- وفّر نسخة عمل من `ui-source` فيها المراجعة المثبّتة في `framework.lock.json` الخاص بالحزمة. اضبط `--ui-source` أو `SF_BUILD_UI_SOURCE` أو `framework.source`.
- يُعاد تثبيت تبعيات الأداة المثبّتة الإصدار في كل من البناءين. وفّر ذاكرة تخزين Yarn المؤقّتة أو اتصالًا بالشبكة.

#### حزم السمات

إلى جانب حزم المكوّنات، تبني `sf-build` حزم السمات. وتستخدم حسابات الإطار نفسها لتوليد ألوان الموقع أو المنتج. تضمّ حزمة السمة ملفين:

- يثبّت `framework.lock.json` مراجعة `ui-source` التي توفّر قواعد السمة، كما في حزم المكوّنات.
- يصرّح `theme.json` بـ `{"schema": "simai.framework.theme-source", "schema_version": 1}` وبأحد الخيارين: `color` (بصيغة `#rgb` أو `#rrggbb`) أو الحقلين `hue` و`chroma` معًا. ومن الحقول الاختيارية `selector` (افتراضيًا `:root`) و`palettes`. استخدم `palettes` لتوفير قيم `{hue, chroma}` مخصّصة لـ `primary` أو `secondary` أو `tertiary` أو `neutral` أو `error` أو `warning` أو `success` أو `info`.

```json
{"schema": "simai.framework.theme-source", "schema_version": 1, "color": "#2e7d32", "selector": ":root"}
```

تستخدم الأداة `src/core/js/theme-palette.js` من المراجعة المثبّتة، وهي طريقة الحساب المستخدمة في [حقل لون الهوية](/ar/smart/forms/color/#تعيين-السمة-برمجيًا). تُجري الحساب مرتين وتقارن النتيجتين بايتًا ببايت. يحتوي مجلد `--out` على:

| الملف | المحتوى |
|:---|:---|
| `theme/theme.css` | قاعدة واحدة تعرّف متغيّرات السمة تحت `selector` |
| `theme/theme.json` | السمة الكاملة، بما فيها كل لوحة ألوان وتدرّجاتها |
| `theme-receipt.json` | إيصال `simai.framework.theme-receipt` يحدّد مدخلات البناء وبصمات الملفات |

```bash
node <ui-builder>/bin/sf-build.js package --kind theme \
  --package-root brand-theme --package-revision <commit> \
  --ui-source <ui-source> --out build/brand-theme --json
```

اختر نوع الحزمة باستخدام `--kind theme` أو `package.kind: "theme"` في `sf-build.config.json`. حمّل `theme/theme.css` بعد `core.css`.

#### حزمة `pro` الجاهزة

يُتاح كل بناء من `pro` في [إصدارات simai/ui-pro](https://github.com/simai/ui-pro/releases). يبدأ اسم الإصدار بـ `pro-` تليها أول ١٢ خانة من إيداع الحزمة. يتضمّن الإصدار أرشيف `package-pro.tar` وبصمة SHA-256 الخاصة به في `package-pro.tar.sha256` وملف `package-receipt.json` الذي يحدّد إصدار الإطار المتوافق. اختر الحزمة التي تطابق قيمة `framework.release` في إيصالها إصدار مشروعك. نزّلها كما يلي:

```bash
commit=cfaab360bb397013e3eadec139b60b9d9b9f14e4
tag="pro-${commit:0:12}"
gh release download "$tag" --repo simai/ui-pro \
  --pattern 'package-pro.tar*' --pattern package-receipt.json
shasum -a 256 -c package-pro.tar.sha256
mkdir -p "public/assets/pro/$commit"
tar -xf package-pro.tar -C "public/assets/pro/$commit"
```

في غياب `gh` يمكنك تنزيل الملفات نفسها من `https://github.com/simai/ui-pro/releases/download/<release>/<file>`. تحقّق من البصمة قبل فكّ الأرشيف. يتضمّن الأرشيف مجلد `smart/`؛ صرّح بعنوانه باستخدام `SF_BOOT_CONFIG.packages.pro = {base: '/assets/pro/<package-commit>/smart'}`. إذا اختلفت البصمة، توقّف قبل فكّ الأرشيف.

يمكن إعادة إنتاج البناء باستخدام `sf-build package` في الظروف نفسها. يجب أن يطابق الأرشيف الملف المنشور بايتًا ببايت وأن تتطابق بصمتا SHA-256. تحتاج إلى مراجعات محدّدة من ثلاثة مستودعات عامة: `simai/ui-builder` (انظر [README](https://github.com/simai/ui-builder#using-sf-build-in-a-product) للإعداد والاستخدام) و`simai/ui-source` بالمراجعة الواردة في ملف `components/framework.lock.json` للحزمة (`a3c7589a8d328ec67a2e7293aa83067c07e32c4a` لهذا الإصدار) و`simai/ui-pro` لمصدر الحزمة. يعيد المثال إنتاج الإصدار `ui-da57c86bfa12`. استبدل `<ui-builder>` و`<ui-source>` و`<ui>` بمسارات نسخ العمل. تستخدم نسخة `<ui>` الفرع `main` الحالي.

1. **ابنِ الحزمة.** استخدم مجلد `components` في `simai/ui-pro`. يحدّد حقل `package_source.revision` في الإيصال آخر إيداع غيّر ذلك المجلد لهذا البناء. راجع [الإصدار وسجلّه](/ar/guide/connection/delivery/#الإصدار-وسجلّه).

   انتقل إلى إيداع أداة البناء المذكور في إيصال الحزمة. قد يكون أحدث من إيداع الأداة المستخدم لبناء إصدار الإطار. لهذه الحزمة شغّل `git -C <ui-builder> checkout 58fc73027f3b40a9f6fcc82f67e89542e4f1fb05`.

   ```bash
   git clone https://github.com/simai/ui-pro.git
   git -C ui-pro checkout cfaab360bb397013e3eadec139b60b9d9b9f14e4
   node <ui-builder>/bin/sf-build.js package --name pro \
     --package-root ui-pro/components \
     --package-revision cfaab360bb397013e3eadec139b60b9d9b9f14e4 \
     --package-repository simai/ui-pro \
     --ui-source <ui-source> --ui <ui> --out build/pro --json
   ```

2. **تحقّق من الإيصال.** ينبغي أن يعيد الأمر رمز الخروج `0` والقيمة `status: "PASS"`. في `build/pro/package-receipt.json` تحقّق من أن `framework.release` يساوي `ui-da57c86bfa12`، وأن `package_source.revision` يطابق إيداع الخطوة الأولى، وأن `package_reference.status` يساوي `agrees`.
3. **حمّل الحزمة.** ضع `build/pro/smart` تحت مسار عام يتضمّن إيداع الحزمة، مثل `public/assets/pro/cfaab360bb397013e3eadec139b60b9d9b9f14e4/smart/`. صرّح بالمسار قبل تحميل `core.js`:

   ```js
   window.SF_BOOT_CONFIG = {
     packages: {pro: {base: '/assets/pro/cfaab360bb397013e3eadec139b60b9d9b9f14e4/smart'}},
   };
   ```

   انسخ `output.manifest_sha256` من إيصال هذا البناء إلى ملف تثبيت الإصدارات في مشروعك. راجع [الإصدارات](/ar/guide/connection/versions/).

## المحمّل

**المحمّل** وحدة من Core مضمّنة في `core.js`. بعد تهيئته يتاح عبر `SF.Loader`. ويتولّى ما يلي:

- اكتشاف أصناف الأدوات والمكوّنات ووسوم المكوّنات الذكية باستخدام قواعد التحميل في التوزيعة.
- تحميل الوحدات اللازمة، بنسخها المصغّرة افتراضيًا. يحمّل الصنف `sf-button` مكوّن الزر، بينما يحمّل الوسم `<sf-button>` الزر الذكي وتبعياته والأساس المشترك للمكوّنات الذكية.
- مراقبة الصفحة لاكتشاف عناصر جديدة، بما فيها المضافة بعد استجابة الخادم، وتحميل وحداتها.

اضبط `window.sfPath` على مجلد `distr/` من التوزيعة قبل تحميل `core.js`. في حال إغفاله يستنتج المحمّل المسار من عنوان برنامج Core النصي. ويحمّل المكوّنات الذكية من `<sfPath>/smart/`. استخدم `window.SF_BOOT_CONFIG` لضبط التحميل والتصريح عن [حزم مكوّنات المنتجات](#حزم-مكوّنات-المنتجات). راجع [الإعدادات العامة](/ar/guide/connection/project-setup/#الإعدادات-العامة) للخيارات والقيم الافتراضية، و[كيف يعمل المحمّل؟](/ar/guide/connection/loader/) لاكتشاف الوحدات وتحميلها، و[حزم المكوّنات](/ar/guide/connection/loader/#حزم-المكوّنات) للتصريح عن الحزم.

## التوثيق

يضمّ **موقع التوثيق** (`ui-doc`) هذا الدليل وثلاثة مراجع للأدوات والمكوّنات والمكوّنات الذكية. يشرح الدليل كيفية استخدام الإطار، وتسرد المراجع الأسماء الدقيقة للأصناف والإعدادات والأحداث. يرتبط التوثيق بإصدار محدّد من التوزيعة ويُفحَص بمقارنته بشيفرتها. ويوفّر الموقع فهرس `ai.json` قابلًا للقراءة آليًا ونسخ Markdown من صفحاته لأدوات الذكاء الاصطناعي.
