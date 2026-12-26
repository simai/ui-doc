// يظهر اسم المحاوَر الوحيد دون فتح قائمة.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-interlocutor');
  const picker = document.querySelector('#chat-interlocutor-single');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  picker.options = [{id: 'personal', title: 'مساعدي'}];
};

initialize();
