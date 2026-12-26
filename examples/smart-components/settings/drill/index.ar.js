// الحفر: value تقف تحت name؛ الصحافة يفتح الخيارات في نفس اللوحة مع وسيلة للعودة. يبقى التبديل في صفه.

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
