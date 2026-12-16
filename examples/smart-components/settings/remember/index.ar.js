// تذكر أن تحتفظ بالقيم كتفضيل (SF.Preferences key sf-settings/docs-example). "استرجاع  — " يضع عنصرًا جديدًا مع القيم المعلنة بدلاً من القيم القديمة ، ويظهر القيم المحتفظ بها.

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const place = document.querySelector('#settings-remember-place');
  const template = document.querySelector('#settings-remember-template');
  const stamp = async () => {
    place.replaceChildren(template.content.cloneNode(true));
    const fresh = place.querySelector('sf-settings');
    await fresh.whenRendered?.();
    return fresh;
  };
  await stamp();
  // sf-button يسلم البيانات * إلى الزر الداخلي: يتم قراءة الصحافة من قبل الوفد.
  document.addEventListener('click', async (event) => {
    if (!event.target.closest('[data-redraw]')) return;
    const fresh = await stamp();
    docara.example.log('عنصر جديد, values', fresh.values);
  });
};

initialize();
