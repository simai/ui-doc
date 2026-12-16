(async () => {
  const delivery = [
    {value: 'courier', label: 'Par transporteur', caption: 'Livraison sur le créneau de votre choix', price: '3,50 €', term: '2–3 jours'},
    {value: 'pickup', label: 'Point relais', caption: 'Plus de 2 000 points relais dans le pays', price: '1,50 €', term: '1–2 jours', badge: 'Économique'},
    {value: 'post', label: 'La Poste', caption: 'Dans un bureau de poste près de chez vous', price: '2,90 €', term: '5–9 jours'},
  ];
  const payment = [
    {value: 'card', label: 'Carte en ligne', caption: 'Carte Bancaire, Visa, Mastercard'},
    {value: 'sbp', label: 'Virement instantané', caption: 'Via l’application bancaire'},
    {value: 'cash', label: 'À la livraison', caption: 'En espèces ou par carte auprès du livreur'},
  ];
  const GOODS = 4720;
  const money = (value) => (value / 100).toLocaleString('fr-FR', {style: 'currency', currency: 'EUR'});
  // Les composants des étapes masquées sont chargés à leur ouverture. Attendez uniquement ceux de l’étape visible.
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
    const word = current === 3 ? 'Passer commande' : 'Suivant';
    // Sur téléphone, la colonne « Votre commande » disparaît et le montant s’affiche sur le bouton principal.
    next.setAttribute('text', narrow.matches ? `${word} · ${money(total)}` : word);
    $('#summary').hidden = narrow.matches;
    if (current === 3) fillConfirm();
  };
  // Le récapitulatif est chargé à l’ouverture de l’étape. Affectez les données après l’affichage.
  const fillConfirm = async () => {
    await customElements.whenDefined('sf-list-description');
    $('#confirm-list').items = [
      {label: 'Livraison', value: 'Par transporteur, 18 novembre'},
      {label: 'Adresse', value: 'Paris, rue du Temple, 12, appartement. 4'},
      {label: 'Destinataire', value: 'Irina Kotova, +33 6 39 98 00 01'},
      {label: 'Paiement', value: 'Carte en ligne'},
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
    SF.notify({status: 'success', title: 'Commande № 48 215 confirmée', text: 'Les détails ont été envoyés par courriel.'});
  });
  back.addEventListener('click', () => { if (current > 0) { current -= 1; render(); } });
  narrow.addEventListener('change', render);
  render();
})();
