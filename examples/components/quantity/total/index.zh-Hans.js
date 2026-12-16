const price = 1500;
const total = document.querySelector('#quantity-total');
const money = new Intl.NumberFormat('zh-CN', {style: 'currency', currency: 'CNY', maximumFractionDigits: 0});

const updateTotal = (value) => {
  total.textContent = money.format(Number(value) * price);
};

// 点击按钮或输入文本后，输入框都会触发 change。
document.querySelector('input[name="places"]').addEventListener('change', (event) => {
  updateTotal(event.target.value);
});
