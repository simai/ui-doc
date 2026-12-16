// Los filtros se abren en un panel lateral mientras la lista sigue visible.
// El botón indica cuántos resultados se mostrarán. Los filtros activos
// aparecen como etiquetas que se quitan por separado. «Restablecer» los quita todos.
// Los cambios se aplican al pulsar «Mostrar». El precio es un intervalo.
// En el panel, el control deslizante sitúa «Desde» y «Hasta» bajo la pista
// cuando el ancho es inferior a 26rem. El bloque measure-narrow conserva este ancho
// incluso en un panel que ocupa toda la pantalla del teléfono.
const orders = [
  {id: 'o1', text: 'Pedido 1042 · Ana Beltrán', supporting: '34,90 € · Mensajería', icon: 'receipt_long', status: 'new', delivery: 'courier', price: 34.9},
  {id: 'o2', text: 'Pedido 1041 · Pedro Ibarra', supporting: '129,00 € · Recogida en tienda', icon: 'receipt_long', status: 'paid', delivery: 'pickup', price: 129.0},
  {id: 'o3', text: 'Pedido 1040 · María Costa', supporting: '12,90 € · Mensajería', icon: 'receipt_long', status: 'sent', delivery: 'courier', price: 12.9},
  {id: 'o4', text: 'Pedido 1039 · Óscar Sáez', supporting: '67,50 € · Mensajería', icon: 'receipt_long', status: 'paid', delivery: 'courier', price: 67.5},
  {id: 'o5', text: 'Pedido 1038 · Inés Herrera', supporting: '21,80 € · Recogida en tienda', icon: 'receipt_long', status: 'cancelled', delivery: 'pickup', price: 21.8},
  {id: 'o6', text: 'Pedido 1037 · Gabriel Ortiz', supporting: '9,40 € · Mensajería', icon: 'receipt_long', status: 'new', delivery: 'courier', price: 9.4},
  {id: 'o7', text: 'Pedido 1036 · Vera Lara', supporting: '184,00 € · Recogida en tienda', icon: 'receipt_long', status: 'sent', delivery: 'pickup', price: 184.0},
  {id: 'o8', text: 'Pedido 1035 · Daniel Utrera', supporting: '41,20 € · Mensajería', icon: 'receipt_long', status: 'paid', delivery: 'courier', price: 41.2},
];
const LABELS = {new: 'Nuevo', paid: 'Pagado', sent: 'Enviado', cancelled: 'Cancelado', courier: 'Mensajería', pickup: 'Recogida en tienda'};
const plural = (n) => n === 1 ? 'pedido' : 'pedidos';

const PRICE = [0, 200];
const EMPTY = () => ({status: [], delivery: 'any', price: [...PRICE]});
const money = (n) => new Intl.NumberFormat('es-ES', {style: 'currency', currency: 'EUR'}).format(n);
const priceLabel = ([low, high]) => (low > PRICE[0] && high < PRICE[1] ? `${money(low)} – ${money(high)}` : low > PRICE[0] ? `desde ${money(low)}` : `hasta ${money(high)}`);
const priceSet = (price) => price[0] > PRICE[0] || price[1] < PRICE[1];

let applied = EMPTY();

const matching = ({status, delivery, price}) => orders.filter((order) => (!status.length || status.includes(order.status))
  && (delivery === 'any' || order.delivery === delivery)
  && order.price >= price[0] && order.price <= price[1]);

// El panel puede trasladar el contenido a su propia superficie.
// Busca los elementos cuando los necesites.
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
  part('#filters-apply')?.setAttribute('text', n ? `Mostrar ${n} ${plural(n)}` : 'Sin pedidos');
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
    tag.setAttribute('close-label', `Quitar filtro «${text}»`);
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
    clear.setAttribute('text', 'Restablecer todo');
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

// La lista mueve su estado vacío mientras dibuja el primer fotograma.
// Espera a que termine antes de acceder al elemento.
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
  empty.actions = [{id: 'reset', text: 'Restablecer filtros', appearance: 'outline'}];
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
