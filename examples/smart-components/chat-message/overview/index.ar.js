// يقدّم المضيف بيانات هذه الرسالة إلى المكوّن.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-message');
  const node = document.querySelector('#chat-message-overview');
  if (!node || node.dataset.exampleReady === 'true') return;
  node.dataset.exampleReady = 'true';
  node.message = {
    id: 'msg_03',
    role: 'assistant',
    status: 'completed',
    verification: 'verified',
    html: '<h2>الإجازة</h2><p>في سياسة الشركة التجريبية، الإجازة السنوية <strong>28 يومًا تقويميًا</strong>[1]. يمكن طلب تغيير الموعد[2].</p><ul><li>بند الإجازات <code>HR-04</code></li></ul>',
    text: 'في سياسة الشركة التجريبية، الإجازة السنوية 28 يومًا تقويميًا[1]. يمكن طلب تغيير الموعد[2].',
    sources: [
      {n: 1, kind: 'base', title: 'سياسة الإجازات', excerpt: 'تحدّد السياسة التجريبية الإجازة السنوية المدفوعة في 28 يومًا تقويميًا.'},
      {n: 2, kind: 'web', title: 'دليل الموارد البشرية، تغيير موعد الإجازة'},
    ],
    summary: {text: 'عُثر على مصدرين وتحقّق المساعد من الرد'},
  };
};

initialize();
