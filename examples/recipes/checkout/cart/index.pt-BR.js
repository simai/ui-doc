// Um carrinho de compras: uma caixa à esquerda de cada linha, uma caixa por fabricante e “Selecionar
// acima deles; “Apagar selecionado” remove as linhas escolhidas de uma vez. Cada
// campo de quantidade da linha tem o modo de remoção: em 1 seu menos se transforma em um bin.
// O carrinho é do comprador e pode ser trazido de volta, então nada é perguntado:
// As linhas vão e a mensagem oferece “Restaurar” (C25).
(async () => {
  const lines = [
    {id: 'puer', maker: 'yunnan', name: 'Pu-erh, 100 g', price: 890, count: 2, chosen: true},
    {id: 'oolong', maker: 'yunnan', name: 'Leite Oolong, 50 g', price: 540, count: 1, chosen: true},
    {id: 'teapot', maker: 'clay', name: 'Teapot de argila, 250 ml', price: 2400, count: 1, chosen: true},
    {id: 'bowl', maker: 'clay', name: 'Chá, 80 ml', price: 450, count: 2, chosen: true},
  ];
  const makers = [
    {id: 'yunnan', name: 'Yunnan Tea Factory'},
    {id: 'clay', name: 'Ateliê de cerâmica'},
  ];
  const money = (value) => value.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});
  const goods = (n) => {
    return `${n} ${n === 1 ? 'item' : 'items'}`;
  };

  // Os campos de quantidade são desenhados pela página abaixo; o carregador busca seus
  // quando o primeiro componente é colocado, então apenas as partes já no
  // A marcação é esperada aqui.
  await Promise.all(['sf-checkbox', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const all = $('#cart-all');
  const remove = $('#cart-delete');
  const groups = $('#cart-groups');
  const summary = $('#cart-summary');
  const empty = $('#cart-empty');
  const heading = $('#cart-heading');

  // Uma caixa que representa vários: marcada quando todos são, misturada quando alguns são.
  const mark = (box, items) => {
    const chosen = items.filter((line) => line.chosen).length;
    box.checked = items.length > 0 && chosen === items.length;
    box.indeterminate = chosen > 0 && chosen < items.length;
  };

  const sync = () => {
    mark(all, lines);
    groups.querySelectorAll('[data-maker-box]').forEach((box) => mark(box, lines.filter((line) => line.maker === box.dataset.makerBox)));
    groups.querySelectorAll('[data-line-box]').forEach((box) => { box.checked = lines.find((line) => line.id === box.dataset.lineBox)?.chosen ?? false; });
    const chosen = lines.filter((line) => line.chosen);
    remove.disabled = chosen.length === 0;
    const count = chosen.reduce((sum, line) => sum + line.count, 0);
    const total = chosen.reduce((sum, line) => sum + line.count * line.price, 0);
    summary.innerHTML = '';
    if (lines.length === 0) return;
    const label = document.createElement('span');
    label.textContent = chosen.length ? `Selecionado: ${goods(count)}` : 'Nada selecionado';
    const sum = document.createElement('span');
    sum.className = 'text-nowrap';
    sum.textContent = money(total);
    summary.append(label, sum);
  };

  const lineRow = (line) => {
    const row = document.createElement('div');
    row.className = 'flex flex-wrap items-cross-center gap-x-1 gap-y-1/2 p-y-1/2 border-bottom-1 border-bottom-solid border-outline-variant';
    row.dataset.line = line.id;
    // O nome leva a sala; a quantidade e o preço mantêm até o fim
    // e ir sob o nome juntos em uma tela estreita.
    const name = document.createElement('div');
    name.className = 'grow min-w-0';
    const box = document.createElement('sf-checkbox');
    box.setAttribute('label', line.name);
    box.dataset.lineBox = line.id;
    name.append(box);
    const end = document.createElement('div');
    end.className = 'flex items-cross-center gap-1 m-inline-start-auto';
    const quantity = document.createElement('sf-input-quantity');
    quantity.setAttribute('size', '1/2');
    quantity.setAttribute('min', '1');
    quantity.setAttribute('max', '20');
    quantity.setAttribute('value', String(line.count));
    quantity.setAttribute('removable', '');
    quantity.setAttribute('remove-label', 'Remover do carrinho');
    quantity.setAttribute('aria-label', `Quantidade: ${line.name}`);
    quantity.dataset.lineCount = line.id;
    const price = document.createElement('span');
    price.className = 'text-nowrap text-end';
    price.style.minWidth = '6em';
    price.dataset.linePrice = line.id;
    price.textContent = money(line.price * line.count);
    end.append(quantity, price);
    row.append(name, end);
    return row;
  };

  const render = () => {
    groups.innerHTML = '';
    for (const maker of makers) {
      const own = lines.filter((line) => line.maker === maker.id);
      if (own.length === 0) continue;
      const group = document.createElement('section');
      group.className = 'flex flex-col';
      group.setAttribute('aria-label', maker.name);
      const head = document.createElement('div');
      head.className = 'p-y-1/2 weight-5';
      const box = document.createElement('sf-checkbox');
      box.setAttribute('label', maker.name);
      box.dataset.makerBox = maker.id;
      head.append(box);
      group.append(head, ...own.map(lineRow));
      groups.append(group);
    }
    empty.hidden = lines.length > 0;
    all.closest('div').hidden = lines.length === 0;
    sync();
  };

  // As linhas vão de uma vez; “Restaurar” coloca-os de volta onde estavam.
  const take = (ids, message) => {
    const before = lines.map((line) => ({...line}));
    for (let at = lines.length - 1; at >= 0; at -= 1) if (ids.includes(lines[at].id)) lines.splice(at, 1);
    render();
    // O foco vai para “Selecionar tudo”, ou para o título de um carrinho vazio.
    (lines.length ? all.querySelector('input') : heading)?.focus();
    SF.notify({status: 'neutral', icon: 'delete', title: message, action: {label: 'Restaurar', onSelect: () => {
      lines.splice(0, lines.length, ...before);
      render();
    }}});
  };

  groups.addEventListener('change', (event) => {
    const lineBox = event.target.closest('[data-line-box]');
    const makerBox = event.target.closest('[data-maker-box]');
    const quantity = event.target.closest('[data-line-count]');
    if (lineBox) {
      const line = lines.find((item) => item.id === lineBox.dataset.lineBox);
      if (line) line.chosen = lineBox.checked;
    } else if (makerBox) {
      lines.filter((line) => line.maker === makerBox.dataset.makerBox).forEach((line) => { line.chosen = makerBox.checked; });
    } else if (quantity) {
      const line = lines.find((item) => item.id === quantity.dataset.lineCount);
      const value = Number(event.detail?.value ?? quantity.value);
      if (line && value >= 1) {
        line.count = value;
        groups.querySelector(`[data-line-price="${line.id}"]`).textContent = money(line.price * line.count);
      }
    } else {
      return;
    }
    sync();
  });
  // O campo só pede para remover sua linha; a página remove-o.
  groups.addEventListener('sf-input-quantity-remove', (event) => {
    const quantity = event.target.closest('[data-line-count]');
    const line = quantity && lines.find((item) => item.id === quantity.dataset.lineCount);
    if (line) take([line.id], `Removido do carrinho: ${line.name}`);
  });
  all.addEventListener('change', () => {
    const checked = all.checked;
    lines.forEach((line) => { line.chosen = checked; });
    sync();
  });
  remove.addEventListener('click', () => {
    const chosen = lines.filter((line) => line.chosen);
    if (chosen.length === 0) return;
    const count = chosen.reduce((sum, line) => sum + line.count, 0);
    take(chosen.map((line) => line.id), `Removido do carrinho: ${goods(count)}`);
  });

  render();
})();
