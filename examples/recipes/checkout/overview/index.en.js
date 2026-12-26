(async () => {
  const delivery = [
    {value: 'courier', label: 'Courier', caption: 'Choose a convenient delivery window', price: '350 RUB', term: '2–3 days'},
    {value: 'pickup', label: 'Pickup point', caption: 'Over 2,000 locations nationwide', price: '150 RUB', term: '1–2 days', badge: 'Best value'},
    {value: 'post', label: 'Russian Post', caption: 'Collect at a nearby post office', price: '290 RUB', term: '5–9 days'},
  ];
  const payment = [
    {value: 'card', label: 'Pay by card online', caption: 'Mir, Visa, Mastercard'},
    {value: 'sbp', label: 'Faster Payments System', caption: 'Use your banking app'},
    {value: 'cash', label: 'Pay on delivery', caption: 'Pay the courier by cash or card'},
  ];
  const GOODS = 4720;
  const money = (value) => value.toLocaleString('en-US') + ' RUB';
  // Hidden steps load when opened. Wait only for the visible content.
  await Promise.all(['sf-steps', 'sf-input-choice', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const steps = $('#checkout-steps');
  const next = $('#next');
  const back = $('#back');
  const narrow = matchMedia('(width < 44rem)');
  let current = 1;
  let total = GOODS + 350;

  $('#delivery').items = delivery;
  $('#payment').setAttribute('items', JSON.stringify(payment));

  const render = () => {
    document.querySelectorAll('[data-step]').forEach((section) => { section.hidden = Number(section.dataset.step) !== current; });
    steps.setAttribute('current', String(current));
    back.hidden = current === 0;
    const word = current === 3 ? 'Place order' : 'Next';
    // On phones, the “Your order” column is hidden and the total moves into the primary button.
    next.setAttribute('text', narrow.matches ? `${word} · ${money(total)}` : word);
    $('#summary').hidden = narrow.matches;
    if (current === 3) fillConfirm();
  };
  // The summary loads when its step becomes visible. Supply the data after showing the step.
  const fillConfirm = async () => {
    await customElements.whenDefined('sf-list-description');
    $('#confirm-list').items = [
      {label: 'Shipping', value: 'Courier, November 18'},
      {label: 'Address', value: 'Pokrovka Street, Moscow, 12, apt. 4'},
      {label: 'Recipient', value: 'Irina Kotova, +1 202-555-0105'},
      {label: 'Payment', value: 'Pay by card online'},
    ];
  };

  $('#delivery').addEventListener('change', () => {
    const chosen = delivery.find((item) => item.value === $('#delivery').value);
    if (!chosen) return;
    const price = Number(chosen.price.replace(/\D/g, '')) || 0;
    total = GOODS + price;
    $('#sum-delivery').textContent = chosen.price;
    $('#sum-total').textContent = money(total);
    render();
  });
  steps.addEventListener('sf-steps-change', (event) => {
    const index = event.detail?.current ?? event.detail?.index;
    if (index != null) { current = Number(index); render(); }
  });
  next.addEventListener('click', () => {
    if (current < 3) { current += 1; render(); return; }
    SF.notify({status: 'success', title: 'Order No. 48215 placed', text: 'We emailed your order details.'});
  });
  back.addEventListener('click', () => { if (current > 0) { current -= 1; render(); } });
  narrow.addEventListener('change', render);
  render();
})();
