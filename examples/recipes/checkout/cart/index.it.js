// Ogni articolo del carrello e ogni produttore hanno una casella. «Seleziona tutto» li seleziona in
// blocco e «Rimuovi selezionati» elimina subito le righe. Quando la quantità vale 1, il pulsante meno
// diventa un cestino. L’azione è personale e reversibile: la notifica offre «Annulla» senza chiedere
// conferma (C25).
(async () => {
  const lines = [
    {id: 'puer', maker: 'yunnan', name: 'Tè Pu-erh da alberi antichi, 100 g', price: 890, count: 2, chosen: true},
    {id: 'oolong', maker: 'yunnan', name: 'Tè oolong al latte, 50 g', price: 540, count: 1, chosen: true},
    {id: 'teapot', maker: 'clay', name: 'Teiera in argilla, 250 ml', price: 2400, count: 1, chosen: true},
    {id: 'bowl', maker: 'clay', name: 'Tazza da tè, 80 ml', price: 450, count: 2, chosen: true},
  ];
  const makers = [
    {id: 'yunnan', name: 'Tè dello Yunnan'},
    {id: 'clay', name: 'Laboratorio di ceramica'},
  ];
  const money = (value) => (value / 100).toLocaleString('it-IT', {style: 'currency', currency: 'EUR'});
  const goods = (n) => {
    return `${n} ${n === 1 ? 'articolo' : 'articoli'}`;
  };

  // I campi quantità sono creati più avanti. Il caricatore recupera il componente quando appare il
  // primo campo. Attendi qui soltanto i componenti già presenti nel markup.
  await Promise.all(['sf-checkbox', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const all = $('#cart-all');
  const remove = $('#cart-delete');
  const groups = $('#cart-groups');
  const summary = $('#cart-summary');
  const empty = $('#cart-empty');
  const heading = $('#cart-heading');

  // La casella del gruppo è selezionata se tutti gli articoli lo sono, mista se solo alcuni sono
  // selezionati.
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
    label.textContent = chosen.length ? `Selezionato: ${goods(count)}` : 'Niente selezionato';
    const sum = document.createElement('span');
    sum.className = 'text-nowrap';
    sum.textContent = money(total);
    summary.append(label, sum);
  };

  const lineRow = (line) => {
    const row = document.createElement('div');
    row.className = 'flex flex-wrap items-cross-center gap-x-1 gap-y-1/2 p-y-1/2 border-bottom-1 border-bottom-solid border-outline-variant';
    row.dataset.line = line.id;
    // Il nome occupa lo spazio disponibile. Quantità e prezzo si allineano in fondo e sugli schermi
    // stretti scendono insieme sotto il nome.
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
    quantity.setAttribute('remove-label', 'Rimuovi dal carrello');
    quantity.setAttribute('aria-label', `Quantità: ${line.name}`);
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

  // Rimuovi subito le righe. «Annulla» le ripristina nella posizione originaria.
  const take = (ids, message) => {
    const before = lines.map((line) => ({...line}));
    for (let at = lines.length - 1; at >= 0; at -= 1) if (ids.includes(lines[at].id)) lines.splice(at, 1);
    render();
    // Sposta il focus su «Seleziona tutto» oppure, se il carrello è vuoto, sul titolo.
    (lines.length ? all.querySelector('input') : heading)?.focus();
    SF.notify({status: 'neutral', icon: 'delete', title: message, action: {label: 'Ripristina', onSelect: () => {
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
  // Il campo chiede la rimozione della riga. La pagina la esegue.
  groups.addEventListener('sf-input-quantity-remove', (event) => {
    const quantity = event.target.closest('[data-line-count]');
    const line = quantity && lines.find((item) => item.id === quantity.dataset.lineCount);
    if (line) take([line.id], `Ritirato dal carrello: ${line.name}`);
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
    take(chosen.map((line) => line.id), `Ritirato dal carrello: ${goods(count)}`);
  });

  render();
})();
