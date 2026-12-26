// توجد المرشحات في لوحة جانبية وتظل القائمة ظاهرة. يعرض زر التطبيق عدد النتائج مقدمًا، وتظهر المرشحات المختارة كوسوم يمكن إزالتها منفردة. يمسح زر إعادة الضبط جميع المرشحات.
const orders = [
  {id: 'o1', text: 'الطلب 1042 · ليلى بلال', supporting: '3٬490 ر.س. · التوصيل مع مندوب', icon: 'receipt_long', status: 'new', delivery: 'courier', price: 3490},
  {id: 'o2', text: 'الطلب 1041 · عمر علي', supporting: '12٬900 ر.س. · استلام شخصي', icon: 'receipt_long', status: 'paid', delivery: 'pickup', price: 12900},
  {id: 'o3', text: 'الطلب 1040 · سارة منصور', supporting: '1٬290 ر.س. · التوصيل مع مندوب', icon: 'receipt_long', status: 'sent', delivery: 'courier', price: 1290},
  {id: 'o4', text: 'الطلب 1039 · علي سالم', supporting: '6٬750 ر.س. · التوصيل مع مندوب', icon: 'receipt_long', status: 'paid', delivery: 'courier', price: 6750},
  {id: 'o5', text: 'الطلب 1038 · هناء راشد', supporting: '2٬180 ر.س. · استلام شخصي', icon: 'receipt_long', status: 'cancelled', delivery: 'pickup', price: 2180},
  {id: 'o6', text: 'الطلب 1037 · عادل ناصر', supporting: '940 ر.س. · التوصيل مع مندوب', icon: 'receipt_long', status: 'new', delivery: 'courier', price: 940},
  {id: 'o7', text: 'الطلب 1036 · ريم خليل', supporting: '18٬400 ر.س. · استلام شخصي', icon: 'receipt_long', status: 'sent', delivery: 'pickup', price: 18400},
  {id: 'o8', text: 'الطلب 1035 · فهد صالح', supporting: '4٬120 ر.س. · التوصيل مع مندوب', icon: 'receipt_long', status: 'paid', delivery: 'courier', price: 4120},
];
const LABELS = {new: 'جديد', paid: 'مدفوع', sent: 'تم الإرسال', cancelled: 'ملغى', courier: 'التوصيل مع مندوب', pickup: 'استلام شخصي'};
const plural = (n) => (n % 10 === 1 && n % 100 !== 11 ? 'طلب' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'طلبات' : 'طلبات');

const PRICE = [0, 20000];
const EMPTY = () => ({status: [], delivery: 'any', price: [...PRICE]});
const money = (n) => `${n.toLocaleString('ar-SA')} ر.س.`;
const priceLabel = ([low, high]) => (low > PRICE[0] && high < PRICE[1] ? `${money(low)} – ${money(high)}` : low > PRICE[0] ? `من ${money(low)}` : `حتى ${money(high)}`);
const priceSet = (price) => price[0] > PRICE[0] || price[1] < PRICE[1];

let applied = EMPTY();

const matching = ({status, delivery, price}) => orders.filter((order) => (!status.length || status.includes(order.status))
  && (delivery === 'any' || order.delivery === delivery)
  && order.price >= price[0] && order.price <= price[1]);

// قد تنقل اللوحة محتواها إلى حاويتها. ابحث عن العناصر عند استخدامها.
const part = (selector) => document.querySelector(selector);
const draft = () => ({
  status: [...document.querySelectorAll('#filters-form sf-checkbox[name="status"]')].filter((box) => box.checked).map((box) => box.getAttribute('value')),
  delivery: [...document.querySelectorAll('#filters-form sf-radio[name="delivery"]')].find((radio) => radio.checked)?.getAttribute('value') ?? 'any',
  price: String(part('#filters-price')?.value ?? PRICE.join(',')).split(',').map(Number),
});
const showDraft = (state) => {
  document.querySelectorAll('#filters-form sf-checkbox[name="status"]').forEach((box) => { box.checked = state.status.includes(box.getAttribute('value')); });
  document.querySelectorAll('#filters-form sf-radio[name="delivery"]').forEach((radio) => { radio.checked = radio.getAttribute('value') === state.delivery; });
  part('#filters-price')?.setValue?.(state.price);
};
const countApply = () => {
  const n = matching(draft()).length;
  part('#filters-apply')?.setAttribute('text', n ? `عرض ${n} ${plural(n)}` : 'لا توجد طلبات');
};

const render = () => {
  part('#orders').setItems({items: matching(applied), options: {hasMore: false}});
  const tags = part('#filters-applied');
  tags.replaceChildren();
  const chosen = [...applied.status.map((value) => ['status', value]), ...(applied.delivery === 'any' ? [] : [['delivery', applied.delivery]]), ...(priceSet(applied.price) ? [['price', 'price']] : [])];
  chosen.forEach(([key, value]) => {
    const tag = document.createElement('sf-tag');
    tag.setAttribute('kind', 'default');
    tag.setAttribute('closable', '');
    const text = key === 'price' ? priceLabel(applied.price) : LABELS[value];
    tag.setAttribute('text', text);
    tag.setAttribute('close-label', `إزالة المرشّح «${text}»`);
    tag.addEventListener('sf-tag-close', () => {
      applied = key === 'status' ? {...applied, status: applied.status.filter((entry) => entry !== value)}
        : key === 'price' ? {...applied, price: [...PRICE]}
          : {...applied, delivery: 'any'};
      showDraft(applied);
      render();
    });
    tags.append(tag);
  });
  if (chosen.length) {
    const clear = document.createElement('sf-button');
    clear.setAttribute('appearance', 'ghost');
    clear.setAttribute('scheme', 'on-surface');
    clear.setAttribute('size', '1/2');
    clear.setAttribute('text', 'إعادة ضبط الكل');
    clear.addEventListener('click', () => {
      applied = EMPTY();
      showDraft(applied);
      render();
    });
    tags.append(clear);
  }
  tags.hidden = !chosen.length;
  countApply();
};

// قد ينقل مكوّن القائمة محتوى الحالة الفارغة أثناء الرسم الأول. انتظر عدة إطارات قبل قراءة موضعه.
const settled = async (selector) => {
  for (let frame = 0; frame < 30; frame++) {
    const element = document.querySelector(selector);
    if (element) return element;
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
  return null;
};

const initialize = async () => {
  await Promise.all(['sf-list', 'sf-drawer', 'sf-button', 'sf-empty-state', 'sf-slider-range'].map((tag) => customElements.whenDefined(tag)));
  const root = part('#filters-root');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';

  const empty = await settled('#orders-empty');
  empty.actions = [{id: 'reset', text: 'إعادة ضبط عوامل التصفية', appearance: 'outline'}];
  empty.addEventListener('sf-empty-state-action', () => {
    applied = EMPTY();
    showDraft(applied);
    render();
  });
  document.addEventListener('change', (event) => {
    if (event.target.closest?.('#filters-form')) countApply();
  });
  document.addEventListener('click', (event) => {
    const button = event.target.closest?.('sf-button');
    if (!button) return;
    if (button.id === 'filters-apply') {
      applied = draft();
      render();
      part('#orders-filters').close?.();
      docara.example.log('apply', applied);
    } else if (button.id === 'filters-clear') {
      showDraft(EMPTY());
      countApply();
    }
  });
  document.addEventListener('submit', (event) => {
    if (event.target.id === 'filters-form') event.preventDefault();
  });

  render();
};

initialize();
