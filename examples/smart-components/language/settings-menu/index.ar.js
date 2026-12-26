// اللغة كصف لإعدادات القراءة: sf-settings يبلغ عن الاختيار مع sf-settings-changed ، ويفتح الموقع الصفحة بهذه اللغة نفسها. هنا يقول السطر أدناه إلى أين سيذهب القارئ.

const WHERE = {
  ru: 'الصفحة ستبقى باللغة الروسية: /ru/…',
  en: 'النسخة الإنجليزية ستفتح: /en/…',
};

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  const result = document.querySelector('#language-settings-result');
  if (!result || result.dataset.exampleReady === 'true') return;
  result.dataset.exampleReady = 'true';
  document.addEventListener('sf-settings-changed', (event) => {
    if (event.detail?.id !== 'language') return;
    result.textContent = WHERE[event.detail.value] ?? '';
  });
};

initialize();
