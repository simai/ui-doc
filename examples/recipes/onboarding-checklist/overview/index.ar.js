(async () => {
  await Promise.all(['sf-list', 'sf-progress-bar', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const TASKS = [
    {id: 'theme', text: 'اختيار المظهر', time: '1 دقيقة'},
    {id: 'logo', text: 'إضافة شعار', time: '2 دقائق'},
    {id: 'page', text: 'إنشاء الصفحة الأولى', time: '5 دقائق'},
    {id: 'domain', text: 'ربط نطاق', time: '5 دقائق'},
    {id: 'team', text: 'دعوة الزملاء', time: '1 دقيقة'},
  ];
  const card = document.querySelector('#start-card');
  const list = document.querySelector('#start-list');
  const bar = document.querySelector('#start-bar');
  const count = document.querySelector('#start-count');
  const lead = document.querySelector('#start-lead');
  const hiddenNote = document.querySelector('#start-hidden');
  const live = document.querySelector('#start-live');
  let done = new Set();

  // ميّز المهمة المكتملة بأيقونة ونص داخل الصف، دون استحداث حالة جديدة للصف.
  const row = (task) => (done.has(task.id)
    ? {id: task.id, text: task.text, supporting: 'تم', icon: 'check_circle'}
    : {id: task.id, text: task.text, supporting: task.time, icon: 'radio_button_unchecked'});
  const draw = () => {
    const n = done.size;
    const all = n === TASKS.length;
    list.setItems({items: TASKS.map(row), options: {hasMore: false}});
    bar.setAttribute('value', String(Math.round((n / TASKS.length) * 100)));
    bar.setAttribute('value-text', `${n} من ${TASKS.length} مهام`);
    if (all) bar.setAttribute('status', 'success'); else bar.removeAttribute('status');
    count.textContent = `${n} من ${TASKS.length}`;
    lead.textContent = all ? 'اكتمل الإعداد والموقع يعمل. لن تظهر القائمة عند الدخول التالي.' : 'سيعمل الموقع بعد إكمال هذه المهام الخمس، بأي ترتيب يناسبك.';
    card.hidden = false;
    hiddenNote.hidden = true;
  };
  const show = (state) => {
    done = new Set(state === 'none' ? [] : state === 'all' ? TASKS.map((task) => task.id) : ['theme', 'logo', 'page']);
    draw();
  };

  // في المنتج يفتح الصف المهمة ويضع الخادم علامة إنجازها. أما في المثال فيؤدي الضغط إلى تعليمها فورًا كمكتملة.
  list.addEventListener('sf-list-open', (event) => {
    const task = TASKS.find((item) => item.id === event.detail?.id);
    if (!task || done.has(task.id)) return;
    done.add(task.id);
    draw();
    live.textContent = done.size === TASKS.length ? 'اكتمل الإعداد والموقع يعمل' : `تم: ${task.text}. ${done.size} من ${TASKS.length}`;
  });
  document.querySelector('#start-hide').addEventListener('click', () => {
    card.hidden = true;
    hiddenNote.hidden = false;
    hiddenNote.focus();
    live.textContent = 'أُخفيت القائمة';
  });
  document.querySelector('#start-state').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'some'));
  show('some');
})();
