// ضع مربع اختيار عند بداية كل صف ومربعًا لكل منتِج وخيارًا لتحديد الكل. يزيل زر «حذف المحدد» الصفوف دفعة واحدة. عندما تكون الكمية واحدًا يحل زر الحذف مكان زر الطرح. يعرض المثال النتيجة ويتيح التراجع.
(async () => {
  const lines = [
    {id: 'puer', maker: 'yunnan', name: 'شاي بو إر «الشجرة العتيقة», 100 غ', price: 890, count: 2, chosen: true},
    {id: 'oolong', maker: 'yunnan', name: 'أولونغ «الحليب», 50 غ', price: 540, count: 1, chosen: true},
    {id: 'teapot', maker: 'clay', name: 'إبريق شاي فخاري, 250 مل', price: 2400, count: 1, chosen: true},
    {id: 'bowl', maker: 'clay', name: 'فنجان شاي, 80 مل', price: 450, count: 2, chosen: true},
  ];
  const makers = [
    {id: 'yunnan', name: 'مصنع شاي «يونّان»'},
    {id: 'clay', name: 'ورشة «الطين»'},
  ];
  const money = (value) => value.toLocaleString('ar-SA', {style: 'currency', currency: 'SAR', maximumFractionDigits: 0});
  const goods = (n) => {
    const plural = new Intl.PluralRules('ru').select(n);
    return `${n} ${{one: 'منتج', few: 'منتجات', many: 'منتجات'}[plural] ?? 'منتجات'}`;
  };

  // ترسم الصفحة حقول الكمية لاحقًا، ويحمّلها المحمّل عند إدراج أول حقل. انتظر هنا المكوّنات الموجودة فعلًا في الترميز.
  await Promise.all(['sf-checkbox', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const all = $('#cart-all');
  const remove = $('#cart-delete');
  const groups = $('#cart-groups');
  const summary = $('#cart-summary');
  const empty = $('#cart-empty');
  const heading = $('#cart-heading');

  // تكون حالة المربع الجامع محددة عند تحديد الكل، ومختلطة عند تحديد بعض العناصر.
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
    label.textContent = chosen.length ? `العناصر المحددة: ${goods(count)}` : 'لم يُحدَّد أي عنصر';
    const sum = document.createElement('span');
    sum.className = 'text-nowrap';
    sum.textContent = money(total);
    summary.append(label, sum);
  };

  const lineRow = (line) => {
    const row = document.createElement('div');
    row.className = 'flex flex-wrap items-cross-center gap-x-1 gap-y-1/2 p-y-1/2 border-bottom-1 border-bottom-solid border-outline-variant';
    row.dataset.line = line.id;
    // امنح الاسم المساحة المتاحة وضع الكمية والسعر عند نهاية الصف. على الشاشة الضيقة ينتقلان معًا إلى أسفل الاسم.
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
    quantity.setAttribute('remove-label', 'إزالة من السلة');
    quantity.setAttribute('aria-label', `الكمية: ${line.name}`);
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

  // تُزال الصفوف فورًا، ويعيدها زر «تراجع» إلى مواضعها الأصلية.
  const take = (ids, message) => {
    const before = lines.map((line) => ({...line}));
    for (let at = lines.length - 1; at >= 0; at -= 1) if (ids.includes(lines[at].id)) lines.splice(at, 1);
    render();
    // انقل التركيز إلى «تحديد الكل» أو إلى عنوان السلة إذا فرغت.
    (lines.length ? all.querySelector('input') : heading)?.focus();
    SF.notify({status: 'neutral', icon: 'delete', title: message, action: {label: 'تراجع', onSelect: () => {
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
  // يرسل حقل الكمية طلب حذف صفه، وتتولى الصفحة الحذف نفسه.
  groups.addEventListener('sf-input-quantity-remove', (event) => {
    const quantity = event.target.closest('[data-line-count]');
    const line = quantity && lines.find((item) => item.id === quantity.dataset.lineCount);
    if (line) take([line.id], `حُذف من السلة: ${line.name}`);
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
    take(chosen.map((line) => line.id), `حُذف من السلة: ${goods(count)}`);
  });

  render();
})();
