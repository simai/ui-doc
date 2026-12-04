// Os filtros vivem em um painel lateral; a lista permanece visível ao lado dele. O
// O botão conta o que ele mostrará antes de ser pressionado, os filtros escolhidos
// permanecer acima da lista como tags que removem cada uma, e “Reset” limpa
// nada é aplicado até “Mostrar”. O preço é um intervalo: em um
// o painel deslizante coloca suas duas caixas “de” e “para” sob a pista
// (mais estreito que 26rem). Seu bloco (measure-estrew) mantém-o estreito em um
// painel tão grande quanto um telefone também, para que as caixas fiquem sob a trilha em cada tela.
const orders = [
  {id: 'o1', text: 'Pedido 1042 · Ana Barros', supporting: 'R$ 3.490,00 · Entrega por transportadora', icon: 'receipt_long', status: 'new', delivery: 'courier', price: 3490},
  {id: 'o2', text: 'Pedido 1041 · Pedro Lima', supporting: 'R$ 12.900,00 · Retirada', icon: 'receipt_long', status: 'paid', delivery: 'pickup', price: 12900},
  {id: 'o3', text: 'Pedido 1040 · Maria Costa', supporting: 'R$ 1.290,00 · Entrega por transportadora', icon: 'receipt_long', status: 'sent', delivery: 'courier', price: 1290},
  {id: 'o4', text: 'Pedido 1039 · Olavo Silva', supporting: 'R$ 6.750,00 · Entrega por transportadora', icon: 'receipt_long', status: 'paid', delivery: 'courier', price: 6750},
  {id: 'o5', text: 'Pedido 1038 · Inês Vieira', supporting: 'R$ 2.180,00 · Retirada', icon: 'receipt_long', status: 'cancelled', delivery: 'pickup', price: 2180},
  {id: 'o6', text: 'Pedido 1037 · Guilherme Oliveira', supporting: 'R$ 940,00 · Entrega por transportadora', icon: 'receipt_long', status: 'new', delivery: 'courier', price: 940},
  {id: 'o7', text: 'Pedido 1036 · Vera Lopes', supporting: 'R$ 18.400,00 · Retirada', icon: 'receipt_long', status: 'sent', delivery: 'pickup', price: 18400},
  {id: 'o8', text: 'Pedido 1035 · Daniel Alves', supporting: 'R$ 4.120,00 · Entrega por transportadora', icon: 'receipt_long', status: 'paid', delivery: 'courier', price: 4120},
];
const LABELS = {new: 'Novo', paid: 'Pago', sent: 'Enviado', cancelled: 'Cancelado', courier: 'Transportadora', pickup: 'Retirada'};
const plural = (n) => n === 1 ? 'pedido' : 'pedidos';

const PRICE = [0, 20000];
const EMPTY = () => ({status: [], delivery: 'any', price: [...PRICE]});
const money = (n) => `R$ ${n.toLocaleString('pt-BR')}`;
const priceLabel = ([low, high]) => (low > PRICE[0] && high < PRICE[1] ? `${money(low)} – ${money(high)}` : low > PRICE[0] ? `a partir de ${money(low)}` : `até ${money(high)}`);
const priceSet = (price) => price[0] > PRICE[0] || price[1] < PRICE[1];

let applied = EMPTY();

const matching = ({status, delivery, price}) => orders.filter((order) => (!status.length || status.includes(order.status))
  && (delivery === 'any' || order.delivery === delivery)
  && order.price >= price[0] && order.price <= price[1]);

// O painel pode mover seu conteúdo para sua própria superfície: olhe as partes para cima
// quando são necessários, em vez de mantê-los desde o início.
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
  part('#filters-apply')?.setAttribute('text', n ? `Mostrar ${n} ${plural(n)}` : 'Nenhum pedido');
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
    tag.setAttribute('close-label', `Remover filtro “${text}”`);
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
    clear.setAttribute('text', 'Limpar tudo');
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

// A lista move seu estado vazio entalhado enquanto desenha seu primeiro quadro:
// Espere alguns quadros para ele, em vez de lê-lo no meio do movimento.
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
  empty.actions = [{id: 'reset', text: 'Filtros claros', appearance: 'outline'}];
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
