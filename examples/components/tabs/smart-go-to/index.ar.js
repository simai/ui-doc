const initialize = async () => {
  await customElements.whenDefined('sf-tabs');
  const tabs = document.querySelector('#tabs-go-to');
  const state = document.querySelector('#tabs-go-to-state');
  if (!tabs || tabs.dataset.exampleReady === 'true') return;
  tabs.dataset.exampleReady = 'true';

  // عندما يبدّل المستخدم علامة التبويب يتلقّى المعالج رقم العلامة الجديدة.
  tabs.onTabChange((current) => { state.textContent = `فتح المستخدم علامة التبويب ${current}`; });
  // تُرجع goTo() نتيجة العملية دون إطلاق حدث.
  document.querySelector('#tabs-go-to-history').addEventListener('click', () => {
    const {outcome, reason} = tabs.goTo(2);
    state.textContent = `goTo(2): ${outcome}${reason ? `, ${reason}` : ''}`;
  });
};

initialize();
