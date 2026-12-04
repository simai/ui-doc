(async () => {
  await Promise.all(['sf-tabs', 'sf-input', 'sf-button', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const tabs = $('#record-tabs');
  const save = $('#save');
  const dirty = $('#dirty');
  const fields = ['#f-title', '#f-slug', '#f-seo-title', '#f-seo-desc', '#f-group'];
  const tabItems = [{id: 'main', label: 'الإعدادات العامة'}, {id: 'seo', label: 'بحث'}, {id: 'access', label: 'الوصول'}];
  let answer = 'ok';

  const clear = () => {
    $('#summary').replaceChildren();
    fields.forEach((id) => { $(id).removeAttribute('invalid'); $(id).removeAttribute('error-message'); });
    tabs.items = tabItems.map((item) => ({...item}));
  };
  const fieldError = (id, message) => { $(id).setAttribute('invalid', ''); $(id).setAttribute('error-message', message); };
  const summary = (status, heading, text, actions) => {
    const alert = document.createElement('sf-alert');
    alert.setAttribute('status', status);
    alert.setAttribute('heading', heading);
    alert.setAttribute('supporting-text', text);
    alert.setAttribute('action-text', actions[0][0]);
    alert.setAttribute('action', actions[0][1]);
    if (actions[1]) { alert.setAttribute('secondary-action-text', actions[1][0]); alert.setAttribute('secondary-action', actions[1][1]); }
    alert.addEventListener('sf-alert-action', (event) => {
      const action = event.detail?.action;
      if (action === 'first') tabs.goToError();
      if (action === 'mine') { clear(); send('ok'); }
      if (action === 'theirs') clear();
    });
    $('#summary').replaceChildren(alert);
    // ضع التركيز على إطار الإشعار .sf-alert الذي يرسمه المكوّن.
    const focusBox = () => {
      const box = alert.querySelector('.sf-alert');
      if (!box) return requestAnimationFrame(focusBox);
      box.tabIndex = -1;
      box.focus();
    };
    focusBox();
  };

  function send(mode = answer) {
    save.setAttribute('loading', '');
    setTimeout(() => {
      save.removeAttribute('loading');
      clear();
      if (mode === 'errors') {
        fieldError('#f-slug', 'استخدم الأحرف اللاتينية والأرقام والشرطة فقط.');
        fieldError('#f-seo-title', '84 حرفًا. اختصر النص إلى 70.');
        fieldError('#f-seo-desc', 'أدخل وصفًا لنتائج البحث.');
        tabs.items = [{id: 'main', label: 'الإعدادات العامة', errors: 1}, {id: 'seo', label: 'بحث', errors: 2}, {id: 'access', label: 'الوصول'}];
        summary('error', 'لم يُحفظ: 3 أخطاء', 'أخطاء في تبويبي «الإعدادات العامة» و«البحث».', [['الانتقال إلى الخطأ الأول', 'first']]);
        return;
      }
      if (mode === 'conflict') {
        summary('warning', 'عدّلت ليلى منصور السجل في 14:32', 'لم تُحفظ تعديلاتك وما زالت في النموذج.', [['عرض نسختها', 'theirs'], ['حفظ نسختي', 'mine']]);
        return;
      }
      if (mode === 'offline') {
        dirty.hidden = false;
        SF.notify({status: 'error', title: 'تعذّر الحفظ بسبب انقطاع الاتصال', text: 'بقيت التغييرات في النموذج.', duration: 0, action: {label: 'إعادة المحاولة', onSelect: () => send()}});
        return;
      }
      dirty.hidden = true;
      SF.notify({status: 'success', title: 'تم الحفظ', action: {label: 'إلغاء', onSelect: () => {}}});
    }, 1200);
  }

  save.addEventListener('click', () => send());
  $('#cancel').addEventListener('click', () => { clear(); dirty.hidden = true; });
  tabs.addEventListener('input', () => { dirty.hidden = false; });
  $('#answer').addEventListener('sf-button-group-change', (event) => { answer = event.detail?.value ?? answer; clear(); });
})();
