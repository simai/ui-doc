// カート：各列の左側に設置された箱で、各製造元ごとに箱が設けられ、「すべて選択」というボタンがその上にあります。「選択を削除」をクリックすると、選択されたすべての列が一度に削除されます。各列の数量欄には、「削除モード」があり、1になると数量は「削除」に変わります。カートは購入者のもので、持ち帰ることができます。そのため、何も質問されません。列は移動し、「戻す」というメッセージが表示されます (C25)。
(async () => {
  const lines = [
    {id: 'puer', maker: 'yunnan', name: '古樹プーアル茶（100 g）', price: 890, count: 2, chosen: true},
    {id: 'oolong', maker: 'yunnan', name: 'ミルクウーロン茶（50 g）', price: 540, count: 1, chosen: true},
    {id: 'teapot', maker: 'clay', name: '陶器の急須（250 mL）', price: 2400, count: 1, chosen: true},
    {id: 'bowl', maker: 'clay', name: '茶碗, 80 mL', price: 450, count: 2, chosen: true},
  ];
  const makers = [
    {id: 'yunnan', name: '雲南製茶」'},
    {id: 'clay', name: '陶房「土」'},
  ];
  const money = (value) => value.toLocaleString('ja-JP') + ' 円';
  const goods = (n) => {
    const plural = new Intl.PluralRules('ja').select(n);
    return `${n} ${{one: '商品', few: '商品', many: '商品'}[plural] ?? '商品'}`;
  };

  // これらのフィールドは、以下のページで描画されます。ローダーは、最初のフィールドが配置されると、その構成要素を取得します。そのため、ここでは、マークアップに既に含まれている部分のみを待機します。
  await Promise.all(['sf-checkbox', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const all = $('#cart-all');
  const remove = $('#cart-delete');
  const groups = $('#cart-groups');
  const summary = $('#cart-summary');
  const empty = $('#cart-empty');
  const heading = $('#cart-heading');

  // 複数のものを収容する箱。すべてが入っているときは確認し、一部が入っているときは混ぜる。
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
    label.textContent = chosen.length ? `選ばれた: ${goods(count)}` : '選択した商品はありません';
    const sum = document.createElement('span');
    sum.className = 'text-nowrap';
    sum.textContent = money(total);
    summary.append(label, sum);
  };

  const lineRow = (line) => {
    const row = document.createElement('div');
    row.className = 'flex flex-wrap items-cross-center gap-x-1 gap-y-1/2 p-y-1/2 border-bottom-1 border-bottom-solid border-outline-variant';
    row.dataset.line = line.id;
    // この名称が部屋を定義します。数量と価格は、狭い画面上で、名称と共に最終的な値を示します。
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
    quantity.setAttribute('remove-label', '箱から取り出す');
    quantity.setAttribute('aria-label', `数: ${line.name}`);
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

  // 一気に線が引かれ、「戻す」という指示で、元の位置に戻ります。
  const take = (ids, message) => {
    const before = lines.map((line) => ({...line}));
    for (let at = lines.length - 1; at >= 0; at -= 1) if (ids.includes(lines[at].id)) lines.splice(at, 1);
    render();
    // 「すべてを選択」または、空のカートのタイトルに注目します。
    (lines.length ? all.querySelector('input') : heading)?.focus();
    SF.notify({status: 'neutral', icon: 'delete', title: message, action: {label: '返す', onSelect: () => {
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
  // このフィールドは、ただ単に線を削除するだけで、ページもそれを削除します。
  groups.addEventListener('sf-input-quantity-remove', (event) => {
    const quantity = event.target.closest('[data-line-count]');
    const line = quantity && lines.find((item) => item.id === quantity.dataset.lineCount);
    if (line) take([line.id], `カートから削除しました: ${line.name}`);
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
    take(chosen.map((line) => line.id), `カートから削除しました: ${goods(count)}`);
  });

  render();
})();
