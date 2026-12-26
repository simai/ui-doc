const PRICE = {courier: 350, pickup: 150, self: 0};
Promise.all(['sf-input-choice', 'sf-button'].map((t) => customElements.whenDefined(t))).then(() => {
  const form = document.getElementById('order');
  const payment = document.getElementById('payment');
  const total = document.getElementById('order-total');
  document.getElementById('delivery').addEventListener('change', (event) => {
    total.textContent = `Total ${((12490 + (PRICE[event.detail.value] ?? 0)) / 100).toLocaleString('fr-FR', {style: 'currency', currency: 'EUR'})}`;
  });
  payment.addEventListener('change', () => payment.removeAttribute('invalid'));
  const submitOrder = (event) => {
    event.preventDefault();
    if (!payment.value) {
      payment.setAttribute('error-message', 'Choisissez un mode de paiement.');
      payment.setAttribute('invalid', '');
      payment.querySelector('input')?.focus();
      docara.example.log('invalid', {field: 'payment'});
      return;
    }
    docara.example.log('submit', Object.fromEntries(new FormData(form)));
  };
  form.addEventListener('submit', submitOrder);
  form.querySelector('[native-type="submit"]').addEventListener('click', submitOrder);
});
