// 行小计随数量变化。用户每次修改后触发一次 change，按住按钮时每一步触发一次 input。
const money = new Intl.NumberFormat('zh-CN', {style: 'currency', currency: 'CNY', maximumFractionDigits: 0});

const initialize = async () => {
  await customElements.whenDefined('sf-input-quantity');
  const cart = document.querySelector('#quantity-cart');
  if (!cart || cart.dataset.exampleReady === 'true') return;
  cart.dataset.exampleReady = 'true';
  const update = () => {
    let total = 0;
    for (const line of cart.querySelectorAll('.cart-line')) {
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
  update();
};

initialize();
