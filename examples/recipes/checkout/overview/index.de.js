(async () => {
  const delivery = [
    {value: 'courier', label: 'Kurier', caption: 'Wir liefern in Ihrem gewünschten Zeitfenster', price: '3,50 €', term: '2–3 Tage'},
    {value: 'pickup', label: 'Abholstation', caption: 'Mehr als 2.000 Abholstationen im Land', price: '1,50 €', term: '1–2 Tage', badge: 'Günstig'},
    {value: 'post', label: 'Postversand', caption: 'An eine Filiale in Ihrer Nähe', price: '2,90 €', term: '5–9 Tage'},
  ];
  const payment = [
    {value: 'card', label: 'Online per Karte', caption: 'Visa oder Mastercard'},
    {value: 'sbp', label: 'Sofortüberweisung', caption: 'Über die Banking-App'},
    {value: 'cash', label: 'Bei Erhalt', caption: 'Bar oder per Karte beim Zusteller'},
  ];
  const GOODS = 4720;
  const currency = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' });
  const money = (cents) => currency.format(cents / 100);
  // Komponenten in ausgeblendeten Schritten laden erst, wenn der jeweilige Schritt geöffnet wird.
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
    const word = current === 3 ? 'Bestellung aufgeben' : 'Weiter';
    // Auf dem Smartphone steht die Gesamtsumme in der Hauptschaltfläche.
    next.setAttribute('text', narrow.matches ? `${word} · ${money(total)}` : word);
    $('#summary').hidden = narrow.matches;
    if (current === 3) fillConfirm();
  };
  // Die Zusammenfassung wird erst beim Öffnen ihres Schritts befüllt.
  const fillConfirm = async () => {
    await customElements.whenDefined('sf-list-description');
    $('#confirm-list').items = [
      {label: 'Versand', value: 'Kurier, 18. November'},
      {label: 'Adresse', value: 'Musterstraße 12, Wohnung 4, Berlin'},
      {label: 'Empfänger', value: 'Irina Kotowa, +49 30 12345678'},
      {label: 'Zahlung', value: 'Online per Karte'},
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
    SF.notify({status: 'success', title: 'Bestellung Nr. 48.215 aufgegeben', text: 'Die Details wurden per E-Mail verschickt.'});
  });
  back.addEventListener('click', () => { if (current > 0) { current -= 1; render(); } });
  narrow.addEventListener('change', render);
  render();
})();
