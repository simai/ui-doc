---
title: "نموذج الإعدادات"
description: "نظّم إعدادات سجل أو تطبيق في بطاقات، مع حقول مسمّاة ومربعات اختيار وزر حفظ واحد وإشعار بالنتيجة."
---

# نموذج الإعدادات

تُجمع إعدادات الموقع أو المشروع أو الملف الشخصي في أقسام، لكل منها بطاقة بعنوان. ضع زري «حفظ» و«إلغاء» أسفل القسم الأخير. أظهر أخطاء التحقق بجوار الحقول وإشعار الحفظ الناجح في زاوية الشاشة.

## مثال

احذف العنوان واضغط على "حفظ": سيظهر أن هناك خطأ، وسيتحرك المؤشر إليه. بعد إدخال العنوان، سيتم حفظ النموذج، وسيظهر إشعار في الزاوية. "إلغاء" يعيد القيم الأصلية.

:::example {id="recipes/settings-form/overview" label="إعدادات الموقع" preview=sandbox log="change" log_console=true log_open=false}
:::

## متى تستخدم هذا النمط؟

- إعدادات أكثر من خمسة أو ستة، وتنقسم إلى أقسام حسب المعنى.
- يتم تطبيق التغييرات معًا ، مع زر واحد.

يمكنك ضبط ما بين وحدة واحدة إلى اثنتين، وتطبيقها فورًا، باستخدام مفاتيح مباشرة على الصفحة، دون الحاجة إلى زر "حفظ". خيارات التخصيص تشمل: كثافة، ترتيب الأعمدة، وترتيب - يمكن الوصول إليها من خلال [قائمة الإعدادات](/ar/smart/navigation/settings/)، بينما يمكن عرض النموذج المختصر الذي يتكون من حقلين أو ثلاثة حقول في نافذة منفصلة. إعدادات الموقع في لوحة الإدارة، حيث يتم استيراد القيم من مستوى "جميع المواقع"، يمكن إضافتها من خلال [صفحة إعدادات لوحة الإدارة](/ar/recipes/edit/admin-settings/).

## الحالات

ظهور خطأ الحقل بعد الضغط على "حفظ"، ويشير إلى كيفية التصحيح. أثناء حفظ النموذج، يتم تعطيل الزر ولا يمكن الضغط عليه مرة أخرى. بعد الحفظ، يظهر تأكيد قصير؛ وإذا لم يتم الحفظ، تبقى التعديلات في النموذج، ويقدم الإشعار خيار "إعادة المحاولة".

:::example {id="recipes/settings-form/states" label="الحالات" preview=sandbox}
:::

## على الهاتف

تظهر الأقسام على الهاتف بشكل متتالي، مع حقول بعرض كامل، والتعليقات فوق الحقول. أما أزرار "حفظ" و "إلغاء"، فتظهر بجانب النموذج في سطر واحد. افتح المثال ليظهر كاملاً واختر عرض الهاتف.

:::example {id="recipes/settings-form/phone" label="الهاتف" preview=sandbox}
:::

## الكثافة

إعدادات في لوحة التحكم - بتركيز مضغوط: `data-sf-density="compact"` يقلل الحقول والشعارات والأزرار في مستوى واحد.

:::example {id="recipes/settings-form/density" label="الكثافة" preview=sandbox}
:::

## المكوّنات المستخدمة

