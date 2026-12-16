// اشرح سبب فراغ القسم واقترح إجراءً واحدًا. عند إضافة المنتج الأول يتغير العدد ويظهر زر الإضافة في الترويسة؛ ويعيد زر البدء من جديد الحالة الفارغة.
const initialize = async () => {
  await Promise.all(['sf-empty-state', 'sf-list', 'sf-header-page', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const header = document.querySelector('#first-header');
  const empty = document.querySelector('#first-empty');
  const state = document.querySelector('#first-state');
  const list = document.querySelector('#first-list');
  const reset = document.querySelector('#first-reset');
  if (!header || header.dataset.exampleReady === 'true') return;
  header.dataset.exampleReady = 'true';

  // يلتقط مكوّن الترويسة محتويات فتحاته حين يبدأ. أدرج زر الإضافة منذ البداية ثم أظهره بعد إضافة أول منتج.
  const add = document.querySelector('#first-add');

  state.addEventListener('click', (event) => {
    if (!event.target.closest('sf-button')) return;
    list.setItems({items: [{id: 'p1', text: 'كوب حراري «نسيم الشمال»', supporting: '1٬290 ر.س. · مسودة', icon: 'inventory_2'}], options: {hasMore: false}});
    empty.hidden = true;
    list.hidden = false;
    reset.hidden = false;
    header.setAttribute('count', '1');
    add.hidden = false;
    docara.example.log('add', {first: true});
  });
  reset.addEventListener('click', () => {
    empty.hidden = false;
    list.hidden = true;
    reset.hidden = true;
    header.removeAttribute('count');
    add.hidden = true;
    state.querySelector('sf-button')?.focus();
  });
};

initialize();
