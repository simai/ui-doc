// I filtri restano nel pannello laterale e l’elenco rimane visibile. Il pulsante «Mostra» anticipa il
// numero di risultati e applica le scelte; i tag sopra l’elenco rimuovono un filtro alla volta e
// «Ripristina» li cancella tutti. Nel filtro di prezzo i campi minimo e massimo scendono sotto il
// cursore quando la larghezza è inferiore a 26rem. Il contenitore measure-narrow mantiene questa
// disposizione anche quando il pannello occupa tutto lo schermo.
const orders = [
  {id: 'o1', text: 'Ordine 1042 · Anna Belli', supporting: '3.490,00 € · Corriere', icon: 'receipt_long', status: 'new', delivery: 'courier', price: 3490},
  {id: 'o2', text: 'Ordine 1041 · Pietro Galli', supporting: '12.900,00 € · Pickup', icon: 'receipt_long', status: 'paid', delivery: 'pickup', price: 12900},
  {id: 'o3', text: 'Ordine 1040 · Maria Conti', supporting: '1.290,00 € · Corriere', icon: 'receipt_long', status: 'sent', delivery: 'courier', price: 1290},
  {id: 'o4', text: 'Ordine 1039 · Luca Sarti', supporting: '6.750,00 € · Corriere', icon: 'receipt_long', status: 'paid', delivery: 'courier', price: 6750},
  {id: 'o5', text: 'Ordine 1038 · Irene Costa', supporting: '2.180,00 € · Pickup', icon: 'receipt_long', status: 'cancelled', delivery: 'pickup', price: 2180},
  {id: 'o6', text: 'Ordine 1037 · Giulio Orsi', supporting: '940,00 € · Corriere', icon: 'receipt_long', status: 'new', delivery: 'courier', price: 940},
  {id: 'o7', text: 'Ordine 1036 · Vera Lapi', supporting: '18.400,00 € · Pickup', icon: 'receipt_long', status: 'sent', delivery: 'pickup', price: 18400},
  {id: 'o8', text: 'Ordine 1035 · Dario Riva', supporting: '4.120,00 € · Corriere', icon: 'receipt_long', status: 'paid', delivery: 'courier', price: 4120},
];
const LABELS = {new: 'Nuovo', paid: 'Pagato', sent: 'Spedito', cancelled: 'Annullato', courier: 'Corriere', pickup: 'Ritiro'};
const plural = (n) => n === 1 ? 'ordine' : 'ordini';

const PRICE = [0, 20000];
const EMPTY = () => ({status: [], delivery: 'any', price: [...PRICE]});
const money = (n) => `${n.toLocaleString('it-IT')} €`;
const priceLabel = ([low, high]) => (low > PRICE[0] && high < PRICE[1] ? `${money(low)} – ${money(high)}` : low > PRICE[0] ? `di ${money(low)}` : `a ${money(high)}`);
const priceSet = (price) => price[0] > PRICE[0] || price[1] < PRICE[1];

let applied = EMPTY();

const matching = ({status, delivery, price}) => orders.filter((order) => (!status.length || status.includes(order.status))
  && (delivery === 'any' || order.delivery === delivery)
  && order.price >= price[0] && order.price <= price[1]);

// Il pannello può spostare i contenuti nella propria superficie. Cerca gli elementi quando servono.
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
  part('#filters-apply')?.setAttribute('text', n ? `Mostra ${n} ${plural(n)}` : 'Nessun ordine');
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
    tag.setAttribute('close-label', `Rimuovi filtro «${text}»`);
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
    clear.setAttribute('text', 'Cancella tutto');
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

// Nel primo rendering l’elenco sposta lo stato vuoto assegnato allo slot. Attendi qualche frame prima
// di accedervi.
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
  empty.actions = [{id: 'reset', text: 'Cancella filtri', appearance: 'outline'}];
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
