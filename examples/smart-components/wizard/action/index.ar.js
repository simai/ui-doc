// المضيف يدير خطوة الإجراء: المعالج يرسل sf-wizard-submit، المضيف يلغي ذلك، علامات الخطوة تشغيل ويكتب النتيجة. فشل التشغيل الأول حتى يظهر المثال  —   — ؛ ينجح الثاني.
const initialize = async () => {
  await customElements.whenDefined('sf-wizard');
  const wizard = document.querySelector('#wizard-import');
  if (!wizard || wizard.dataset.exampleReady === 'true') return;
  wizard.dataset.exampleReady = 'true';
  let attempts = 0;
  wizard.addEventListener('sf-wizard-submit', (event) => {
    docara.example.log('sf-wizard-submit', {step: event.detail.step, action: event.detail.action});
    if (event.detail.action !== 'run' && event.detail.action !== 'retry') return;
    event.preventDefault();
    const step = wizard.querySelector('sf-wizard-step[name="run"]');
    step.setAttribute('state', 'running');
    step.setAttribute('message', 'إضافة جهات اتصال…');
    attempts += 1;
    setTimeout(() => {
      if (attempts === 1) {
        step.setAttribute('message', 'الخادم لم يرد. حاول مرة أخرى.');
        step.setAttribute('state', 'error');
      } else {
        step.setAttribute('message', 'مضاف 124 جهات الاتصال.');
        step.setAttribute('state', 'done');
      }
    }, 1500);
  });
};

initialize();