| العنصر | المكوّن | الإعداد |
|:---|:---|:---|
| العنوان ومسار التنقّل | [ترويسة الصفحة](/ar/smart/composite/page-header/) | `heading`؛ المسار عبر السجل الذي تخصّه الإعدادات |
| القسم | [البطاقة](/ar/components/content/card/) | `section.sf-card` مع العنوان `h2`؛ بين البطاقات `gap-3`، داخلها - مساحة البطاقة نفسها؛ عمود النموذج ليس أوسع من `max-w-h0`. |
| حقول النص | [حقل نصي](/ar/smart/forms/inputs/), [مزرعة متعددة](/ar/smart/forms/textarea/) | `label` فوق الحقول؛ `hint` - توضيح؛ `required` و `error-message` - عند الالتزام |
| اختيار واحد | [أزرار اختيار](/ar/smart/forms/radio/) | في `fieldset` مع `legend`؛ في الخيارات `description` |
| إدخال وإيقاف | [مربع اختيار](/ar/smart/forms/checkbox/) | `label` و `description`؛ على شكل زر "حفظ" - مربع تحديد، وليس مفتاح تبديل: المفتاح يعمل فورًا. |
| جزء واحد من الإجابة | [حقل نصي](/ar/smart/forms/inputs/) | المدينة والرموز في صف واحد `flex flex-wrap gap-1`؛ عرض الإجابة يحدد حافة الحقول: مؤشر `w-e6`، المدينة `flex-auto w-f6` |
| الإجابات | [الزر](/ar/smart/actions/buttons/) | «حفظ» - `native-type="submit"`، نوع من المفتاح؛ «إلغاء» - `native-type="reset"` `appearance="ghost"` `scheme="on-surface"` |
| النتيجة | [إشعار](/ar/smart/feedback/toast/) | `status="success"`، `duration="5000"`، في حاوية مع `role="status"` في الزاوية |

## إمكانية الوصول

- لكل حقل توجد توقيع مرئي؛ والإشارات والتنبيهات مرتبطة بالحقل، ويقرأ المذيعها معه.
- بعد "حفظ" مع الأخطاء ، يتحول التركيز إلى الحقل الأول مع الخطأ.
- مجموعة الزر الإذاعي "من يرى الموقع" - `fieldset` مع `legend`.
- يتم الإعلان عن نتيجة التخزين: "تم حفظ الإعدادات".
- مسار لوحة المفاتيح: الحقول حسب ترتيب الأقسام → “حفظ” → “إلغاء”.

## طريقة التنفيذ

:::example {id="recipes/settings-form/do-dont" label="طريقة التنفيذ"}
:::

- «الإلغاء» هو شيء هادئ. اللون الأحمر يعني «حذف أو عدم الرجوع»، و «الإلغاء» لا يؤثر على أي شيء، لذا فهو بدون إضافة أو تغيير.
- خطأ – في حقل الإدخال. الرسالة تظهر أسفل الحقل وتشرح الإجراء المطلوب. شريط العنوان "الحقل غير مكتمل أو يحتوي على أخطاء" لا يوضح مكان الخطأ، ويضطر المستخدم للبحث عنه بنفسه.
- توضيح – فوق الحقل. النص مرئي دائمًا؛ فقط نموذج الشكل موجود داخل الحقل. يختفي النص بمجرد أن يبدأ الشخص في الكتابة.
- هناك زر "حفظ" مرتبط بالنموذج. وليس زرًا لكل بطاقة؛ فالشخص لا يفهم ما يتم حفظه وما لا يتم حفظه.
- المربعات ذات الحدود، لا تغير طريقة العرض. التعبئة تستخدم فقط للبحث والتصفية فوق الجدول. لا يتم وضعها على المنطقة الرمادية للمربع: أولاً، بطاقة القسم. لماذا - في الدليل [النوع: الخلفية والجماعة](/ar/guide/colour/forms/).

نفس الإعدادات في خانة الشوريك – بدون أي معلومات داخلية: يتم تقسيم المجموعات لتقسيم العنوان والخط، كما في الوصفة [عرض عوامل التصفية في لوحة جانبية](/ar/recipes/find/filter-drawer/). على الهاتف، الشكل عبارة عن عمود واحد: المدينة والرمز يتمان معًا في عمود واحد، مع وجود الأزرار في نهاية الشكل.

## تعليمات لمساعد الذكاء الاصطناعي

