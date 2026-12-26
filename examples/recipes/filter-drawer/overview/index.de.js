// Aktive Filter werden erst beim Anzeigen übernommen und stehen anschließend als Tags über der Liste.
const orders = [
  {id: 'o1', text: 'Bestellung 1042 · Anna Belowa', supporting: '34,90 € · Kurier', icon: 'receipt_long', status: 'new', delivery: 'courier', price: 34.9},
  {id: 'o2', text: 'Bestellung 1041 · Pjotr Iljin', supporting: '129,00 € · Abholung', icon: 'receipt_long', status: 'paid', delivery: 'pickup', price: 129},
  {id: 'o3', text: 'Bestellung 1040 · Marija Kotowa', supporting: '12,90 € · Kurier', icon: 'receipt_long', status: 'sent', delivery: 'courier', price: 12.9},
  {id: 'o4', text: 'Bestellung 1039 · Oleg Safin', supporting: '67,50 € · Kurier', icon: 'receipt_long', status: 'paid', delivery: 'courier', price: 67.5},
  {id: 'o5', text: 'Bestellung 1038 · Inna Jerschowa', supporting: '21,80 € · Abholung', icon: 'receipt_long', status: 'cancelled', delivery: 'pickup', price: 21.8},
  {id: 'o6', text: 'Bestellung 1037 · Gleb Orlow', supporting: '9,40 € · Kurier', icon: 'receipt_long', status: 'new', delivery: 'courier', price: 9.4},
  {id: 'o7', text: 'Bestellung 1036 · Wera Laptewa', supporting: '184,00 € · Abholung', icon: 'receipt_long', status: 'sent', delivery: 'pickup', price: 184},
  {id: 'o8', text: 'Bestellung 1035 · Denis Uwarow', supporting: '41,20 € · Kurier', icon: 'receipt_long', status: 'paid', delivery: 'courier', price: 41.2},
];
const LABELS = {new: 'Neu', paid: 'Bezahlt', sent: 'Versandt', cancelled: 'Storniert', courier: 'Kurier', pickup: 'Abholung'};
const plural = (n) => n === 1 ? "Bestellung" : "Bestellungen";

const PRICE = [0, 200];
const EMPTY = () => ({status: [], delivery: 'any', price: [...PRICE]});
const currency = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' });
const money = (n) => currency.format(n);
const priceLabel = ([low, high]) => (low > PRICE[0] && high < PRICE[1] ? `${money(low)} – ${money(high)}` : low > PRICE[0] ? `Ab ${money(low)}` : `Bis ${money(high)}`);
const priceSet = (price) => price[0] > PRICE[0] || price[1] < PRICE[1];

let applied = EMPTY();

const matching = ({status, delivery, price}) => orders.filter((order) => (!status.length || status.includes(order.status))
  && (delivery === 'any' || order.delivery === delivery)
  && order.price >= price[0] && order.price <= price[1]);

// The panel may move its content into its own surface: look the parts up
// when they are needed rather than holding them from the start.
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
  part('#filters-apply')?.setAttribute('text', n ? `${n} ${plural(n)} anzeigen` : 'Keine Bestellungen');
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
    tag.setAttribute('close-label', `Filter „${text}“ entfernen`);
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
    clear.setAttribute('text', 'Alle zurücksetzen');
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

// The list moves its slotted empty state while it draws its first frame:
// wait a few frames for it rather than reading it mid-move.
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
  empty.actions = [{id: 'reset', text: 'Filter zurücksetzen', appearance: 'outline'}];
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
