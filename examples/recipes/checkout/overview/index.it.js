(async () => {
  const delivery = [
    {value: 'courier', label: 'Corriere', caption: 'Scegli una comoda finestra di consegna', price: '3,50 €', term: '2–3 giorni'},
    {value: 'pickup', label: 'Punto di ritiro', caption: 'Oltre 2.000 sedi in Italia', price: '1,50 €', term: '1–2 giorni', badge: 'Miglior rapporto qualità/prezzo'},
    {value: 'post', label: 'Poste Italiane', caption: 'Ritira presso un ufficio postale vicino', price: '2,90 €', term: '5–9 giorni'},
  ];
  const payment = [
    {value: 'card', label: 'Paga con carta online', caption: 'Visa, Mastercard'},
    {value: 'sbp', label: 'Bonifico istantaneo', caption: 'Utilizza la tua app bancaria'},
    {value: 'cash', label: 'Pagare alla consegna', caption: 'Paga il corriere in contanti o con carta'},
  ];
  const GOODS = 4720;
  const money = (value) => (value / 100).toLocaleString('it-IT', {style: 'currency', currency: 'EUR'});
  // Le fasi nascoste si caricano all’apertura. Attendi solo i contenuti visibili.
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
    const word = current === 3 ? 'Conferma ordine' : 'Avanti';
    // Sul telefono la colonna «Il tuo ordine» è nascosta e il totale appare nel pulsante principale.
    next.setAttribute('text', narrow.matches ? `${word} · ${money(total)}` : word);
    $('#summary').hidden = narrow.matches;
    if (current === 3) fillConfirm();
  };
  // Il riepilogo si carica quando la sua fase diventa visibile. Mostra la fase prima di assegnare i
  // dati.
  const fillConfirm = async () => {
    await customElements.whenDefined('sf-list-description');
    $('#confirm-list').items = [
      {label: 'Spedizione', value: 'Corriere, 18 novembre'},
      {label: 'Indirizzo', value: 'Via Roma 12, int. 4, Milano'},
      {label: 'Destinatario', value: 'Irene Conti, +39 02 0000 0000'},
      {label: 'Pagamento', value: 'Paga con carta online'},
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
    SF.notify({status: 'success', title: 'Ordine n. 48215 inserito', text: 'Abbiamo inviato i dettagli del tuo ordine via email.'});
  });
  back.addEventListener('click', () => { if (current > 0) { current -= 1; render(); } });
  narrow.addEventListener('change', render);
  render();
})();