```html
<!-- نمط SIMAI Framework «نموذج الإعدادات»، الإصدار ui-1ed6b6c9a040.
القواعد:
1. ضع data-sf-density="compact" على جذر شاشة الإدارة وsf-header-page بعنوان ومسار عبر السجل.
2. استخدم عمود نموذج max-w-h0. ضع كل قسم داخل section.sf-card مع h2 class="m-0 text-1 weight-medium".
3. ضع label فوق الحقل، ومثال تنسيق فقط في placeholder، والتوضيح في hint. استخدم الحقول المؤطّرة الافتراضية. اجمع المدينة والرمز البريدي في flex flex-wrap gap-1، مع div class="w-e6" للرمز وdiv class="flex-auto w-f6" للمدينة.
4. اضبط required وerror-message للحقل المطلوب، وعند الخطأ اضبط invalid وانقل التركيز إليه. لا تضف ملخصًا عامًا فوق هذه الاستمارة.
5. لخيار واحد استخدم sf-radio داخل fieldset مع legend. للتفعيل والتعطيل داخل نموذج له زر حفظ استخدم sf-checkbox مع label وdescription؛ يطبّق sf-switch التغيير فورًا.
6. ضع بعد القسم الأخير صف إجراءات واحدًا: sf-button native-type="submit" text="حفظ" بالنمط الافتراضي، وsf-button native-type="reset" appearance="ghost" scheme="on-surface" text="إلغاء". تجنّب status="danger" للإلغاء.
7. عند النجاح اعرض sf-toast status="success" icon="check_circle" duration="5000" داخل حاوية role="status" في الزاوية. -->
<div data-sf-density="compact">
  <sf-header-page heading="إعدادات الموقع">
    <sf-breadcrumbs slot="path" aria-label="مسار الصفحة" items='[{"label":"المواقع","href":"/sites/"},{"label":"متجر «نسيم الشمال»","href":"/sites/s1/"},{"label":"الإعدادات"}]'></sf-breadcrumbs>
  </sf-header-page>
  <form id="settings-form" class="flex flex-col gap-3 max-w-h0" novalidate>
    <section class="sf-card" aria-labelledby="settings-main">
      <h2 id="settings-main" class="m-0 text-1 weight-medium">الإعدادات العامة</h2>
      <sf-input id="settings-name" name="name" label="اسم الموقع" required error-message="أدخل الاسم"></sf-input>
      <sf-input name="domain" label="العنوان" input-type="url" placeholder="https://example.com" hint="يفتح الزوار الموقع على هذا العنوان"></sf-input>
    </section>
    <section class="sf-card" aria-labelledby="settings-access">
      <h2 id="settings-access" class="m-0 text-1 weight-medium">الوصول</h2>
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-2">
        <legend class="p-0 m-bottom-1 text-1/2 color-on-surface-variant">من يمكنه رؤية الموقع؟</legend>
        <sf-radio name="access" value="all" label="جميع الزوار" checked></sf-radio>
        <sf-radio name="access" value="link" label="من يملك الرابط فقط" description="لا يظهر الموقع في نتائج البحث"></sf-radio>
      </fieldset>
      <sf-checkbox name="index" label="السماح لمحركات البحث بفهرسة الموقع" checked></sf-checkbox>
    </section>
    <section class="sf-card" aria-labelledby="settings-address">
      <h2 id="settings-address" class="m-0 text-1 weight-medium">العنوان البريدي</h2>
      <sf-input name="street" label="الشارع ورقم المبنى"></sf-input>
      <div class="flex flex-wrap gap-1">
        <div class="flex-auto w-f6"><sf-input name="city" label="المدينة"></sf-input></div>
        <div class="w-e6"><sf-input name="postcode" label="الرمز البريدي" inputmode="numeric"></sf-input></div>
      </div>
    </section>
    <div class="flex flex-wrap gap-2">
      <sf-button native-type="submit" text="حفظ"></sf-button>
      <sf-button native-type="reset" appearance="ghost" scheme="on-surface" text="إلغاء"></sf-button>
    </div>
  </form>
  <div id="settings-toasts" class="fixed block-end-b6 inline-end-b6 z-9 flex flex-col gap-2" role="status"></div>
</div>
<script type="module">
  const form = document.querySelector('#settings-form');
  const name = document.querySelector('#settings-name');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!String(name.value ?? '').trim()) { name.setAttribute('invalid', ''); name.focus(); return; }
    await fetch(form.action || location.href, {method: 'POST', body: new FormData(form)});
    const toast = document.createElement('sf-toast');
    toast.setAttribute('status', 'success');
    toast.setAttribute('icon', 'check_circle');
    toast.setAttribute('title', 'حُفظت الإعدادات');
    toast.setAttribute('duration', '5000');
    document.querySelector('#settings-toasts').append(toast);
  });
</script>
```

## مواضيع ذات صلة

- [بطاقة السجل](/ar/recipes/edit/record-card/) من أين تفتح الإعدادات
- [الحذف](/ar/recipes/remove/delete/) - الإعدادات الخطرة: حذف الموقع، إزالة البيانات
