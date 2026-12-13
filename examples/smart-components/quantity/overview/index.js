// Each line total follows its quantity; change arrives once per change the
// person makes, input on every step while a button is held. At the lower
// bound «−» becomes a bin (removable): pressing it, or typing 0 and Enter,
// asks to remove the line. The page removes it at once and offers «Вернуть»
// in a message, which puts the line back where it was.
const money = new Intl.NumberFormat('ru-RU', {style: 'currency', currency: 'RUB', maximumFractionDigits: 0});

const initialize = async () => {
  await customElements.whenDefined('sf-input-quantity');
  const cart = document.querySelector('#quantity-cart');
  if (!cart || cart.dataset.exampleReady === 'true') return;
  cart.dataset.exampleReady = 'true';
  const update = () => {
    let total = 0;
    for (const line of cart.querySelectorAll('.cart-line:not([hidden])')) {
      const sum = Number(line.dataset.price) * (line.querySelector('sf-input-quantity').value ?? 0);
      line.querySelector('.cart-sum').textContent = money.format(sum);
      total += sum;
    }
    cart.querySelector('#quantity-cart-total').textContent = money.format(total);
  };
  cart.addEventListener('input', update);
  cart.addEventListener('change', (event) => {
    update();
    docara.example.log('change', event.detail);
  });
  cart.addEventListener('sf-input-quantity-remove', (event) => {
    docara.example.log('sf-input-quantity-remove', event.detail);
    const line = event.target.closest('.cart-line');
    const field = line.querySelector('sf-input-quantity');
    line.hidden = true;
    update();
    SF.notify({
      title: `«${line.dataset.name}» удалён из корзины`,
      action: {
        label: 'Вернуть',
        onSelect: () => {
          field.value = Number(field.getAttribute('min') ?? 1);
          line.hidden = false;
          update();
          field.focus?.();
        },
      },
    });
  });
  update();
};

initialize();
