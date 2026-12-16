// El carrito tiene una casilla por producto, otra por fabricante y
// una opción para seleccionar todo. «Eliminar seleccionados» quita las filas marcadas.
// Si solo queda una unidad, el botón menos se convierte en una papelera.
// El carrito es personal y los artículos se pueden recuperar. Elimínalos sin preguntar
// y ofrece «Deshacer» en una notificación (C25).
(async () => {
  const lines = [
    {id: 'puer', maker: 'yunnan', name: 'Té pu-erh «Árbol antiguo», 100 g', price: 890, count: 2, chosen: true},
    {id: 'oolong', maker: 'yunnan', name: 'Té oolong «Leche», 50 g', price: 540, count: 1, chosen: true},
    {id: 'teapot', maker: 'clay', name: 'Tetera de barro, 250 ml', price: 2400, count: 1, chosen: true},
    {id: 'bowl', maker: 'clay', name: 'Cuenco, 80 ml', price: 450, count: 2, chosen: true},
  ];
  const makers = [
    {id: 'yunnan', name: 'Fábrica de té «Yunnan»'},
    {id: 'clay', name: 'Taller «Arcilla»'},
  ];
  const money = (value) => new Intl.NumberFormat('es-ES', {style: 'currency', currency: 'EUR'}).format(value / 100);
  const goods = (n) => {
    const plural = new Intl.PluralRules('es').select(n);
    return `${n} ${{one: 'producto', few: 'productos', many: 'productos'}[plural] ?? 'productos'}`;
  };

  // La página genera los campos de cantidad más abajo. El cargador obtiene su
  // componente al insertar el primer campo, por lo que aquí solo se espera a
  // los componentes que ya figuran en el marcado.
  await Promise.all(['sf-checkbox', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const all = $('#cart-all');
  const remove = $('#cart-delete');
  const groups = $('#cart-groups');
  const summary = $('#cart-summary');
  const empty = $('#cart-empty');
  const heading = $('#cart-heading');

  // La casilla de grupo se marca si están todas seleccionadas y queda parcial si solo hay algunas.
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
    label.textContent = chosen.length ? `Seleccionadas: ${goods(count)}` : 'Sin selección';
    const sum = document.createElement('span');
    sum.className = 'text-nowrap';
    sum.textContent = money(total);
    summary.append(label, sum);
  };

  const lineRow = (line) => {
    const row = document.createElement('div');
    row.className = 'flex flex-wrap items-cross-center gap-x-1 gap-y-1/2 p-y-1/2 border-bottom-1 border-bottom-solid border-outline-variant';
    row.dataset.line = line.id;
    // El nombre ocupa el espacio libre. La cantidad y el precio quedan al final
    // y pasan juntos debajo del nombre en pantallas estrechas.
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
    quantity.setAttribute('remove-label', 'Eliminar del carrito');
    quantity.setAttribute('aria-label', `Cantidad: ${line.name}`);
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

  // Elimina las filas de inmediato. «Deshacer» las devuelve a su posición original.
  const take = (ids, message) => {
    const before = lines.map((line) => ({...line}));
    for (let at = lines.length - 1; at >= 0; at -= 1) if (ids.includes(lines[at].id)) lines.splice(at, 1);
    render();
    // Lleva el foco a «Seleccionar todo» o al título si el carrito queda vacío.
    (lines.length ? all.querySelector('input') : heading)?.focus();
    SF.notify({status: 'neutral', icon: 'delete', title: message, action: {label: 'Deshacer', onSelect: () => {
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
  // El campo solicita eliminar su fila y la página ejecuta la eliminación.
  groups.addEventListener('sf-input-quantity-remove', (event) => {
    const quantity = event.target.closest('[data-line-count]');
    const line = quantity && lines.find((item) => item.id === quantity.dataset.lineCount);
    if (line) take([line.id], `Eliminados del carrito: ${line.name}`);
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
    take(chosen.map((line) => line.id), `Eliminados del carrito: ${goods(count)}`);
  });

  render();
})();
